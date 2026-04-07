import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, ShieldCheck, Award } from "lucide-react";
import Logo from "./Logo";

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "View Report", href: "/view-report" },
    { label: "Contact", href: "#contact" },
    { label: "Home Collection", href: "/home-collection" },
  ],
  "Diagnostics": [
  { label: "Chemical Pathology", href: "/services/pathology" },
  { label: "Advanced Radiology & Preventive Imaging", href: "/services/radiology" },
  { label: "Preventive Health Packages", href: "/packages" },
  { label: "Home Sample Collection", href: "/home-collection" },
  ],
  "OPD": [
    { label: "Heart & Preventive Cardiology", href: "/opd/specialties/cardiology" },
    { label: "ENT", href: "/opd/specialties/ent" },
    { label: "Gynecology", href: "/opd/specialties/gynecology" },
    { label: "Physiotherapy", href: "/opd/specialties/physiotherapy" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Logo variant="white" />
            <p className="text-white/35 text-sm leading-relaxed max-w-sm">
              Islamabad’s integrated preventive care, diagnostics, and specialist center — combining expert physicians, advanced technology, and patient-first healthcare under one roof.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-red-accent flex-shrink-0" />
                <span className="text-sm text-white/45">Lower Ground Unit 1 & 2, Executive Complex, G-8 Markaz, Islamabad</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-red-accent flex-shrink-0" />
                <span className="text-sm text-white/45">(051) 8498888 | 0310 9732222</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-red-accent flex-shrink-0" />
                <span className="text-sm text-white/45">healthnextpk.com</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center hover:bg-white/15 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <social.icon className="h-4 w-4 text-white/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-bold text-white mb-6 relative">
                {title}
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-red-accent rounded-full" />
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-white/35 hover:text-white/80 transition-colors duration-200">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="border-t border-white/8 mt-16 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            {[
              { icon: ShieldCheck, label: "NEQAPP Participating" },
              { icon: Award, label: "ISO Standards" },
            ].map((cert) => (
              <div key={cert.label} className="flex items-center gap-2 text-white/30 text-sm">
                <cert.icon className="h-4 w-4" />
                {cert.label}
              </div>
            ))}
          </div>
          <p className="text-xs text-white/25 text-center">© 2026 Health Next Diagnostics & Labs (Pvt) Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
