import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useBooking } from "@/contexts/BookingContext";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Autoplay from "embla-carousel-autoplay";
import { Heart, Clock, Stethoscope, Phone } from "lucide-react";

import sehat1 from "@/assets/sehat/sehat-1.jpg";
import sehat2 from "@/assets/sehat/sehat-2.jpg";
import sehat3 from "@/assets/sehat/sehat-3.jpg";
import sehat4 from "@/assets/sehat/sehat-4.jpg";
import sehat5 from "@/assets/sehat/sehat-5.jpg";
import sehat6 from "@/assets/sehat/sehat-6.jpg";
import sehat7 from "@/assets/sehat/sehat-7.jpg";
import sehat8 from "@/assets/sehat/sehat-8.jpg";
import sehat9 from "@/assets/sehat/sehat-9.jpg";
import sehat10 from "@/assets/sehat/sehat-10.jpg";
import sehat11 from "@/assets/sehat/sehat-11.jpg";
import sehat12 from "@/assets/sehat/sehat-12.jpg";
import sehat13 from "@/assets/sehat/sehat-13.jpg";
import sehat14 from "@/assets/sehat/sehat-14.jpg";
import sehat15 from "@/assets/sehat/sehat-15.jpg";
import sehat16 from "@/assets/sehat/sehat-16.jpg";
import sehat17 from "@/assets/sehat/sehat-17.jpg";
import sehat18 from "@/assets/sehat/sehat-18.jpg";
import sehat19 from "@/assets/sehat/sehat-19.jpg";
import sehat20 from "@/assets/sehat/sehat-20.jpg";

import drAizaz from "@/assets/doctors/dr-aizaz-raheem.jpg";
import drSaman from "@/assets/doctors/dr-saman-shoukat.jpg";
import drBushra from "@/assets/doctors/dr-bushra-khan.jpg";
import drGRehman from "@/assets/doctors/dr-g-rehman.jpg";
import drIbrahim from "@/assets/doctors/dr-ibrahim.jpg";

const carouselImages = [sehat1, sehat2, sehat3, sehat4, sehat5, sehat6, sehat7, sehat8, sehat9, sehat10, sehat11, sehat12, sehat13, sehat14, sehat15, sehat16, sehat17, sehat18, sehat19, sehat20];

const doctors = [
  { name: "Dr. Aizaz Raheem", specialty: "Consultant Paediatrician & Neonatologist", timing: "09 AM – 04 PM", days: "Mon–Sat", photo: drAizaz },
  { name: "Dr. Niaz Ahmad Khan", specialty: "Brain & Spine Surgeon", timing: "2 PM – 4 PM", days: "Mon–Sat" },
  { name: "Dr. Saman Shoukat (PT)", specialty: "Physiotherapist", timing: "10 AM – 4 PM", days: "Mon–Sat", photo: drSaman },
  { name: "Dr. Hafiz Safiullah", specialty: "ENT / Head & Neck Surgeon", timing: "2 PM – 4 PM", days: "Mon–Sat" },
  { name: "Dr. Uzair Javed Chaudhary", specialty: "General Physician", timing: "5 PM – 7 PM", days: "Mon–Fri" },
  { name: "Dr. Sagar Kumar", specialty: "Consultant Paediatrician & Neonatologist", timing: "3 PM – 9 PM", days: "Mon–Sat" },
  { name: "Dr. G. Rehman", specialty: "Consultant Child Specialist", timing: "12 PM – 4 PM", days: "Mon–Sat", photo: drGRehman },
  { name: "Dr. Kausar Shahzad", specialty: "Gynaecologist & Obstetrician", timing: "11 AM – 2 PM", days: "Mon–Fri" },
  { name: "Dr. Zara Jamali", specialty: "Gynaecologist & Obstetrician", timing: "11 AM – 2 PM", days: "Mon–Fri" },
  { name: "Dr. Nasir Iqbal", specialty: "Consultant Orthopedic Surgeon", timing: "11 AM – 2 PM", days: "Mon–Sat" },
  { name: "Dr. Izma Shahbaz", specialty: "Clinical Nutritionist / Dietitian", timing: "09 AM – 12 PM", days: "Mon–Sat" },
  { name: "Dr. Irfan Ahmed", specialty: "Consultant Urologist", timing: "02 PM – 04 PM", days: "Mon–Tue" },
  { name: "Dr. Mohammed Ibrahim", specialty: "Child Specialist", timing: "01 PM – 02:30 PM", days: "Mon–Fri", photo: drIbrahim },
  { name: "Dr. Faria Mumtaz", specialty: "Consultant Gastroenterologist & Hepatologist", timing: "09 AM – 04 PM", days: "Mon–Fri" },
  { name: "Dr. Sobia Imran", specialty: "Family Physician", timing: "01 PM – 04 PM", days: "Mon–Wed" },
  { name: "Dr. Sanila Ayub", specialty: "Plastic, Cosmetic, Reconstructive & Hand Surgeon", timing: "02 PM – 04 PM", days: "Mon–Sat" },
  { name: "Dr. Saaiq", specialty: "Plastic Surgeon, Cosmetics Surgeon, Hand Surgeon, Burns Specialist", timing: "02 PM – 04 PM", days: "Mon–Sat" },
  { name: "Dr. Shabaz Bhatti", specialty: "Neuro Surgeon", timing: "10:30 AM – 02 PM", days: "Thursday" },
  { name: "Dr. Bushra Khan", specialty: "Consultant Obstetrician & Gynaecologist", timing: "02 PM – 04 PM", days: "Mon–Sat", photo: drBushra },
  { name: "Dr. Numan Khan", specialty: "Consultant Cardiologist", timing: "02 PM – 04 PM", days: "Mon–Sat" },
];

