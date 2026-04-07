import { FlaskConical, Home, Clock, ShieldCheck, Award, CheckCircle } from "lucide-react";
import LandingPageLayout from "@/components/LandingPageLayout";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  { title: "NEQAPP Accredited", description: "National quality standards ensure every result is reliable and accurate.", icon: <Award className="h-8 w-8 text-primary" /> },
  { title: "Same-Day Reporting", description: "Get most routine test results on the same day — no unnecessary waiting.", icon: <Clock className="h-8 w-8 text-primary" /> },
  { title: "Home Sampling", description: "Can't visit? We collect samples at your doorstep across Islamabad.", icon: <Home className="h-8 w-8 text-primary" /> },
];

const tests = [
  "Complete Blood Count (CBC)", "Lipid Profile", "Liver Function Tests",
  "Thyroid Profile (T3, T4, TSH)", "HbA1c", "Kidney Function Tests",
  "Fasting Blood Sugar", "Urine Analysis", "Hormonal Assays",
  "Tumor Markers", "Culture & Sensitivity", "Molecular Biology / PCR",
];

const LandingLab = () => (
  <LandingPageLayout
    headline="Accurate & Fast Lab Testing with Accredited Standards"
    subheadline="NEQAPP-participating pathology lab with same-day reporting, home sampling, and 5 specialized departments."
    ctaLabel="Book Lab Test"
    ctaService="Lab"
    funnelTag="lab"
    trustBadges={[
      { icon: <ShieldCheck className="h-4 w-4 text-red-accent" />, label: "NEQAPP Accredited" },
      { icon: <Clock className="h-4 w-4 text-red-accent" />, label: "Same-Day Results" },
      { icon: <Home className="h-4 w-4 text-red-accent" />, label: "Home Sampling" },
    ]}
  >
    {/* Highlights */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">Why Our Lab Stands Out</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {highlights.map((h) => (
            <Card key={h.title} className="border-border hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">{h.icon}</div>
                <h3 className="text-lg font-bold text-foreground">{h.title}</h3>
                <p className="text-sm text-muted-foreground">{h.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Tests grid */}
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl font-extrabold text-foreground text-center mb-8">Tests We Offer</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {tests.map((t) => (
            <div key={t} className="flex items-center gap-2 bg-card rounded-lg border border-border px-4 py-3">
              <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
              <span className="text-sm text-foreground">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </LandingPageLayout>
);

export default LandingLab;
