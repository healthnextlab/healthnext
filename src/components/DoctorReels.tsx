import { useReveal } from "@/hooks/useReveal";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import { Video } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const REEL_URLS = [
  "https://www.facebook.com/reel/1220800233223345",
  "https://www.facebook.com/reel/1339281460530868",
  "https://www.facebook.com/reel/1212177080754352",
  "https://www.facebook.com/reel/3723750414594865",
  "https://www.facebook.com/reel/866882559211641",
  "https://www.facebook.com/reel/25334130436253044",
  "https://www.facebook.com/reel/1368338421685348",
  "https://www.facebook.com/reel/1501063010970230",
];

const getEmbedUrl = (reelUrl: string) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(reelUrl)}&show_text=false&width=280`;

const DoctorReels = () => {
  const { ref, visible } = useReveal(0.1);

  return (
    <section ref={ref} className="py-20 bg-muted/30 relative overflow-hidden">
      <div className={`container mx-auto px-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
            <Video className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Doctor Reels</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Watch Our Specialists in Action
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know our doctors through short video reels — their expertise, advice & patient care.
          </p>
        </div>

        {/* Carousel */}
        <div className="px-12">
          <Carousel opts={{ align: "start", loop: true }} plugins={[Autoplay({ delay: 3000, stopOnInteraction: true })]} className="w-full">
            <CarouselContent className="-ml-4">
              {REEL_URLS.map((url, i) => (
                <CarouselItem key={i} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <Card className="overflow-hidden border-border/50 bg-card">
                    <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
                      <iframe
                        src={getEmbedUrl(url)}
                        className="absolute inset-0 w-full h-full rounded-lg"
                        style={{ border: "none", overflow: "hidden" }}
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        loading="lazy"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default DoctorReels;
