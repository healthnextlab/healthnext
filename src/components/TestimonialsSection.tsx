import { Star, Quote } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  { name: "Ahmed R.", role: "Patient", initials: "AR", text: "The Open MRI experience was exceptional. No claustrophobia, no stress. Results were delivered same day with a detailed report. Truly world-class.", rating: 5 },
  { name: "Dr. Fatima K.", role: "Referring Physician", initials: "FK", text: "As a referring physician, I trust Health Next for their diagnostic accuracy, quick turnaround, and the professionalism of their team.", rating: 5 },
  { name: "Hassan M.", role: "Patient", initials: "HM", text: "Complete cardiac screening done in one visit — ECG, ECHO, and consultation. The facility is spotless and the staff is incredibly caring.", rating: 5 },
];

const TestimonialsSection = () => {
  const { ref, visible } = useReveal();

  return (
    <section className="py-28 md:py-36 bg-background">
      <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? 'visible' : ''}`}>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm font-semibold text-accent tracking-[0.15em] uppercase mb-4">Testimonials</p>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
            What Our Patients Say
          </h2>
        </div>

        {/* Desktop grid, mobile horizontal scroll */}
        <div className="flex md:grid md:grid-cols-3 gap-8 max-w-5xl mx-auto overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="min-w-[85vw] sm:min-w-[60vw] md:min-w-0 snap-center bg-card rounded-2xl border border-border/60 p-10 shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] hover:-translate-y-2 hover:border-secondary/15"
              style={{ transitionDelay: visible ? `${i * 100}ms` : '0ms' }}
            >
              <div className="space-y-6">
                <Quote className="h-8 w-8 text-secondary/20" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`h-5 w-5 ${j < t.rating ? 'text-amber-400 fill-amber-400' : 'text-border'}`} />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed text-lg font-light italic">"{t.text}"</p>
              </div>
              <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold text-sm font-heading">{t.initials}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
