import { Helmet } from "react-helmet-async";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  faqs?: FAQItem[];
  canonicalPath?: string;
}

const SEOHead = ({ title, description, breadcrumbs, faqs, canonicalPath }: SEOHeadProps) => {
  const siteUrl = "https://healthnext.pk";
  const canonical = canonicalPath ? `${siteUrl}${canonicalPath}` : undefined;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: "Health Next Diagnostics & Labs (Pvt) Ltd.",
    url: siteUrl,
    telephone: "+923001234567",
    address: {
      "@type": "PostalAddress",
      streetAddress: "G-8 Markaz",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    medicalSpecialty: "Diagnostic Laboratory",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${siteUrl}${item.href}`,
    })),
  };

  const faqSchema = faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
    </Helmet>
  );
};

export default SEOHead;
