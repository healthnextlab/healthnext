import { Microscope, Scan, MonitorDot, Waves, Bone, HeartPulse, Stethoscope, ArrowRight } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";

const services = [
  {
  icon: Microscope,
  name: "Chemical Pathology",
  description:
      "Comprehensive laboratory diagnostics including hematology, histopathology, molecular biology, and clinical chemistry services under one department.",
    href: "/services/pathology",
  },
  {
    icon: Scan,
    name: "Radiology",
    description:
      "Advanced MRI, CT, ultrasound, and imaging support for accurate diagnosis and preventive screening.",
    href: "/services/radiology",
  },
  {
    icon: MonitorDot,
    name: "CT Scan",
    description:
      "Rapid cross-sectional imaging with advanced dose optimization and precision diagnostics.",
    href: "/services/radiology",
  },
  {
    icon: Waves,
    name: "Ultrasound",
    description:
      "Advanced Color Doppler ultrasound for obstetric, vascular, and soft tissue evaluation.",
    href: "/services/radiology",
  },
  {
    icon: Bone,
    name: "X-Ray",
    description:
      "Digital CR system with minimal radiation and instant digital processing.",
    href: "/services/radiology",
  },
  {
    icon: HeartPulse,
    name: "Diagnostic Cardiology Services",
    description:
      "ECG, ECHO, ETT, calcium scoring, and preventive cardiac evaluation.",
    href: "/services/cardiac",
  },
  {
    icon: Stethoscope,
    name: "Specialist OPD",
    description:
      "Expert consultants in cardiology, ENT, gynecology, urology, neurology, and general medicine.",
    href: "/services/opd",
  },
];

const ServicesSection = () => {
  const { openBooking } = useBooking();
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-36 bg-gradient-to-br from-secondary via-primary to-secondary relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 40%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 40%)' }} />

      <div ref={ref} className={`container mx-auto px-4 relative z-10 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm font-semibold text-red-accent tracking-[0.15em] uppercase mb-4">Our Core Services</p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Comprehensive Diagnostic & Clinical Services
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.name}
              className="group bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
              style={{ transitionDelay: visible ? `${i * 60}ms` : '0ms' }}
            >
              <div className="space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:shadow-[0_0_20px_hsl(var(--accent)/0.3)] group-hover:scale-110 transition-all duration-300">
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">{service.name}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{service.description}</p>
              </div>
              <a href={service.href}>
                <Button variant="outline" className="w-full mt-6 bg-transparent border-white/15 text-white hover:bg-white/10 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:border-white/30">
                  Explore Service <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
