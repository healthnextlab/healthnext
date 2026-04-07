import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Loader2, TrendingUp, FileText, CheckCircle, Users, ClipboardList } from "lucide-react";
import Logo from "@/components/Logo";

interface SalesStats {
  salesperson_id: string;
  salesperson_name: string;
  total_quotations: number;
  converted: number;
  total_revenue: number;
}

const AdminDashboard = () => {
  const { user, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [totalQuotations, setTotalQuotations] = useState(0);
  const [totalConverted, setTotalConverted] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [salesStats, setSalesStats] = useState<SalesStats[]>([]);

  useEffect(() => {
    if (!hasRole("admin")) {
      navigate("/portal");
      return;
    }
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    // Get all quotations
    const { data: quotations } = await supabase
      .from("quotations")
      .select("id, salesperson_id, total_amount, status");

    if (quotations) {
      setTotalQuotations(quotations.length);
      const converted = quotations.filter((q: any) => q.status === "converted");
      setTotalConverted(converted.length);
      setTotalRevenue(converted.reduce((s: number, q: any) => s + q.total_amount, 0));

      // Group by salesperson
      const grouped: Record<string, { total: number; converted: number; revenue: number }> = {};
      quotations.forEach((q: any) => {
        if (!grouped[q.salesperson_id]) grouped[q.salesperson_id] = { total: 0, converted: 0, revenue: 0 };
        grouped[q.salesperson_id].total++;
        if (q.status === "converted") {
          grouped[q.salesperson_id].converted++;
          grouped[q.salesperson_id].revenue += q.total_amount;
        }
      });

      // Get names
      const ids = Object.keys(grouped);
      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, full_name")
        .in("user_id", ids);

      const stats: SalesStats[] = ids.map((id) => ({
        salesperson_id: id,
        salesperson_name: (profiles as any[])?.find((p) => p.user_id === id)?.full_name || "Unknown",
        total_quotations: grouped[id].total,
        converted: grouped[id].converted,
        total_revenue: grouped[id].revenue,
      }));

      setSalesStats(stats.sort((a, b) => b.total_revenue - a.total_revenue));
    }
    setLoading(false);
  };

  const conversionRate = totalQuotations > 0 ? Math.round((totalConverted / totalQuotations) * 100) : 0;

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
        {/* Quick Actions */}
        <div className="flex gap-3 flex-wrap">
          <Button onClick={() => navigate("/portal/admin/reports")} variant="outline">
            <ClipboardList className="h-4 w-4 mr-2" /> Manage Reports
          </Button>
          <Button onClick={() => navigate("/portal/admin/test-pricing")} variant="outline">
            <FileText className="h-4 w-4 mr-2" /> Test Pricing
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{totalQuotations}</p>
                      <p className="text-xs text-muted-foreground">Total Quotations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{totalConverted}</p>
                      <p className="text-xs text-muted-foreground">Converted</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{conversionRate}%</p>
                      <p className="text-xs text-muted-foreground">Conversion Rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">PKR {(totalRevenue / 1000).toFixed(0)}K</p>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sales Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sales Performance</CardTitle>
              </CardHeader>
              <CardContent>
                {salesStats.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground text-sm">No data yet</p>
                ) : (
                  <div className="space-y-3">
                    {salesStats.map((s) => (
                      <div key={s.salesperson_id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <div>
                          <p className="font-medium text-foreground">{s.salesperson_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {s.total_quotations} quotations • {s.converted} converted
                            {s.total_quotations > 0 && ` (${Math.round((s.converted / s.total_quotations) * 100)}%)`}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">PKR {s.total_revenue.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Revenue</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
