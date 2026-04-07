import { Link } from "react-router-dom";

interface InternalLink {
  label: string;
  href: string;
}

interface InternalLinksProps {
  links: InternalLink[];
  title?: string;
}

const InternalLinks = ({ links, title = "Related Services" }: InternalLinksProps) => {
  if (!links.length) return null;

  return (
    <section className="py-12 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <h3 className="text-lg font-bold text-foreground mb-4">{title}</h3>
        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="px-4 py-2 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternalLinks;
