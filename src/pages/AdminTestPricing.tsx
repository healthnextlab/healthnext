import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Loader2, Plus, Pencil, Power, ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";

interface TestPricing {
  id: string;
  code: string;
  test_name: string;
  department: string;
  price: number;
  discounted_price: number | null;
  is_active: boolean;
  updated_at: string;
}

const DEPARTMENTS = ["Hematology", "Biochemistry", "Microbiology", "Histopathology", "Molecular Biology", "Immunology", "Radiology", "Cardiac", "General"];

const emptyForm = { code: "", test_name: "", department: "", price: 0, discounted_price: null as number | null, is_active: true };

const AdminTestPricing = () => {
  const { user, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [tests, setTests] = useState<TestPricing[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");

  useEffect(() => {
    if (!hasRole("admin")) { navigate("/portal"); return; }
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("test_pricing")
      .select("*")
      .order("department")
      .order("test_name");
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else setTests(data || []);
    setLoading(false);
  };

  const openAdd = () => { setEditingId(null); setForm(emptyForm); setDialogOpen(true); };
  const openEdit = (t: TestPricing) => {
    setEditingId(t.id);
    setForm({ code: t.code, test_name: t.test_name, department: t.department, price: t.price, discounted_price: t.discounted_price, is_active: t.is_active });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.code || !form.test_name || !form.department || form.price <= 0) {
      toast({ title: "Validation Error", description: "Code, name, department, and price are required.", variant: "destructive" });
      return;
    }
    setSaving(true);
    if (editingId) {
      const { error } = await supabase.from("test_pricing").update({
        code: form.code, test_name: form.test_name, department: form.department,
        price: form.price, discounted_price: form.discounted_price, is_active: form.is_active, updated_at: new Date().toISOString(),
      }).eq("id", editingId);
      if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
      else toast({ title: "Updated", description: `${form.test_name} updated successfully.` });
    } else {
      const { error } = await supabase.from("test_pricing").insert({
        code: form.code, test_name: form.test_name, department: form.department,
        price: form.price, discounted_price: form.discounted_price, is_active: form.is_active,
      });
      if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
      else toast({ title: "Added", description: `${form.test_name} added successfully.` });
    }
    setSaving(false);
    setDialogOpen(false);
    fetchTests();
  };

  const toggleActive = async (t: TestPricing) => {
    const { error } = await supabase.from("test_pricing").update({ is_active: !t.is_active, updated_at: new Date().toISOString() }).eq("id", t.id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: t.is_active ? "Deactivated" : "Activated", description: `${t.test_name} is now ${t.is_active ? "inactive" : "active"}.` });
      fetchTests();
    }
  };

  const filtered = tests.filter(t => {
    const matchSearch = search === "" || t.test_name.toLowerCase().includes(search.toLowerCase()) || t.code.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "all" || t.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Logo />
            <Badge variant="secondary" className="text-xs">Admin</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:block">{user?.email}</span>
            <Button variant="ghost" size="icon" onClick={() => signOut().then(() => navigate("/staff-login"))}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/portal/admin")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-bold text-foreground">Test Pricing Management</h1>
        </div>

        {/* Filters & Add */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name or code..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={openAdd}><Plus className="h-4 w-4 mr-2" /> Add Test</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Discounted</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No tests found</TableCell></TableRow>
                  ) : filtered.map(t => (
                    <TableRow key={t.id} className={!t.is_active ? "opacity-50" : ""}>
                      <TableCell className="font-mono text-xs">{t.code}</TableCell>
                      <TableCell className="font-medium">{t.test_name}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{t.department}</Badge></TableCell>
                      <TableCell className="text-right">PKR {t.price.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{t.discounted_price ? `PKR ${t.discounted_price.toLocaleString()}` : "—"}</TableCell>
                      <TableCell>
                        <Badge variant={t.is_active ? "default" : "secondary"} className="text-xs">
                          {t.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(t)} title="Edit">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => toggleActive(t)} title={t.is_active ? "Deactivate" : "Activate"}>
                            <Power className={`h-4 w-4 ${t.is_active ? "text-green-600" : "text-muted-foreground"}`} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Test" : "Add New Test"}</DialogTitle>
            <DialogDescription>{editingId ? "Update the test pricing details below." : "Fill in the details for the new test."}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Code *</Label>
                <Input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} placeholder="e.g. CBC-001" />
              </div>
              <div className="space-y-2">
                <Label>Department *</Label>
                <Select value={form.department} onValueChange={v => setForm(f => ({ ...f, department: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Test Name *</Label>
              <Input value={form.test_name} onChange={e => setForm(f => ({ ...f, test_name: e.target.value }))} placeholder="e.g. Complete Blood Count" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Price (PKR) *</Label>
                <Input type="number" value={form.price || ""} onChange={e => setForm(f => ({ ...f, price: parseInt(e.target.value) || 0 }))} />
              </div>
              <div className="space-y-2">
                <Label>Discounted Price</Label>
                <Input type="number" value={form.discounted_price ?? ""} onChange={e => setForm(f => ({ ...f, discounted_price: e.target.value ? parseInt(e.target.value) : null }))} placeholder="Optional" />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {editingId ? "Update" : "Add Test"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTestPricing;
