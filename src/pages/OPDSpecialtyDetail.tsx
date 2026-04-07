import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Heart, Ear, Baby, Stethoscope, Brain, PersonStanding, Scissors, CheckCircle, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSpecialtyBySlug } from "@/data/opd-data";
import { supabase } from "@/integrations/supabase/client";

interface Doctor {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialty: string;
  experience_years: number;
  consultation_fee: number | null;
  clinic_days: string | null;
  timings: string | null;
}

const OPDSpecialtyDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const specialty = getSpecialtyBySlug(slug || "");
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    if (!specialty) return;
    supabase.from("doctors").select("*").eq("specialty", specialty.title).eq("is_active", true).then(({ data }) => {
      if (data) setDoctors(data);
    });
  }, [specialty]);

  if (!specialty) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-40 text-center">
        <h1 className="text-3xl font-bold text-foreground">Specialty not found</h1>
        <a href="/opd/specialties" className="text-primary font-semibold mt-4 inline-block">← Back to Specialties</a>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-secondary/50">
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Specialist Care</p>
            <h1 className="text-5xl md:text-6xl font-black text-foreground">{specialty.title} Specialists in Islamabad</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{specialty.heroSubheadline}</p>
            <a href={`/opd/appointment?specialty=${encodeURIComponent(specialty.title)}`}>
              <Button size="lg" className="bg-primary text-primary-foreground font-bold px-10 py-7 text-lg rounded-xl shadow-lg mt-4">
                <Calendar className="h-5 w-5 mr-2" /> Book {specialty.title} Appointment
              </Button>
            </a>
          </div>
        </section>

        {/* Conditions */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-foreground mb-10">Conditions We Treat</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {specialty.conditions.map((c) => (
                <div key={c} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-foreground mb-10">Services Offered</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {specialty.services.map((s) => (
                <div key={s} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Doctors */}
        {doctors.length > 0 && (
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-3xl font-black text-foreground mb-10">Doctors in {specialty.title}</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {doctors.map((doc) => (
                  <a key={doc.id} href={`/opd/doctors/${doc.slug}`}>
                    <Card className="border-border hover:shadow-xl transition-all cursor-pointer group overflow-hidden">
                      <div className="h-32 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-2xl font-black text-primary">{doc.name.split(" ").slice(-1)[0][0]}</span>
                        </div>
                      </div>
                      <CardContent className="p-5 space-y-2">
                        <h3 className="font-bold text-foreground">{doc.name}</h3>
                        <p className="text-xs text-muted-foreground">{doc.qualification}</p>
                        <p className="text-xs text-muted-foreground">{doc.experience_years}+ years experience</p>
                        {doc.clinic_days && <p className="text-xs text-muted-foreground">{doc.clinic_days}</p>}
                        <span className="inline-flex items-center text-sm font-semibold text-primary mt-2">
                          View Profile <ArrowRight className="h-4 w-4 ml-1" />
                        </span>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Educational */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
            <h2 className="text-3xl font-black text-foreground">{specialty.educationalTitle}</h2>
            <p className="text-muted-foreground leading-relaxed">{specialty.educationalText}</p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
            <h2 className="text-4xl font-black">Book Your {specialty.title} Consultation Today</h2>
            <p className="text-primary-foreground/70">Schedule an appointment with our {specialty.title.toLowerCase()} specialists. Same-day diagnostics available.</p>
            <a href={`/opd/appointment?specialty=${encodeURIComponent(specialty.title)}`}>
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-bold px-12 py-7 text-lg rounded-xl shadow-lg mt-4">
                <Calendar className="h-5 w-5 mr-2" /> Book Now
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OPDSpecialtyDetail;
