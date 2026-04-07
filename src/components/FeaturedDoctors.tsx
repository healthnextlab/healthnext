import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useReveal } from "@/hooks/useReveal";
import { useBooking } from "@/contexts/BookingContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Stethoscope, Award, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const FeaturedDoctors = () => {
  const { ref, visible } = useReveal(0.1);
  const navigate = useNavigate();

const { data: doctors, isLoading } = useQuery({
  queryKey: ["featured-doctors"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("doctors")
      .select(
        "id, name, qualification, specialty, experience_years, photo_url, consultation_fee, slug"
      )
      .eq("is_active", true)
      .in("specialty", [
        "Cardiology",
        "Radiology",
        "Pathology",
        "Neurology",
        "General Medicine",
        "Chemical Pathology",
      ])
      .limit(6);

    if (error) throw error;
    return data;
  },
});
  const getInitials = (name: string) =>
    name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const discountedFee = (fee: number | null) =>
    fee ? Math.round(fee * 0.9) : null;

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent pointer-events-none" />

      <div className={`container mx-auto px-4 relative z-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
            <Stethoscope className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Expert Care</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our Specialist Doctors
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Consult with experienced specialists across 25+ departments — book online & get 10% off.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="border-border/50">
                  <CardContent className="p-6 flex flex-col items-center gap-4">
                    <Skeleton className="h-20 w-20 rounded-full" />
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-9 w-full" />
                  </CardContent>
                </Card>
              ))
            : doctors?.map((doc) => (
                <Card
                  key={doc.id}
                  className="border-border/50 bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Discount badge */}
                  <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs">
                    10% OFF Online
                  </Badge>

                  <CardContent className="p-6 pt-8 flex flex-col items-center text-center gap-3">
                    <Avatar className="h-20 w-20 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">
                        {getInitials(doc.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <Link to={`/opd/doctor/${doc.slug}`} className="hover:text-primary transition-colors">
                        <h3 className="font-semibold text-foreground text-base">{doc.name}</h3>
                      </Link>
                      <p className="text-xs text-muted-foreground">{doc.qualification}</p>
                    </div>

                    <Badge variant="secondary" className="text-xs">
                      {doc.specialty}
                    </Badge>

                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Award className="w-3.5 h-3.5 text-primary" />
                      {doc.experience_years}+ yrs experience
                    </div>

                    {doc.consultation_fee && (
                      <div className="flex items-baseline gap-2 text-sm">
                        <span className="line-through text-muted-foreground">PKR {doc.consultation_fee?.toLocaleString()}</span>
                        <span className="font-bold text-primary">PKR {discountedFee(doc.consultation_fee)?.toLocaleString()}</span>
                      </div>
                    )}

                    <Button
                      size="sm"
                      className="w-full mt-1"
                      onClick={() => navigate(`/opd/appointment?specialty=${encodeURIComponent(doc.specialty)}&doctorId=${doc.id}&doctor=${encodeURIComponent(doc.name)}`)}
                    >
                      Book Appointment
                    </Button>
                  </CardContent>
                </Card>
              ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link to="/opd/doctors" className="inline-flex items-center gap-2">
              View All Specialists <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDoctors;
