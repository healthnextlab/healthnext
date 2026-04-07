import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import ctScanner from "@/assets/gallery/team-photo.jpg";
import { useReveal } from "@/hooks/useReveal";

const highlights = [
  "Preventive Health Screening Programs",
  "Advanced Lab Diagnostic Services",
  "Digital CR X-Ray System",
  "Color Doppler Ultrasound",
  "Complete Cardiac Evaluation Suite",
];

const TechShowcase = () => {
  const { openBooking } = useBooking();
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-36 bg-background">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 group">
            <img
              src={ctScanner}
              alt="Advanced laboratory equipment and technical staff at Health Next"
              className="w-full h-[550px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/40 to-transparent" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">Technology</p>
              <h2 className="text-4xl md:text-5xl font-black text-foreground leading-[1.05] tracking-tight">
                Advanced Laboratory Technology & Technical{" "}
                <span className="text-gradient">Excellence</span>
              </h2>
            </div>

            <div className="space-y-4 pt-4">
              {highlights.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-4 group/item p-3 rounded-xl hover:bg-secondary/50 transition-colors duration-300"
                  style={{ transitionDelay: visible ? `${i * 80}ms` : '0ms' }}
                >
                  <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-accent/20 group-hover/item:scale-110 transition-all duration-300">
                    <CheckCircle className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-lg text-foreground font-medium">{item}</span>
                  {i < highlights.length - 1 && (
                    <div className="hidden lg:block flex-1 border-t border-dashed border-border ml-4" />
                  )}
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={() => openBooking("Imaging")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-7 text-lg rounded-xl shadow-2xl shadow-primary/20 mt-4 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-0.5"
            >
              Book Imaging Appointment <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechShowcase;
