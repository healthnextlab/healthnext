import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, ShieldCheck, Award, Clock } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import Logo from "@/components/Logo";

interface LandingPageLayoutProps {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaService: string;
  trustBadges: { icon: ReactNode; label: string }[];
  children: ReactNode;
  funnelTag: string;
}

const LandingCTA = ({ label, service }: { label: string; service: string }) => {
  const { openBooking } = useBooking();
  return (
    <div className="py-12 bg-gradient-to-r from-primary to-navy-light">
      <div className="container mx-auto px-4 text-center space-y-5">
        <h3 className="text-2xl md:text-3xl font-extrabold text-white">Don't Wait — Book Today</h3>
        <p className="text-white/70 max-w-md mx-auto text-sm">Limited slots available. Schedule your appointment now and take the first step towards better health.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button size="lg" onClick={() => openBooking(service)} className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base shadow-lg">
            {label}
          </Button>
          <a href="tel:+92518498888">
            <Button size="lg" className="bg-red-accent hover:bg-red-accent/90 text-accent-foreground font-bold px-8 text-base">
              <Phone className="h-4 w-4 mr-1" /> Call Now
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

const LandingPageLayout = ({ headline, subheadline, ctaLabel, ctaService, trustBadges, children, funnelTag }: LandingPageLayoutProps) => {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-background" data-funnel={funnelTag}>
      {/* Minimal header — logo only */}
      <div className="bg-background border-b border-border py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Logo />
          <Button onClick={() => openBooking(ctaService)} className="bg-primary text-primary-foreground font-semibold px-6">
            {ctaLabel}
          </Button>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-primary to-navy-light py-20 md:py-28">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">{headline}</h1>
          <p className="text-lg text-white/75 max-w-2xl mx-auto">{subheadline}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
            <Button size="lg" onClick={() => openBooking(ctaService)} className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base shadow-lg">
              {ctaLabel}
            </Button>
            <a href="https://wa.me/923109732222" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 text-base">
                <MessageCircle className="h-4 w-4 mr-1" /> WhatsApp Us
              </Button>
            </a>
          </div>
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {trustBadges.map((b, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                {b.icon}
                <span className="text-sm font-medium text-white">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {children}

      {/* Mid CTA */}
      <LandingCTA label={ctaLabel} service={ctaService} />

      {/* Trust Strip */}
      <section className="py-12 bg-soft-grey">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { icon: <ShieldCheck className="h-6 w-6 text-primary" />, label: "IHRA Accredited" },
              { icon: <Award className="h-6 w-6 text-primary" />, label: "NEQAPP Participating" },
              { icon: <Clock className="h-6 w-6 text-primary" />, label: "24/7 Imaging" },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-2">
                {t.icon}
                <span className="text-sm font-semibold text-foreground">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <LandingCTA label={ctaLabel} service={ctaService} />

      {/* Minimal Footer */}
      <footer className="bg-navy-dark py-8 text-center">
        <p className="text-xs text-white/40">© 2026 Health Next Diagnostics & Labs (Pvt) Ltd. | Lower Ground Unit 1 & 2, Executive Complex, G-8 Markaz, Islamabad</p>
        <p className="text-xs text-white/30 mt-1">(051) 8498888 | 0310 9732222 • healthnextpk.com</p>
      </footer>
    </div>
  );
};

export default LandingPageLayout;
