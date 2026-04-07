import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Search, Plus, Minus, ShoppingCart, LogOut, Loader2, Check, FileText } from "lucide-react";
import Logo from "@/components/Logo";

interface TestItem {
  id: string;
  code: string;
  test_name: string;
  department: string;
  price: number;
}

interface CartItem extends TestItem {
  quantity: number;
}

const SalesDashboard = () => {
  const { user, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [tests, setTests] = useState<TestItem[]>([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [quotationResult, setQuotationResult] = useState<{ quotation_id: string; total_amount: number } | null>(null);
  const [selectedDept, setSelectedDept] = useState<string>("all");

  useEffect(() => {
    if (!hasRole("sales") && !hasRole("admin")) {
      navigate("/portal");
      return;
    }
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("test_pricing")
      .select("id, code, test_name, department, price")
      .eq("is_active", true)
      .order("department")
      .order("test_name");
    setTests((data as TestItem[]) || []);
    setLoading(false);
  };

  const departments = useMemo(() => {
    const deps = [...new Set(tests.map((t) => t.department))];
    return deps.sort();
  }, [tests]);

  const filteredTests = useMemo(() => {
    let result = tests;
    if (selectedDept !== "all") result = result.filter((t) => t.department === selectedDept);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) => t.test_name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q)
      );
    }
    return result;
  }, [tests, search, selectedDept]);

  const addToCart = (test: TestItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === test.id);
      if (existing) return prev.map((c) => (c.id === test.id ? { ...c, quantity: c.quantity + 1 } : c));
      return [...prev, { ...test, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  const handleSubmit = async () => {
    if (!customerName.trim() || !customerPhone.trim() || cart.length === 0) {
      toast({ title: "Please fill all fields and add tests", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke("create-quotation", {
      body: {
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        items: cart.map((c) => ({
          test_pricing_id: c.id,
          test_name: c.test_name,
          price: c.price,
          quantity: c.quantity,
        })),
      },
    });
    setSubmitting(false);

    if (error || !data?.success) {
      toast({ title: data?.error || "Failed to create quotation", variant: "destructive" });
      return;
    }

    setQuotationResult({ quotation_id: data.quotation_id, total_amount: data.total_amount });
    toast({ title: "Quotation created!", description: `ID: ${data.quotation_id}` });
  };

  const resetForm = () => {
    setCart([]);
    setCustomerName("");
    setCustomerPhone("");
    setQuotationResult(null);
  };

  if (quotationResult) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
        <Card className="w-full max-w-md shadow-lg text-center">
          <CardContent className="pt-8 pb-8 space-y-6">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Quotation Created</h2>
              <p className="text-muted-foreground text-sm mt-1">Share this ID with the customer</p>
            </div>
            <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
              <p className="text-xs text-muted-foreground mb-1">Quotation ID</p>
              <p className="text-2xl font-bold text-primary tracking-wider">{quotationResult.quotation_id}</p>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Customer: <strong className="text-foreground">{customerName}</strong></p>
              <p>Phone: <strong className="text-foreground">{customerPhone}</strong></p>
              <p>Total: <strong className="text-foreground">PKR {quotationResult.total_amount.toLocaleString()}</strong></p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  navigator.clipboard.writeText(quotationResult.quotation_id);
                  toast({ title: "Copied!" });
                }}
              >
                Copy ID
              </Button>
              <Button className="flex-1" onClick={resetForm}>
                New Quotation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Logo />
            <Badge variant="secondary" className="text-xs">Sales</Badge>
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
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Test List */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5" /> Test Catalog
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search tests..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="all">All Departments</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {loading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="max-h-[60vh] overflow-y-auto space-y-1">
                    {filteredTests.map((test) => {
                      const inCart = cart.find((c) => c.id === test.id);
                      return (
                        <div
                          key={test.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{test.test_name}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{test.code}</span>
                              <span>•</span>
                              <span>{test.department}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className="text-sm font-semibold text-foreground">
                              PKR {test.price.toLocaleString()}
                            </span>
                            {inCart ? (
                              <Badge variant="default" className="text-xs">
                                ✓ Added ({inCart.quantity})
                              </Badge>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => addToCart(test)}
                                className="h-8"
                              >
                                <Plus className="h-3 w-3 mr-1" /> Add
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    {filteredTests.length === 0 && (
                      <p className="text-center py-8 text-muted-foreground text-sm">No tests found</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Cart / Quotation Panel */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" /> Quotation
                  {cart.length > 0 && (
                    <Badge variant="secondary" className="ml-auto">{cart.length} tests</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Customer Details */}
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Customer Name</Label>
                    <Input
                      placeholder="Patient name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="h-9"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Phone Number</Label>
                    <Input
                      placeholder="0310 9732222"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="h-9"
                    />
                  </div>
                </div>

                {/* Cart Items */}
                {cart.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground py-4">
                    Add tests from the catalog
                  </p>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-2 rounded bg-muted/50 text-sm">
                        <div className="flex-1 min-w-0 mr-2">
                          <p className="font-medium truncate text-foreground">{item.test_name}</p>
                          <p className="text-xs text-muted-foreground">PKR {item.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-5 text-center text-xs font-medium">{item.quantity}</span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Total */}
                {cart.length > 0 && (
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-foreground">Total</span>
                      <span className="text-lg font-bold text-primary">PKR {total.toLocaleString()}</span>
                    </div>
                    <Button
                      className="w-full font-semibold"
                      disabled={submitting || !customerName.trim() || !customerPhone.trim()}
                      onClick={handleSubmit}
                    >
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Generate Quotation"}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesDashboard;
