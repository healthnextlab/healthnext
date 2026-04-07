import type { SEOPageData } from "./seo-lab-tests";

export interface PackageItem {
  test: string;
  category: string;
}

export interface SEOPackagePageData extends SEOPageData {
  includedTests?: PackageItem[];
  price?: number;
  discountedPrice?: number;
}

export const packagePages: SEOPackagePageData[] = [
  // 1. Health Plus
  {
    slug: "health-plus-package",
    seoTitle: "Health Plus Package Islamabad | 20% Off – Health Next",
    metaDescription: "Health Plus package at Health Next Islamabad — CBC, lipid profile, thyroid, HbA1c, Vitamin D & B12, hepatitis screening & more. PKR 21,208 (save 20%). Book now.",
    h1: "Health Plus Package — Comprehensive Health Screening",
    heroSubtitle: "13 essential tests covering blood, liver, kidney, thyroid, vitamins & hepatitis — all in one affordable package.",
    price: 26510,
    discountedPrice: 21208,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "Vitamin B12", category: "Immunology" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Vitamin D", category: "Immunology" },
      { test: "Serum Calcium", category: "Chemistry" },
      { test: "Hepatitis B and C", category: "Serology" },
      { test: "ESR", category: "Haematology" },
    ],
    sections: [
      {
        heading: "What's Included in the Health Plus Package?",
        paragraphs: [
          "The Health Plus Package at Health Next Diagnostics is a well-rounded health screening that evaluates your blood health, metabolic markers, organ function, vitamins, and infection status. With 13 targeted investigations, it covers the most common health concerns for adults of all ages.",
          "From diabetes markers (HbA1c, blood sugar) to thyroid function, lipid profiling, vitamin deficiencies (D & B12), and hepatitis B & C screening — this package delivers a thorough health snapshot in a single visit.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: [
          "We recommend the Health Plus Package for adults over 25 who want a comprehensive baseline health assessment. It's especially valuable for individuals with fatigue, family history of diabetes or thyroid disorders, or those who haven't had a check-up in over a year.",
        ],
        bulletPoints: [
          "Adults seeking annual health screening",
          "People with unexplained fatigue or weakness",
          "Individuals with family history of chronic diseases",
          "Anyone wanting a complete health baseline",
        ],
      },
      {
        heading: "Why Choose Health Next for Your Checkup?",
        paragraphs: [
          "Health Next Diagnostics is Islamabad's trusted name for precision diagnostics. All tests are processed in-house with ISO-standard equipment, and results are reviewed by qualified pathologists. Your report is typically available within 24 hours through our digital portal.",
        ],
      },
    ],
    faqs: [
      { question: "How much does the Health Plus Package cost?", answer: "The Health Plus Package is available at a discounted price of PKR 21,208 (original price PKR 26,510) — a 20% saving." },
      { question: "Do I need to fast for this package?", answer: "Yes, an overnight fast of 8–12 hours is recommended for accurate blood sugar and lipid profile results." },
      { question: "How long does it take to get results?", answer: "Most results are available within 24 hours through our online portal." },
      { question: "Is home sample collection available?", answer: "Yes, home collection is available for blood work. Contact us to schedule." },
    ],
    relatedLinks: [
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Well-Being Basic", href: "/packages/well-being-basic-package" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Health Plus Package",
    ctaService: "Health Plus Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Health Plus", href: "/packages/health-plus-package" },
    ],
  },

  // 2. Well-Being Executive (Male)
  {
    slug: "well-being-executive-male",
    seoTitle: "Well-Being Executive Male Package | Health Next Islamabad",
    metaDescription: "Executive male health screening in Islamabad — 19 tests including CBC, lipids, thyroid, Vitamin D & B12, hepatitis, HIV, PSA & more. PKR 30,610. Book now.",
    h1: "Well-Being Executive Package for Men",
    heroSubtitle: "Premium 19-test male health screening covering metabolic, hormonal, infection & cancer markers — the most thorough men's checkup available.",
    price: 38260,
    discountedPrice: 30610,
    includedTests: [
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Serum Electrolytes", category: "Chemistry" },
      { test: "Folic Acid", category: "Immunology" },
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "HBsAg (Hepatitis B)", category: "Serology" },
      { test: "Anti HCV (Hepatitis C)", category: "Serology" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "ESR", category: "Haematology" },
      { test: "HIV", category: "Serology" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Vitamin D", category: "Immunology" },
      { test: "Vitamin B12", category: "Immunology" },
      { test: "CRP", category: "Immunology" },
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "Calcium", category: "Chemistry" },
      { test: "PSA (>50 Years)", category: "Tumour Markers" },
    ],
    sections: [
      {
        heading: "What's Included in the Executive Male Package?",
        paragraphs: [
          "The Well-Being Executive Package for men is the most comprehensive male health screening offered by Health Next. It covers 19 investigations spanning organ function, metabolic health, infection screening, vitamin status, inflammatory markers, and prostate cancer screening (PSA for men over 50).",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["This premium package is ideal for men who want maximum diagnostic coverage:"],
        bulletPoints: [
          "Men over 35 seeking annual executive health screening",
          "Professionals with high-stress lifestyles",
          "Men with family history of heart disease, diabetes, or cancer",
          "Men over 50 who need prostate cancer screening (PSA)",
        ],
      },
      {
        heading: "Why Choose Health Next?",
        paragraphs: [
          "Health Next provides all 19 tests under one roof in a single visit. Results are reviewed by specialist pathologists and available within 24–48 hours. Our team provides personalised health recommendations based on your complete results.",
        ],
      },
    ],
    faqs: [
      { question: "What is the PSA test?", answer: "PSA (Prostate-Specific Antigen) is a cancer screening marker for prostate health, recommended for men over 50." },
      { question: "How much does this package cost?", answer: "The Well-Being Executive Male Package is PKR 30,610 (discounted from PKR 38,260)." },
      { question: "Do I need to fast?", answer: "Yes, overnight fasting of 8–12 hours is required for accurate lipid and blood sugar results." },
      { question: "How long do results take?", answer: "Most results are available within 24–48 hours." },
    ],
    relatedLinks: [
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
      { label: "Well-Being Basic", href: "/packages/well-being-basic-package" },
      { label: "Heart Screening", href: "/packages/heart-screening-package" },
      { label: "Diabetic Monitoring", href: "/packages/diabetic-monitoring-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Executive Male Package",
    ctaService: "Well-Being Executive Male",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
    ],
  },

  // 3. Basic Health
  {
    slug: "basic-health-package",
    seoTitle: "Basic Health Package Islamabad | PKR 6,440 – Health Next",
    metaDescription: "Affordable basic health package in Islamabad — CBC, lipid profile, blood sugar, ALT, creatinine & urine test. Only PKR 6,440. Book at Health Next today.",
    h1: "Basic Health Package — Affordable Essential Screening",
    heroSubtitle: "7 essential tests covering blood, cholesterol, sugar, liver, kidney & urine — your most affordable health check starting point.",
    price: 8050,
    discountedPrice: 6440,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "ESR", category: "Haematology" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "Alanine Transaminase (ALT)", category: "Chemistry" },
      { test: "Serum Creatinine", category: "Chemistry" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Basic Health Package is designed for individuals who want a quick, affordable overview of their health. It covers 7 fundamental investigations including blood count, cholesterol, blood sugar, liver enzyme (ALT), kidney function (creatinine), and urinalysis.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["The Basic Health Package is ideal for:"],
        bulletPoints: [
          "Young adults getting their first health check",
          "Budget-conscious individuals wanting essential screening",
          "People looking for a quick annual health overview",
          "Employees needing a basic fitness certificate",
        ],
      },
      {
        heading: "Why Choose Health Next?",
        paragraphs: [
          "Even at our most affordable price point, Health Next maintains the same high standards — ISO-grade equipment, qualified pathologists reviewing every result, and digital report access within 24 hours.",
        ],
      },
    ],
    faqs: [
      { question: "How much does the Basic Health Package cost?", answer: "Only PKR 6,440 (discounted from PKR 8,050) — the most affordable comprehensive screening option." },
      { question: "Is fasting required?", answer: "Yes, 8–12 hours fasting is recommended for accurate blood sugar and lipid results." },
      { question: "Can I upgrade to a bigger package later?", answer: "Yes, you can always add individual tests or upgrade to a Health Plus or Well-Being package." },
    ],
    relatedLinks: [
      { label: "Health Plus Package", href: "/packages/health-plus-package" },
      { label: "Well-Being Basic", href: "/packages/well-being-basic-package" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Basic Health Package",
    ctaService: "Basic Health Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Basic Health", href: "/packages/basic-health-package" },
    ],
  },

  // 4. Well-Being Basic
  {
    slug: "well-being-basic-package",
    seoTitle: "Well-Being Basic Package | Health Next Islamabad",
    metaDescription: "Well-Being Basic health package — liver, kidney, lipids, thyroid, electrolytes, CBC, HbA1c & more. PKR 15,120 at Health Next Islamabad. Book today.",
    h1: "Well-Being Basic Package",
    heroSubtitle: "10 key investigations covering organ function, thyroid, metabolic health & diabetes markers — a balanced mid-tier health screening.",
    price: 18900,
    discountedPrice: 15120,
    includedTests: [
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Serum Electrolytes", category: "Chemistry" },
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "ESR", category: "Haematology" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Blood Sugar", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Well-Being Basic Package provides a solid mid-tier health assessment with 10 investigations covering liver, kidney, thyroid, lipid, metabolic, and blood health. It bridges the gap between our Basic and Executive packages.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Ideal for adults who want more coverage than basic screening but don't need the full executive workup:"],
        bulletPoints: [
          "Adults 30–45 seeking thorough annual screening",
          "Individuals with early-stage metabolic concerns",
          "Those monitoring thyroid or sugar levels",
        ],
      },
      {
        heading: "Why Choose Health Next?",
        paragraphs: [
          "All tests are performed in-house at Health Next with results available within 24 hours. Our pathologists provide holistic review and recommendations with every package.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 15,120 (discounted from PKR 18,900)." },
      { question: "How does this differ from the Basic package?", answer: "It adds liver function tests, renal function tests, thyroid function, electrolytes, and HbA1c — giving much deeper insight." },
      { question: "Is fasting required?", answer: "Yes, 8–12 hours fasting for accurate blood sugar and lipid results." },
    ],
    relatedLinks: [
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Health Plus", href: "/packages/health-plus-package" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
    ctaLabel: "Book Well-Being Basic",
    ctaService: "Well-Being Basic Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Well-Being Basic", href: "/packages/well-being-basic-package" },
    ],
  },

  // 5. Well-Being Executive (Female)
  {
    slug: "well-being-executive-female",
    seoTitle: "Well-Being Executive Female Package | Health Next Islamabad",
    metaDescription: "Executive female health screening — 18 tests including CBC, thyroid, Vitamin D & B12, hepatitis, HIV, CRP & more. PKR 27,250. Book at Health Next.",
    h1: "Well-Being Executive Package for Women",
    heroSubtitle: "Premium 18-test female health screening covering metabolic, thyroid, vitamins, infection status & inflammatory markers.",
    price: 34060,
    discountedPrice: 27250,
    includedTests: [
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Serum Electrolytes", category: "Chemistry" },
      { test: "Folic Acid", category: "Immunology" },
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "HBsAg (Hepatitis B)", category: "Serology" },
      { test: "Anti HCV (Hepatitis C)", category: "Serology" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "ESR", category: "Haematology" },
      { test: "HIV", category: "Serology" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Vitamin D", category: "Immunology" },
      { test: "Vitamin B12", category: "Immunology" },
      { test: "CRP", category: "Immunology" },
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "Calcium", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Well-Being Executive Female Package is a comprehensive 18-test screening designed specifically for women's health needs. It covers organ function, metabolic markers, thyroid health, vitamins critical for women (D, B12, folic acid, calcium), infection screening, and inflammatory markers.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for women seeking thorough health evaluation:"],
        bulletPoints: [
          "Women over 30 seeking annual executive screening",
          "Women with fatigue, hair loss, or unexplained symptoms",
          "Those with family history of thyroid, diabetes, or osteoporosis",
          "Women planning pregnancy who need baseline health data",
        ],
      },
      {
        heading: "Why Choose Health Next?",
        paragraphs: [
          "All 18 tests are performed under one roof with results reviewed by specialist pathologists. Health Next offers a comfortable, private environment for women's health screening.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 27,250 (discounted from PKR 34,060) — a 20% saving." },
      { question: "How is this different from the male version?", answer: "The female package excludes PSA (prostate marker) and is tailored to women's health priorities including folic acid and calcium." },
      { question: "Is fasting required?", answer: "Yes, 8–12 hours fasting is recommended." },
    ],
    relatedLinks: [
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "PCOD Screening", href: "/packages/pcod-screening-package" },
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Executive Female Package",
    ctaService: "Well-Being Executive Female",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
  },

  // 6. Diabetic Screening
  {
    slug: "diabetic-screening-package",
    seoTitle: "Diabetic Screening Package Islamabad | PKR 9,040 – Health Next",
    metaDescription: "Diabetic screening package — blood sugar, HbA1c, lipid profile, liver, kidney & urine tests. PKR 9,040 at Health Next Islamabad. Book now.",
    h1: "Diabetic Screening Package",
    heroSubtitle: "6 targeted tests to screen for diabetes and its impact on liver, kidney & cardiovascular health.",
    price: 11300,
    discountedPrice: 9040,
    includedTests: [
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Diabetic Screening Package is designed to detect diabetes and evaluate its impact on key organs. It includes fasting blood sugar, HbA1c (3-month sugar average), lipid profile (cardiovascular risk), liver function, kidney function, and urinalysis.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["This package is recommended for:"],
        bulletPoints: [
          "Individuals with family history of diabetes",
          "Overweight or obese individuals",
          "People with symptoms like excessive thirst, frequent urination, or fatigue",
          "Anyone over 35 who has never been screened for diabetes",
        ],
      },
      {
        heading: "Why Early Screening Matters",
        paragraphs: [
          "Pakistan has one of the highest diabetes rates in the world. Many people are pre-diabetic without knowing it. Early screening allows lifestyle intervention before the disease progresses and causes organ damage.",
        ],
      },
    ],
    faqs: [
      { question: "How much does it cost?", answer: "PKR 9,040 (discounted from PKR 11,300)." },
      { question: "What is HbA1c?", answer: "HbA1c measures your average blood sugar over the past 2–3 months, providing a more comprehensive picture than a single fasting sugar test." },
      { question: "Is this the same as the Diabetic Monitoring package?", answer: "No. Diabetic Monitoring is for people already diagnosed with diabetes and includes additional tests like microalbuminuria, Vitamin D, and B12." },
    ],
    relatedLinks: [
      { label: "Diabetic Monitoring", href: "/packages/diabetic-monitoring-package" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Heart Screening", href: "/packages/heart-screening-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Diabetic Screening",
    ctaService: "Diabetic Screening Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
    ],
  },

  // 7. Diabetic Monitoring
  {
    slug: "diabetic-monitoring-package",
    seoTitle: "Diabetic Monitoring Package | Health Next Islamabad",
    metaDescription: "Diabetic monitoring package — blood sugar, HbA1c, lipids, liver, kidney, microalbuminuria, Vitamin D, B12 & folate. PKR 18,380. Book now.",
    h1: "Diabetic Monitoring Package",
    heroSubtitle: "9 tests for diagnosed diabetics — monitor sugar control, organ health, vitamin levels & early kidney damage.",
    price: 22970,
    discountedPrice: 18380,
    includedTests: [
      { test: "Blood Sugar", category: "Chemistry" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Liver Function Tests", category: "Chemistry" },
      { test: "Renal Function Tests", category: "Chemistry" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "Urine Microalbuminuria", category: "Urinalysis" },
      { test: "Serum B12 and Folate Levels", category: "Immunology" },
      { test: "Vitamin D", category: "Immunology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Diabetic Monitoring Package is designed for patients already diagnosed with diabetes. It includes all standard diabetic markers plus urine microalbuminuria (early kidney damage detection), Vitamin D, and B12/folate levels — commonly depleted in diabetic patients on metformin.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for:"],
        bulletPoints: [
          "Diagnosed diabetic patients needing regular monitoring",
          "Type 2 diabetics on metformin (which depletes B12)",
          "Diabetics wanting to check for early kidney complications",
          "Patients adjusting medications who need comprehensive metabolic data",
        ],
      },
      {
        heading: "Why Regular Monitoring Is Critical",
        paragraphs: [
          "Uncontrolled diabetes silently damages kidneys, heart, and nerves. Regular monitoring with HbA1c, microalbuminuria, and organ function tests allows your doctor to adjust treatment early and prevent complications.",
        ],
      },
    ],
    faqs: [
      { question: "How often should I get this package?", answer: "Every 3–6 months depending on your doctor's recommendation and sugar control." },
      { question: "What is microalbuminuria?", answer: "Microalbuminuria detects tiny amounts of protein in urine — the earliest sign of diabetic kidney disease, often years before symptoms appear." },
      { question: "What's the price?", answer: "PKR 18,380 (discounted from PKR 22,970)." },
    ],
    relatedLinks: [
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Heart Screening", href: "/packages/heart-screening-package" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Diabetic Monitoring",
    ctaService: "Diabetic Monitoring Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Diabetic Monitoring", href: "/packages/diabetic-monitoring-package" },
    ],
  },

  // 8. Female Infertility Screening
  {
    slug: "female-infertility-screening",
    seoTitle: "Female Infertility Screening Package | Health Next Islamabad",
    metaDescription: "Female infertility screening — FSH, LH, prolactin, estrogen, progesterone, testosterone, AMH, thyroid & blood sugar. PKR 23,280. Book now.",
    h1: "Female Infertility Screening Package",
    heroSubtitle: "9 hormone and metabolic tests to evaluate ovarian reserve, hormonal balance & fertility potential.",
    price: 29100,
    discountedPrice: 23280,
    includedTests: [
      { test: "Follicle Stimulating Hormone (FSH)", category: "Hormones" },
      { test: "Luteinizing Hormone (LH)", category: "Hormones" },
      { test: "Prolactin", category: "Hormones" },
      { test: "Estrogen", category: "Hormones" },
      { test: "Progesterone", category: "Hormones" },
      { test: "Testosterone", category: "Hormones" },
      { test: "Anti-Müllerian Hormone (AMH)", category: "Hormones" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Blood Sugar", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "This package evaluates the key hormonal markers that affect female fertility — including ovarian reserve (AMH), ovulation regulators (FSH, LH, estrogen, progesterone), and conditions that can impair fertility (thyroid disorders, elevated prolactin, insulin resistance).",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for women who:"],
        bulletPoints: [
          "Have been trying to conceive for 6+ months without success",
          "Have irregular or absent menstrual cycles",
          "Want to assess ovarian reserve before family planning",
          "Have PCOD symptoms and are planning pregnancy",
        ],
      },
      {
        heading: "Why Choose Health Next?",
        paragraphs: [
          "All hormonal tests are processed in-house with results reviewed by qualified pathologists. We provide clear, actionable reports to share with your gynaecologist or fertility specialist.",
        ],
      },
    ],
    faqs: [
      { question: "When in my cycle should I get tested?", answer: "Most hormonal tests are best done on day 2–3 of your menstrual cycle. Progesterone is tested on day 21. Consult your doctor for optimal timing." },
      { question: "What is AMH?", answer: "Anti-Müllerian Hormone reflects your ovarian reserve — the number of eggs remaining. It's the most reliable single marker of fertility potential." },
      { question: "What's the price?", answer: "PKR 23,280 (discounted from PKR 29,100)." },
    ],
    relatedLinks: [
      { label: "Male Infertility Screening", href: "/packages/male-infertility-screening" },
      { label: "PCOD Screening", href: "/packages/pcod-screening-package" },
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
    ctaLabel: "Book Female Infertility Screening",
    ctaService: "Female Infertility Screening",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
    ],
  },

  // 9. Male Infertility Screening
  {
    slug: "male-infertility-screening",
    seoTitle: "Male Infertility Screening Package | Health Next Islamabad",
    metaDescription: "Male infertility screening — FSH, LH, prolactin, testosterone, semen analysis, thyroid, HbA1c & lipid profile. PKR 25,320. Book now.",
    h1: "Male Infertility Screening Package",
    heroSubtitle: "11 tests covering hormonal profile, semen analysis, metabolic health & thyroid function for complete male fertility assessment.",
    price: 31650,
    discountedPrice: 25320,
    includedTests: [
      { test: "Follicle Stimulating Hormone (FSH)", category: "Hormones" },
      { test: "Luteinizing Hormone (LH)", category: "Hormones" },
      { test: "Prolactin", category: "Hormones" },
      { test: "Estrogen", category: "Hormones" },
      { test: "Progesterone", category: "Hormones" },
      { test: "Free Testosterone", category: "Hormones" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Semen Analysis", category: "Andrology" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Blood Sugar", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Male Infertility Screening evaluates 11 key markers including reproductive hormones (FSH, LH, testosterone, prolactin), semen analysis (sperm count, motility, morphology), and metabolic factors that can affect fertility (thyroid, diabetes, lipids).",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for men who:"],
        bulletPoints: [
          "Are part of a couple struggling to conceive",
          "Have low libido or erectile dysfunction",
          "Want to assess sperm health before planning a family",
          "Have a history of hormonal imbalances",
        ],
      },
      {
        heading: "Why Male Screening Matters",
        paragraphs: [
          "Male factors contribute to approximately 40–50% of infertility cases. A comprehensive male screening is essential for any couple investigating fertility issues — it's quick, non-invasive, and provides critical diagnostic data.",
        ],
      },
    ],
    faqs: [
      { question: "How should I prepare for the semen analysis?", answer: "Abstain from ejaculation for 2–5 days before the test. The sample should be collected at the lab for best results." },
      { question: "What's the price?", answer: "PKR 25,320 (discounted from PKR 31,650)." },
      { question: "Are results confidential?", answer: "Absolutely. All results are delivered securely through our digital portal with complete confidentiality." },
    ],
    relatedLinks: [
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Male Infertility Screening",
    ctaService: "Male Infertility Screening",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Male Infertility Screening", href: "/packages/male-infertility-screening" },
    ],
  },

  // 10. Acute Fever Package
  {
    slug: "acute-fever-package",
    seoTitle: "Acute Fever Package Islamabad | PKR 5,310 – Health Next",
    metaDescription: "Acute fever package — CBC, malaria parasite, ICT MP, ESR & CRP. Fast diagnosis for PKR 5,310 at Health Next Islamabad. Book now.",
    h1: "Acute Fever Package",
    heroSubtitle: "5 rapid diagnostic tests to identify the cause of acute fever — malaria, infection & inflammation markers.",
    price: 6640,
    discountedPrice: 5310,
    includedTests: [
      { test: "Blood Complete Picture", category: "Haematology" },
      { test: "Malaria Parasite Test", category: "Microbiology" },
      { test: "ICT MP (Malaria Rapid Test)", category: "Microbiology" },
      { test: "ESR", category: "Haematology" },
      { test: "CRP", category: "Immunology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Acute Fever Package provides rapid diagnostic tests to determine the cause of unexplained fever. It includes a complete blood picture, malaria detection (both microscopy and rapid ICT), and inflammatory markers (ESR, CRP) to guide treatment.",
        ],
      },
      {
        heading: "When Should You Get This Test?",
        paragraphs: ["Get this package if you have:"],
        bulletPoints: [
          "Fever lasting more than 2–3 days",
          "Chills, body aches, or headache with fever",
          "Recent travel to malaria-endemic areas",
          "Suspected viral or bacterial infection",
        ],
      },
      {
        heading: "Why Fast Diagnosis Matters",
        paragraphs: [
          "Untreated infections can escalate quickly. Rapid identification of the cause — whether malaria, bacterial infection, or viral illness — allows your doctor to start targeted treatment immediately.",
        ],
      },
    ],
    faqs: [
      { question: "How fast are the results?", answer: "Most results are available within 4–6 hours for urgent cases." },
      { question: "What's the price?", answer: "PKR 5,310 (discounted from PKR 6,640)." },
      { question: "What if I need more detailed testing?", answer: "Consider the Acute Fever Detail Package which adds dengue profile, blood culture, and urine culture." },
    ],
    relatedLinks: [
      { label: "Acute Fever Detail Package", href: "/packages/acute-fever-detail-package" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Acute Fever Package",
    ctaService: "Acute Fever Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Acute Fever Package", href: "/packages/acute-fever-package" },
    ],
  },

  // 11. Acute Fever Detail Package
  {
    slug: "acute-fever-detail-package",
    seoTitle: "Acute Fever Detail Package | Health Next Islamabad",
    metaDescription: "Comprehensive fever workup — CBC, malaria, dengue profile, blood & urine culture, ESR & CRP. PKR 14,990 at Health Next. Book now.",
    h1: "Acute Fever Detail Package",
    heroSubtitle: "9 comprehensive tests including dengue profile, blood & urine cultures — the complete fever workup for persistent or severe fever.",
    price: 18740,
    discountedPrice: 14990,
    includedTests: [
      { test: "Blood Complete Picture", category: "Haematology" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "Malaria Parasite Test", category: "Microbiology" },
      { test: "ICT MP (Malaria Rapid Test)", category: "Microbiology" },
      { test: "ESR", category: "Haematology" },
      { test: "CRP", category: "Immunology" },
      { test: "Dengue Profile (NS1, IgG, IgM)", category: "Serology" },
      { test: "Urine Culture", category: "Microbiology" },
      { test: "Blood Culture", category: "Microbiology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Acute Fever Detail Package is our most comprehensive fever investigation. It includes everything in the basic fever package plus dengue profile (NS1, IgG, IgM), blood culture, and urine culture — essential for identifying the exact pathogen causing persistent or severe fever.",
        ],
      },
      {
        heading: "When Should You Get This Package?",
        paragraphs: ["This detailed workup is recommended for:"],
        bulletPoints: [
          "High fever lasting more than 5 days",
          "Suspected dengue infection (joint pain, rash, low platelets)",
          "Fever not responding to initial antibiotics",
          "Severe symptoms requiring culture-based diagnosis",
        ],
      },
      {
        heading: "Blood & Urine Cultures",
        paragraphs: [
          "Cultures identify the exact bacteria causing infection and determine which antibiotics will be effective. This prevents unnecessary broad-spectrum antibiotic use and ensures targeted treatment.",
        ],
      },
    ],
    faqs: [
      { question: "How long do culture results take?", answer: "Preliminary results in 24–48 hours; final sensitivity results in 48–72 hours." },
      { question: "What's the price?", answer: "PKR 14,990 (discounted from PKR 18,740)." },
      { question: "Can I start with the basic fever package first?", answer: "Yes, the basic Acute Fever Package (PKR 5,310) covers initial screening. Upgrade to this if more investigation is needed." },
    ],
    relatedLinks: [
      { label: "Acute Fever Package", href: "/packages/acute-fever-package" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Fever Detail Package",
    ctaService: "Acute Fever Detail Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Acute Fever Detail", href: "/packages/acute-fever-detail-package" },
    ],
  },

  // 12. PCOD Screening
  {
    slug: "pcod-screening-package",
    seoTitle: "PCOD Screening Package Islamabad | Health Next",
    metaDescription: "PCOD/PCOS screening — CBC, FSH, LH, prolactin, estrogen, progesterone, testosterone, thyroid, lipids & fasting sugar. PKR 20,000. Book now.",
    h1: "PCOD / PCOS Screening Package",
    heroSubtitle: "9 hormonal and metabolic tests to diagnose Polycystic Ovarian Disease and assess related metabolic risk factors.",
    price: 25000,
    discountedPrice: 20000,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Follicle Stimulating Hormone (FSH)", category: "Hormones" },
      { test: "Luteinizing Hormone (LH)", category: "Hormones" },
      { test: "Prolactin", category: "Hormones" },
      { test: "Estrogen & Progesterone", category: "Hormones" },
      { test: "Testosterone", category: "Hormones" },
      { test: "Thyroid Function Tests", category: "Immunology" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Blood Sugar (Fasting)", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The PCOD Screening Package evaluates the hormonal imbalances that characterise polycystic ovarian disease — including elevated androgens, LH:FSH ratio, and metabolic markers like insulin resistance and dyslipidaemia that commonly accompany PCOD.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for women with:"],
        bulletPoints: [
          "Irregular or absent periods",
          "Acne, excess facial hair, or hair thinning",
          "Unexplained weight gain, especially around the waist",
          "Difficulty conceiving",
          "Family history of PCOD",
        ],
      },
      {
        heading: "Why Early PCOD Diagnosis Matters",
        paragraphs: [
          "PCOD affects up to 1 in 5 women of reproductive age. Left undiagnosed, it increases risk of diabetes, heart disease, and infertility. Early diagnosis allows effective management through lifestyle changes and medication.",
        ],
      },
    ],
    faqs: [
      { question: "When in my cycle should I get tested?", answer: "Ideally on day 2–3 of your menstrual cycle for accurate hormonal readings." },
      { question: "What's the price?", answer: "PKR 20,000 (discounted from PKR 25,000)." },
      { question: "Is an ultrasound included?", answer: "No, this package covers blood tests. A pelvic ultrasound can be booked separately for complete PCOD evaluation." },
    ],
    relatedLinks: [
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
    ],
    ctaLabel: "Book PCOD Screening",
    ctaService: "PCOD Screening Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "PCOD Screening", href: "/packages/pcod-screening-package" },
    ],
  },

  // 13. STD Screening
  {
    slug: "std-screening-package",
    seoTitle: "STD Screening Package Islamabad | PKR 6,400 – Health Next",
    metaDescription: "Confidential STD screening — Hepatitis B & C, HIV, syphilis & chlamydia/gonorrhoea testing. PKR 6,400 at Health Next Islamabad. Book now.",
    h1: "STD Screening Package",
    heroSubtitle: "4 confidential tests covering hepatitis, HIV, syphilis & chlamydia/gonorrhoea — private, accurate & judgment-free.",
    price: 8000,
    discountedPrice: 6400,
    includedTests: [
      { test: "Hepatitis B and C", category: "Serology" },
      { test: "Chlamydia Trachomatis & Neisseria Gonorrhoea (CTNG)", category: "Microbiology" },
      { test: "HIV", category: "Serology" },
      { test: "Syphilis Antibody", category: "Serology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The STD Screening Package covers the most common sexually transmitted infections — Hepatitis B & C, HIV, syphilis, and chlamydia/gonorrhoea (CTNG). All tests are processed confidentially with results available through our secure digital portal.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for anyone who:"],
        bulletPoints: [
          "Wants routine sexual health screening",
          "Is starting a new relationship",
          "Has had unprotected sexual contact",
          "Needs pre-marital or pre-employment screening",
        ],
      },
      {
        heading: "Complete Confidentiality",
        paragraphs: [
          "Health Next ensures complete privacy and confidentiality for all STD screening. Results are delivered securely through your private online portal. No information is shared without your explicit consent.",
        ],
      },
    ],
    faqs: [
      { question: "Is this test confidential?", answer: "Yes, 100% confidential. Results are available only through your secured portal." },
      { question: "What's the price?", answer: "PKR 6,400 (discounted from PKR 8,000)." },
      { question: "How soon after exposure can STDs be detected?", answer: "Most STDs can be detected within 2–4 weeks of exposure. For HIV, a window period of 4–6 weeks is recommended for accurate results." },
    ],
    relatedLinks: [
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book STD Screening",
    ctaService: "STD Screening Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "STD Screening", href: "/packages/std-screening-package" },
    ],
  },

  // 14. Hypertension in Pregnancy
  {
    slug: "hypertension-pregnancy-package",
    seoTitle: "Hypertension in Pregnancy Package | Health Next Islamabad",
    metaDescription: "Hypertension in pregnancy screening — CBC, liver function, uric acid, urine protein, protein/creatinine ratio & ultrasound. PKR 8,440. Book now.",
    h1: "Hypertension in Pregnancy Package",
    heroSubtitle: "6 targeted tests to monitor pre-eclampsia risk and organ function in hypertensive pregnancies.",
    price: 10550,
    discountedPrice: 8440,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Liver Function Test", category: "Chemistry" },
      { test: "Uric Acid", category: "Chemistry" },
      { test: "Urine for Protein", category: "Urinalysis" },
      { test: "Urine Protein/Creatinine Ratio", category: "Urinalysis" },
      { test: "Ultrasound Abdomen/Pelvis", category: "Imaging" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "This package monitors key indicators of pre-eclampsia and hypertension complications during pregnancy — liver function, uric acid, proteinuria, protein/creatinine ratio, and abdominal/pelvic ultrasound to assess fetal well-being.",
        ],
      },
      {
        heading: "Who Needs This Package?",
        paragraphs: ["Essential for pregnant women with:"],
        bulletPoints: [
          "Elevated blood pressure during pregnancy",
          "Previous history of pre-eclampsia",
          "Swelling, headaches, or visual changes during pregnancy",
          "Family history of pregnancy-related hypertension",
        ],
      },
      {
        heading: "Why Early Monitoring Saves Lives",
        paragraphs: [
          "Pre-eclampsia can progress rapidly and endanger both mother and baby. Regular monitoring of liver function, uric acid, and proteinuria allows early intervention and timely delivery planning.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 8,440 (discounted from PKR 10,550)." },
      { question: "Is this a one-time test?", answer: "Your obstetrician may recommend repeating these tests at regular intervals depending on your blood pressure readings." },
      { question: "Is the ultrasound included?", answer: "Yes, abdominal/pelvic ultrasound is included in this package." },
    ],
    relatedLinks: [
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
      { label: "Hypertension Screening (Female)", href: "/packages/hypertension-screening-female" },
      { label: "Recurrent Pregnancy Loss", href: "/packages/recurrent-pregnancy-loss-screening" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
    ctaLabel: "Book Hypertension in Pregnancy",
    ctaService: "Hypertension in Pregnancy Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Hypertension in Pregnancy", href: "/packages/hypertension-pregnancy-package" },
    ],
  },

  // 15. Hypertension Screening Female
  {
    slug: "hypertension-screening-female",
    seoTitle: "Hypertension Screening Female | Health Next Islamabad",
    metaDescription: "Female hypertension screening — CBC, kidney function, electrolytes, blood sugar, HbA1c, lipid profile & microalbuminuria. PKR 9,820. Book now.",
    h1: "Hypertension Screening Package for Women",
    heroSubtitle: "7 tests to evaluate hypertension causes and organ damage — kidney function, metabolic health & early kidney damage detection.",
    price: 12270,
    discountedPrice: 9820,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Renal Function Test", category: "Chemistry" },
      { test: "Serum Electrolytes", category: "Chemistry" },
      { test: "Blood Sugar (Fasting)", category: "Chemistry" },
      { test: "HbA1c", category: "Chemistry" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Urine Microalbuminuria", category: "Urinalysis" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "This package evaluates the causes and complications of hypertension in women — including kidney function, electrolytes, metabolic markers (sugar, HbA1c, lipids), and microalbuminuria (early kidney damage from high blood pressure).",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for women with:"],
        bulletPoints: [
          "Diagnosed hypertension needing organ damage assessment",
          "Family history of high blood pressure",
          "Blood pressure readings above 130/80 mmHg",
          "History of gestational hypertension",
        ],
      },
      {
        heading: "Why This Matters",
        paragraphs: [
          "Hypertension is a leading cause of heart disease and kidney failure. This screening evaluates whether high blood pressure has begun damaging your kidneys (microalbuminuria) and assesses co-existing metabolic risk factors.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 9,820 (discounted from PKR 12,270)." },
      { question: "Is this only for women?", answer: "This particular package is designed for women. A similar panel can be customised for men upon request." },
      { question: "Is fasting required?", answer: "Yes, 8–12 hours fasting for accurate blood sugar and lipid results." },
    ],
    relatedLinks: [
      { label: "Heart Screening Package", href: "/packages/heart-screening-package" },
      { label: "Hypertension in Pregnancy", href: "/packages/hypertension-pregnancy-package" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
    ctaLabel: "Book Hypertension Screening",
    ctaService: "Hypertension Screening Female",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Hypertension Screening (Female)", href: "/packages/hypertension-screening-female" },
    ],
  },

  // 16. Heart Screening Package
  {
    slug: "heart-screening-package",
    seoTitle: "Heart Screening Package Islamabad | Health Next",
    metaDescription: "Heart screening — CBC, troponin, hs-CRP, lipid profile, lipoprotein(a), homocysteine, thyroid & kidney function. PKR 21,640. Book now.",
    h1: "Heart Screening Package",
    heroSubtitle: "10 advanced cardiovascular risk markers — troponin, lipoprotein(a), homocysteine, hs-CRP, lipids & more.",
    price: 27050,
    discountedPrice: 21640,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "ESR", category: "Haematology" },
      { test: "Blood Sugar (Fasting)", category: "Chemistry" },
      { test: "Troponin I & T", category: "Cardiac Markers" },
      { test: "High-Sensitive CRP", category: "Immunology" },
      { test: "Lipid Profile", category: "Chemistry" },
      { test: "Lipoprotein (a)", category: "Chemistry" },
      { test: "Homocysteine", category: "Chemistry" },
      { test: "Thyroid Function Test", category: "Immunology" },
      { test: "Renal Function Test", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Heart Screening Package at Health Next includes 10 advanced cardiovascular markers. Beyond standard lipid profiling, it measures lipoprotein(a), homocysteine, high-sensitivity CRP, and troponin — markers that identify cardiovascular risk even when standard cholesterol is normal.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for:"],
        bulletPoints: [
          "Adults over 40 with family history of heart disease",
          "Patients with hypertension, diabetes, or high cholesterol",
          "Smokers or former smokers",
          "Those with sedentary lifestyles and high stress",
          "Anyone experiencing chest pain or shortness of breath",
        ],
      },
      {
        heading: "Advanced Markers Explained",
        paragraphs: [
          "Lipoprotein(a) is a genetic risk factor for heart disease not captured by standard lipid panels. Homocysteine and hs-CRP identify inflammation and metabolic risks. Troponin detects even subclinical cardiac muscle damage. Together, these markers provide the most comprehensive cardiovascular risk assessment available.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 21,640 (discounted from PKR 27,050)." },
      { question: "Is an ECG or echo included?", answer: "This package covers blood-based cardiac markers. ECG and echocardiography can be added separately." },
      { question: "Is fasting required?", answer: "Yes, 8–12 hours fasting for accurate lipid and blood sugar results." },
    ],
    relatedLinks: [
      { label: "Hypertension Screening (Female)", href: "/packages/hypertension-screening-female" },
      { label: "Diabetic Screening", href: "/packages/diabetic-screening-package" },
      { label: "Well-Being Executive (Male)", href: "/packages/well-being-executive-male" },
      { label: "Health Plus", href: "/packages/health-plus-package" },
    ],
    ctaLabel: "Book Heart Screening",
    ctaService: "Heart Screening Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Heart Screening", href: "/packages/heart-screening-package" },
    ],
  },

  // 17. Anemia Work-up (Adult)
  {
    slug: "anemia-workup-adult",
    seoTitle: "Anemia Work-up Adult Package | Health Next Islamabad",
    metaDescription: "Adult anemia workup — CBC with morphology, reticulocyte count, iron profile, B12, folate, kidney function & hemoglobin electrophoresis. PKR 19,080. Book now.",
    h1: "Anemia Work-up Package (Adult)",
    heroSubtitle: "6 specialised tests to diagnose the type and cause of anemia — iron deficiency, B12/folate deficiency, thalassemia & chronic disease.",
    price: 23850,
    discountedPrice: 19080,
    includedTests: [
      { test: "Complete Blood Picture and Morphology", category: "Haematology" },
      { test: "Reticulocyte Count", category: "Haematology" },
      { test: "Serum Iron Profile (Ferritin, Iron, TIBC)", category: "Chemistry" },
      { test: "Serum B12 and Folate Levels", category: "Immunology" },
      { test: "Renal Function Test", category: "Chemistry" },
      { test: "Hemoglobin Electrophoresis", category: "Haematology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The adult Anemia Work-up provides a comprehensive investigation into the cause of anemia. It differentiates between iron deficiency, B12/folate deficiency, chronic disease anemia, and hemoglobinopathies (thalassemia trait) — critical for targeted treatment.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for adults with:"],
        bulletPoints: [
          "Low hemoglobin found on routine testing",
          "Fatigue, weakness, or shortness of breath",
          "Pale skin, brittle nails, or hair loss",
          "Family history of thalassemia",
          "Heavy menstrual bleeding (women)",
        ],
      },
      {
        heading: "Why Identifying the Cause Matters",
        paragraphs: [
          "Not all anemia is iron deficiency. B12 deficiency, thalassemia trait, and kidney-related anemia require completely different treatments. The hemoglobin electrophoresis in this package is essential for thalassemia carrier detection — critical in Pakistan where carrier rates are high.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 19,080 (discounted from PKR 23,850)." },
      { question: "Is there a pediatric version?", answer: "Yes, the Anemia Work-up (Pediatric) package includes an additional stool test for children." },
      { question: "Is fasting required?", answer: "Fasting is preferred for accurate iron studies. Morning samples are recommended." },
    ],
    relatedLinks: [
      { label: "Anemia Work-up (Pediatric)", href: "/packages/anemia-workup-pediatric" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Health Plus", href: "/packages/health-plus-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Anemia Work-up",
    ctaService: "Anemia Work-up Adult",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Anemia Work-up (Adult)", href: "/packages/anemia-workup-adult" },
    ],
  },

  // 18. Anemia Work-up (Pediatric)
  {
    slug: "anemia-workup-pediatric",
    seoTitle: "Anemia Work-up Pediatric Package | Health Next Islamabad",
    metaDescription: "Pediatric anemia workup — CBC with morphology, reticulocyte count, iron profile, B12, folate, kidney function, Hb electrophoresis & stool R/E. PKR 18,400.",
    h1: "Anemia Work-up Package (Pediatric)",
    heroSubtitle: "7 specialised tests for children — includes stool examination to detect parasitic causes of anemia in addition to full anemia workup.",
    price: 23000,
    discountedPrice: 18400,
    includedTests: [
      { test: "Complete Blood Picture and Morphology", category: "Haematology" },
      { test: "Reticulocyte Count", category: "Haematology" },
      { test: "Serum Iron Profile (Ferritin, Iron, TIBC)", category: "Chemistry" },
      { test: "Serum B12 and Folate Levels", category: "Immunology" },
      { test: "Renal Function Test", category: "Chemistry" },
      { test: "Hemoglobin Electrophoresis", category: "Haematology" },
      { test: "Stool R/E", category: "Microbiology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Pediatric Anemia Work-up includes all tests from the adult package plus stool routine examination — essential for children where intestinal parasites (hookworm, roundworm) are a common cause of iron-deficiency anemia.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for children with:"],
        bulletPoints: [
          "Low hemoglobin on routine testing",
          "Fatigue, poor appetite, or slow growth",
          "Pica (eating non-food items like dirt or ice)",
          "Family history of thalassemia",
          "Recurrent infections or delayed development",
        ],
      },
      {
        heading: "Why Pediatric Anemia Needs Special Attention",
        paragraphs: [
          "Anemia in children can impair cognitive development, growth, and immune function. Identifying the root cause — whether nutritional deficiency, parasitic infection, or thalassemia — is essential for effective treatment and normal development.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 18,400 (discounted from PKR 23,000)." },
      { question: "What age group is this for?", answer: "Suitable for children from infancy through adolescence. Our phlebotomists are trained in pediatric blood collection." },
      { question: "Is home collection available for children?", answer: "Yes, home collection can be arranged for pediatric patients." },
    ],
    relatedLinks: [
      { label: "Anemia Work-up (Adult)", href: "/packages/anemia-workup-adult" },
      { label: "Basic Health Package", href: "/packages/basic-health-package" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Pediatric Anemia Work-up",
    ctaService: "Anemia Work-up Pediatric",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Anemia Work-up (Pediatric)", href: "/packages/anemia-workup-pediatric" },
    ],
  },

  // 19. Recurrent Pregnancy Loss
  {
    slug: "recurrent-pregnancy-loss-screening",
    seoTitle: "Recurrent Pregnancy Loss Screening | Health Next Islamabad",
    metaDescription: "Recurrent miscarriage screening — CBC, Rh antibody, thrombophilia, TORCH, ANA & anti-dsDNA. PKR 37,768 at Health Next Islamabad. Book now.",
    h1: "Recurrent Pregnancy Loss Screening",
    heroSubtitle: "6 specialised tests to investigate autoimmune, thrombophilic & infectious causes of recurrent miscarriage.",
    price: 47210,
    discountedPrice: 37768,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Rh Antibody Titer", category: "Serology" },
      { test: "Thrombophilia Profile", category: "Coagulation" },
      { test: "TORCH Profile", category: "Serology" },
      { test: "ANA Screening", category: "Immunology" },
      { test: "Anti DS DNA", category: "Immunology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "This package investigates the three major categories of recurrent pregnancy loss — autoimmune (ANA, anti-dsDNA), thrombophilic (clotting disorders), and infectious (TORCH) — along with Rh incompatibility and blood disorders. It provides critical data for your obstetrician to guide treatment in future pregnancies.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for women who have experienced:"],
        bulletPoints: [
          "Two or more pregnancy losses (miscarriages)",
          "Unexplained stillbirth",
          "Recurrent early pregnancy failure",
          "Family history of autoimmune disease or clotting disorders",
        ],
      },
      {
        heading: "Understanding the Results",
        paragraphs: [
          "Thrombophilia (blood clotting tendency) is a treatable cause of pregnancy loss — simple blood thinners can prevent recurrence. TORCH infections can be treated or managed. Autoimmune factors guide immunological treatment protocols. Early diagnosis transforms outcomes.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 37,768 (discounted from PKR 47,210)." },
      { question: "What does TORCH stand for?", answer: "Toxoplasmosis, Other (syphilis, HIV), Rubella, Cytomegalovirus, Herpes — infections that can cause pregnancy loss or birth defects." },
      { question: "When should I get tested?", answer: "Ideally after 2 or more pregnancy losses, before attempting another pregnancy. Testing can be done at any time in your cycle." },
    ],
    relatedLinks: [
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
      { label: "Hypertension in Pregnancy", href: "/packages/hypertension-pregnancy-package" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
    ],
    ctaLabel: "Book Pregnancy Loss Screening",
    ctaService: "Recurrent Pregnancy Loss Screening",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Recurrent Pregnancy Loss", href: "/packages/recurrent-pregnancy-loss-screening" },
    ],
  },

  // 20. Bone & Joint Profile
  {
    slug: "bone-joint-profile",
    seoTitle: "Bone & Joint Profile Package | Health Next Islamabad",
    metaDescription: "Bone & joint health profile — Vitamin D, calcium, uric acid, ALP, phosphorus, CBC, ESR, CRP, C3/C4, TSH & CPK. PKR 15,370. Book now.",
    h1: "Bone & Joint Profile Package",
    heroSubtitle: "11 tests to evaluate bone density risk, joint inflammation, autoimmune markers & metabolic bone health.",
    price: 19210,
    discountedPrice: 15370,
    includedTests: [
      { test: "Vitamin D", category: "Immunology" },
      { test: "Serum Calcium", category: "Chemistry" },
      { test: "Uric Acid", category: "Chemistry" },
      { test: "Alkaline Phosphatase", category: "Chemistry" },
      { test: "Phosphorus", category: "Chemistry" },
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "ESR", category: "Haematology" },
      { test: "CRP", category: "Immunology" },
      { test: "C3 & C4 Levels", category: "Immunology" },
      { test: "Thyroid Stimulating Hormone (TSH)", category: "Immunology" },
      { test: "CPK (Creatine Phosphokinase)", category: "Chemistry" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Bone & Joint Profile is a comprehensive panel evaluating bone metabolism (Vitamin D, calcium, phosphorus, ALP), joint inflammation (ESR, CRP, uric acid), autoimmune markers (C3, C4), muscle enzymes (CPK), and thyroid function — which directly affects bone health.",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Recommended for:"],
        bulletPoints: [
          "People with joint pain, stiffness, or swelling",
          "Postmenopausal women at risk of osteoporosis",
          "Individuals with Vitamin D deficiency symptoms",
          "Those with suspected gout (elevated uric acid)",
          "Patients with suspected autoimmune arthritis",
        ],
      },
      {
        heading: "Comprehensive Musculoskeletal Assessment",
        paragraphs: [
          "This package differentiates between common causes of bone and joint problems — osteoporosis, gout, rheumatoid arthritis, thyroid-related bone loss, and vitamin D deficiency. Each condition requires different treatment, making accurate diagnosis essential.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 15,370 (discounted from PKR 19,210)." },
      { question: "Is a DEXA scan included?", answer: "No, this package covers blood tests. DEXA scan for bone density can be booked separately." },
      { question: "Is fasting required?", answer: "Fasting is not strictly required but morning samples are preferred for consistency." },
    ],
    relatedLinks: [
      { label: "Health Plus", href: "/packages/health-plus-package" },
      { label: "Well-Being Basic", href: "/packages/well-being-basic-package" },
      { label: "Anemia Work-up (Adult)", href: "/packages/anemia-workup-adult" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Bone & Joint Profile",
    ctaService: "Bone & Joint Profile",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Bone & Joint Profile", href: "/packages/bone-joint-profile" },
    ],
  },

  // 21. Antenatal Package
  {
    slug: "antenatal-package",
    seoTitle: "Antenatal Package Islamabad | Health Next",
    metaDescription: "Antenatal pregnancy package — CBC, blood group, Rh antibody, liver, kidney, glucose challenge, hepatitis, Hb electrophoresis & TORCH. PKR 24,890. Book now.",
    h1: "Antenatal Package — Complete Pregnancy Screening",
    heroSubtitle: "11 essential tests for a safe pregnancy — blood group, Rh antibody, hepatitis, TORCH, glucose challenge & hemoglobin electrophoresis.",
    price: 31110,
    discountedPrice: 24890,
    includedTests: [
      { test: "Complete Blood Picture", category: "Haematology" },
      { test: "Blood Group", category: "Haematology" },
      { test: "Rh Antibody Titer", category: "Serology" },
      { test: "Blood Sugar (Fasting)", category: "Chemistry" },
      { test: "Liver Function Test", category: "Chemistry" },
      { test: "Renal Function Test", category: "Chemistry" },
      { test: "Urine Routine Examination", category: "Urinalysis" },
      { test: "Glucose Challenge Test", category: "Chemistry" },
      { test: "Hepatitis Profile", category: "Serology" },
      { test: "Hemoglobin Electrophoresis", category: "Haematology" },
      { test: "TORCH Profile", category: "Serology" },
    ],
    sections: [
      {
        heading: "What's Included?",
        paragraphs: [
          "The Antenatal Package provides all essential investigations recommended during pregnancy — from blood group and Rh antibody status to infection screening (hepatitis, TORCH), gestational diabetes testing (glucose challenge), and thalassemia carrier detection (hemoglobin electrophoresis).",
        ],
      },
      {
        heading: "Who Should Get This Package?",
        paragraphs: ["Essential for:"],
        bulletPoints: [
          "All pregnant women during the first trimester",
          "Women planning pregnancy who want pre-conception screening",
          "High-risk pregnancies requiring comprehensive baseline data",
          "Women with no prior antenatal screening",
        ],
      },
      {
        heading: "Why Antenatal Screening Is Critical",
        paragraphs: [
          "Antenatal screening detects conditions that can affect both mother and baby — gestational diabetes, Rh incompatibility, infections, and thalassemia carrier status. Early detection allows proper management and significantly improves pregnancy outcomes.",
        ],
      },
    ],
    faqs: [
      { question: "What's the price?", answer: "PKR 24,890 (discounted from PKR 31,110)." },
      { question: "When should I get this done?", answer: "Ideally during the first trimester (weeks 8–12). Some tests like glucose challenge are done at 24–28 weeks." },
      { question: "Why is hemoglobin electrophoresis important?", answer: "It detects thalassemia carrier status. If both parents are carriers, the baby has a 25% risk of thalassemia major — a serious blood disorder." },
      { question: "What is TORCH screening?", answer: "TORCH screens for infections (Toxoplasmosis, Rubella, CMV, Herpes) that can cause birth defects or pregnancy complications." },
    ],
    relatedLinks: [
      { label: "Hypertension in Pregnancy", href: "/packages/hypertension-pregnancy-package" },
      { label: "Recurrent Pregnancy Loss", href: "/packages/recurrent-pregnancy-loss-screening" },
      { label: "Female Infertility Screening", href: "/packages/female-infertility-screening" },
      { label: "Well-Being Executive (Female)", href: "/packages/well-being-executive-female" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book Antenatal Package",
    ctaService: "Antenatal Package",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/services/pathology" },
      { label: "Antenatal Package", href: "/packages/antenatal-package" },
    ],
  },
];
