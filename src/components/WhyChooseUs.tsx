import { Target, ShieldCheck, Clock, Zap, Stethoscope, Layers } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const features = [
  { icon: Target, title: "Precision Diagnostics", description: "Accurate results powered by advanced equipment" },
  { icon: ShieldCheck, title: "Accredited Laboratory", description: "NEQAPP-participating quality standards" },
  { icon: Clock, title: "24/7 Imaging", description: "Round-the-clock radiology services" },
  { icon: Zap, title: "Fast Reporting", description: "Same-day results for routine tests" },
  { icon: Stethoscope, title: "Experienced Consultants", description: "Board-certified specialist physicians" },
  { icon: Layers, title: "Integrated Specialist Care", description: "Lab, imaging & OPD under one roof" },
];

const WhyChooseUs = () => {
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-36 bg-soft-grey">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">Why Choose Us</p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            The Health Next Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="text-center space-y-4 p-8 bg-card rounded-[14px] border border-border/60 shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] hover:scale-[1.03] hover:border-secondary/15"
              style={{ transitionDelay: visible ? `${i * 80}ms` : '0ms' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/8 border border-secondary/10 flex items-center justify-center mx-auto transition-all duration-300 hover:bg-secondary/15 hover:scale-110">
                <feature.icon className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground tracking-tight">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
