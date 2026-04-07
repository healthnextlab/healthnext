import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ServicePageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaService?: string;
  children: ReactNode;
}

const ServicePageLayout = ({ badge, title, subtitle, ctaLabel, ctaService, children }: ServicePageLayoutProps) => {
  const { openBooking } = useBooking();
  const service = ctaService || "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-navy-dark via-primary to-navy-light py-24 md:py-32 overflow-hidden">
          {/* Subtle background texture */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--secondary)/0.15),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--red-accent)/0.08),transparent_60%)]" />

          <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-4xl">
            <Badge className="bg-red-accent text-white border-0 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-6 shadow-md">
              {badge}
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-white/80 mt-5 max-w-2xl leading-relaxed font-light">
              {subtitle}
            </p>
            <Button
              size="lg"
              onClick={() => openBooking(service)}
              className="mt-10 bg-white text-primary hover:bg-white/95 font-bold px-10 py-6 text-base rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
            >
              {ctaLabel} <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </section>

        {children}

        {/* Bottom CTA Section */}
        <section className="py-20 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--secondary)/0.12),transparent_70%)]" />
          <div className="container mx-auto px-6 md:px-8 text-center space-y-6 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Ready to Book?</h2>
            <p className="text-white/75 max-w-lg mx-auto text-base leading-relaxed">
              Schedule your appointment today and experience precision diagnostics with patient-first care.
            </p>
            <Button
              size="lg"
              onClick={() => openBooking(service)}
              className="bg-white text-primary hover:bg-white/95 font-bold px-10 py-6 text-base rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-[1.02]"
            >
              {ctaLabel}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicePageLayout;