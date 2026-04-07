import { Button } from "@/components/ui/button";
import { Phone, ChevronDown } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import heroMri from "@/assets/gallery/team-photo.jpg";
import heroVideo from "@/assets/hero-video.mp4";

const trustBadges = [
  "Preventive Health Screening",
  "Diagnostic Cardiology Services",
  "NEQAPP Quality Participation",
  "24/7 Specialist Support",
];

const HeroSection = () => {
  const { openBooking } = useBooking();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleLoaded = () => { video.currentTime = 5; };
    video.addEventListener("loadedmetadata", handleLoaded);
    return () => video.removeEventListener("loadedmetadata", handleLoaded);
  }, []);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={heroVideo}
          poster={heroMri}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-primary/60 to-teal-900/70" />
      </div>

      {/* Subtle floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float [animation-delay:2s]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl py-20">
        <div className="space-y-8">
          {/* Badge */}
          <p className="text-sm md:text-base font-medium tracking-[0.2em] uppercase text-white/50 opacity-0 animate-fade-in-up [animation-delay:0.1s]">
          Islamabad's Preventive Healthcare & Wellness Center
          </p>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-extrabold text-white leading-[0.92] tracking-tight opacity-0 animate-fade-in-up [animation-delay:0.25s]">
          Complete Preventive &
          <br />
          Diagnostic Care
          <br />
          <span className="text-red-accent text-glow-red">Under One Roof</span>
          </h1>

          {/* Animated underline */}
          <div className="animated-underline opacity-0 animate-fade-in-up [animation-delay:0.4s]" />

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto tracking-wide opacity-0 animate-fade-in-up [animation-delay:0.5s]">
            Preventive Screening &nbsp;|&nbsp; Accredited Laboratory &nbsp;|&nbsp; Specialist Consultants
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <div className="opacity-0 animate-fade-in-up [animation-delay:0.6s]">
              <Button
                size="lg"
                onClick={() => openBooking("Lab")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-7 text-lg rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_14px_35px_rgba(0,0,0,0.3)]"
              >
                Book Lab Test
              </Button>
            </div>
            <div className="opacity-0 animate-fade-in-up [animation-delay:0.7s]">
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/opd/appointment")}
                className="bg-transparent border-2 border-white/40 text-white hover:bg-white/10 hover:text-white font-bold px-10 py-7 text-lg rounded-[10px] backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] hover:border-white/60"
              >
                Book Doctor Appointment
              </Button>
            </div>
            <div className="opacity-0 animate-fade-in-up [animation-delay:0.8s]">
              <a href="tel:+92518498888">
                <Button
                  size="lg"
                  className="bg-red-accent hover:bg-red-accent/90 text-accent-foreground font-bold px-10 py-7 text-lg rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.2)] w-full transition-all duration-300 hover:scale-[1.03]"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </Button>
              </a>
            </div>
          </div>

          {/* Moving Trust Badges */}
          <div className="pt-10 overflow-hidden opacity-0 animate-fade-in-up [animation-delay:1s]">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...trustBadges, ...trustBadges].map((badge, i) => (
                <div key={i} className="inline-flex items-center gap-2 mx-6">
                  <span className="text-red-accent text-lg">✔</span>
                  <span className="text-white/60 text-sm font-medium tracking-wide">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
        <ChevronDown className="h-8 w-8 text-white/30" />
      </div>
    </section>
  );
};

export default HeroSection;
