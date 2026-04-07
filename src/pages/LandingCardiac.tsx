import { HeartPulse, Activity, Waves, Scan, ShieldCheck, CheckCircle } from "lucide-react";
import LandingPageLayout from "@/components/LandingPageLayout";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { title: "ECG", description: "Quick, non-invasive recording of heart's electrical activity.", icon: <Activity className="h-8 w-8 text-primary" /> },
  { title: "ECHO", description: "Real-time ultrasound imaging of heart structure and function.", icon: <Waves className="h-8 w-8 text-primary" /> },
  { title: "ETT", description: "Treadmill stress test to evaluate cardiac performance under exertion.", icon: <HeartPulse className="h-8 w-8 text-primary" /> },
  { title: "Calcium Scoring", description: "CT-based coronary artery risk assessment before symptoms appear.", icon: <Scan className="h-8 w-8 text-primary" /> },
];

const whoShouldScreen = [
  "Age 40+ with no prior cardiac check",
  "Family history of heart disease",
  "Diabetes or hypertension patients",
  "Current or former smokers",
  "Sedentary lifestyle or high stress",
  "Chest pain or shortness of breath",
];

const LandingCardiac = () => (
  <LandingPageLayout
    headline="Complete Cardiac Evaluation Under One Roof"
    subheadline="ECG, ECHO, ETT & Calcium Scoring — comprehensive heart screening with expert cardiologists at Health Next."
    ctaLabel="Book Cardiac Screening"
    ctaService="Cardiac"
    funnelTag="cardiac"
    trustBadges={[
      { icon: <HeartPulse className="h-4 w-4 text-red-accent" />, label: "Expert Cardiologists" },
      { icon: <ShieldCheck className="h-4 w-4 text-red-accent" />, label: "Full Evaluation" },
      { icon: <Activity className="h-4 w-4 text-red-accent" />, label: "Preventive Care" },
    ]}
  >
    {/* Services */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">Our Cardiac Screening Package</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {services.map((s) => (
            <Card key={s.title} className="border-border hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">{s.icon}</div>
                <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground">{s.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Who should screen */}
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-2xl font-extrabold text-foreground text-center mb-8">Who Should Get Screened?</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {whoShouldScreen.map((w) => (
            <div key={w} className="flex items-center gap-3 bg-card rounded-xl border border-border p-4">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{w}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </LandingPageLayout>
);

export default LandingCardiac;
