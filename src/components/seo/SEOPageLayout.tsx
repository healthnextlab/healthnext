import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "./SEOHead";
import SEOBreadcrumbs from "./Breadcrumbs";
import StickyBookCTA from "./StickyBookCTA";
import InternalLinks from "./InternalLinks";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface RelatedLink {
  label: string;
  href: string;
}

interface SEOPageLayoutProps {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  breadcrumbs: BreadcrumbItem[];
  faqs?: FAQItem[];
  relatedLinks?: RelatedLink[];
  ctaLabel: string;
  ctaService?: string;
  canonicalPath?: string;
  children: ReactNode;
}

const SEOPageLayout = ({
  seoTitle,
  metaDescription,
  h1,
  heroSubtitle,
  breadcrumbs,
  faqs,
  relatedLinks,
  ctaLabel,
  ctaService,
  canonicalPath,
  children,
}: SEOPageLayoutProps) => {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={seoTitle}
        description={metaDescription}
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        canonicalPath={canonicalPath}
      />
      <Navbar />
      <SEOBreadcrumbs items={breadcrumbs} />

      <main>
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-[hsl(var(--navy-dark))] via-primary to-[hsl(var(--navy-light))] py-16 md:py-20">
          <div className="container mx-auto px-4 relative z-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">
              {h1}
            </h1>
            <p className="text-lg text-white/75 mt-4 max-w-2xl">{heroSubtitle}</p>
            <Button
              size="lg"
              onClick={() => openBooking(ctaService)}
              className="mt-8 bg-white text-primary hover:bg-white/90 font-bold px-8 text-base shadow-lg"
            >
              {ctaLabel} <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </section>

        {children}

        {relatedLinks && relatedLinks.length > 0 && (
          <InternalLinks links={relatedLinks} />
        )}

        {/* Bottom CTA */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl font-extrabold text-white">Ready to Book?</h2>
            <p className="text-white/75 max-w-lg mx-auto">
              Schedule your appointment today and experience precision diagnostics with patient-first care.
            </p>
            <Button
              size="lg"
              onClick={() => openBooking(ctaService)}
              className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base"
            >
              {ctaLabel}
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBookCTA label={ctaLabel} service={ctaService} />
    </div>
  );
};

export default SEOPageLayout;
