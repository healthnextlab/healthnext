import { Heart, Ear, PersonStanding, Brain, Baby, Stethoscope, Scissors, ShieldCheck, Clock } from "lucide-react";
import LandingPageLayout from "@/components/LandingPageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const specialties = [
  { title: "Cardiology", icon: <Heart className="h-7 w-7 text-primary" /> },
  { title: "ENT", icon: <Ear className="h-7 w-7 text-primary" /> },
  { title: "Physiotherapy", icon: <PersonStanding className="h-7 w-7 text-primary" /> },
  { title: "Psychiatry", icon: <Brain className="h-7 w-7 text-primary" /> },
  { title: "Gynecology", icon: <Baby className="h-7 w-7 text-primary" /> },
  { title: "Urology", icon: <Stethoscope className="h-7 w-7 text-primary" /> },
  { title: "Minor OT", icon: <Scissors className="h-7 w-7 text-primary" /> },
];

const LandingOPD = () => {
  const navigate = useNavigate();

  return (
    <LandingPageLayout
      headline="Experienced Consultants Available Daily"
      subheadline="Access expert specialist consultations across 7 departments at our Executive Complex, G-8 Markaz, Islamabad facility — integrated with on-site diagnostics."
      ctaLabel="Book Doctor Appointment"
      ctaService="OPD"
      funnelTag="opd"
      trustBadges={[
        { icon: <Stethoscope className="h-4 w-4 text-red-accent" />, label: "7 Specialties" },
        { icon: <ShieldCheck className="h-4 w-4 text-red-accent" />, label: "Experienced Doctors" },
        { icon: <Clock className="h-4 w-4 text-red-accent" />, label: "9 AM – 9 PM" },
      ]}
    >
      {/* Specialties Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">Our Specialist Departments</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {specialties.map((s) => (
              <Card key={s.title} className="border-border hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer" onClick={() => navigate(`/opd/appointment?specialty=${encodeURIComponent(s.title)}`)}>
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">{s.icon}</div>
                  <h3 className="font-bold text-foreground">{s.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integrated Advantage */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
          <h2 className="text-2xl font-extrabold text-foreground">One Visit. Complete Care.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Unlike standalone clinics, Health Next integrates specialist OPDs with an on-site accredited laboratory and advanced imaging center. Your doctor can order tests, review results, and adjust treatment — all within a single visit.
          </p>
          <Button size="lg" onClick={() => navigate("/opd/appointment")} className="bg-primary text-primary-foreground font-bold px-10">
            Book Your Specialist Now
          </Button>
        </div>
      </section>
    </LandingPageLayout>
  );
};

export default LandingOPD;
