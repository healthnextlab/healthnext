import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/seo/SEOHead";
import {
  FlaskConical, Heart, Bug, Droplets, Brain, Bone,
  Microscope, Shield, Radiation, Stethoscope, Activity,
  Beaker,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  "Chemical Pathology": <FlaskConical className="h-8 w-8" />,
  "Diagnostic Cardiology Services": <Heart className="h-8 w-8" />,
  "Microbiology": <Bug className="h-8 w-8" />,
  "Hematology": <Droplets className="h-8 w-8" />,
  "Immunology": <Shield className="h-8 w-8" />,
  "Radiology": <Radiation className="h-8 w-8" />,
  "Histopathology": <Microscope className="h-8 w-8" />,
  "Neurology": <Brain className="h-8 w-8" />,
  "Orthopedic": <Bone className="h-8 w-8" />,
};

const DEPT_DESCRIPTIONS: Record<string, string> = {
  "Chemical Pathology": "Comprehensive blood sugar, liver, kidney, thyroid, lipid, hormone, and metabolic profile diagnostics.",
  "Diagnostic Cardiology Services": "ECG, ECHO, ETT, troponin, BNP, calcium scoring, and preventive cardiac evaluations.",
  "Microbiology": "Culture & sensitivity, urine culture, blood culture, fungal and bacterial infection testing.",
  "Hematology": "CBC, blood grouping, ESR, coagulation studies, anemia panels & blood disorder screening.",
  Immunology: "Allergy panels, autoimmune markers, immunoglobulin levels & immune system assessments.",
  Radiology: "X-ray, ultrasound, MRI, CT scan and other diagnostic imaging services.",
  Histopathology: "Tissue biopsy analysis, cytology, FNAC and surgical pathology examinations.",
  Neurology: "EEG, nerve conduction studies and neurological function assessments.",
  Orthopedic: "Bone density scans, joint fluid analysis and musculoskeletal diagnostics.",
};

const DISEASE_MAP: Record<string, string[]> = {
  Diabetes: ["Chemical Pathology"],
  "Heart / Cardiac": ["Diagnostic Cardiology Services"],
  Infection: ["Microbiology"],
  "Anemia / Blood": ["Hematology"],
  Thyroid: ["Chemistry"],
  Kidney: ["Chemistry"],
  Liver: ["Chemistry"],
  Hormonal: ["Chemistry"],
  "Cancer Markers": ["Chemistry"],
  Allergy: ["Immunology"],
};

const reverseDiseaseMap = (dept: string): string[] => {
  return Object.entries(DISEASE_MAP)
    .filter(([, depts]) => depts.includes(dept))
    .map(([disease]) => disease);
};

const DepartmentsIndex = () => {
  const navigate = useNavigate();

  const { data: tests = [], isLoading } = useQuery({
    queryKey: ["dept-counts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("test_pricing")
        .select("department")
        .eq("is_active", true);
      if (error) throw error;
      return data;
    },
  });

  const departments = useMemo(() => {
    const map: Record<string, number> = {};
    tests.forEach((t) => {
      map[t.department] = (map[t.department] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tests]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Preventive Care & Diagnostic Departments"
        description="Explore all diagnostic departments at Health Next Islamabad. Chemistry, Hematology, Cardiac, Microbiology & more."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Departments", href: "/departments" },
        ]}
        canonicalPath="/departments"
      />
      <Navbar />

      <section className="relative bg-gradient-to-br from-[hsl(var(--navy-dark))] via-primary to-[hsl(var(--navy-light))] py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">
            Lab Departments
          </h1>
          <p className="text-lg text-white/75 mt-4 max-w-2xl">
            Browse tests by department. Click any department to view all available tests.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <p className="text-center text-muted-foreground py-20">Loading departments...</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {departments.map((dept) => {
                const diseases = reverseDiseaseMap(dept.name);
                const icon = ICON_MAP[dept.name] || <Beaker className="h-8 w-8" />;
                return (
                  <button
                    key={dept.name}
                    onClick={() => navigate(`/lab-tests?department=${encodeURIComponent(dept.name)}`)}
                    className="group text-left bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-lg font-bold text-foreground">{dept.name}</h2>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {DEPT_DESCRIPTIONS[dept.name] || "Diagnostic tests and panels for accurate health assessment."}
                        </p>
                        <Badge variant="secondary" className="mt-2">{dept.count} tests</Badge>
                        {diseases.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {diseases.map((d) => (
                              <span key={d} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                                {d}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DepartmentsIndex;
