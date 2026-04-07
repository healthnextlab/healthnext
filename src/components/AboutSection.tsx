import { useEffect, useRef, useState } from "react";
import facilityInterior from "@/assets/facility-interior.jpg";
import { useReveal } from "@/hooks/useReveal";

const stats = [
  { num: 7, suffix: "+", label: "Departments" },
  { num: 10, suffix: "+", label: "Specialists" },
  { num: 200, suffix: "+", label: "Daily Patients" },
  { num: 5, suffix: "+", label: "Years of Service" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(interval); }
      else setCount(current);
    }, 30);
    return () => clearInterval(interval);
  }, [started, target]);

  return <div ref={ref} className="text-4xl md:text-5xl font-extrabold font-heading text-secondary tabular-nums">{count}{suffix}</div>;
};

const AboutSection = () => {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="py-28 md:py-36 bg-red-50">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">About Health Next</p>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.05] tracking-tight">
                  Preventive & Specialist Healthcare{" "}
                <span className="text-gradient">Excellence</span>
              </h2>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
            Health Next Diagnostics & Labs is a premium healthcare facility located at Executive Complex, G-8 Markaz, Islamabad,
            delivering preventive healthcare, early diagnosis, specialist consultations, advanced laboratory services,
            and patient-centered treatment under one roof. Our focus is on wellness screening, rapid diagnostics,
            and long-term health management with precision, trust, and compassionate care.
            </p>

            {/* Animated Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center md:text-left space-y-1 p-5 rounded-2xl bg-card border border-border/60 shadow-sm hover:shadow-md hover:border-secondary/20 transition-all duration-300"
                >
                  <AnimatedCounter target={stat.num} suffix={stat.suffix} />
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative group">
            <div className="animate-float">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-secondary/10 transition-shadow duration-500 group-hover:shadow-secondary/20">
                <img
                  src={facilityInterior}
                  alt="Health Next premium facility interior"
                  className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/5 rounded-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/5 rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
