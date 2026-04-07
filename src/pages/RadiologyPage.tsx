import { Scan, MonitorDot, Bone, Waves, Zap, Eye } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import ServiceGrid from "@/components/ServiceGrid";
import FAQSection from "@/components/FAQSection";

const modalities = [
  {
    icon: <Scan className="h-6 w-6 text-primary" />,
    title: "Advanced MRI Imaging",
    description:
      "Comprehensive musculoskeletal, neurological, spine, and abdominal MRI diagnostics with specialist radiology reporting.",
  },
  {
    icon: <MonitorDot className="h-6 w-6 text-primary" />,
    title: "High-Resolution CT Diagnostics",
    description:
      "Rapid cross-sectional imaging for trauma, oncology, vascular, neuro, and body diagnostics with dose optimization.",
  },
  {
    icon: <Bone className="h-6 w-6 text-primary" />,
    title: "Digital X-Ray Imaging",
    description:
      "Clear skeletal, chest, and preventive diagnostic imaging with rapid digital reporting.",
  },
  {
    icon: <Waves className="h-6 w-6 text-primary" />,
    title: "Advanced Ultrasound & Doppler",
    description:
      "Real-time abdominal, vascular, obstetric, and soft tissue imaging with specialist evaluation.",
  },
];

const equipmentHighlights = [
  { icon: <Zap className="h-6 w-6 text-primary" />, title: "24/7 Availability", description: "Round-the-clock imaging services for emergencies and urgent diagnostic needs." },
  { icon: <Eye className="h-6 w-6 text-primary" />, title: "Expert Radiologists", description: "Board-certified radiologists providing accurate interpretations with rapid turnaround." },
];

const faqs = [
  { question: "Is the Open MRI suitable for claustrophobic patients?", answer: "Yes! Our advanced MRI services are designed for patient comfort and precise neurological, musculoskeletal, and body imaging." },
  { question: "How long does a CT scan take?", answer: "Most CT scans are completed within 10–15 minutes using high-speed modern imaging protocols." },
  { question: "Do I need a referral for imaging?", answer: "While walk-ins are welcome for X-ray and ultrasound, MRI and CT scans typically require a physician's referral for clinical appropriateness." },
  { question: "When will I receive my radiology report?", answer: "Most reports are ready within 2-4 hours. Urgent or emergency studies are prioritized and reported within 1 hour." },
  { question: "Is the CT scan safe?", answer: "Our 64-slice CT uses dose optimization protocols to minimize radiation while maintaining diagnostic quality. The benefit of accurate diagnosis far outweighs the minimal risk." },
];

const RadiologyPage = () => {
  return (
    <ServicePageLayout
      badge="Radiology"
      title="Advanced Radiology & Preventive Imaging"
      subtitle="Comprehensive radiology services for preventive screening, neurological imaging, body diagnostics, and specialist-supported reporting available 24/7."
      ctaLabel="Book Imaging"
      ctaService="Imaging"
    >
      <ServiceGrid
        title="Our Imaging Modalities"
        subtitle="Radiology Services"
        items={modalities}
        columns={2}
      />

      {/* Equipment Highlights */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {equipmentHighlights.map((h) => (
              <div key={h.title} className="flex items-start gap-4 bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{h.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{h.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-10 bg-soft-grey">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-4">Explore our other services</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Pathology Lab", href: "/services/pathology" },
              { label: "Diagnostic Cardiology Services", href: "/services/cardiac" },
              { label: "OPD Specialists", href: "/services/opd" },
            ].map((l) => (
              <a key={l.label} href={l.href} className="px-5 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-primary/30 hover:shadow transition-all">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </ServicePageLayout>
  );
};

export default RadiologyPage;
