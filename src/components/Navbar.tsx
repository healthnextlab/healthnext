import { useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/BookingContext";
import Logo from "./Logo";

const dropdownGroups = [
  {
  label: "Services",
  items: [
    { name: "Chemical Pathology", href: "/services/pathology" },
    { name: "Radiology", href: "/services/radiology" },
    { name: "Diagnostic Cardiology Services", href: "/services/cardiac" },
    { name: "Laboratory Tests", href: "/lab-tests" },
    { name: "Preventive Health Packages", href: "/packages" },
    { name: "Departments", href: "/departments" },
    { name: "Home Sample Collection", href: "/home-collection" },
  ],
  },
  {
    label: "OPD",
    items: [
      { name: "OPD Home", href: "/opd" },
      { name: "Specialties", href: "/opd/specialties" },
      { name: "Find a Doctor", href: "/opd/doctors" },
      { name: "Book Appointment", href: "/opd/appointment" },
    ],
  },
  {
    label: "Quick Links",
    items: [
      { name: "Health Assessment", href: "/health-assessment" },
      { name: "View Report", href: "/view-report" },
      { name: "Staff Login", href: "/staff-login" },
      { name: "Insurance Partners", href: "/insurance-partners" },
      { name: "Gallery", href: "/gallery" },
      { name: "Sehat Program", href: "/sehat-program" },
    ],
  },
];

const navLinkClass =
  "relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors duration-200 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-secondary after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left";

const DesktopDropdown = ({ label, items }: { label: string; items: { name: string; href: string }[] }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors duration-200">
        {label} <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        className={`absolute top-full left-0 mt-2 w-56 bg-card/95 backdrop-blur-xl rounded-xl shadow-xl shadow-primary/5 border border-border/50 py-2 transition-all duration-200 ${open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"}`}
      >
        {items.map((s) => (
          <a key={s.name} href={s.href} className="block px-5 py-3 text-sm text-foreground/80 hover:text-foreground hover:bg-secondary/10 transition-colors duration-150">
            {s.name}
          </a>
        ))}
      </div>
    </div>
  );
};

const MobileDropdown = ({ label, items, isOpen, toggle }: { label: string; items: { name: string; href: string }[]; isOpen: boolean; toggle: () => void }) => (
  <div>
    <button onClick={toggle} className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground">
      {label} <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
    </button>
    {isOpen && (
      <div className="space-y-1 pb-2">
        {items.map((s) => (
          <a key={s.name} href={s.href} className="block py-2 text-sm text-muted-foreground pl-4">
            {s.name}
          </a>
        ))}
      </div>
    )}
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const { openBooking } = useBooking();

  const toggleMobile = (label: string) => setMobileOpen(mobileOpen === label ? null : label);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-[0_1px_3px_0_hsl(var(--navy)/0.04)]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex-shrink-0">
            <Logo />
          </a>

          <div className="hidden lg:flex items-center gap-7">
            <a href="/" className={navLinkClass}>Home</a>
            <a href="#about" className={navLinkClass}>About</a>
            {dropdownGroups.map((g) => (
              <DesktopDropdown key={g.label} label={g.label} items={g.items} />
            ))}
            <a href="#contact" className={navLinkClass}>Contact</a>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+92518498888" className="flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-secondary/80 transition-colors">
              <Phone className="h-4 w-4" /> (051) 8498888
            </a>
            <Button
              onClick={() => openBooking()}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-6 rounded-[10px] shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]"
            >
              Book Appointment
            </Button>
          </div>

          <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-6 border-t border-border/50 pt-4 space-y-1">
            <a href="/" className="block py-2 text-sm font-medium text-foreground">Home</a>
            <a href="#about" className="block py-2 text-sm font-medium text-foreground">About</a>
            {dropdownGroups.map((g) => (
              <MobileDropdown key={g.label} label={g.label} items={g.items} isOpen={mobileOpen === g.label} toggle={() => toggleMobile(g.label)} />
            ))}
            <a href="#contact" className="block py-2 text-sm font-medium text-foreground">Contact</a>
            <Button onClick={() => { openBooking(); setIsOpen(false); }} className="w-full bg-secondary text-secondary-foreground font-semibold mt-3 rounded-[10px]">Book Appointment</Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
