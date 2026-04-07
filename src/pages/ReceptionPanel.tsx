import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Search, LogOut, Loader2, CheckCircle, XCircle, User, Phone, Calendar, FileText, Upload, Trash2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Logo from "@/components/Logo";

interface Quotation {
  id: string;
  quotation_id: string;
  customer_name: string;
  customer_phone: string;
  total_amount: number;
  status: string;
  created_at: string;
  salesperson_id: string;
}

interface QuotationItem {
  id: string;
  test_name: string;
  price: number;
  quantity: number;
}

interface Patient {
  id: string;
  name: string;
  phone_number: string;
}

interface Report {
  id: string;
  test_name: string;
  status: string;
  upload_date: string;
  report_file_url: string | null;
}

const ReceptionPanel = () => {
  const { user, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"quotations" | "reports">("quotations");

  // Quotation state
  const [searchPhone, setSearchPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const [items, setItems] = useState<QuotationItem[]>([]);
  const [salespersonName, setSalespersonName] = useState("");
  const [updating, setUpdating] = useState(false);

  // Report state
  const [reportPhone, setReportPhone] = useState("");
  const [reportLoading, setReportLoading] = useState(false);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientPhone, setNewPatientPhone] = useState("");
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [testName, setTestName] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!hasRole("reception") && !hasRole("admin")) {
      navigate("/portal");
    }
  }, []);

  // --- Quotation handlers ---
  const handleSearch = async () => {
    if (!searchPhone.trim()) return;
    setLoading(true);
    setSelectedQuotation(null);
    const { data } = await supabase.from("quotations").select("*").eq("customer_phone", searchPhone.trim()).order("created_at", { ascending: false });
    setQuotations((data as Quotation[]) || []);
    setLoading(false);
    if (!data || data.length === 0) toast({ title: "No quotations found for this number" });
  };

  const selectQuotation = async (q: Quotation) => {
    setSelectedQuotation(q);
    const { data: itemsData } = await supabase.from("quotation_items").select("id, test_name, price, quantity").eq("quotation_id", q.id);
    setItems((itemsData as QuotationItem[]) || []);
    const { data: profile } = await supabase.from("profiles").select("full_name").eq("user_id", q.salesperson_id).single();
    setSalespersonName((profile as any)?.full_name || "Unknown");
  };

  const updateStatus = async (status: "converted" | "expired") => {
    if (!selectedQuotation) return;
    setUpdating(true);
    const { error } = await supabase.from("quotations").update({ status, updated_at: new Date().toISOString() }).eq("id", selectedQuotation.id);
    setUpdating(false);
    if (error) { toast({ title: "Failed to update", variant: "destructive" }); return; }
    toast({ title: `Quotation marked as ${status}` });
    setSelectedQuotation({ ...selectedQuotation, status });
    setQuotations((prev) => prev.map((q) => (q.id === selectedQuotation.id ? { ...q, status } : q)));
  };

  // --- Report handlers ---
  const searchPatient = async () => {
    if (!reportPhone.trim()) return;
    setReportLoading(true);
    setPatient(null);
    setReports([]);
    setShowNewPatient(false);
    const { data } = await supabase.from("patients").select("*").eq("phone_number", reportPhone.trim()).single();
    if (data) {
      setPatient(data as Patient);
      const { data: reps } = await supabase.from("reports").select("*").eq("patient_id", (data as Patient).id).order("upload_date", { ascending: false });
      setReports((reps as Report[]) || []);
    } else {
      setShowNewPatient(true);
      setNewPatientPhone(reportPhone.trim());
    }
    setReportLoading(false);
  };

  const registerPatient = async () => {
    if (!newPatientName.trim() || !newPatientPhone.trim()) return;
    const { data, error } = await supabase.from("patients").insert({ name: newPatientName.trim(), phone_number: newPatientPhone.trim() }).select().single();
    if (error) { toast({ title: "Error registering patient", variant: "destructive" }); return; }
    setPatient(data as Patient);
    setShowNewPatient(false);
    setReports([]);
    toast({ title: "Patient registered" });
  };

  const uploadReport = async () => {
    if (!patient || !testName.trim() || !uploadFile) return;
    setUploading(true);
    const filePath = `${patient.id}/${Date.now()}_${uploadFile.name}`;
    const { error: uploadError } = await supabase.storage.from("reports").upload(filePath, uploadFile);
    if (uploadError) { toast({ title: "Upload failed", variant: "destructive" }); setUploading(false); return; }
    const { data: urlData } = supabase.storage.from("reports").getPublicUrl(filePath);
    const { error: insertError } = await supabase.from("reports").insert({ patient_id: patient.id, test_name: testName.trim(), report_file_url: filePath, status: "ready" });
    if (insertError) { toast({ title: "Failed to save report", variant: "destructive" }); setUploading(false); return; }
    toast({ title: "Report uploaded" });
    setTestName("");
    setUploadFile(null);
    // Refresh
    const { data: reps } = await supabase.from("reports").select("*").eq("patient_id", patient.id).order("upload_date", { ascending: false });
    setReports((reps as Report[]) || []);
    setUploading(false);
  };

  const toggleReportStatus = async (report: Report) => {
    const newStatus = report.status === "ready" ? "processing" : "ready";
    await supabase.from("reports").update({ status: newStatus }).eq("id", report.id);
    setReports((prev) => prev.map((r) => r.id === report.id ? { ...r, status: newStatus } : r));
  };

  const deleteReport = async (report: Report) => {
    if (report.report_file_url) {
      await supabase.storage.from("reports").remove([report.report_file_url]);
    }
    await supabase.from("reports").delete().eq("id", report.id);
    setReports((prev) => prev.filter((r) => r.id !== report.id));
    toast({ title: "Report deleted" });
  };

  const statusColor = (s: string) => {
    if (s === "converted" || s === "ready") return "default";
    if (s === "expired") return "destructive";
    return "secondary";
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Logo />
            <Badge variant="secondary" className="text-xs">Reception</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:block">{user?.email}</span>
            <Button variant="ghost" size="icon" onClick={() => signOut().then(() => navigate("/staff-login"))}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Button variant={activeTab === "quotations" ? "default" : "outline"} onClick={() => setActiveTab("quotations")}>
            <Search className="h-4 w-4 mr-2" /> Quotations
          </Button>
          <Button variant={activeTab === "reports" ? "default" : "outline"} onClick={() => setActiveTab("reports")}>
            <FileText className="h-4 w-4 mr-2" /> Patient Reports
          </Button>
        </div>

        {activeTab === "quotations" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Search */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-lg">Search Quotation</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Customer phone number" value={searchPhone} onChange={(e) => setSearchPhone(e.target.value)} className="pl-10" onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
                    </div>
                    <Button onClick={handleSearch} disabled={loading}>
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                    {quotations.map((q) => (
                      <div key={q.id} onClick={() => selectQuotation(q)} className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedQuotation?.id === q.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"}`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-sm text-primary">{q.quotation_id}</p>
                            <p className="text-sm text-foreground">{q.customer_name}</p>
                            <p className="text-xs text-muted-foreground">{new Date(q.created_at).toLocaleDateString("en-PK")}</p>
                          </div>
                          <div className="text-right">
                            <Badge variant={statusColor(q.status)} className="text-xs capitalize">{q.status}</Badge>
                            <p className="text-sm font-semibold mt-1">PKR {q.total_amount.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detail */}
            <div>
              {selectedQuotation ? (
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{selectedQuotation.quotation_id}</CardTitle>
                      <Badge variant={statusColor(selectedQuotation.status)} className="capitalize">{selectedQuotation.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Customer</p><p className="font-medium">{selectedQuotation.customer_name}</p></div></div>
                      <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Phone</p><p className="font-medium">{selectedQuotation.customer_phone}</p></div></div>
                      <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Date</p><p className="font-medium">{new Date(selectedQuotation.created_at).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</p></div></div>
                      <div><p className="text-xs text-muted-foreground">Sales Person</p><p className="font-medium">{salespersonName}</p></div>
                    </div>
                    <div className="border-t border-border pt-3">
                      <p className="text-sm font-semibold mb-2">Tests</p>
                      <div className="space-y-1">
                        {items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm py-1">
                            <span className="text-foreground">{item.test_name} {item.quantity > 1 && `×${item.quantity}`}</span>
                            <span className="font-medium">PKR {(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between items-center">
                      <span className="font-bold text-foreground">Total</span>
                      <span className="text-xl font-bold text-primary">PKR {selectedQuotation.total_amount.toLocaleString()}</span>
                    </div>
                    {selectedQuotation.status === "pending" && (
                      <div className="flex gap-3 pt-2">
                        <Button className="flex-1" disabled={updating} onClick={() => updateStatus("converted")}><CheckCircle className="h-4 w-4 mr-2" />{updating ? "Updating..." : "Mark Converted"}</Button>
                        <Button variant="destructive" className="flex-1" disabled={updating} onClick={() => updateStatus("expired")}><XCircle className="h-4 w-4 mr-2" />Expired</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card><CardContent className="flex flex-col items-center justify-center py-16"><Search className="h-12 w-12 text-muted-foreground/30 mb-3" /><p className="text-muted-foreground text-sm">Search by phone to view quotations</p></CardContent></Card>
              )}
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Search Patient */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-lg">Search Patient</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Patient phone number" value={reportPhone} onChange={(e) => setReportPhone(e.target.value)} className="pl-10" onKeyDown={(e) => e.key === "Enter" && searchPatient()} />
                    </div>
                    <Button onClick={searchPatient} disabled={reportLoading}>
                      {reportLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Register New Patient */}
                  {showNewPatient && (
                    <div className="p-4 rounded-lg border border-border space-y-3">
                      <p className="text-sm font-semibold text-foreground">Patient not found. Register new:</p>
                      <Input placeholder="Patient name" value={newPatientName} onChange={(e) => setNewPatientName(e.target.value)} />
                      <Input placeholder="Phone number" value={newPatientPhone} onChange={(e) => setNewPatientPhone(e.target.value)} />
                      <Button onClick={registerPatient} className="w-full">Register Patient</Button>
                    </div>
                  )}

                  {/* Patient Info */}
                  {patient && (
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-1">
                      <p className="font-semibold text-foreground">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">{patient.phone_number}</p>
                    </div>
                  )}

                  {/* Upload Report */}
                  {patient && (
                    <div className="p-4 rounded-lg border border-border space-y-3">
                      <p className="text-sm font-semibold text-foreground">Upload Report</p>
                      <Input placeholder="Test name (e.g., CBC, MRI Brain)" value={testName} onChange={(e) => setTestName(e.target.value)} />
                      <Input type="file" accept=".pdf" onChange={(e) => setUploadFile(e.target.files?.[0] || null)} />
                      <Button onClick={uploadReport} disabled={uploading || !testName || !uploadFile} className="w-full">
                        <Upload className="h-4 w-4 mr-2" /> {uploading ? "Uploading..." : "Upload Report"}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Reports List */}
            <div>
              {patient && reports.length > 0 ? (
                <Card>
                  <CardHeader className="pb-3"><CardTitle className="text-lg">Reports for {patient.name}</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    {reports.map((r) => (
                      <div key={r.id} className="p-3 rounded-lg border border-border space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-foreground text-sm">{r.test_name}</p>
                            <p className="text-xs text-muted-foreground">{new Date(r.upload_date).toLocaleDateString("en-PK")}</p>
                          </div>
                          <Badge variant={r.status === "ready" ? "default" : "secondary"} className="text-xs capitalize cursor-pointer" onClick={() => toggleReportStatus(r)}>
                            {r.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="destructive" size="sm" onClick={() => deleteReport(r)}>
                            <Trash2 className="h-3 w-3 mr-1" /> Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ) : patient ? (
                <Card><CardContent className="flex flex-col items-center justify-center py-16"><FileText className="h-12 w-12 text-muted-foreground/30 mb-3" /><p className="text-muted-foreground text-sm">No reports found for this patient</p></CardContent></Card>
              ) : (
                <Card><CardContent className="flex flex-col items-center justify-center py-16"><FileText className="h-12 w-12 text-muted-foreground/30 mb-3" /><p className="text-muted-foreground text-sm">Search by phone to manage patient reports</p></CardContent></Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceptionPanel;
