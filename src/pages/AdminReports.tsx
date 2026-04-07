import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  LogOut, Loader2, Search, Upload, UserPlus, FileText, Phone,
  User, Trash2, ArrowLeft, CheckCircle, Clock
} from "lucide-react";
import Logo from "@/components/Logo";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";

interface Patient {
  id: string;
  name: string;
  phone_number: string;
  created_at: string;
}

interface Report {
  id: string;
  test_name: string;
  status: string;
  report_file_url: string | null;
  upload_date: string;
}

const AdminReports = () => {
  const { user, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // States
  const [searchPhone, setSearchPhone] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [reportsLoading, setReportsLoading] = useState(false);

  // New patient form
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [savingPatient, setSavingPatient] = useState(false);

  // Upload report
  const [showUpload, setShowUpload] = useState(false);
  const [testName, setTestName] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!hasRole("admin")) {
      navigate("/portal");
    }
  }, []);

  const searchPatients = async () => {
    if (!searchPhone.trim()) return;
    setLoading(true);
    setSelectedPatient(null);
    setReports([]);
    const { data } = await supabase
      .from("patients")
      .select("*")
      .ilike("phone_number", `%${searchPhone.trim()}%`)
      .order("created_at", { ascending: false })
      .limit(20);
    setPatients((data as Patient[]) || []);
    setLoading(false);
    if (!data || data.length === 0) {
      toast({ title: "No patients found" });
    }
  };

  const selectPatient = async (patient: Patient) => {
    setSelectedPatient(patient);
    setReportsLoading(true);
    const { data } = await supabase
      .from("reports")
      .select("id, test_name, status, report_file_url, upload_date")
      .eq("patient_id", patient.id)
      .order("upload_date", { ascending: false });
    setReports((data as Report[]) || []);
    setReportsLoading(false);
  };

  const handleCreatePatient = async () => {
    if (!newName.trim() || !newPhone.trim()) {
      toast({ title: "Fill all fields", variant: "destructive" });
      return;
    }
    setSavingPatient(true);
    const { data, error } = await supabase
      .from("patients")
      .insert({ name: newName.trim(), phone_number: newPhone.trim() })
      .select()
      .single();
    setSavingPatient(false);
    if (error) {
      toast({
        title: error.message.includes("duplicate")
          ? "Phone number already registered"
          : "Failed to create patient",
        variant: "destructive",
      });
      return;
    }
    toast({ title: "Patient registered!" });
    setShowNewPatient(false);
    setNewName("");
    setNewPhone("");
    setPatients((prev) => [data as Patient, ...prev]);
    selectPatient(data as Patient);
  };

  const handleUploadReport = async () => {
    if (!selectedPatient || !testName.trim()) {
      toast({ title: "Enter test name", variant: "destructive" });
      return;
    }
    setUploading(true);

    let fileUrl: string | null = null;

    if (pdfFile) {
      const filePath = `${selectedPatient.id}/${Date.now()}_${pdfFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from("reports")
        .upload(filePath, pdfFile, { contentType: "application/pdf" });

      if (uploadError) {
        toast({ title: "File upload failed", description: uploadError.message, variant: "destructive" });
        setUploading(false);
        return;
      }
      fileUrl = filePath;
    }

    const { data, error } = await supabase
      .from("reports")
      .insert({
        patient_id: selectedPatient.id,
        test_name: testName.trim(),
        report_file_url: fileUrl,
        status: pdfFile ? "ready" : "processing",
      })
      .select()
      .single();

    setUploading(false);
    if (error) {
      toast({ title: "Failed to create report", variant: "destructive" });
      return;
    }
    toast({ title: "Report added!" });
    setShowUpload(false);
    setTestName("");
    setPdfFile(null);
    setReports((prev) => [data as Report, ...prev]);
  };

  const toggleReportStatus = async (report: Report) => {
    const newStatus = report.status === "ready" ? "processing" : "ready";
    const { error } = await supabase
      .from("reports")
      .update({ status: newStatus })
      .eq("id", report.id);
    if (error) {
      toast({ title: "Failed to update", variant: "destructive" });
      return;
    }
    setReports((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, status: newStatus } : r))
    );
  };

  const deleteReport = async (reportId: string) => {
    const report = reports.find((r) => r.id === reportId);
    if (report?.report_file_url) {
      await supabase.storage.from("reports").remove([report.report_file_url]);
    }
    const { error } = await supabase.from("reports").delete().eq("id", reportId);
    if (error) {
      toast({ title: "Failed to delete", variant: "destructive" });
      return;
    }
    setReports((prev) => prev.filter((r) => r.id !== reportId));
    toast({ title: "Report deleted" });
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Logo />
            <Badge variant="secondary" className="text-xs">Report Management</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/portal/admin")}>
              <ArrowLeft className="h-4 w-4 mr-1" /> Dashboard
            </Button>
            <Button variant="ghost" size="icon" onClick={() => signOut().then(() => navigate("/staff-login"))}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Patient Search & Registration */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Patients</CardTitle>
                  <Dialog open={showNewPatient} onOpenChange={setShowNewPatient}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <UserPlus className="h-4 w-4 mr-1" /> Register
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Register New Patient</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-2">
                        <div className="space-y-1.5">
                          <Label>Patient Name</Label>
                          <Input
                            placeholder="Full name"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label>Phone Number</Label>
                          <Input
                            placeholder="+923001234567"
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value)}
                          />
                        </div>
                        <Button
                          className="w-full"
                          disabled={savingPatient}
                          onClick={handleCreatePatient}
                        >
                          {savingPatient ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Register Patient"
                          )}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by phone number"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                      className="pl-10"
                      onKeyDown={(e) => e.key === "Enter" && searchPatients()}
                    />
                  </div>
                  <Button onClick={searchPatients} disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </Button>
                </div>

                <div className="space-y-2 max-h-[55vh] overflow-y-auto">
                  {patients.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => selectPatient(p)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedPatient?.id === p.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-foreground">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.phone_number}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Reports for selected patient */}
          <div>
            {selectedPatient ? (
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{selectedPatient.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{selectedPatient.phone_number}</p>
                    </div>
                    <Dialog open={showUpload} onOpenChange={setShowUpload}>
                      <DialogTrigger asChild>
                        <Button size="sm">
                          <Upload className="h-4 w-4 mr-1" /> Add Report
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Upload Report</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 pt-2">
                          <div className="space-y-1.5">
                            <Label>Test Name</Label>
                            <Input
                              placeholder="e.g. CBC, MRI Brain"
                              value={testName}
                              onChange={(e) => setTestName(e.target.value)}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label>PDF Report (optional)</Label>
                            <Input
                              type="file"
                              accept=".pdf"
                              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                            />
                            <p className="text-xs text-muted-foreground">
                              Leave empty to mark as "Processing". Upload later.
                            </p>
                          </div>
                          <Button
                            className="w-full"
                            disabled={uploading}
                            onClick={handleUploadReport}
                          >
                            {uploading ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              "Save Report"
                            )}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {reportsLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  ) : reports.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground text-sm">
                      No reports yet. Click "Add Report" to upload.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {reports.map((report) => (
                        <div
                          key={report.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-border"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="h-4 w-4 text-primary" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-sm text-foreground truncate">
                                {report.test_name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(report.upload_date).toLocaleDateString("en-PK", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge
                              variant={report.status === "ready" ? "default" : "secondary"}
                              className="text-xs cursor-pointer"
                              onClick={() => toggleReportStatus(report)}
                            >
                              {report.status === "ready" ? (
                                <><CheckCircle className="h-3 w-3 mr-1" />Ready</>
                              ) : (
                                <><Clock className="h-3 w-3 mr-1" />Processing</>
                              )}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={() => deleteReport(report.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <Search className="h-12 w-12 text-muted-foreground/30 mb-3" />
                  <p className="text-muted-foreground text-sm">
                    Search and select a patient to manage reports
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
