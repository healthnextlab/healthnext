import { Scan, MonitorDot, ShieldCheck, Activity, CheckCircle } from "lucide-react";
import LandingPageLayout from "@/components/LandingPageLayout";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { title: "0.3T Open MRI", description: "No claustrophobia — open design for maximum patient comfort during imaging.", icon: <Scan className="h-8 w-8 text-primary" /> },
  { title: "64-Slice CT Scanner", description: "High-speed, high-resolution cross-sectional imaging for accurate diagnostics.", icon: <MonitorDot className="h-8 w-8 text-primary" /> },
];

const benefits = [
  "Patient-friendly open MRI design",
  "Rapid 64-slice CT — scans in minutes",
  "24/7 emergency imaging availability",
  "Expert board-certified radiologists",
  "Same-day report turnaround",
  "Dose-optimized for minimal radiation",
];

const LandingMriCt = () => (
  <LandingPageLayout
    headline="Open MRI & 64-Slice CT Scan in Islamabad"
    subheadline="State-of-the-art imaging at Health Next — patient comfort meets diagnostic precision. Available 24/7."
    ctaLabel="Book Imaging Now"
    ctaService="Imaging"
    funnelTag="mri-ct"
    trustBadges={[
      { icon: <ShieldCheck className="h-4 w-4 text-red-accent" />, label: "IHRA Accredited" },
      { icon: <Activity className="h-4 w-4 text-red-accent" />, label: "24/7 Available" },
      { icon: <Scan className="h-4 w-4 text-red-accent" />, label: "Open MRI" },
    ]}
  >
    {/* Equipment Cards */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">World-Class Imaging Equipment</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((f) => (
            <Card key={f.title} className="border-border hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">{f.icon}</div>
                <h3 className="text-xl font-bold text-foreground">{f.title}</h3>
                <p className="text-muted-foreground">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-2xl font-extrabold text-foreground text-center mb-8">Why Choose Health Next for Imaging?</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {benefits.map((b) => (
            <div key={b} className="flex items-center gap-3 bg-card rounded-xl border border-border p-4">
              <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </LandingPageLayout>
);

export default LandingMriCt;
