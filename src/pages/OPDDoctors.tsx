import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Percent, Clock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useBooking } from "@/contexts/BookingContext";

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

const OPDDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const { openBooking } = useBooking();

  useEffect(() => {
    let cancelled = false;
    
    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/rest/v1/doctors?select=*&is_active=eq.true&order=name.asc`;
        const res = await fetch(url, {
          headers: {
            'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
        });
        
        if (cancelled) return;
        
        if (!res.ok) {
          console.error("Error fetching doctors:", res.status, res.statusText);
          setLoading(false);
          return;
        }
        
        const data = await res.json();
        if (!cancelled && Array.isArray(data)) {
          setDoctors(data);
        }
      } catch (err) {
        if (!cancelled) console.error("Fetch doctors failed:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    
    fetchDoctors();
    return () => { cancelled = true; };
  }, []);

  // Get unique specialties from actual doctor data
  const uniqueSpecialties = [...new Set(doctors.map((d) => d.specialty))].sort();

  const filtered = doctors.filter((d) => {
    const matchesFilter = filter === "All" || d.specialty === filter;
    const matchesSearch = search === "" || d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 text-center space-y-4">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Our Team</p>
            <h1 className="text-4xl md:text-5xl font-black text-foreground">Our Specialist Doctors</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Meet our team of 90+ experienced consultants across 25+ specialties.</p>
          </div>
        </section>

        {/* 10% Discount Banner */}
        <section className="bg-primary text-primary-foreground py-6">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary-foreground/20 p-3 rounded-full">
                  <Percent className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Book Online & Get 10% OFF</h3>
                  <p className="text-primary-foreground/80 text-sm">No waiting time • Priority consultation • Instant WhatsApp confirmation</p>
                </div>
              </div>
              <Button
                size="lg"
                onClick={() => openBooking("OPD")}
                className="bg-background text-foreground hover:bg-background/90 font-bold px-8 py-6 text-base rounded-xl shadow-lg"
              >
                <Calendar className="h-5 w-5 mr-2" /> Book Now & Save 10%
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Search */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by doctor name or specialty..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {["All", ...uniqueSpecialties].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${filter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"}`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Count */}
            <p className="text-center text-sm text-muted-foreground mb-8">
              {loading ? "Loading doctors..." : `Showing ${filtered.length} doctor${filtered.length !== 1 ? "s" : ""}`}
            </p>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {filtered.map((doc) => (
                <Card key={doc.id} className="border-border hover:shadow-xl transition-all group overflow-hidden h-full flex flex-col">
                  <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-2xl font-black text-primary">{doc.name.split(" ").slice(-1)[0][0]}</span>
                    </div>
                    {/* Online discount badge */}
                    <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full">
                      10% OFF Online
                    </span>
                  </div>
                  <CardContent className="p-5 space-y-2 flex-1 flex flex-col">
                    <a href={`/opd/doctors/${doc.slug}`} className="hover:text-primary transition-colors">
                      <h3 className="text-base font-bold text-foreground">{doc.name}</h3>
                    </a>
                    <p className="text-xs text-muted-foreground line-clamp-1">{doc.qualification}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">{doc.specialty}</span>
                      <span className="text-xs text-muted-foreground">{doc.experience_years}+ yrs</span>
                    </div>
                    {doc.clinic_days && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {doc.clinic_days}
                      </p>
                    )}
                    {doc.timings && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {doc.timings}
                      </p>
                    )}
                    {doc.consultation_fee && (
                      <p className="text-sm font-semibold text-foreground">
                        Fee: Rs. {doc.consultation_fee.toLocaleString()}
                      </p>
                    )}

                    {/* Spacer */}
                    <div className="flex-1" />

                    {/* Booking Button */}
                    <div className="pt-3 space-y-2">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          openBooking("OPD");
                        }}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm"
                      >
                        <Calendar className="h-4 w-4 mr-1" /> Book Appointment
                      </Button>
                      <a href={`/opd/doctors/${doc.slug}`} className="block">
                        <Button variant="outline" size="sm" className="w-full text-sm">
                          View Profile <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Percent className="h-4 w-4" /> 10% Discount on Online Bookings
            </div>
            <h2 className="text-3xl font-black">Book Your Appointment Online</h2>
            <p className="text-primary-foreground/70">Skip the wait. Get priority consultation with 10% discount when you book online. Instant WhatsApp confirmation included.</p>
            <Button
              size="lg"
              onClick={() => openBooking("OPD")}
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

export default OPDDoctors;
