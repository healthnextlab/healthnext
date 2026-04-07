import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ServiceSubSection {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
}

interface ServiceGridProps {
  title: string;
  subtitle: string;
  items: ServiceSubSection[];
  columns?: number;
}

const ServiceGrid = ({ title, subtitle, items, columns = 3 }: ServiceGridProps) => {
  const gridCols = columns === 4 ? "lg:grid-cols-4" : columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto px-6 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold text-secondary tracking-widest uppercase mb-3">{subtitle}</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">{title}</h2>
        </div>
        <div className={`grid sm:grid-cols-2 ${gridCols} gap-6 md:gap-8`}>
          {items.map((item) => (
            <Card
              key={item.title}
              className="group bg-card border-border/60 hover:border-secondary/30 hover:shadow-xl transition-all duration-300 rounded-2xl"
            >
              <CardContent className="p-7 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground leading-snug">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                {item.href && (
                  <a href={item.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceGrid;