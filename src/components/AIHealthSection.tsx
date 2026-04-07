import { Brain, ClipboardList, Sparkles, CalendarCheck, Shield, BookOpen, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef } from "react";

const steps = [
  { icon: ClipboardList, title: "Answer Questions", description: "Share your symptoms, age & medical history in a quick 2-minute form." },
  { icon: Brain, title: "AI Analysis", description: "Our clinical AI cross-references thousands of conditions & guidelines." },
  { icon: Sparkles, title: "Get Recommendations", description: "Receive a personalized list of tests, packages & specialist referrals." },
  { icon: CalendarCheck, title: "Book Instantly", description: "One-tap booking with priority scheduling and home collection." },
];

const trustBadges = [
  { icon: Shield, label: "Private & Secure" },
  { icon: BookOpen, label: "Clinical Guidelines" },
  { icon: BadgeCheck, label: "100% Free" },
];

// Floating particle component
const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; r: number; dx: number; dy: number; opacity: number; pulse: number }[] = [];
    const count = 40;
    const rect = canvas.getBoundingClientRect();

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.3 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        p.pulse += 0.015;

        if (p.x < 0) p.x = rect.width;
        if (p.x > rect.width) p.x = 0;
        if (p.y < 0) p.y = rect.height;
        if (p.y > rect.height) p.y = 0;

        const glow = p.opacity + Math.sin(p.pulse) * 0.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${glow})`;
        ctx.fill();

        // Subtle glow ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${glow * 0.15})`;
        ctx.fill();
      });

      // Draw faint connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.04 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// Floating orb with slow drift animation
const FloatingOrb = ({ className, delay }: { className: string; delay: string }) => (
  <div
    className={`absolute rounded-full pointer-events-none ${className}`}
    style={{
      animation: `float-drift 8s ease-in-out ${delay} infinite alternate`,
    }}
  />
);

const AIHealthSection = () => {
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-36 relative overflow-hidden bg-gradient-to-br from-primary via-primary to-[hsl(222,72%,10%)]">
      {/* Canvas particle system */}
      <Particles />

      {/* Animated floating orbs */}
      <FloatingOrb className="top-16 right-[15%] w-80 h-80 bg-accent/8 blur-[100px]" delay="0s" />
      <FloatingOrb className="bottom-10 left-[10%] w-64 h-64 bg-secondary/8 blur-[80px]" delay="-3s" />
      <FloatingOrb className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 blur-[120px]" delay="-5s" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div ref={ref} className={`container mx-auto px-4 relative z-10 scroll-reveal ${visible ? 'visible' : ''}`}>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/15 text-accent px-5 py-2 rounded-full text-sm font-bold mb-6 border border-accent/20 animate-[pulse_3s_ease-in-out_infinite]">
            <Brain className="h-4 w-4" /> AI-Powered
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Smart Health Screening<br />
            <span className="text-accent">Powered by AI</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto leading-relaxed">
            Answer a few questions and our clinical AI will recommend the exact tests, packages & specialists you need — personalized to your health profile.
          </p>
        </div>

        {/* 4-Step Process */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="group relative bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
              style={{ transitionDelay: visible ? `${i * 80}ms` : '0ms' }}
            >
              {/* Step number with pulse */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xs font-extrabold text-white shadow-lg">
                <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-20" />
                {i + 1}
              </div>
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 group-hover:shadow-[0_0_25px_hsl(var(--accent)/0.3)] group-hover:scale-110 transition-all duration-300">
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{step.description}</p>

              {/* Connector line between steps (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-[2px] bg-gradient-to-r from-white/20 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* CTA + Trust Badges */}
        <div className="text-center space-y-8">
          <a href="/health-assessment">
            <Button
              size="lg"
              className="relative bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-12 py-7 text-lg rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_14px_40px_rgba(0,0,0,0.3)] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Sparkles className="h-5 w-5 mr-2" /> Start Free Health Screening
            </Button>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 text-white/40 text-sm">
                <badge.icon className="h-4 w-4 text-accent" />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS for floating orbs */}
      <style>{`
        @keyframes float-drift {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(30px, -20px) scale(1.1); }
        }
      `}</style>
    </section>
  );
};

export default AIHealthSection;
