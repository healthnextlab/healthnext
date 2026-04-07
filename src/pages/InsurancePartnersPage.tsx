import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import { Shield, CheckCircle, ArrowRight, Phone, MessageCircle } from "lucide-react";
import pakQatarLogo from "@/assets/pak-qatar-takaful.jpg";
import unitedLogo from "@/assets/united-insurance.png";
import { useReveal } from "@/hooks/useReveal";

const partners = [
  {
    name: "Pak-Qatar Family Takaful",
    logo: pakQatarLogo,
    description:
      "Pak-Qatar Family Takaful is Pakistan's leading Shariah-compliant life and health Takaful provider. Through our partnership, Takaful members can access a wide range of diagnostic and OPD services at HealthNext with cashless convenience.",
    benefits: [
      "Cashless OPD consultations across all specialties",
      "Full coverage for lab tests including CBC, LFT, RFT & lipid panels",
      "Imaging services covered — X-Ray, Ultrasound, CT & MRI",
      "Cardiac diagnostics including ECG and Echo",
      "Seamless digital claim processing — no upfront payment needed",
      "Shariah-compliant coverage with ethical investment backing",
    ],
    highlight: "Shariah-Compliant",
  },
  {
    name: "United Insurance Company of Pakistan",
    logo: unitedLogo,
    description:
      "United Insurance Company of Pakistan is one of the country's most established general insurers, offering comprehensive health insurance plans for individuals and corporates. HealthNext is an empanelled facility under United Insurance, providing policyholders with preferential rates and streamlined claims.",
    benefits: [
      "Panel-rate diagnostics across pathology, radiology & cardiac departments",
      "Corporate health plan support with group billing",
      "Dedicated claim assistance desk at HealthNext",
      "Priority appointments for insured patients",
      "Coverage for preventive health check-up packages",
      "Direct settlement — minimal paperwork for policyholders",
    ],
    highlight: "Established Insurer",
  },
];

const InsurancePartnersPage = () => {
  const { openBooking } = useBooking();
  const { ref, visible } = useReveal();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative py-24 md:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.06),transparent_50%)]" />
          <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-semibold text-secondary mb-6">
              <Shield className="h-4 w-4" /> Trusted Partners
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
              Insurance Partners
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
              We work with Pakistan's top insurers so you can focus on your health — not the bills. Enjoy cashless diagnostics, priority bookings, and hassle-free claims.
            </p>
          </div>
        </section>

        {/* Partners Detail */}
        <section className="py-20 md:py-28">
          <div ref={ref} className={`container mx-auto px-4 space-y-16 max-w-5xl scroll-reveal ${visible ? "visible" : ""}`}>
            {partners.map((p, i) => (
              <div
                key={p.name}
                className="bg-card border border-border/60 rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <div className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    {/* Logo */}
                    <div className="w-28 h-28 rounded-2xl bg-muted/50 border border-border/40 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img src={p.logo} alt={p.name} className="w-24 h-24 object-contain" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{p.name}</h2>
                        <span className="hidden sm:inline-flex bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full">
                          {p.highlight}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-8">{p.description}</p>

                      <h3 className="font-heading font-bold text-foreground text-lg mb-4">
                        Benefits at HealthNext
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {p.benefits.map((b) => (
                          <div key={b} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-foreground/80">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-soft-grey">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Have Insurance? Book Your Visit
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact our front desk to verify your coverage and book a cashless appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/923109732222" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-6 text-base rounded-[10px]">
                  <MessageCircle className="h-5 w-5 mr-2" /> WhatsApp Us
                </Button>
              </a>
              <Button
                size="lg"
                onClick={() => openBooking()}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold py-6 text-base rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.12)]"
              >
                Book Appointment <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InsurancePartnersPage;
