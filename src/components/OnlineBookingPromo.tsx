import { Percent, Clock, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";

const OnlineBookingPromo = () => {
  const { openBooking } = useBooking();

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-card border border-border/60 rounded-3xl overflow-hidden shadow-xl shadow-primary/5">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left - Content */}
            <div className="p-8 md:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-bold">
                <Percent className="h-4 w-4" /> Limited Time Offer
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
                Book Online & Get <span className="text-secondary">10% OFF</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Schedule your appointment online and enjoy exclusive benefits — available across all 90+ specialist doctors.
              </p>
              <ul className="space-y-3">
                {[
                  "10% discount on consultation fee",
                  "No waiting time — priority consultation",
                  "Instant WhatsApp confirmation",
                  "Easy rescheduling & reminders",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button
                  size="lg"
                  onClick={() => openBooking("OPD")}
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-10 py-7 text-lg rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-[1.03]"
                >
                  <Calendar className="h-5 w-5 mr-2" /> Book Now & Save 10%
                </Button>
              </div>
            </div>

            {/* Right - Visual with gradient */}
            <div className="bg-gradient-to-br from-[hsl(221,83%,53%)] to-[hsl(222,72%,14%)] p-8 md:p-12 text-white flex flex-col justify-center space-y-8">
              <div className="text-center space-y-4">
                <div className="text-7xl font-extrabold font-heading animate-pulse-glow">10%</div>
                <div className="text-2xl font-bold">OFF</div>
                <p className="text-white/60">on all online bookings</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Clock, label: "Zero Wait", sub: "Priority entry" },
                  { icon: Calendar, label: "90+ Doctors", sub: "25+ specialties" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/5">
                    <item.icon className="h-6 w-6 mx-auto mb-2" />
                    <p className="font-bold text-sm">{item.label}</p>
                    <p className="text-xs text-white/60">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineBookingPromo;
