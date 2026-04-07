import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Tag } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import SEOPageLayout from "@/components/seo/SEOPageLayout";
import type { SEOPackagePageData } from "@/data/seo-packages";

interface SEOPackagePageProps {
  data: SEOPackagePageData;
}

const SEOPackagePage = ({ data }: SEOPackagePageProps) => {
  const { openBooking } = useBooking();

  return (
    <SEOPageLayout
      seoTitle={data.seoTitle}
      metaDescription={data.metaDescription}
      h1={data.h1}
      heroSubtitle={data.heroSubtitle}
      breadcrumbs={data.breadcrumbs}
      faqs={data.faqs}
      relatedLinks={data.relatedLinks}
      ctaLabel={data.ctaLabel}
      ctaService={data.ctaService}
      canonicalPath={`/packages/${data.slug}`}
    >
      <div className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-12">

          {/* Pricing Card */}
          {data.discountedPrice && (
            <section className="bg-gradient-to-br from-primary/5 to-accent/10 border-2 border-primary/20 rounded-2xl p-6 md:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="h-5 w-5 text-primary" />
                    <span className="text-sm font-semibold text-primary uppercase tracking-wide">Package Price</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl md:text-4xl font-extrabold text-foreground">
                      PKR {data.discountedPrice.toLocaleString()}
                    </span>
                    {data.price && (
                      <span className="text-lg text-muted-foreground line-through">
                        PKR {data.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                  {data.price && data.discountedPrice && (
                    <p className="text-sm text-primary font-semibold mt-1">
                      Save {Math.round(((data.price - data.discountedPrice) / data.price) * 100)}% — You save PKR {(data.price - data.discountedPrice).toLocaleString()}
                    </p>
                  )}
                </div>
                <Button
                  size="lg"
                  onClick={() => openBooking(data.ctaService)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 text-base shadow-lg whitespace-nowrap"
                >
                  Book Now <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </section>
          )}

          {/* Included Tests Table */}
          {data.includedTests && data.includedTests.length > 0 && (
            <section className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-4">What's Included</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 pr-4 font-semibold text-foreground">Test / Investigation</th>
                      <th className="text-left py-3 font-semibold text-foreground">Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.includedTests.map((item, i) => (
                      <tr key={i} className="border-b border-border/50">
                        <td className="py-2.5 pr-4 text-muted-foreground">{item.test}</td>
                        <td className="py-2.5 text-muted-foreground">{item.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Content Sections */}
          {data.sections.map((section, i) => (
            <section key={i} className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-4">{section.heading}</h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-muted-foreground leading-relaxed mb-3">{p}</p>
              ))}
              {section.bulletPoints && (
                <ul className="mt-3 space-y-2">
                  {section.bulletPoints.map((bp, k) => (
                    <li key={k} className="flex items-start gap-2 text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {bp}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* FAQ */}
          {data.faqs.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {data.faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-xl px-6">
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
        </div>
      </div>
    </SEOPageLayout>
  );
};

export default SEOPackagePage;
