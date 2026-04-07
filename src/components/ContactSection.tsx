import { MapPin, Phone, Clock, MessageCircle, Mail, ArrowRight, Car, Accessibility, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import { useReveal } from "@/hooks/useReveal";

const highlights = [
  { icon: Car, label: "Parking Available" },
  { icon: Accessibility, label: "Wheelchair Accessible" },
  { icon: Activity, label: "24/7 Imaging" },
];

const ContactSection = () => {
  const { openBooking } = useBooking();
  const { ref, visible } = useReveal();

  return (
    <section id="contact" className="py-28 md:py-36 bg-soft-grey">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">Visit Us</p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            Location & Contact
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Map */}
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-xl shadow-primary/5 border border-border/60 h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.2!2d73.04!3d33.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQxJzI0LjAiTiA3M8KwMDInMjQuMCJF!5e0!3m2!1sen!2s!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Health Next Location"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=33.69,73.04"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="rounded-xl border-border/60 text-foreground/80 hover:text-foreground hover:border-secondary/30 transition-all duration-300">
                  <MapPin className="h-4 w-4 mr-2" /> Open in Maps
                </Button>
              </a>
              {highlights.map((h) => (
                <div key={h.label} className="inline-flex items-center gap-2 bg-card border border-border/60 rounded-xl px-4 py-2.5 text-sm text-muted-foreground">
                  <h.icon className="h-4 w-4 text-secondary" />
                  {h.label}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl border border-border/60 p-10 shadow-[0_6px_20px_rgba(0,0,0,0.06)] space-y-8">
              {[
                { icon: MapPin, title: "Address", value: "Lower Ground Unit 1 & 2, Executive Complex, G-8 Markaz, Islamabad" },
                { icon: Phone, title: "Phone", value: "(051) 8498888 | 0310 9732222" },
                { icon: Mail, title: "Website", value: "healthnextpk.com" },
                { icon: Clock, title: "Hours", value: "24/7 Imaging • OPD: 9 AM – 9 PM" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-secondary/8 border border-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/15 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">{item.title}</h3>
                    <p className="text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/923109732222" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-7 text-lg rounded-[10px] transition-all duration-300 hover:scale-[1.03] hover:shadow-lg">
                  <MessageCircle className="h-5 w-5 mr-2" /> WhatsApp Us
                </Button>
              </a>
              <Button
                size="lg"
                onClick={() => openBooking()}
                className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold py-7 text-lg rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all duration-300 hover:scale-[1.03]"
              >
                Book Appointment Now <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
