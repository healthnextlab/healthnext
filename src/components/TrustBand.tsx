import { ShieldCheck, Scan, Stethoscope, Clock, Award } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const badges = [
  { icon: ShieldCheck, label: "Accredited Laboratory" },
  { icon: Scan, label: "Advanced Imaging Technology" },
  { icon: Stethoscope, label: "Experienced Specialists" },
  { icon: Clock, label: "24/7 Availability" },
  { icon: Award, label: "Regulatory Approved Facility" },
];

const TrustBand = () => {
  const { ref, visible } = useReveal();

  return (
    <section className="py-16 md:py-20 bg-background border-b border-border/50">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="flex flex-wrap justify-center gap-8 md:gap-14">
          {badges.map((badge, i) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-3 text-center group cursor-default"
              style={{ transitionDelay: visible ? `${i * 100}ms` : '0ms' }}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-soft-grey border border-border/50 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-secondary/8 group-hover:border-secondary/20">
                <badge.icon className="h-8 w-8 md:h-9 md:w-9 text-secondary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="text-sm md:text-base font-semibold text-foreground/80 tracking-tight">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBand;
