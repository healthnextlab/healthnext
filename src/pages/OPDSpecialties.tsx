import { Heart, Ear, Baby, Stethoscope, Brain, PersonStanding, Scissors, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { specialties } from "@/data/opd-data";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="h-10 w-10" />,
  Ear: <Ear className="h-10 w-10" />,
  Baby: <Baby className="h-10 w-10" />,
  Stethoscope: <Stethoscope className="h-10 w-10" />,
  Brain: <Brain className="h-10 w-10" />,
  PersonStanding: <PersonStanding className="h-10 w-10" />,
  Scissors: <Scissors className="h-10 w-10" />,
};

const OPDSpecialties = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-sm font-semibold tracking-[0.15em] uppercase text-primary">Health Next Clinics</p>
          <h1 className="text-5xl font-black text-foreground">Our Specialties</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Access expert care across 7 specialist departments — all integrated with on-site diagnostics.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {specialties.map((s) => (
              <a key={s.slug} href={`/opd/specialties/${s.slug}`}>
                <Card className="border-border hover:shadow-xl hover:border-primary/30 transition-all h-full group cursor-pointer">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {iconMap[s.icon]}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.shortDesc}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-primary">
                      Learn More <ArrowRight className="h-4 w-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default OPDSpecialties;
