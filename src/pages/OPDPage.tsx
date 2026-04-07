import { Heart, Ear, PersonStanding, Brain, Baby, Stethoscope, Scissors } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";
import ServiceGrid from "@/components/ServiceGrid";
import FAQSection from "@/components/FAQSection";

const specialties = [
  { icon: <Heart className="h-6 w-6 text-primary" />, title: "Cardiology", description: "Expert cardiologists for heart conditions, hypertension management, and preventive cardiac care." },
  { icon: <Ear className="h-6 w-6 text-primary" />, title: "ENT", description: "Ear, nose, and throat specialists for hearing issues, sinusitis, throat infections, and more." },
  { icon: <PersonStanding className="h-6 w-6 text-primary" />, title: "Physiotherapy", description: "Rehabilitation services for musculoskeletal conditions, post-surgical recovery, and chronic pain management." },
  { icon: <Brain className="h-6 w-6 text-primary" />, title: "Psychiatry", description: "Mental health consultations for anxiety, depression, sleep disorders, and behavioral health." },
  { icon: <Baby className="h-6 w-6 text-primary" />, title: "Gynecology", description: "Women's health services including prenatal care, fertility consultations, and routine gynecological exams." },
  { icon: <Stethoscope className="h-6 w-6 text-primary" />, title: "Urology", description: "Specialist care for urinary tract conditions, kidney issues, and men's health concerns." },
  { icon: <Scissors className="h-6 w-6 text-primary" />, title: "Minor OT", description: "Outpatient minor surgical procedures performed safely in our fully-equipped minor operation theatre." },
];

const faqs = [
  { question: "Do I need a prior appointment?", answer: "While walk-ins are accepted, we strongly recommend booking an appointment to minimize wait times and ensure your preferred specialist is available." },
  { question: "What should I bring to my appointment?", answer: "Please bring your CNIC, any previous medical records, current medications list, and any recent lab or imaging reports." },
  { question: "Are the specialists available daily?", answer: "Most specialists are available 6 days a week. Specific schedules can be confirmed when booking. Call us for real-time availability." },
  { question: "Can I get lab tests and a specialist consultation on the same visit?", answer: "Absolutely! Our integrated facility allows you to complete lab work, imaging, and specialist consultations all in one visit." },
  { question: "What are the OPD hours?", answer: "Our OPD operates from 9 AM to 9 PM, Monday through Saturday. Emergency imaging is available 24/7." },
];

const OPDPage = () => {
  return (
    <ServicePageLayout
      badge="OPD Specialists"
      title="Experienced Consultants Across Multiple Specialties"
      subtitle="From cardiology to gynecology — access expert specialist consultations daily at our Executive Complex, G-8 Markaz, Islamabad facility."
      ctaLabel="Book Doctor Appointment"
      ctaService="OPD"
    >
      <ServiceGrid
        title="Our Specialist Departments"
        subtitle="OPD Specialties"
        items={specialties}
        columns={4}
      />

      {/* Integrated advantage */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-4">
          <h3 className="text-2xl font-bold text-foreground">One Visit. Complete Care.</h3>
          <p className="text-muted-foreground leading-relaxed">
            Unlike standalone clinics, Health Next integrates specialist OPDs with an on-site accredited laboratory and advanced imaging center. Your doctor can order tests, review results, and adjust treatment — all within a single visit.
          </p>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-10 bg-soft-grey">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-4">Explore our other services</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Pathology Lab", href: "/services/pathology" },
              { label: "Radiology (MRI / CT)", href: "/services/radiology" },
              { label: "Cardiac Evaluation", href: "/services/cardiac" },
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

export default OPDPage;
