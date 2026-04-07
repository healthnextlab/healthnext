import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ArrowLeft, Download, FileText, Loader2, Phone, Shield, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Logo from "@/components/Logo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Report {
  id: string;
  test_name: string;
  status: string;
  upload_date: string;
  download_url: string | null;
}

interface PatientInfo {
  name: string;
  phone_number: string;
}

const ViewReport = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [patient, setPatient] = useState<PatientInfo | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [countdown, setCountdown] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleSendOtp = useCallback(async () => {
    const trimmed = phone.trim();
    if (trimmed.length < 5) {
      toast({ title: "Invalid phone number", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-otp", {
        body: { phone_number: trimmed },
      });
      if (error || !data?.success) {
        toast({
          title: data?.error || "Failed to send OTP",
          variant: "destructive",
        });
        return;
      }
      // DEV: show OTP in toast for testing
      if (data.otp_code) {
        toast({
          title: "OTP for testing",
          description: `Your OTP code is: ${data.otp_code}`,
          duration: 15000,
        });
      }
      setStep(2);
      setCountdown(60);
    } catch {
      toast({ title: "Network error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [phone, toast]);

  const handleVerifyOtp = useCallback(async () => {
    if (otp.length !== 6) {
      toast({ title: "Enter the complete 6-digit code", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("verify-otp", {
        body: { phone_number: phone.trim(), code: otp },
      });
      if (error || !data?.success) {
        toast({
          title: data?.error || "Verification failed",
          variant: "destructive",
        });
        return;
      }
      setPatient(data.patient);
      setReports(data.reports || []);
      setStep(3);
    } catch {
      toast({ title: "Network error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [otp, phone, toast]);

  const handleResend = useCallback(async () => {
    if (countdown > 0) return;
    setOtp("");
    await handleSendOtp();
  }, [countdown, handleSendOtp]);

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <Card className="w-full max-w-md shadow-lg border-border/50">
          <CardHeader className="text-center space-y-4 pb-2">
            <div className="flex justify-center">
              <Logo />
            </div>
            {step !== 3 && (
              <>
                <CardTitle className="text-2xl text-foreground">Access Your Lab Report</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {step === 1
                    ? "Enter your registered phone number to view reports"
                    : "Enter the 6-digit code sent to your phone"}
                </CardDescription>
              </>
            )}
          </CardHeader>

          <CardContent className="space-y-6 pt-4">
            {/* STEP 1: Phone Entry */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="0310 9732222"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10 h-12 text-base"
                      onKeyDown={(e) => e.key === "Enter" && handleSendOtp()}
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSendOtp}
                  disabled={loading || phone.trim().length < 5}
                  className="w-full h-12 text-base font-semibold"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send OTP"}
                </Button>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Your data is secure and encrypted</span>
                </div>
              </div>
            )}

            {/* STEP 2: OTP Verification */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <Button
                  onClick={handleVerifyOtp}
                  disabled={loading || otp.length !== 6}
                  className="w-full h-12 text-base font-semibold"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify"}
                </Button>
                <div className="flex items-center justify-between text-sm">
                  <button
                    onClick={() => { setStep(1); setOtp(""); }}
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleResend}
                    disabled={countdown > 0}
                    className={`transition-colors ${countdown > 0 ? "text-muted-foreground/50 cursor-not-allowed" : "text-primary hover:text-primary/80"}`}
                  >
                    {countdown > 0 ? `Resend in ${countdown}s` : "Resend OTP"}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Report List */}
            {step === 3 && patient && (
              <div className="space-y-5">
                <div className="text-center space-y-1">
                  <CardTitle className="text-xl text-foreground">{patient.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{patient.phone_number}</p>
                </div>

                {reports.length === 0 ? (
                  <div className="text-center py-8 space-y-3">
                    <AlertCircle className="h-12 w-12 text-muted-foreground/40 mx-auto" />
                    <p className="text-muted-foreground">No reports found.</p>
                    <p className="text-xs text-muted-foreground/60">
                      Please contact support at{" "}
                      <a href="tel:+92518498888" className="text-primary hover:underline">
                        (051) 8498888
                      </a>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {reports.map((report) => (
                      <div
                        key={report.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-border bg-background"
                      >
                        <div className="flex items-start gap-3">
                          <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-sm text-foreground">{report.test_name}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(report.upload_date).toLocaleDateString("en-PK", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={report.status === "ready" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {report.status === "ready" ? "Ready" : "Processing"}
                          </Badge>
                          {report.status === "ready" && report.download_url && (
                            <a
                              href={report.download_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center h-8 w-8 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                              <Download className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <Button
                  variant="outline"
                  onClick={() => {
                    setStep(1);
                    setPhone("");
                    setOtp("");
                    setPatient(null);
                    setReports([]);
                  }}
                  className="w-full"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" /> Check another number
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default ViewReport;
