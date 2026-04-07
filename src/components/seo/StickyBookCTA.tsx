import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";

interface StickyBookCTAProps {
  label: string;
  service?: string;
}

const StickyBookCTA = ({ label, service }: StickyBookCTAProps) => {
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border p-3 lg:hidden">
      <Button
        onClick={() => openBooking(service)}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base py-6"
      >
        {label}
      </Button>
    </div>
  );
};

export default StickyBookCTA;
