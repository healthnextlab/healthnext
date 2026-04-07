import { HeartPulse, Activity, Waves, Scan, ShieldCheck } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import ServiceGrid from "@/components/ServiceGrid";
import FAQSection from "@/components/FAQSection";

const services = [
  { icon: <Activity className="h-6 w-6 text-primary" />, title: "ECG (Electrocardiogram)", description: "Quick, non-invasive recording of the heart's electrical activity to detect arrhythmias, ischemia, and other cardiac conditions." },
  { icon: <Waves className="h-6 w-6 text-primary" />, title: "ECHO (Echocardiography)", description: "Ultrasound imaging of the heart to assess structure, valve function, and pumping efficiency in real time." },
  { icon: <HeartPulse className="h-6 w-6 text-primary" />, title: "ETT (Exercise Tolerance Test)", description: "Stress testing on a treadmill to evaluate cardiac performance under exertion and detect exercise-induced ischemia." },
  { icon: <Scan className="h-6 w-6 text-primary" />, title: "Calcium Scoring", description: "CT-based measurement of coronary artery calcium to assess cardiovascular risk before symptoms appear." },
];

const faqs = [
  { question: "Who should get a cardiac evaluation?", answer: "Anyone over 40, those with a family history of heart disease, diabetes, hypertension, or smokers should consider regular cardiac screening." },
  { question: "Is the ETT test safe?", answer: "Yes, the test is conducted under medical supervision with continuous monitoring. It is stopped immediately if any concerning signs appear." },
  { question: "How long does an ECHO take?", answer: "A standard echocardiogram takes approximately 20-30 minutes and is completely painless and non-invasive." },
  { question: "What does a calcium score indicate?", answer: "A calcium score quantifies the amount of calcified plaque in your coronary arteries. A higher score indicates a greater risk of future cardiac events." },
  { question: "Do I need a referral?", answer: "While you can book directly for screening, we recommend consulting with a physician for appropriate test selection based on your risk profile." },
];

const CardiacPage = () => {
  return (
    <ServicePageLayout
      badge="Diagnostic Cardiology Services"
      title="Diagnostic Cardiology Services & Preventive Heart Screening"
      subtitle="ECG, ECHO, ETT, calcium scoring, and preventive cardiac risk assessment under one roof with specialist cardiology support."
      ctaLabel="Book Heart Screening"
      ctaService="Cardiac"
    >
      <ServiceGrid
        title="Cardiac Diagnostic Services"
        subtitle="Heart Health"
        items={services}
        columns={2}
      />

      {/* Preventive message */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-10 flex items-start gap-6 text-white shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Preventive Care Is Our Agenda</h3>
              <p className="text-white/90 mt-2 leading-relaxed">
                Heart disease remains the leading cause of mortality worldwide. Early detection through routine cardiac screening can identify risks before they become life-threatening. Our comprehensive cardiac package combines ECG, ECHO, ETT, and calcium scoring for a complete picture of your heart health.
              </p>
            </div>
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
              { label: "Advanced Radiology & Preventive Imaging", href: "/services/radiology" },
              { label: "Diagnostic Cardiology Services", href: "/services/cardiac" },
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

export default CardiacPage;
