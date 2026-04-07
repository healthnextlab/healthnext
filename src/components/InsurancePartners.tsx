import { ArrowRight, Shield } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import pakQatarLogo from "@/assets/pak-qatar-takaful.jpg";
import unitedLogo from "@/assets/united-insurance.png";

const partners = [
  {
    name: "Pak-Qatar Family Takaful",
    logo: pakQatarLogo,
    tagline: "Shariah-compliant health coverage with cashless OPD, lab tests & imaging benefits.",
  },
  {
    name: "United Insurance Company of Pakistan",
    logo: unitedLogo,
    tagline: "Comprehensive health insurance with panel coverage, corporate plans & seamless claims.",
  },
];

const InsurancePartners = () => {
  const { ref, visible } = useReveal();

  return (
    <section className="py-24 md:py-32 bg-background">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? "visible" : ""}`}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">
            Trusted Coverage
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            Our Insurance Partners
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We've partnered with leading insurers so you can access world-class diagnostics with minimal out-of-pocket cost.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {partners.map((p) => (
            <div
              key={p.name}
              className="group bg-card border border-border/60 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-2xl bg-muted/50 border border-border/40 flex items-center justify-center mb-6 overflow-hidden">
                <img src={p.logo} alt={p.name} className="w-20 h-20 object-contain" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">{p.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{p.tagline}</p>
              <a
                href="/insurance-partners"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors"
              >
                Learn More <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="/insurance-partners"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <Shield className="h-4 w-4" /> View all partnership details
          </a>
        </div>
      </div>
    </section>
  );
};

export default InsurancePartners;
