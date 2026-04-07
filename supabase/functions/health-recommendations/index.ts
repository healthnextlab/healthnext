import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface HealthProfile {
  age: number;
  gender: string;
  height?: number;
  weight?: number;
  medicalHistory: string[];
  symptoms: string[];
  familyHistory: string[];
  lifestyle: string[];
  healthGoal: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const profile: HealthProfile = await req.json();

    const bmi = profile.height && profile.weight
      ? (profile.weight / ((profile.height / 100) ** 2)).toFixed(1)
      : null;

    const prompt = `You are a medical screening recommendation engine for Health Next Diagnostics & Labs, Islamabad.

Given this patient health profile, recommend appropriate lab tests and health packages.

Patient Profile:
- Age: ${profile.age}
- Gender: ${profile.gender}
${bmi ? `- BMI: ${bmi}` : ""}
- Medical History: ${profile.medicalHistory.length ? profile.medicalHistory.join(", ") : "None reported"}
- Current Symptoms: ${profile.symptoms.length ? profile.symptoms.join(", ") : "None"}
- Family History: ${profile.familyHistory.length ? profile.familyHistory.join(", ") : "None"}
- Lifestyle Factors: ${profile.lifestyle.length ? profile.lifestyle.join(", ") : "None noted"}
- Health Goal: ${profile.healthGoal}

Respond ONLY with valid JSON in this exact format (no markdown, no extra text):
{
  "riskLevel": "low" | "moderate" | "high",
  "riskScore": <number 1-100>,
  "tests": [
    { "name": "<test name>", "reason": "<one-sentence reason>", "priority": "essential" | "recommended" | "optional", "price": <estimated PKR price> }
  ],
  "packages": [
    { "name": "<package name>", "reason": "<one-sentence reason>", "price": <estimated PKR price>, "slug": "<url slug>" }
  ],
  "summary": "<2-3 sentence personalized summary explaining why these tests are recommended>",
  "disclaimer": "This tool provides informational recommendations and does not replace medical consultation."
}

Rules:
- Recommend 4-8 individual tests and 1-3 packages
- Use realistic PKR prices (tests: 500-8000, packages: 5000-25000)
- Prioritize based on the profile risk factors
- Be specific about why each test is recommended based on the patient's inputs
- Package slugs should be one of: full-body-checkup-islamabad, executive-health-screening, cardiac-screening-package, womens-health-checkup`;

    const apiKey = Deno.env.get("LOVABLE_API_KEY");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: "You are a medical screening recommendation AI. Always respond with valid JSON only." },
          { role: "user", content: prompt },
        ],
        temperature: 0.3,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Parse JSON from response (handle possible markdown wrapping)
    let parsed;
    try {
      const jsonStr = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      parsed = JSON.parse(jsonStr);
    } catch {
      parsed = {
        riskLevel: "moderate",
        riskScore: 50,
        tests: [
          { name: "Complete Blood Count (CBC)", reason: "Basic health screening", priority: "essential", price: 800 },
          { name: "Lipid Profile", reason: "Cardiovascular risk assessment", priority: "recommended", price: 1500 },
          { name: "Blood Sugar (Fasting)", reason: "Diabetes screening", priority: "essential", price: 500 },
          { name: "Thyroid Function Test", reason: "Metabolic health check", priority: "recommended", price: 2500 },
        ],
        packages: [
          { name: "Full Body Checkup", reason: "Comprehensive health screening", price: 12000, slug: "full-body-checkup-islamabad" },
        ],
        summary: "Based on your profile, we recommend a basic preventive screening panel. Please consult a physician for detailed interpretation.",
        disclaimer: "This tool provides informational recommendations and does not replace medical consultation.",
      };
    }

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
