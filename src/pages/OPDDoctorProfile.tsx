import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Phone, ArrowLeft, CheckCircle, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

interface Doctor {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialty: string;
  experience_years: number;
  bio: string | null;
  consultation_fee: number | null;
  clinic_days: string | null;
  timings: string | null;
}

const OPDDoctorProfile = () => {
  const { slug } = useParams<{ slug: string }>();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const bookDoctor = () => {
    if (!doctor) return;
    navigate(`/opd/appointment?specialty=${encodeURIComponent(doctor.specialty)}&doctorId=${doctor.id}&doctor=${encodeURIComponent(doctor.name)}`);
  };

  useEffect(() => {
    supabase.from("doctors").select("*").eq("slug", slug || "").single().then(({ data }) => {
      setDoctor(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-40 text-center">
        <div className="animate-pulse text-muted-foreground">Loading doctor profile...</div>
      </div>
      <Footer />
    </div>
  );

  if (!doctor) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-40 text-center">
        <h1 className="text-3xl font-bold text-foreground">Doctor not found</h1>
        <a href="/opd/doctors" className="text-primary font-semibold mt-4 inline-block">← Back to Doctors</a>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* 10% Discount Strip */}
        <div className="bg-primary text-primary-foreground py-3 text-center">
          <p className="text-sm font-bold flex items-center justify-center gap-2">
            <Percent className="h-4 w-4" />
            Book Online & Get 10% OFF — No Waiting Time — Priority Consultation
          </p>
        </div>

        {/* Header */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/50">
          <div className="container mx-auto px-4 max-w-4xl">
            <a href="/opd/doctors" className="inline-flex items-center text-sm font-medium text-primary mb-8 hover:underline">
              <ArrowLeft className="h-4 w-4 mr-1" /> All Doctors
            </a>
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="w-40 h-40 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0 relative">
                <span className="text-5xl font-black text-primary">{doctor.name.split(" ").slice(-1)[0][0]}</span>
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full">
                  10% OFF
                </span>
              </div>
              <div className="space-y-3 text-center md:text-left flex-1">
                <h1 className="text-4xl font-black text-foreground">{doctor.name}</h1>
                <p className="text-lg text-muted-foreground">{doctor.qualification}</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-1.5 rounded-full">{doctor.specialty}</span>
                  <span className="text-sm font-medium text-muted-foreground bg-secondary px-4 py-1.5 rounded-full">{doctor.experience_years}+ Years Experience</span>
                </div>
                {/* Quick book button in header */}
                <div className="pt-2">
                  <Button
                    size="lg"
                    onClick={bookDoctor}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-6 text-base rounded-xl shadow-lg"
                  >
                    <Calendar className="h-5 w-5 mr-2" /> Book Appointment — Save 10%
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        {doctor.bio && (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl font-black text-foreground mb-6">About {doctor.name}</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{doctor.bio}</p>
            </div>
          </section>
        )}

        {/* Consultation Details */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-black text-foreground mb-8">Consultation Details</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {doctor.clinic_days && (
                <Card className="border-border">
                  <CardContent className="p-6 space-y-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    <h4 className="font-bold text-foreground">Clinic Days</h4>
                    <p className="text-sm text-muted-foreground">{doctor.clinic_days}</p>
                  </CardContent>
                </Card>
              )}
              {doctor.timings && (
                <Card className="border-border">
                  <CardContent className="p-6 space-y-2">
                    <Clock className="h-6 w-6 text-primary" />
                    <h4 className="font-bold text-foreground">Timings</h4>
                    <p className="text-sm text-muted-foreground">{doctor.timings}</p>
                  </CardContent>
                </Card>
              )}
              {doctor.consultation_fee && (
                <Card className="border-border">
                  <CardContent className="p-6 space-y-2">
                    <MapPin className="h-6 w-6 text-primary" />
                    <h4 className="font-bold text-foreground">Consultation Fee</h4>
                    <p className="text-sm text-muted-foreground line-through">Rs. {doctor.consultation_fee.toLocaleString()}</p>
                    <p className="text-lg font-bold text-primary">Rs. {Math.round(doctor.consultation_fee * 0.9).toLocaleString()} <span className="text-xs font-normal">(Online)</span></p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Online Booking Benefits */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-black text-foreground mb-8">Why Book Online?</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: Percent, title: "10% Discount", desc: "Save on consultation fee when you book through our online system." },
                { icon: Clock, title: "No Waiting Time", desc: "Priority consultation — skip the queue and get seen on time." },
                { icon: Phone, title: "WhatsApp Confirmation", desc: "Instant booking confirmation sent to your WhatsApp." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl bg-primary/5 border border-primary/10">
                  <div className="bg-primary/10 p-2.5 rounded-lg flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Book CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Percent className="h-4 w-4" /> 10% Discount on Online Bookings
            </div>
            <h2 className="text-3xl font-black">Book Appointment with {doctor.name}</h2>
            <p className="text-primary-foreground/70">Schedule a consultation today. Get 10% off, priority consultation, and WhatsApp confirmation.</p>
            <Button
              size="lg"
              onClick={bookDoctor}
              className="bg-background text-foreground hover:bg-background/90 font-bold px-12 py-7 text-lg rounded-xl shadow-lg mt-4"
            >
              <Calendar className="h-5 w-5 mr-2" /> Book Now & Save 10%
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OPDDoctorProfile;
