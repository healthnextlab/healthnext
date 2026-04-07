import { Microscope, FlaskConical, Droplets, Bug, Dna, TestTube, ShieldCheck, Award } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import ServiceGrid from "@/components/ServiceGrid";
import FAQSection from "@/components/FAQSection";

const departments = [
  { icon: <Dna className="h-6 w-6 text-secondary" />, title: "Molecular Biology", description: "PCR-based testing, genetic markers, and molecular diagnostics for precise disease detection." },
  { icon: <Droplets className="h-6 w-6 text-secondary" />, title: "Hematology", description: "Complete blood counts, coagulation profiles, and blood disorder diagnostics." },
  { icon: <FlaskConical className="h-6 w-6 text-secondary" />,title: "Chemical Pathology",description:"Comprehensive metabolic panels, liver and kidney function tests, lipid profiles, hormonal assays, tumor markers, and specialized clinical chemistry services.",},
  { icon: <Microscope className="h-6 w-6 text-secondary" />, title: "Histopathology", description: "Tissue biopsy analysis and surgical pathology for accurate diagnosis." },
  { icon: <Bug className="h-6 w-6 text-secondary" />, title: "Microbiology", description: "Culture and sensitivity testing, infection identification, and antimicrobial guidance." },

];

const faqs = [
  { question: "Do I need to fast before lab tests?", answer: "For certain tests like fasting blood glucose and lipid profile, 8-12 hours of fasting is recommended. Our team will guide you when booking." },
  { question: "How quickly will I get my results?", answer: "Most routine preventive and diagnostic lab tests are reported the same day. Specialized tests like histopathology may take 3-5 working days." },
  { question: "Is home sampling available?", answer: "Yes, we offer home sample collection across Islamabad. You can request this when booking your test." },
  { question: "Are your labs accredited?", answer: "We participate in NEQAPP (National External Quality Assessment Pilot Program) and are accredited by the Islamabad Health Regulatory Authority." },
  { question: "Can I get my reports online?", answer: "Yes, digital reports can be shared via WhatsApp or email upon request." },
];

const PathologyPage = () => {
  return (
    <ServicePageLayout
      badge="Pathology"
      title="Chemical Pathology & Advanced Preventive Diagnostics"
      subtitle="From routine blood work to molecular biology — accurate, fast, and reliable lab testing with NEQAPP-participating quality standards."
      ctaLabel="Book Lab Test"
      ctaService="Lab"
    >
      <ServiceGrid
        title="Our Pathology Departments"
        subtitle="Comprehensive Lab Services"
        items={departments}
        columns={3}
      />

      {/* Accreditation Banner */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-6 md:px-8">
          <div className="bg-gradient-to-br from-primary via-primary to-secondary rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 shadow-lg">
            {/* Icons */}
            <div className="flex md:flex-col gap-4 flex-shrink-0">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                <ShieldCheck className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                <Award className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
            </div>
            {/* Text */}
            <div className="space-y-3">
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Quality You Can Trust
              </h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-2xl">
                Our laboratory participates in NEQAPP and is accredited by the Islamabad Health Regulatory Authority, ensuring every result meets national quality benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-6 md:px-8 text-center">
          <p className="text-sm text-muted-foreground mb-5 font-medium">Explore our other services</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Advanced Radiology & Preventive Imaging", href: "/services/radiology" },
              { label: "Diagnostic Cardiology Services", href: "/services/cardiac" },
              { label: "OPD Specialists", href: "/services/opd" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-6 py-2.5 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-secondary/40 hover:shadow-md transition-all duration-300"
              >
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

export default PathologyPage;