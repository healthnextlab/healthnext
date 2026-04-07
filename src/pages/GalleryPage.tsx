import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useReveal } from "@/hooks/useReveal";
import { Camera, X } from "lucide-react";

// Gallery images - facility photos
import entCheckup from "@/assets/gallery/ent-checkup.jpg";
import patientCare from "@/assets/gallery/patient-care.jpg";
import bloodCollection from "@/assets/gallery/blood-collection.jpg";
import outdoorCamp from "@/assets/gallery/outdoor-camp.jpg";
import receptionDesk from "@/assets/gallery/reception-desk.jpg";
import teamPhoto from "@/assets/gallery/team-photo.jpg";
import sampleRoom from "@/assets/gallery/sample-room.jpg";
// Existing facility photos
import facilityInterior from "@/assets/facility-interior.jpg";
import lobbyEntrance from "@/assets/lobby-entrance.jpg";
import doctorConsultation from "@/assets/doctor-consultation.jpg";
import bloodSamples from "@/assets/blood-samples.jpg";
import sampleCollection from "@/assets/sample-collection.jpg";
import ctScanner from "@/assets/ct-scanner.jpg";
import opdHero from "@/assets/opd-hero.jpg";
import xrayPositioning from "@/assets/xray-positioning.jpg";

const galleryItems = [
  { src: facilityInterior, alt: "HealthNext Waiting Area", category: "Facility" },
  { src: receptionDesk, alt: "Reception & Front Desk", category: "Facility" },
  { src: lobbyEntrance, alt: "Main Lobby Entrance", category: "Facility" },
  { src: sampleCollection, alt: "Sample Collection Counters", category: "Facility" },
  { src: entCheckup, alt: "ENT Specialist Examination", category: "OPD" },
  { src: doctorConsultation, alt: "Doctor Consultation", category: "OPD" },
  { src: opdHero, alt: "Specialist Doctor at Desk", category: "OPD" },
  { src: ctScanner, alt: "Laboratory Equipment", category: "Lab" },
  { src: bloodSamples, alt: "Blood Sample Processing", category: "Lab" },
  { src: sampleRoom, alt: "Phlebotomy Room", category: "Lab" },
  { src: patientCare, alt: "Patient Care & Monitoring", category: "Patient Care" },
  { src: bloodCollection, alt: "Blood Collection Procedure", category: "Patient Care" },
  { src: outdoorCamp, alt: "Health Camp & Community Outreach", category: "Events" },
  { src: doctorConsultation, alt: "Cardiology Team Consultation", category: "Team" },
  { src: xrayPositioning, alt: "Radiology Team Imaging Suite", category: "Team" },
  { src: bloodCollection, alt: "Pathology Team Sample Collection", category: "Team" },
  { src: teamPhoto, alt: "Our Dedicated Team", category: "Team" },
];

const categories = ["All", ...Array.from(new Set(galleryItems.map((i) => i.category)))];

const GalleryPage = () => {
  const { ref, visible } = useReveal();
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative py-24 md:py-32 bg-gradient-to-br from-primary/5 via-background to-secondary/5 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.06),transparent_50%)]" />
          <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 text-sm font-semibold text-secondary mb-6">
              <Camera className="h-4 w-4" /> Our Facility
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
              Photo Gallery
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
              Take a virtual tour of HealthNext Diagnostics & Labs — our state-of-the-art facility, dedicated team, and patient-centered environment.
            </p>
          </div>
        </section>

        {/* Filter + Grid */}
        <section className="py-16 md:py-24">
          <div ref={ref} className={`container mx-auto px-4 scroll-reveal ${visible ? "visible" : ""}`}>
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-secondary text-secondary-foreground shadow-lg"
                      : "bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-secondary/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Masonry-style Grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filtered.map((item, i) => (
                <div
                  key={item.alt}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setLightbox(i)}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-sm border border-border/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-sm font-semibold text-white">{item.alt}</p>
                      <p className="text-xs text-white/70">{item.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 text-center text-white">
              <p className="font-semibold text-lg">{filtered[lightbox].alt}</p>
              <p className="text-sm text-white/60">{filtered[lightbox].category}</p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage;
