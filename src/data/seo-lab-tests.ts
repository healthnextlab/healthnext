export interface SEOSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface SEOPageData {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  sections: SEOSection[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string }[];
  ctaLabel: string;
  ctaService: string;
  breadcrumbs: { label: string; href: string }[];
}

export const labTestPages: SEOPageData[] = [
  {
    slug: "cbc-test-islamabad",
    seoTitle: "CBC Test in Islamabad | Health Next Diagnostics",
    metaDescription: "Get an accurate CBC (Complete Blood Count) test in Islamabad at Health Next Diagnostics. Same-day results, certified labs, and home sample collection available.",
    h1: "CBC Test in Islamabad",
    heroSubtitle: "Complete Blood Count — the most fundamental blood test for overall health screening, infection detection, and disease monitoring.",
    sections: [
      {
        heading: "What Is a CBC Test?",
        paragraphs: [
          "A Complete Blood Count (CBC) is one of the most commonly ordered blood tests worldwide. It measures several key components of your blood, including red blood cells (RBCs), white blood cells (WBCs), haemoglobin, haematocrit, and platelets. These values give your doctor a comprehensive snapshot of your overall health.",
          "At Health Next Diagnostics in Islamabad, our CBC test is performed using advanced automated haematology analysers that deliver highly accurate and reproducible results. Whether you are getting a routine checkup or investigating specific symptoms, the CBC is typically the first test your physician will recommend."
        ],
      },
      {
        heading: "Why Is the CBC Test Done?",
        paragraphs: [
          "The CBC test serves multiple clinical purposes. It helps detect a wide range of conditions including infections, anaemia, clotting disorders, and immune system abnormalities. Doctors frequently use it as a baseline screening tool during annual health exams.",
        ],
        bulletPoints: [
          "Detect infections and inflammatory conditions",
          "Diagnose anaemia and its underlying cause",
          "Monitor ongoing treatments like chemotherapy",
          "Evaluate unexplained fatigue, bruising, or fever",
          "Pre-surgical screening to ensure safe procedures",
        ],
      },
      {
        heading: "Who Should Get a CBC Test?",
        paragraphs: [
          "A CBC is recommended for virtually everyone as part of a routine health screening. However, certain individuals should prioritise this test. If you experience persistent fatigue, unexplained weight loss, recurring infections, easy bruising, or unusual bleeding, a CBC can provide essential diagnostic information.",
          "Pregnant women, children, elderly patients, and those with chronic illnesses such as diabetes or kidney disease should have regular CBC tests as part of their ongoing care plan.",
        ],
      },
      {
        heading: "How to Prepare for a CBC Test",
        paragraphs: [
          "One of the advantages of a CBC test is that it generally requires no special preparation. You can eat and drink normally before the test unless your doctor has also ordered additional tests that require fasting, such as a blood glucose or lipid profile.",
          "Stay well-hydrated before your appointment for a smoother blood draw. If you are on any medications, inform the phlebotomist beforehand, as certain drugs can affect blood cell counts.",
        ],
      },
      {
        heading: "Understanding Normal CBC Ranges",
        paragraphs: [
          "While your doctor is the best person to interpret your results in context, general reference ranges for adults are as follows. Please note that these are approximate and may vary slightly between laboratories.",
        ],
        bulletPoints: [
          "WBC: 4,000–11,000 cells/mcL",
          "RBC: 4.5–5.5 million cells/mcL (men), 4.0–5.0 million cells/mcL (women)",
          "Haemoglobin: 13.5–17.5 g/dL (men), 12.0–16.0 g/dL (women)",
          "Platelets: 150,000–400,000 cells/mcL",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: [
          "At Health Next Diagnostics, your CBC results are typically available within 4–6 hours of sample collection. You can access your report digitally through our online report portal, making it convenient to share with your physician immediately.",
        ],
      },
      {
        heading: "Why Choose Health Next for Your CBC Test",
        paragraphs: [
          "Health Next Diagnostics is Islamabad's trusted integrated diagnostic centre. Our haematology department uses state-of-the-art 5-part differential analysers for precise cell counting and morphological assessment. Every test undergoes rigorous internal quality control, and our experienced pathologists review abnormal results personally.",
          "We also offer home sample collection across Islamabad, so you can get tested from the comfort of your home. With same-day digital reports and affordable pricing, Health Next makes essential diagnostics accessible and hassle-free.",
        ],
      },
    ],
    faqs: [
      { question: "How much does a CBC test cost in Islamabad?", answer: "At Health Next Diagnostics, CBC testing is affordably priced. Contact us or visit our booking page for current rates. We also offer discounted packages that include CBC along with other essential tests." },
      { question: "Do I need to fast before a CBC test?", answer: "No, fasting is generally not required for a CBC test. However, if your doctor has ordered additional tests alongside the CBC, some may require fasting. Always confirm with your physician." },
      { question: "How long does it take to get CBC results?", answer: "Results are typically available within 4–6 hours at Health Next Diagnostics. You can view and download your report from our online portal." },
      { question: "Can I get a CBC test at home in Islamabad?", answer: "Yes, Health Next offers home sample collection across Islamabad. Book through our website or call us to schedule a convenient time." },
      { question: "What does a high WBC count indicate?", answer: "An elevated WBC count can indicate an infection, inflammation, stress response, or in rare cases, a blood disorder. Your doctor will interpret the result in the context of your symptoms and medical history." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup Package", href: "/packages/full-body-checkup-islamabad" },
      { label: "View Your Report", href: "/view-report" },
      { label: "Lipid Profile Test", href: "/tests/lipid-profile-test-islamabad" },
      { label: "Thyroid Function Test", href: "/tests/thyroid-function-test-islamabad" },
    ],
    ctaLabel: "Book CBC Test",
    ctaService: "CBC Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "CBC Test", href: "/tests/cbc-test-islamabad" },
    ],
  },
  {
    slug: "lipid-profile-test-islamabad",
    seoTitle: "Lipid Profile Test in Islamabad | Health Next Labs",
    metaDescription: "Accurate lipid profile test in Islamabad at Health Next Diagnostics. Check cholesterol, HDL, LDL & triglycerides. Home collection available. Same-day reports.",
    h1: "Lipid Profile Test in Islamabad",
    heroSubtitle: "Comprehensive cholesterol and lipid screening to assess your cardiovascular risk and guide preventive care.",
    sections: [
      {
        heading: "What Is a Lipid Profile Test?",
        paragraphs: [
          "A lipid profile, also known as a lipid panel or cholesterol test, measures the levels of specific fats in your blood. It typically includes total cholesterol, LDL (low-density lipoprotein) cholesterol, HDL (high-density lipoprotein) cholesterol, and triglycerides. These measurements are essential for evaluating your risk of cardiovascular disease.",
          "At Health Next Diagnostics in Islamabad, we use advanced clinical chemistry analysers to deliver precise lipid measurements. The lipid profile is one of the most important tests for adults over 30 and anyone with risk factors for heart disease.",
        ],
      },
      {
        heading: "Why Is the Lipid Profile Test Done?",
        paragraphs: [
          "Heart disease remains one of the leading causes of death in Pakistan. A lipid profile helps identify individuals at risk before symptoms develop, enabling early intervention through lifestyle changes or medication.",
        ],
        bulletPoints: [
          "Screen for dyslipidaemia (abnormal cholesterol levels)",
          "Assess risk of coronary artery disease and stroke",
          "Monitor response to cholesterol-lowering medications",
          "Evaluate metabolic syndrome risk factors",
          "Guide dietary and exercise recommendations",
        ],
      },
      {
        heading: "Who Should Get a Lipid Profile Test?",
        paragraphs: [
          "The American Heart Association recommends lipid screening for all adults aged 20 and older every four to six years. More frequent testing is advised for individuals with existing risk factors such as family history of heart disease, diabetes, obesity, smoking, hypertension, or sedentary lifestyle.",
          "In Pakistan, where dietary habits often include high-fat foods, regular lipid monitoring is particularly important. Children and adolescents with a family history of premature heart disease may also benefit from early screening.",
        ],
      },
      {
        heading: "Preparation for the Lipid Profile Test",
        paragraphs: [
          "For the most accurate results, you should fast for 9–12 hours before a lipid profile test. This means no food or beverages other than water during the fasting period. Typically, an early morning appointment after an overnight fast works best.",
          "Continue taking your regular medications unless your doctor advises otherwise. Avoid alcohol for at least 24 hours before the test, as it can significantly affect triglyceride levels.",
        ],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: [
          "The following are general desirable ranges for adults. Your doctor will interpret these in the context of your overall health profile and risk factors.",
        ],
        bulletPoints: [
          "Total Cholesterol: Below 200 mg/dL (desirable)",
          "LDL Cholesterol: Below 100 mg/dL (optimal)",
          "HDL Cholesterol: Above 40 mg/dL (men), above 50 mg/dL (women)",
          "Triglycerides: Below 150 mg/dL (normal)",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: [
          "Lipid profile results at Health Next Diagnostics are available within 6–8 hours. Digital reports are accessible through our online portal, and you can also receive them via WhatsApp for immediate sharing with your cardiologist or physician.",
        ],
      },
      {
        heading: "Why Choose Health Next for Lipid Testing",
        paragraphs: [
          "Health Next Diagnostics provides laboratory services backed by rigorous quality assurance. Our chemistry department operates under strict SOPs with daily calibration and internal quality control checks. Our pathologists review every abnormal lipid panel to ensure clinical accuracy.",
          "With convenient home sample collection, affordable pricing, and same-day digital reports, Health Next is Islamabad's preferred choice for lipid profile testing. Our integrated model also allows you to consult our in-house cardiologist immediately if your results indicate elevated cardiovascular risk.",
        ],
      },
    ],
    faqs: [
      { question: "Do I need to fast for a lipid profile test?", answer: "Yes, fasting for 9–12 hours is recommended for accurate lipid profile results. You may drink water during the fasting period." },
      { question: "How often should I get a lipid profile?", answer: "Adults should get a lipid profile every 4–6 years. If you have risk factors like diabetes, hypertension, or family history of heart disease, more frequent testing is recommended." },
      { question: "What is the difference between good and bad cholesterol?", answer: "HDL is considered 'good' cholesterol as it helps remove other forms of cholesterol from your bloodstream. LDL is 'bad' cholesterol — high levels can lead to plaque buildup in arteries, increasing heart disease risk." },
      { question: "Can I get a lipid test done at home?", answer: "Yes, Health Next offers home sample collection across Islamabad. Book online and our trained phlebotomist will visit at your preferred time." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Cardiac Screening Package", href: "/packages/cardiac-screening-package" },
      { label: "Blood Sugar / HbA1c Test", href: "/tests/blood-sugar-hba1c-test-islamabad" },
      { label: "Cardiologist in Islamabad", href: "/specialists/cardiologist-islamabad" },
      { label: "View Your Report", href: "/view-report" },
    ],
    ctaLabel: "Book Lipid Profile",
    ctaService: "Lipid Profile",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Lipid Profile", href: "/tests/lipid-profile-test-islamabad" },
    ],
  },
  {
    slug: "thyroid-function-test-islamabad",
    seoTitle: "Thyroid Function Test Islamabad | Health Next",
    metaDescription: "Thyroid function test (TFT) in Islamabad — TSH, T3, T4 testing with same-day results at Health Next Diagnostics. Home sample collection available across Islamabad.",
    h1: "Thyroid Function Test in Islamabad",
    heroSubtitle: "Comprehensive thyroid screening including TSH, Free T3, and Free T4 — essential for diagnosing thyroid disorders accurately.",
    sections: [
      {
        heading: "What Is a Thyroid Function Test?",
        paragraphs: [
          "A thyroid function test (TFT) measures how well your thyroid gland is working. The thyroid is a butterfly-shaped gland in your neck that produces hormones regulating metabolism, energy levels, heart rate, and body temperature. A standard TFT includes TSH (Thyroid-Stimulating Hormone), Free T3 (Triiodothyronine), and Free T4 (Thyroxine).",
          "At Health Next Diagnostics in Islamabad, thyroid testing is performed using immunoassay technology that delivers precise hormone measurements. Whether you suspect a thyroid condition or need monitoring for an existing one, our TFT provides the clinical data your doctor needs.",
        ],
      },
      {
        heading: "Why Is Thyroid Testing Important?",
        paragraphs: [
          "Thyroid disorders are among the most common endocrine conditions in Pakistan, particularly affecting women. An underactive thyroid (hypothyroidism) or overactive thyroid (hyperthyroidism) can cause a wide range of symptoms that often mimic other conditions.",
        ],
        bulletPoints: [
          "Diagnose hypothyroidism or hyperthyroidism",
          "Monitor thyroid medication dosage (e.g., levothyroxine)",
          "Investigate unexplained weight changes",
          "Assess fatigue, mood changes, and hair loss",
          "Screen during pregnancy for gestational thyroid issues",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "Thyroid testing is recommended for anyone experiencing symptoms such as unexplained weight gain or loss, chronic fatigue, cold or heat intolerance, hair thinning, dry skin, or mood disturbances. Women over 35, pregnant women, individuals with a family history of thyroid disease, and those with autoimmune conditions should be screened regularly.",
        ],
      },
      {
        heading: "Preparation for the Test",
        paragraphs: [
          "Generally, no fasting is required for a thyroid function test. However, it is best to have the blood drawn in the early morning, as TSH levels naturally fluctuate throughout the day and are highest in the morning. If you are already taking thyroid medication, your doctor may advise you to delay your morning dose until after the blood draw.",
        ],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: [
          "Reference ranges may vary slightly between laboratories. The following are general adult reference values:",
        ],
        bulletPoints: [
          "TSH: 0.4–4.0 mIU/L",
          "Free T3: 2.3–4.2 pg/mL",
          "Free T4: 0.8–1.8 ng/dL",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: [
          "Thyroid function test results at Health Next are typically available within 6–8 hours. Reports are accessible digitally through our online portal for easy sharing with your endocrinologist or general physician.",
        ],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics uses advanced immunoassay platforms for thyroid hormone measurement, ensuring high sensitivity and specificity. Our team includes experienced pathologists who review thyroid panels in clinical context, flagging results that may require urgent attention.",
          "With home sample collection available across Islamabad, competitive pricing, and rapid digital reporting, Health Next is the ideal choice for thyroid screening and monitoring.",
        ],
      },
    ],
    faqs: [
      { question: "What does a high TSH level mean?", answer: "A high TSH level often indicates hypothyroidism — your thyroid is not producing enough hormones. Your doctor will correlate this with Free T3 and T4 levels and your symptoms before making a diagnosis." },
      { question: "Can thyroid problems cause weight gain?", answer: "Yes, hypothyroidism (underactive thyroid) commonly causes weight gain due to a slowed metabolism. A thyroid function test can help determine if your thyroid is contributing to weight changes." },
      { question: "How often should thyroid levels be checked?", answer: "If you are on thyroid medication, testing every 6–8 weeks initially and then every 6–12 months is typical. For screening purposes, every 1–2 years is generally sufficient for at-risk individuals." },
      { question: "Is thyroid testing available at home?", answer: "Yes, Health Next offers convenient home sample collection for thyroid testing across Islamabad. Book online or call us." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "CBC Test", href: "/tests/cbc-test-islamabad" },
      { label: "Vitamin D Test", href: "/tests/vitamin-d-test-islamabad" },
      { label: "View Your Report", href: "/view-report" },
    ],
    ctaLabel: "Book Thyroid Test",
    ctaService: "Thyroid Function Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Thyroid Function Test", href: "/tests/thyroid-function-test-islamabad" },
    ],
  },
  {
    slug: "liver-function-test-islamabad",
    seoTitle: "Liver Function Test in Islamabad | Health Next",
    metaDescription: "Comprehensive liver function test (LFT) in Islamabad at Health Next Diagnostics. Measure ALT, AST, bilirubin & more. Same-day results. Home collection available.",
    h1: "Liver Function Test (LFT) in Islamabad",
    heroSubtitle: "Comprehensive liver panel measuring key enzymes and proteins to assess liver health, detect disease, and monitor treatment.",
    sections: [
      {
        heading: "What Is a Liver Function Test?",
        paragraphs: [
          "A liver function test (LFT) is a group of blood tests that measure enzymes, proteins, and substances produced or processed by the liver. The standard panel includes ALT (Alanine Aminotransferase), AST (Aspartate Aminotransferase), ALP (Alkaline Phosphatase), total and direct bilirubin, albumin, and total protein.",
          "Your liver performs over 500 vital functions including detoxification, protein synthesis, and bile production. LFTs help detect liver damage, inflammation, or dysfunction before symptoms become severe. At Health Next Diagnostics, our chemistry laboratory delivers accurate LFT results using calibrated clinical analysers.",
        ],
      },
      {
        heading: "Why Is the LFT Done?",
        paragraphs: ["Liver function tests serve several clinical purposes:"],
        bulletPoints: [
          "Screen for liver diseases such as hepatitis B and C",
          "Monitor liver health in patients taking certain medications",
          "Evaluate jaundice, abdominal pain, or unexplained fatigue",
          "Assess liver function before surgery",
          "Track progression of known liver conditions like fatty liver disease or cirrhosis",
        ],
      },
      {
        heading: "Who Should Get an LFT?",
        paragraphs: [
          "An LFT is important for anyone with risk factors for liver disease. This includes individuals with a history of hepatitis, heavy alcohol use, obesity, diabetes, or those taking long-term medications that may affect the liver. In Pakistan, where hepatitis B and C prevalence is significant, regular liver screening is particularly important.",
          "If you experience symptoms such as yellowing of the skin or eyes, dark urine, nausea, abdominal swelling, or persistent fatigue, an LFT should be performed promptly.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: [
          "Fasting for 8–12 hours may be recommended for more accurate bilirubin and albumin measurements. Drink water normally. Inform your doctor about any medications or supplements you are taking, as some can affect liver enzyme levels.",
        ],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: ["Typical reference ranges for key LFT parameters in adults:"],
        bulletPoints: [
          "ALT: 7–56 U/L",
          "AST: 10–40 U/L",
          "ALP: 44–147 U/L",
          "Total Bilirubin: 0.1–1.2 mg/dL",
          "Albumin: 3.5–5.0 g/dL",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["LFT results at Health Next Diagnostics are typically ready within 6–8 hours. Access your report digitally through our online portal or receive it via WhatsApp."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics provides comprehensive liver panels with rigorous quality assurance. Our laboratory team follows strict SOPs, and abnormal results are reviewed by our pathologists for clinical correlation. With home sample collection, affordable pricing, and rapid reporting, we make liver health monitoring convenient and accessible for all Islamabad residents.",
        ],
      },
    ],
    faqs: [
      { question: "What does an elevated ALT level mean?", answer: "Elevated ALT typically indicates liver cell damage or inflammation. Common causes include viral hepatitis, fatty liver disease, medication effects, or alcohol consumption. Your doctor will evaluate the results in context." },
      { question: "Is fasting required for an LFT?", answer: "Fasting for 8–12 hours is often recommended for optimal accuracy, though your doctor may advise differently based on the specific tests ordered." },
      { question: "Can fatty liver be detected with an LFT?", answer: "LFTs can show elevated enzymes associated with fatty liver disease, but an ultrasound is typically needed for definitive diagnosis. Health Next offers both services." },
      { question: "How often should I get an LFT?", answer: "If you have known liver conditions or risk factors, your doctor may recommend LFTs every 3–6 months. For general screening, annual testing is usually sufficient." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "Kidney Function Test", href: "/tests/kidney-function-test-islamabad" },
      { label: "Ultrasound Scan", href: "/imaging/ultrasound-scan-islamabad" },
      { label: "View Your Report", href: "/view-report" },
    ],
    ctaLabel: "Book Liver Function Test",
    ctaService: "Liver Function Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Liver Function Test", href: "/tests/liver-function-test-islamabad" },
    ],
  },
  {
    slug: "kidney-function-test-islamabad",
    seoTitle: "Kidney Function Test Islamabad | Health Next",
    metaDescription: "Kidney function test (KFT/RFT) in Islamabad at Health Next. Measure creatinine, BUN, eGFR & electrolytes. Same-day results with home collection available.",
    h1: "Kidney Function Test (KFT) in Islamabad",
    heroSubtitle: "Renal panel testing to evaluate kidney health, detect early kidney disease, and monitor patients with diabetes or hypertension.",
    sections: [
      {
        heading: "What Is a Kidney Function Test?",
        paragraphs: [
          "A kidney function test (KFT), also called a renal function test (RFT), is a group of blood and sometimes urine tests that evaluate how well your kidneys are filtering waste from your blood. Key markers include creatinine, blood urea nitrogen (BUN), estimated glomerular filtration rate (eGFR), and electrolytes such as sodium, potassium, and chloride.",
          "Your kidneys filter approximately 200 litres of blood daily, removing toxins and maintaining fluid balance. Early detection of kidney dysfunction is critical because kidney disease often progresses silently. Health Next Diagnostics in Islamabad provides comprehensive KFT panels using advanced clinical chemistry systems.",
        ],
      },
      {
        heading: "Why Is KFT Important?",
        paragraphs: ["Kidney function tests are essential for:"],
        bulletPoints: [
          "Early detection of chronic kidney disease (CKD)",
          "Monitoring kidney health in diabetic and hypertensive patients",
          "Evaluating kidney function before prescribing certain medications",
          "Assessing dehydration and electrolyte imbalances",
          "Pre-operative kidney function assessment",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "Anyone with diabetes, hypertension, heart disease, or a family history of kidney disease should get regular KFTs. Additionally, patients taking long-term NSAIDs, certain antibiotics, or other potentially nephrotoxic medications should have their kidney function monitored. Individuals over 60 should include KFT in their annual health screening.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: ["Fasting for 8–12 hours may be recommended. Stay hydrated with water. Inform your doctor about all medications you are taking, especially blood pressure medications and painkillers, as these can affect kidney markers."],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: ["Typical adult reference ranges:"],
        bulletPoints: [
          "Creatinine: 0.7–1.3 mg/dL (men), 0.6–1.1 mg/dL (women)",
          "BUN: 7–20 mg/dL",
          "eGFR: Above 90 mL/min (normal)",
          "Sodium: 136–145 mEq/L",
          "Potassium: 3.5–5.0 mEq/L",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["KFT results are available within 6–8 hours at Health Next Diagnostics. Reports are accessible through our online portal for immediate sharing with your nephrologist or physician."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics offers precise renal panels with comprehensive electrolyte profiles. Our integrated diagnostic model means if abnormal kidney function is detected, you can immediately consult with our specialist physicians under the same roof. Home sample collection is available across Islamabad for your convenience.",
        ],
      },
    ],
    faqs: [
      { question: "What does a high creatinine level mean?", answer: "Elevated creatinine may indicate reduced kidney function. However, creatinine levels can also be affected by muscle mass, diet, and hydration. Your doctor will interpret the result alongside other markers like eGFR." },
      { question: "Can kidney disease be reversed?", answer: "Early-stage kidney disease can often be managed and sometimes improved with proper treatment, diet modifications, and control of underlying conditions like diabetes and hypertension." },
      { question: "Is the KFT covered in a full body checkup?", answer: "Yes, our Full Body Checkup package at Health Next includes a comprehensive kidney function panel along with other essential tests." },
      { question: "Do I need to fast for a kidney function test?", answer: "Fasting for 8–12 hours is generally recommended for optimal accuracy, particularly for BUN measurements." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "Liver Function Test", href: "/tests/liver-function-test-islamabad" },
      { label: "Blood Sugar / HbA1c", href: "/tests/blood-sugar-hba1c-test-islamabad" },
      { label: "View Your Report", href: "/view-report" },
    ],
    ctaLabel: "Book Kidney Function Test",
    ctaService: "Kidney Function Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Kidney Function Test", href: "/tests/kidney-function-test-islamabad" },
    ],
  },
  {
    slug: "blood-sugar-hba1c-test-islamabad",
    seoTitle: "Blood Sugar & HbA1c Test Islamabad | Health Next",
    metaDescription: "Blood sugar and HbA1c testing in Islamabad at Health Next Diagnostics. Accurate diabetes screening and monitoring. Home sample collection. Same-day results.",
    h1: "Blood Sugar & HbA1c Test in Islamabad",
    heroSubtitle: "Accurate blood glucose and glycated haemoglobin testing for diabetes screening, diagnosis, and long-term management.",
    sections: [
      {
        heading: "What Are Blood Sugar and HbA1c Tests?",
        paragraphs: [
          "Blood sugar tests measure the concentration of glucose in your blood at a specific point in time. The two most common types are fasting blood sugar (FBS) and random blood sugar (RBS). HbA1c (glycated haemoglobin) provides a 2–3 month average of your blood sugar levels, offering a more comprehensive picture of glucose control.",
          "Together, these tests form the cornerstone of diabetes screening and management. At Health Next Diagnostics in Islamabad, we use enzymatic methods for glucose measurement and high-performance liquid chromatography (HPLC) for HbA1c, ensuring laboratory-grade accuracy.",
        ],
      },
      {
        heading: "Why Are These Tests Done?",
        paragraphs: ["Blood sugar and HbA1c tests serve critical roles in healthcare:"],
        bulletPoints: [
          "Screen for type 2 diabetes and prediabetes",
          "Monitor blood sugar control in diagnosed diabetics",
          "Assess risk of diabetes-related complications",
          "Guide medication adjustments",
          "Evaluate gestational diabetes during pregnancy",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "Pakistan has one of the highest diabetes prevalence rates in the world, with an estimated 33 million adults affected. Regular screening is essential for individuals over 35, those who are overweight, have a family history of diabetes, lead sedentary lifestyles, or have been diagnosed with prediabetes or polycystic ovarian syndrome (PCOS).",
          "If you experience symptoms such as increased thirst, frequent urination, unexplained weight loss, blurred vision, or slow-healing wounds, blood sugar testing should be done promptly.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: [
          "For a fasting blood sugar test, you must fast for at least 8 hours (water is permitted). Random blood sugar and HbA1c tests do not require fasting. If you are currently on diabetes medication, follow your doctor's instructions about whether to take your medication before the test.",
        ],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: ["Approximate reference values for adults:"],
        bulletPoints: [
          "Fasting Blood Sugar: 70–100 mg/dL (normal), 100–125 mg/dL (prediabetes), ≥126 mg/dL (diabetes)",
          "Random Blood Sugar: Below 140 mg/dL (normal), ≥200 mg/dL (diabetes)",
          "HbA1c: Below 5.7% (normal), 5.7–6.4% (prediabetes), ≥6.5% (diabetes)",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["Fasting and random blood sugar results are available within 2–4 hours. HbA1c results are typically available within 6–8 hours. All reports are accessible through our online portal."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics provides gold-standard diabetes testing using HPLC technology for HbA1c, which eliminates interference from haemoglobin variants — a common concern in the region. Our integrated centre also means you can consult with specialist physicians for diabetes management right after receiving your results.",
          "Home sample collection is available across Islamabad, making it easy to stay on top of your diabetes management without visiting the lab.",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference between blood sugar and HbA1c?", answer: "Blood sugar tests measure glucose at a single point in time, while HbA1c reflects your average blood sugar over the past 2–3 months. Both are important for comprehensive diabetes management." },
      { question: "How often should diabetics check HbA1c?", answer: "Most doctors recommend HbA1c testing every 3 months for patients actively managing diabetes, and every 6 months for those with stable blood sugar control." },
      { question: "Can I get tested at home?", answer: "Yes, Health Next offers home sample collection for both blood sugar and HbA1c tests across Islamabad." },
      { question: "What HbA1c level is dangerous?", answer: "An HbA1c above 9% indicates poor blood sugar control and increases the risk of diabetes complications. Your doctor will work with you to create a management plan to bring it within target range." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "Kidney Function Test", href: "/tests/kidney-function-test-islamabad" },
      { label: "Lipid Profile Test", href: "/tests/lipid-profile-test-islamabad" },
      { label: "Cardiologist in Islamabad", href: "/specialists/cardiologist-islamabad" },
    ],
    ctaLabel: "Book Blood Sugar Test",
    ctaService: "Blood Sugar / HbA1c",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Blood Sugar & HbA1c", href: "/tests/blood-sugar-hba1c-test-islamabad" },
    ],
  },
  {
    slug: "vitamin-d-test-islamabad",
    seoTitle: "Vitamin D Test in Islamabad | Health Next Labs",
    metaDescription: "Vitamin D blood test in Islamabad at Health Next Diagnostics. Detect deficiency early. Same-day results. Home sample collection available across Islamabad.",
    h1: "Vitamin D Test in Islamabad",
    heroSubtitle: "Accurate 25-hydroxy Vitamin D testing to detect deficiency, guide supplementation, and support bone and immune health.",
    sections: [
      {
        heading: "What Is a Vitamin D Test?",
        paragraphs: [
          "A Vitamin D test, specifically the 25-hydroxy Vitamin D (25-OH-D) test, measures the level of Vitamin D in your blood. Vitamin D is essential for calcium absorption, bone health, immune function, and mood regulation. Despite abundant sunshine in Pakistan, Vitamin D deficiency is remarkably common due to indoor lifestyles, limited sun exposure, and dietary factors.",
          "At Health Next Diagnostics in Islamabad, we use immunoassay-based methods for precise Vitamin D measurement, helping identify deficiency and guide appropriate supplementation strategies.",
        ],
      },
      {
        heading: "Why Is Vitamin D Testing Important?",
        paragraphs: ["Vitamin D deficiency can lead to a range of health problems:"],
        bulletPoints: [
          "Bone pain and muscle weakness",
          "Increased risk of osteoporosis and fractures",
          "Fatigue and low energy",
          "Weakened immune response",
          "Mood disorders including seasonal depression",
          "Delayed wound healing",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "Vitamin D testing is recommended for individuals experiencing bone pain, muscle weakness, chronic fatigue, or frequent infections. Women (especially postmenopausal), elderly individuals, people with dark skin, those who cover most of their body, and individuals with limited outdoor exposure are at higher risk for deficiency.",
          "In Pakistan, studies have shown that up to 60–70% of the population may have insufficient Vitamin D levels, making screening important for a broad segment of the population.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: ["No special preparation or fasting is required for a Vitamin D test. You can eat, drink, and take your regular medications before the blood draw."],
      },
      {
        heading: "General Reference Ranges",
        paragraphs: ["Vitamin D levels are categorised as follows:"],
        bulletPoints: [
          "Deficient: Below 20 ng/mL",
          "Insufficient: 20–29 ng/mL",
          "Sufficient: 30–100 ng/mL",
          "Potentially Toxic: Above 100 ng/mL",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["Vitamin D test results at Health Next are typically available within 8–12 hours. Reports are accessible digitally through our online portal."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics provides reliable Vitamin D testing with strict quality control. Our pathologists can guide you on supplementation based on your results, and if needed, you can consult our specialist physicians for comprehensive bone health assessment. Home sample collection is available across Islamabad.",
        ],
      },
    ],
    faqs: [
      { question: "What are the symptoms of Vitamin D deficiency?", answer: "Common symptoms include bone pain, muscle weakness, chronic fatigue, frequent infections, and mood changes. However, many people with deficiency are asymptomatic, which is why testing is important." },
      { question: "How much Vitamin D should I take daily?", answer: "Daily requirements vary based on your blood levels, age, and health conditions. Your doctor will recommend an appropriate dose based on your test results. Self-supplementing with high doses without testing is not recommended." },
      { question: "Is fasting required for a Vitamin D test?", answer: "No, fasting is not required for a Vitamin D blood test." },
      { question: "Can I get this test done at home?", answer: "Yes, Health Next offers home sample collection across Islamabad for Vitamin D testing." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "CBC Test", href: "/tests/cbc-test-islamabad" },
      { label: "Thyroid Function Test", href: "/tests/thyroid-function-test-islamabad" },
      { label: "Women's Health Package", href: "/packages/womens-health-checkup" },
    ],
    ctaLabel: "Book Vitamin D Test",
    ctaService: "Vitamin D Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Vitamin D Test", href: "/tests/vitamin-d-test-islamabad" },
    ],
  },
  {
    slug: "d-dimer-test-islamabad",
    seoTitle: "D-Dimer Test in Islamabad | Health Next Labs",
    metaDescription: "D-Dimer blood test in Islamabad at Health Next Diagnostics. Detect blood clots & DVT risk. Rapid results with certified lab. Home collection available.",
    h1: "D-Dimer Test in Islamabad",
    heroSubtitle: "Rapid D-Dimer testing to help rule out blood clotting disorders like deep vein thrombosis (DVT) and pulmonary embolism.",
    sections: [
      {
        heading: "What Is a D-Dimer Test?",
        paragraphs: [
          "A D-Dimer test measures the level of D-dimer protein fragments in your blood. These fragments are produced when a blood clot dissolves. Elevated D-Dimer levels can indicate that your body is forming and breaking down blood clots, which may signal a thrombotic condition such as deep vein thrombosis (DVT) or pulmonary embolism (PE).",
          "At Health Next Diagnostics in Islamabad, we perform quantitative D-Dimer testing using immunoturbidimetric methods on advanced coagulation analysers, providing rapid and reliable results for emergency and routine clinical decision-making.",
        ],
      },
      {
        heading: "Why Is the D-Dimer Test Done?",
        paragraphs: ["The D-Dimer test is used in several clinical scenarios:"],
        bulletPoints: [
          "Rule out deep vein thrombosis (DVT)",
          "Evaluate suspected pulmonary embolism",
          "Assess disseminated intravascular coagulation (DIC)",
          "Monitor clotting disorders and anticoagulant therapy",
          "Post-COVID assessment for thrombotic complications",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "A D-Dimer test is typically ordered when a doctor suspects a blood clotting disorder. Symptoms that may prompt this test include leg swelling, pain, or redness (suggesting DVT), shortness of breath, chest pain (suggesting PE), or post-COVID symptoms. It is also important for hospitalised patients at risk of thrombotic events.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: ["No special preparation or fasting is required for a D-Dimer test. Inform your doctor about any blood-thinning medications you are taking."],
      },
      {
        heading: "Understanding D-Dimer Results",
        paragraphs: [
          "A normal D-Dimer result (below the laboratory's reference threshold, typically < 500 ng/mL FEU) is useful in ruling out DVT and PE with high negative predictive value. However, an elevated D-Dimer does not confirm a clot — it indicates the need for further imaging such as CT angiography or Doppler ultrasound.",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["D-Dimer results at Health Next are typically available within 2–4 hours, given the urgent clinical context in which this test is often ordered."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics provides rapid D-Dimer testing with advanced coagulation analysers. Our integrated diagnostic centre means if further investigation is needed, CT angiography and Doppler ultrasound are available on-site. This streamlined approach saves critical time in emergency situations.",
        ],
      },
    ],
    faqs: [
      { question: "What does a positive D-Dimer mean?", answer: "An elevated D-Dimer indicates that blood clots may be forming and dissolving in your body. It does not confirm a specific diagnosis — your doctor will order further tests such as imaging to determine the cause." },
      { question: "Is D-Dimer testing done after COVID?", answer: "Yes, D-Dimer testing is commonly recommended for post-COVID patients, especially those who experienced moderate to severe illness, to check for residual thrombotic activity." },
      { question: "How quickly can I get D-Dimer results?", answer: "Results are typically available within 2–4 hours at Health Next Diagnostics, supporting rapid clinical decisions." },
      { question: "Do I need to fast for a D-Dimer test?", answer: "No, fasting is not required for a D-Dimer test." },
    ],
    relatedLinks: [
      { label: "CT Angiography", href: "/imaging/ct-angiography-islamabad" },
      { label: "Color Doppler Ultrasound", href: "/imaging/color-doppler-ultrasound-islamabad" },
      { label: "Troponin Test", href: "/tests/troponin-test-islamabad" },
      { label: "Cardiologist", href: "/specialists/cardiologist-islamabad" },
      { label: "Home Sample Collection", href: "/home-collection" },
    ],
    ctaLabel: "Book D-Dimer Test",
    ctaService: "D-Dimer Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "D-Dimer Test", href: "/tests/d-dimer-test-islamabad" },
    ],
  },
  {
    slug: "troponin-test-islamabad",
    seoTitle: "Troponin Test in Islamabad | Health Next Labs",
    metaDescription: "Troponin I/T test in Islamabad at Health Next Diagnostics. Rapid cardiac biomarker testing for heart attack diagnosis. Same-day results available.",
    h1: "Troponin Test in Islamabad",
    heroSubtitle: "High-sensitivity cardiac troponin testing — the gold standard biomarker for detecting heart muscle damage and diagnosing heart attacks.",
    sections: [
      {
        heading: "What Is a Troponin Test?",
        paragraphs: [
          "Troponin is a protein released into the bloodstream when heart muscle cells are damaged. A troponin test measures the level of cardiac troponin I or T in your blood. It is the most sensitive and specific blood test for diagnosing acute myocardial infarction (heart attack).",
          "Health Next Diagnostics in Islamabad uses high-sensitivity troponin assays that can detect even minute amounts of cardiac troponin, enabling earlier and more accurate diagnosis of heart events. This is critical because early treatment significantly improves outcomes in cardiac emergencies.",
        ],
      },
      {
        heading: "Why Is the Troponin Test Done?",
        paragraphs: ["Troponin testing is critical in these situations:"],
        bulletPoints: [
          "Diagnose or rule out a heart attack",
          "Evaluate chest pain of uncertain origin",
          "Assess heart muscle damage from other causes (myocarditis, heart failure)",
          "Monitor patients with known cardiac conditions",
          "Risk stratification in acute coronary syndrome",
        ],
      },
      {
        heading: "Who Should Get Tested?",
        paragraphs: [
          "A troponin test is usually ordered in emergency settings when a patient presents with chest pain, shortness of breath, or other symptoms suggestive of a heart attack. It may also be ordered in outpatient settings for patients with chronic chest pain or those being evaluated for heart failure.",
        ],
      },
      {
        heading: "Preparation",
        paragraphs: ["No preparation is required for a troponin test. It is often performed as an emergency test. Inform the medical team about all medications you are taking, especially blood thinners."],
      },
      {
        heading: "Understanding Troponin Results",
        paragraphs: [
          "Normal troponin levels are very low (near zero). Any elevation above the 99th percentile of the normal reference range is considered significant and may indicate heart muscle damage. Serial troponin measurements (tested at intervals of 3–6 hours) are often used to confirm or rule out a heart attack.",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["Given the urgent nature of troponin testing, results at Health Next are typically available within 1–2 hours. This rapid turnaround supports timely clinical decision-making in cardiac emergencies."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics offers high-sensitivity troponin testing with rapid turnaround times. Our integrated cardiac diagnostics include ECG, echocardiography, and consultation with cardiologists — all under one roof. This means if your troponin is elevated, further evaluation and management can begin immediately without transfers or delays.",
        ],
      },
    ],
    faqs: [
      { question: "What is a normal troponin level?", answer: "Normal troponin levels are typically below 0.04 ng/mL (or below the lab's specific high-sensitivity threshold). Any elevation may indicate heart muscle damage and requires clinical evaluation." },
      { question: "How quickly do troponin levels rise after a heart attack?", answer: "Troponin levels begin rising within 2–4 hours after heart muscle damage occurs and can remain elevated for 1–2 weeks." },
      { question: "Can troponin be elevated without a heart attack?", answer: "Yes, conditions like myocarditis, heart failure, kidney disease, and pulmonary embolism can also cause troponin elevation. Your doctor will correlate the result with your symptoms and other tests." },
      { question: "Is the troponin test available on an emergency basis?", answer: "Yes, Health Next provides emergency troponin testing with results typically available within 1–2 hours." },
    ],
    relatedLinks: [
      { label: "Cardiologist in Islamabad", href: "/specialists/cardiologist-islamabad" },
      { label: "Cardiac Screening Package", href: "/packages/cardiac-screening-package" },
      { label: "D-Dimer Test", href: "/tests/d-dimer-test-islamabad" },
      { label: "CT Angiography", href: "/imaging/ct-angiography-islamabad" },
      { label: "Cardiac Calcium Scoring", href: "/imaging/cardiac-calcium-scoring-islamabad" },
    ],
    ctaLabel: "Book Troponin Test",
    ctaService: "Troponin Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "Troponin Test", href: "/tests/troponin-test-islamabad" },
    ],
  },
  {
    slug: "pcr-test-islamabad",
    seoTitle: "PCR Test in Islamabad | Health Next Diagnostics",
    metaDescription: "PCR test in Islamabad at Health Next Diagnostics. Molecular diagnostic testing for COVID-19, dengue, hepatitis & more. Accurate results with certified lab.",
    h1: "PCR Test in Islamabad",
    heroSubtitle: "Advanced molecular diagnostic testing using Polymerase Chain Reaction (PCR) technology for accurate detection of infections and genetic markers.",
    sections: [
      {
        heading: "What Is a PCR Test?",
        paragraphs: [
          "Polymerase Chain Reaction (PCR) is a molecular diagnostic technique that amplifies tiny amounts of DNA or RNA from pathogens, making it possible to detect infections with extremely high sensitivity and specificity. PCR testing can identify viruses, bacteria, and other pathogens even when they are present in very small quantities.",
          "At Health Next Diagnostics in Islamabad, our molecular diagnostics laboratory is equipped with real-time PCR (RT-PCR) systems that provide accurate and rapid results for a range of infectious diseases and genetic tests.",
        ],
      },
      {
        heading: "Why Is PCR Testing Done?",
        paragraphs: ["PCR testing is used for multiple clinical applications:"],
        bulletPoints: [
          "COVID-19 detection (SARS-CoV-2 RT-PCR)",
          "Hepatitis B and C viral load quantification",
          "Dengue virus detection",
          "Tuberculosis (TB) molecular testing",
          "HPV (Human Papillomavirus) typing",
          "Genetic and prenatal screening",
        ],
      },
      {
        heading: "Who Should Get a PCR Test?",
        paragraphs: [
          "PCR testing is recommended when your doctor suspects a specific infection that requires molecular-level detection. This includes patients with symptoms of COVID-19, those requiring pre-travel COVID certificates, individuals being evaluated for hepatitis B or C treatment, and patients with suspected tuberculosis or dengue fever.",
        ],
      },
      {
        heading: "Sample Collection and Preparation",
        paragraphs: [
          "The type of sample required depends on the specific PCR test. COVID-19 PCR requires a nasopharyngeal swab, while hepatitis viral load testing uses a blood sample. No specific fasting or preparation is typically required, but follow your doctor's instructions regarding the specific test ordered.",
        ],
      },
      {
        heading: "Understanding PCR Results",
        paragraphs: [
          "PCR results are reported as either detected (positive) or not detected (negative). For quantitative tests like hepatitis viral load, the result includes the number of viral copies per millilitre. A positive PCR result indicates the presence of the pathogen's genetic material in the sample.",
        ],
      },
      {
        heading: "Turnaround Time",
        paragraphs: ["PCR test turnaround times vary by test type: COVID-19 RT-PCR results are typically available within 12–24 hours, hepatitis viral load within 24–48 hours, and other molecular tests within 24–72 hours. Reports are accessible through our digital portal."],
      },
      {
        heading: "Why Choose Health Next",
        paragraphs: [
          "Health Next Diagnostics operates a certified molecular diagnostics laboratory with strict biosafety protocols and quality assurance. Our PCR testing follows international guidelines for sample handling, processing, and reporting. Whether you need routine infectious disease screening or specialised molecular testing, our team delivers accurate results with fast turnaround.",
          "Home sample collection is available for certain PCR tests. Contact us for details.",
        ],
      },
    ],
    faqs: [
      { question: "How accurate is a PCR test?", answer: "PCR is considered the gold standard for molecular detection with sensitivity and specificity typically exceeding 95%. However, results should always be interpreted in clinical context by your doctor." },
      { question: "How long do PCR results take?", answer: "Turnaround time depends on the test. COVID-19 PCR typically takes 12–24 hours, while hepatitis viral load may take 24–48 hours." },
      { question: "Is home collection available for PCR tests?", answer: "Home collection is available for blood-based PCR tests. For swab-based tests like COVID-19, visit our centre for proper sample collection." },
      { question: "What is the difference between PCR and rapid antigen test?", answer: "PCR detects the pathogen's genetic material and is highly accurate. Rapid antigen tests detect proteins from the virus and are faster but less sensitive, meaning they may miss early or low-level infections." },
    ],
    relatedLinks: [
      { label: "Home Sample Collection", href: "/home-collection" },
      { label: "CBC Test", href: "/tests/cbc-test-islamabad" },
      { label: "Full Body Checkup", href: "/packages/full-body-checkup-islamabad" },
      { label: "View Your Report", href: "/view-report" },
    ],
    ctaLabel: "Book PCR Test",
    ctaService: "PCR Test",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Lab Tests", href: "/services/pathology" },
      { label: "PCR Test", href: "/tests/pcr-test-islamabad" },
    ],
  },
];
