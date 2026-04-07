import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEOPageLayout from "@/components/seo/SEOPageLayout";
import type { SEOPageData } from "@/data/seo-lab-tests";

interface SEOLabTestPageProps {
  data: SEOPageData;
}

const SEOLabTestPage = ({ data }: SEOLabTestPageProps) => {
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
      canonicalPath={`/tests/${data.slug}`}
    >
      {/* Content Sections */}
      <div className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-12">
          {data.sections.map((section, i) => (
            <section key={i} className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-4">{section.heading}</h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-muted-foreground leading-relaxed mb-3">
                  {p}
                </p>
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

          {/* FAQ Section */}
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

export default SEOLabTestPage;
