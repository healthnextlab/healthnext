import { Heart, Ear, Baby, Stethoscope, Brain, PersonStanding, Scissors, CheckCircle, MapPin, Phone, Clock, Calendar, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { specialties, whyChooseItems } from "@/data/opd-data";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import opdHero from "@/assets/opd-hero.jpg";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="h-8 w-8" />,
  Ear: <Ear className="h-8 w-8" />,
  Baby: <Baby className="h-8 w-8" />,
  Stethoscope: <Stethoscope className="h-8 w-8" />,
  Brain: <Brain className="h-8 w-8" />,
  PersonStanding: <PersonStanding className="h-8 w-8" />,
  Scissors: <Scissors className="h-8 w-8" />,
};

interface Doctor {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialty: string;
  experience_years: number;
  consultation_fee: number | null;
}

const OPDHome = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    supabase.from("doctors").select("id, name, slug, qualification, specialty, experience_years, consultation_fee").eq("is_active", true).then(({ data }) => {
      if (data) setDoctors(data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={opdHero} alt="Modern specialist clinic" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
          </div>
          <div className="relative z-10 container mx-auto px-4 py-20">
            <div className="max-w-2xl space-y-8">
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-primary">Health Next Specialist Clinics</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-foreground leading-[0.95] tracking-tight">
                Experienced Specialists.
                <br />
                <span className="text-primary">Personalized Care.</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Comprehensive Outpatient Services with Integrated Diagnostic Support — 7 specialties, one convenient location at Executive Complex, G-8 Markaz, Islamabad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/opd/appointment">
                  <Button size="lg" className="bg-primary text-primary-foreground font-bold px-10 py-7 text-lg rounded-xl shadow-lg">
                    <Calendar className="h-5 w-5 mr-2" /> Book Appointment
                  </Button>
                </a>
                <a href="/opd/doctors">
                  <Button size="lg" variant="outline" className="font-bold px-10 py-7 text-lg rounded-xl border-2">
                    View Specialists <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-3">
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Our Departments</p>
              <h2 className="text-4xl md:text-5xl font-black text-foreground">Specialist Departments</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {specialties.map((s) => (
                <a key={s.slug} href={`/opd/specialties/${s.slug}`}>
                  <Card className="border-border hover:shadow-xl hover:border-primary/30 transition-all h-full group cursor-pointer">
                    <CardContent className="p-8 text-center space-y-4">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {iconMap[s.icon]}
                      </div>
                      <h3 className="font-bold text-lg text-foreground">{s.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.shortDesc}</p>
                      <span className="inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                        Explore <ArrowRight className="h-4 w-4 ml-1" />
                      </span>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-3">
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Why Health Next</p>
              <h2 className="text-4xl font-black text-foreground">Why Choose Our Clinics</h2>
            </div>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
              {whyChooseItems.map((item) => (
                <div key={item.title} className="text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Doctors */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-3">
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Our Team</p>
              <h2 className="text-4xl font-black text-foreground">Featured Specialists</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {doctors.slice(0, 4).map((doc) => (
                <a key={doc.id} href={`/opd/doctors/${doc.slug}`}>
                  <Card className="border-border hover:shadow-xl transition-all cursor-pointer group overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-3xl font-black text-primary">{doc.name.split(" ").slice(-1)[0][0]}</span>
                      </div>
                    </div>
                    <CardContent className="p-5 space-y-2">
                      <h3 className="font-bold text-foreground">{doc.name}</h3>
                      <p className="text-xs text-muted-foreground">{doc.qualification}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{doc.specialty}</span>
                        <span className="text-xs text-muted-foreground">{doc.experience_years}+ yrs</span>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
            <div className="text-center mt-10">
              <a href="/opd/doctors">
                <Button variant="outline" size="lg" className="font-semibold">
                  View All Specialists <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Quick Appointment CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-8">
            <h2 className="text-4xl font-black">Book Your Appointment Today</h2>
            <p className="text-primary-foreground/70 text-lg">
              Schedule a consultation with any of our specialist doctors. Online booking available with WhatsApp confirmation.
            </p>
            <a href="/opd/appointment">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-bold px-12 py-7 text-lg rounded-xl shadow-lg mt-4">
                <Calendar className="h-5 w-5 mr-2" /> Book Now
              </Button>
            </a>
          </div>
        </section>

        {/* Location */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
              <div className="space-y-8">
                <div className="space-y-3">
                  <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Visit Us</p>
                  <h2 className="text-4xl font-black text-foreground">Location & Contact</h2>
                </div>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Address</h4>
                      <p className="text-sm text-muted-foreground">Lower Ground Unit 1 & 2, Executive Complex, G-8 Markaz, Islamabad</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Clinic Hours</h4>
                      <p className="text-sm text-muted-foreground">Monday – Saturday: 9:00 AM – 9:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Contact</h4>
                      <p className="text-sm text-muted-foreground">(051) 8498888 | 0310 9732222</p>
                      <a href="https://wa.me/923109732222" target="_blank" className="text-sm font-semibold text-primary hover:underline">Chat on WhatsApp →</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.7!2d73.04!3d33.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQyJzAwLjAiTiA3M8KwMDInMjQuMCJF!5e0!3m2!1sen!2s!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Health Next Location"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OPDHome;
