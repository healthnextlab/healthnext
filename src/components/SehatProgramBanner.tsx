import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Heart, ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

import drAizaz from "@/assets/doctors/dr-aizaz-raheem.jpg";
import drSaman from "@/assets/doctors/dr-saman-shoukat.jpg";
import drBushra from "@/assets/doctors/dr-bushra-khan.jpg";
import drGRehman from "@/assets/doctors/dr-g-rehman.jpg";
import drIbrahim from "@/assets/doctors/dr-ibrahim.jpg";

const featuredDoctors = [
  { name: "Dr. Aizaz Raheem", specialty: "Paediatrician", photo: drAizaz },
  { name: "Dr. G. Rehman", specialty: "Child Specialist", photo: drGRehman },
  { name: "Dr. Bushra Khan", specialty: "Gynaecologist", photo: drBushra },
  { name: "Dr. Saman Shoukat", specialty: "Physiotherapist", photo: drSaman },
  { name: "Dr. Mohammed Ibrahim", specialty: "Child Specialist", photo: drIbrahim },
];

const SehatProgramBanner = () => {
  const { ref, visible } = useReveal(0.1);

  return (
    <section ref={ref} className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className={`container mx-auto px-4 relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="bg-card border border-border/60 rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-8 p-8 md:p-10">
            {/* Left content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-destructive/10 rounded-full px-4 py-1.5 mb-4">
                <Heart className="h-4 w-4 text-destructive" />
                <span className="text-sm font-semibold text-destructive">Sehat Program</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Specialist Consultation — Just <span className="text-primary">PKR 100</span>
              </h2>
              <p className="text-muted-foreground mb-6 max-w-lg">
                Affordable access to 20+ specialist doctors across Paediatrics, Gynaecology, Cardiology, Orthopaedics & more.
              </p>
              <Button asChild size="lg" className="rounded-xl font-bold">
                <Link to="/sehat-program" className="inline-flex items-center gap-2">
                  View All Doctors <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Right — featured doctor avatars */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex -space-x-3">
                {featuredDoctors.map((doc) => (
                  <Avatar key={doc.name} className="h-14 w-14 border-3 border-card shadow-md">
                    <AvatarImage src={doc.photo} alt={doc.name} className="object-cover" />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                      {doc.name.slice(4, 6).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {featuredDoctors.map((doc) => (
                  <span key={doc.name} className="text-[10px] text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                    {doc.specialty}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground font-medium">+ 15 more specialists</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SehatProgramBanner;