const getInitials = (name: string) =>
  name.replace(/^Dr\.?\s*/i, "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const SehatProgram = () => {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--secondary)/0.15),transparent_70%)]" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <Heart className="h-4 w-4 text-red-300" />
              <span className="text-sm font-medium text-primary-foreground/90">Sehat Program</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground mb-4 tracking-tight">
              Doctor Consultation
            </h1>
            <div className="inline-block bg-secondary text-secondary-foreground rounded-2xl px-8 py-4 mb-6 shadow-xl">
              <span className="text-lg font-medium">Only</span>
              <span className="text-5xl md:text-6xl font-black mx-3">PKR 100</span>
              <span className="text-lg font-medium">Fee</span>
            </div>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Quality healthcare made affordable. Consult top specialists at HealthNext Diagnostic &amp; Medical Centre for just PKR 100.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => openBooking("Sehat Program")}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 rounded-xl shadow-lg text-base"
              >
                Book Appointment
              </Button>
              <a href="tel:+92518498888">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-xl text-base">
                  <Phone className="h-4 w-4 mr-2" /> Call Now
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Carousel */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">Our Specialists</h2>
            <div className="max-w-4xl mx-auto">
              <Carousel
                opts={{ loop: true, align: "center" }}
                plugins={[Autoplay({ delay: 3000, stopOnInteraction: false })]}
                className="w-full"
              >
                <CarouselContent>
                  {carouselImages.map((img, i) => (
                    <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-2">
                        <img
                          src={img}
                          alt={doctors[i]?.name || `Sehat Program Doctor ${i + 1}`}
                          className="w-full rounded-xl shadow-lg object-cover aspect-[3/4]"
                          loading="lazy"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4 md:-left-6" />
                <CarouselNext className="-right-4 md:-right-6" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* Doctor Cards */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-3">Participating Doctors</h2>
            <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">All consultations under the Sehat Program are available for just PKR 100.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {doctors.map((doc) => (
                <Card key={doc.name} className="hover:shadow-lg transition-shadow duration-300 border-border/60">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12 shrink-0 mt-0.5 border-2 border-primary/20">
                        {doc.photo ? (
                          <AvatarImage src={doc.photo} alt={doc.name} className="object-cover" />
                        ) : null}
                        <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                          {getInitials(doc.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-foreground text-sm leading-tight">{doc.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{doc.specialty}</p>
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-foreground/70">
                          <Clock className="h-3.5 w-3.5 text-secondary" />
                          <span>{doc.days} · {doc.timing}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-gradient-to-r from-secondary/10 to-primary/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-3">Don't Miss This Opportunity</h2>
            <p className="text-muted-foreground mb-6">Quality specialist consultations at just PKR 100. Book your appointment today.</p>
            <Button onClick={() => openBooking("Sehat Program")} size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-10 rounded-xl shadow-lg">
              Book Now – PKR 100 Only
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SehatProgram;
