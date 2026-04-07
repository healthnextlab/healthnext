import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Calendar, CheckCircle, ArrowLeft, Phone, User, Clock, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { specialties } from "@/data/opd-data";
import { useToast } from "@/hooks/use-toast";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  clinic_days: string | null;
  timings: string | null;
  consultation_fee: number | null;
}

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
];

const OPDAppointment = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  // Pre-filled params from URL
  const preSpecialty = searchParams.get("specialty") || "";
  const preDoctorId = searchParams.get("doctorId") || "";
  const preDoctorName = searchParams.get("doctor") || "";
  const hasDoctorPreFill = !!(preSpecialty && preDoctorId);

  // Determine starting step: skip specialty+doctor selection if pre-filled
  const startStep = hasDoctorPreFill ? 3 : 1;

  const [step, setStep] = useState(startStep);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [appointmentId, setAppointmentId] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const [specialty, setSpecialty] = useState(preSpecialty);
  const [doctorId, setDoctorId] = useState(preDoctorId);
  const [doctorName, setDoctorName] = useState(preDoctorName);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    supabase.from("doctors").select("id, name, specialty, clinic_days, timings, consultation_fee").eq("is_active", true).then(({ data }) => {
      if (data) {
        setDoctors(data);
        if (preDoctorId) {
          const match = data.find((d) => d.id === preDoctorId);
          if (match) setSelectedDoctor(match);
        }
      }
    });
  }, []);

  const filteredDoctors = specialty ? doctors.filter((d) => d.specialty === specialty) : doctors;

  const totalSteps = hasDoctorPreFill ? 3 : 5;
  const currentDisplayStep = hasDoctorPreFill ? step - 2 : step;

  const handleSubmit = async () => {
    if (!name || !phone || !specialty || !date || !time) {
      toast({ title: "Missing fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.from("appointments").insert({
      patient_name: name,
      patient_phone: phone,
      specialty,
      doctor_id: doctorId || null,
      preferred_date: format(date, "yyyy-MM-dd"),
      preferred_time: time,
    }).select("id").single();

    if (error) {
      toast({ title: "Error", description: "Could not book appointment. Please try again.", variant: "destructive" });
      setSubmitting(false);
      return;
    }

    setAppointmentId(data.id.slice(0, 8).toUpperCase());
    setStep(6);
    setSubmitting(false);
  };

  const whatsappMessage = `Hi, I just booked an appointment at Health Next Clinics.\n\nAppointment ID: ${appointmentId}\nName: ${name}\nPhone: ${phone}\nSpecialty: ${specialty}\nDoctor: ${doctorName || "Any available"}\nDate: ${date ? format(date, "PPP") : ""}\nTime: ${time}`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Online Booking</p>
            <h1 className="text-4xl font-black text-foreground">Book Appointment</h1>
            <p className="text-muted-foreground">Schedule your consultation in just a few steps.</p>
          </div>

          {/* Doctor Info Card — shown when pre-filled */}
          {hasDoctorPreFill && selectedDoctor && step < 6 && (
            <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-foreground">{selectedDoctor.name}</p>
                <p className="text-sm text-muted-foreground">{selectedDoctor.specialty}{selectedDoctor.clinic_days ? ` · ${selectedDoctor.clinic_days}` : ""}</p>
              </div>
              {selectedDoctor.consultation_fee && (
                <Badge variant="secondary" className="text-xs">
                  PKR {Math.round(selectedDoctor.consultation_fee * 0.9).toLocaleString()} (10% off)
                </Badge>
              )}
            </div>
          )}

          {/* Progress */}
          {step < 6 && (
            <div className="flex items-center justify-center gap-2 mb-10">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div key={i} className={`h-2 rounded-full transition-all ${i + 1 === currentDisplayStep ? "w-10 bg-primary" : i + 1 < currentDisplayStep ? "w-6 bg-primary/50" : "w-6 bg-border"}`} />
              ))}
            </div>
          )}

          <Card className="border-border shadow-lg">
            <CardContent className="p-8">
              {/* Step 1: Specialty (skipped if pre-filled) */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground">Select Specialty</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {specialties.map((s) => (
                      <button
                        key={s.slug}
                        onClick={() => { setSpecialty(s.title); setStep(2); }}
                        className={`p-4 rounded-xl border text-left transition-all ${specialty === s.title ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                      >
                        <span className="font-semibold text-foreground text-sm">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Doctor (skipped if pre-filled) */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground">Select Doctor</h2>
                  <div className="space-y-3">
                    <button
                      onClick={() => { setDoctorId(""); setDoctorName(""); setStep(3); }}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${!doctorId ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                    >
                      <span className="font-semibold text-foreground text-sm">Any Available Doctor</span>
                      <p className="text-xs text-muted-foreground">First available specialist</p>
                    </button>
                    {filteredDoctors.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => { setDoctorId(d.id); setDoctorName(d.name); setStep(3); }}
                        className={`w-full p-4 rounded-xl border text-left transition-all ${doctorId === d.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                      >
                        <span className="font-semibold text-foreground text-sm">{d.name}</span>
                        {d.clinic_days && <p className="text-xs text-muted-foreground">{d.clinic_days} | {d.timings}</p>}
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Button>
                </div>
              )}

              {/* Step 3: Date */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground">Select Date</h2>
                  <div className="flex justify-center">
                    <CalendarComponent
                      mode="single"
                      selected={date}
                      onSelect={(d) => { if (d) { setDate(d); setStep(4); } }}
                      disabled={(d) => d < new Date() || d.getDay() === 0}
                      className="rounded-xl border border-border pointer-events-auto"
                    />
                  </div>
                  {!hasDoctorPreFill && (
                    <Button variant="ghost" onClick={() => setStep(2)}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Button>
                  )}
                </div>
              )}

              {/* Step 4: Time */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground">Select Time</h2>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        onClick={() => { setTime(t); setStep(5); }}
                        className={`py-3 px-2 rounded-lg border text-sm font-medium transition-all ${time === t ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary/30"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" onClick={() => setStep(3)}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Button>
                </div>
              )}

              {/* Step 5: Details + Summary (combined) */}
              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground">Your Details & Confirm</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0310 9732222" />
                    </div>
                  </div>
                  {/* Summary */}
                  <div className="p-4 rounded-xl bg-secondary/50 space-y-2">
                    <p className="text-sm font-semibold text-foreground">Booking Summary</p>
                    <p className="text-xs text-muted-foreground">Specialty: {specialty}</p>
                    <p className="text-xs text-muted-foreground">Doctor: {doctorName || "Any available"}</p>
                    <p className="text-xs text-muted-foreground">Date: {date ? format(date, "PPP") : ""}</p>
                    <p className="text-xs text-muted-foreground">Time: {time}</p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="ghost" onClick={() => setStep(4)}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Button>
                    <Button onClick={handleSubmit} disabled={submitting || !name || !phone} className="flex-1 bg-primary text-primary-foreground font-bold py-6">
                      {submitting ? "Booking..." : "Confirm Appointment"}
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 6: Confirmation */}
              {step === 6 && (
                <div className="text-center space-y-6 py-8">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-black text-foreground">Appointment Booked!</h2>
                  <p className="text-muted-foreground">Your appointment has been confirmed.</p>
                  <div className="p-4 rounded-xl bg-secondary/50 space-y-2 max-w-sm mx-auto text-left">
                    <p className="text-sm"><span className="font-semibold text-foreground">ID:</span> <span className="text-muted-foreground">{appointmentId}</span></p>
                    <p className="text-sm"><span className="font-semibold text-foreground">Specialty:</span> <span className="text-muted-foreground">{specialty}</span></p>
                    <p className="text-sm"><span className="font-semibold text-foreground">Doctor:</span> <span className="text-muted-foreground">{doctorName || "Any available"}</span></p>
                    <p className="text-sm"><span className="font-semibold text-foreground">Date:</span> <span className="text-muted-foreground">{date ? format(date, "PPP") : ""}</span></p>
                    <p className="text-sm"><span className="font-semibold text-foreground">Time:</span> <span className="text-muted-foreground">{time}</span></p>
                  </div>
                  <a
                    href={`https://wa.me/923109732222?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold px-10 py-6 rounded-xl mt-4">
                      <Phone className="h-5 w-5 mr-2" /> Confirm via WhatsApp
                    </Button>
                  </a>
                  <div>
                    <a href="/opd" className="text-sm text-primary font-semibold hover:underline">← Back to Home</a>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OPDAppointment;
