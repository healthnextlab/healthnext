import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useBooking } from "@/contexts/BookingContext";
import { supabase } from "@/integrations/supabase/client";
import Logo from "@/components/Logo";
import {
  Brain,
  ShieldCheck,
  Lock,
  MailX,
  ClipboardList,
  Cpu,
  Sparkles,
  CalendarCheck,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  CheckCircle2,
  Activity,
  Download,
  Phone,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";

// ---------- TYPES ----------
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

interface TestRecommendation {
  name: string;
  reason: string;
  priority: "essential" | "recommended" | "optional";
  price: number;
}
interface PackageRecommendation {
  name: string;
  reason: string;
  price: number;
  slug: string;
}
interface Recommendations {
  riskLevel: string;
  riskScore: number;
  tests: TestRecommendation[];
  packages: PackageRecommendation[];
  summary: string;
  disclaimer: string;
}

// ---------- CONSTANTS ----------
const STEPS = ["Profile", "History", "Symptoms", "Family", "Lifestyle", "Goal"];

const MEDICAL_HISTORY = ["High blood pressure", "Diabetes", "High cholesterol", "Thyroid disorder", "Heart disease"];
const SYMPTOMS = ["Fatigue", "Chest pain", "Hair fall", "Irregular periods", "Weight gain", "Shortness of breath", "Anxiety"];
const FAMILY_HISTORY = ["Heart disease", "Diabetes", "Cancer", "Thyroid disorder"];
const LIFESTYLE = ["Smoking", "Sedentary lifestyle", "High stress", "Poor sleep", "Regular exercise"];
const HEALTH_GOALS = ["Preventive checkup", "Heart screening", "Hormone testing", "Full body assessment", "Women's health", "Men's health"];

// ---------- COMPONENTS ----------
const CheckboxGroup = ({
  items,
  selected,
  onChange,
}: {
  items: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {items.map((item) => (
      <label
        key={item}
        className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:border-primary/40 cursor-pointer transition-colors"
      >
        <Checkbox
          checked={selected.includes(item)}
          onCheckedChange={(checked) =>
            onChange(checked ? [...selected, item] : selected.filter((s) => s !== item))
          }
        />
        <span className="text-sm font-medium text-foreground">{item}</span>
      </label>
    ))}
    <label className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:border-primary/40 cursor-pointer transition-colors">
      <Checkbox
        checked={selected.includes("None")}
        onCheckedChange={(checked) => onChange(checked ? ["None"] : [])}
      />
      <span className="text-sm font-medium text-muted-foreground">None</span>
    </label>
  </div>
);

const RiskBadge = ({ level }: { level: string }) => {
  const config: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    low: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400", icon: <CheckCircle2 className="h-4 w-4" /> },
    moderate: { bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-700 dark:text-yellow-400", icon: <AlertTriangle className="h-4 w-4" /> },
    high: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400", icon: <Activity className="h-4 w-4" /> },
  };
  const c = config[level] || config.moderate;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${c.bg} ${c.text}`}>
      {c.icon} {level.charAt(0).toUpperCase() + level.slice(1)} Risk
    </span>
  );
};

// ---------- MAIN PAGE ----------
const HealthAssessment = () => {
  const { openBooking } = useBooking();
  const [currentStep, setCurrentStep] = useState(-1); // -1 = hero/landing
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Recommendations | null>(null);

  // Form state
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [medicalHistory, setMedicalHistory] = useState<string[]>([]);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [familyHistory, setFamilyHistory] = useState<string[]>([]);
  const [lifestyle, setLifestyle] = useState<string[]>([]);
  const [healthGoal, setHealthGoal] = useState("");

  const progress = results ? 100 : currentStep >= 0 ? ((currentStep + 1) / STEPS.length) * 100 : 0;

  const canProceed = () => {
    switch (currentStep) {
      case 0: return age && gender;
      case 1: return medicalHistory.length > 0;
      case 2: return symptoms.length > 0;
      case 3: return familyHistory.length > 0;
      case 4: return lifestyle.length > 0;
      case 5: return healthGoal;
      default: return true;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const profile: HealthProfile = {
      age: parseInt(age),
      gender,
      height: height ? parseFloat(height) : undefined,
      weight: weight ? parseFloat(weight) : undefined,
      medicalHistory: medicalHistory.filter((m) => m !== "None"),
      symptoms: symptoms.filter((s) => s !== "None"),
      familyHistory: familyHistory.filter((f) => f !== "None"),
      lifestyle: lifestyle.filter((l) => l !== "None"),
      healthGoal,
    };

    try {
      const { data, error } = await supabase.functions.invoke("health-recommendations", {
        body: profile,
      });
      if (error) throw error;
      setResults(data);
    } catch (err) {
      console.error("AI recommendation error:", err);
      // Fallback
      setResults({
        riskLevel: "moderate",
        riskScore: 55,
        tests: [
          { name: "Complete Blood Count (CBC)", reason: "Basic health screening", priority: "essential", price: 800 },
          { name: "Lipid Profile", reason: "Cardiovascular assessment", priority: "recommended", price: 1500 },
          { name: "Blood Sugar (Fasting)", reason: "Diabetes screening", priority: "essential", price: 500 },
          { name: "Thyroid Function Test", reason: "Metabolic health check", priority: "recommended", price: 2500 },
        ],
        packages: [
          { name: "Full Body Checkup", reason: "Comprehensive screening", price: 12000, slug: "full-body-checkup-islamabad" },
        ],
        summary: "Based on your profile, we recommend a preventive screening panel. Consult a physician for detailed interpretation.",
        disclaimer: "This tool provides informational recommendations and does not replace medical consultation.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 5) {
      handleSubmit();
    } else {
      setCurrentStep((s) => s + 1);
    }
  };

  // ===== RESULTS VIEW =====
  if (results) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-30">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/"><Logo /></Link>
            <Button onClick={() => openBooking("Lab")} className="bg-primary text-primary-foreground font-semibold">
              Book Tests
            </Button>
          </div>
        </header>
        <div className="container mx-auto px-4 py-10 max-w-4xl">
          <Progress value={100} className="h-2 mb-8" />

          {/* Risk Score */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Your Personalized Health Recommendations
            </h1>
            <div className="flex justify-center items-center gap-4 mb-4">
              <RiskBadge level={results.riskLevel} />
              <span className="text-2xl font-bold text-foreground">Score: {results.riskScore}/100</span>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">{results.summary}</p>
          </div>

          {/* Recommended Tests */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" /> Recommended Individual Tests
            </h2>
            <div className="grid gap-3">
              {results.tests.map((test, i) => (
                <Card key={i} className="border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{test.name}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            test.priority === "essential"
                              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                              : test.priority === "recommended"
                              ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          {test.priority}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{test.reason}</p>
                    </div>
                    <span className="font-bold text-foreground whitespace-nowrap">Rs. {test.price.toLocaleString()}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Recommended Packages */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> Recommended Health Packages
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {results.packages.map((pkg, i) => (
                <Card key={i} className="border-primary/20 bg-primary/5">
                  <CardContent className="p-5">
                    <h3 className="font-bold text-foreground mb-1">{pkg.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{pkg.reason}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">Rs. {pkg.price.toLocaleString()}</span>
                      <Link to={`/packages/${pkg.slug}`}>
                        <Button size="sm" variant="outline" className="text-xs">View Details</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Special Offer CTA */}
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground mb-10">
            <CardContent className="p-8 text-center space-y-4">
              <h2 className="text-2xl font-extrabold">Special Discount if Booked Today</h2>
              <p className="text-primary-foreground/80">Get up to 20% off when you book your recommended tests now.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button
                  size="lg"
                  onClick={() => openBooking("Lab")}
                  className="bg-background text-foreground hover:bg-background/90 font-bold px-8"
                >
                  Book Recommended Tests
                </Button>
                <a href="tel:+92518498888">
                  <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-bold px-8 w-full">
                    <Phone className="h-4 w-4 mr-2" /> Schedule Consultation
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center mb-6">{results.disclaimer}</p>

          {/* Actions */}
          <div className="flex justify-center gap-3 mb-10">
            <Button variant="outline" size="sm" onClick={() => { setResults(null); setCurrentStep(-1); }}>
              Retake Assessment
            </Button>
            <Link to="/">
              <Button variant="ghost" size="sm">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ===== HERO / LANDING =====
  if (currentStep === -1) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/"><Logo /></Link>
            <Button variant="outline" size="sm" asChild>
              <Link to="/">← Back to Site</Link>
            </Button>
          </div>
        </header>

        {/* Hero */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 text-center max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 text-sm font-medium">
              <Brain className="h-4 w-4" /> Smart Health Screening Powered by AI
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
              Discover the Right Medical Tests for You —{" "}
              <span className="text-primary">Instantly</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Answer a few simple questions and receive personalized lab & screening recommendations.
            </p>
            <Button
              size="lg"
              onClick={() => setCurrentStep(0)}
              className="bg-primary text-primary-foreground font-bold px-10 py-7 text-lg rounded-xl shadow-xl shadow-primary/20"
            >
              Start Health Assessment <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
            <div className="flex flex-wrap justify-center gap-6 pt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-primary" /> Private & Secure</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-primary" /> Based on Clinical Guidelines</span>
              <span className="flex items-center gap-1.5"><MailX className="h-4 w-4 text-primary" /> No Spam</span>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground text-center mb-10">
              How Our Smart Health Assessment Works
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: <ClipboardList className="h-7 w-7" />, title: "Answer Health Questions" },
                { icon: <Cpu className="h-7 w-7" />, title: "AI Analyzes Your Profile" },
                { icon: <Sparkles className="h-7 w-7" />, title: "Get Recommendations" },
                { icon: <CalendarCheck className="h-7 w-7" />, title: "Book Instantly" },
              ].map((step, i) => (
                <div key={i} className="text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-primary">Step {i + 1}</div>
                  <p className="text-sm font-semibold text-foreground">{step.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to take control of your health?</h2>
            <Button
              size="lg"
              onClick={() => setCurrentStep(0)}
              className="bg-primary text-primary-foreground font-bold px-10 py-6 text-base rounded-xl"
            >
              Start Now — It's Free
            </Button>
          </div>
        </section>

        <footer className="bg-muted py-6 text-center">
          <p className="text-xs text-muted-foreground">© 2026 Health Next Diagnostics & Labs (Pvt) Ltd. | Lower Ground Unit 1 & 2, Executive Complex, G-8 Markaz, Islamabad</p>
        </footer>
      </div>
    );
  }

  // ===== MULTI-STEP FORM =====
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <span className="text-sm text-muted-foreground font-medium">
            Step {currentStep + 1} of {STEPS.length}
          </span>
        </div>
      </header>

      <div className="flex-1 container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress */}
        <Progress value={progress} className="h-2 mb-2" />
        <div className="flex justify-between text-xs text-muted-foreground mb-8">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= currentStep ? "text-primary font-semibold" : ""}>{s}</span>
          ))}
        </div>

        {/* Step Content */}
        <Card className="border-border shadow-lg">
          <CardContent className="p-6 md:p-8">
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-foreground">📝 Basic Profile</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Age *</label>
                    <Input type="number" placeholder="e.g. 35" value={age} onChange={(e) => setAge(e.target.value)} min={1} max={120} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Gender *</label>
                    <div className="flex gap-3">
                      {["Male", "Female"].map((g) => (
                        <button
                          key={g}
                          onClick={() => setGender(g)}
                          className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                            gender === g
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-card text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Height (cm) <span className="text-muted-foreground">optional</span></label>
                    <Input type="number" placeholder="e.g. 170" value={height} onChange={(e) => setHeight(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Weight (kg) <span className="text-muted-foreground">optional</span></label>
                    <Input type="number" placeholder="e.g. 70" value={weight} onChange={(e) => setWeight(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-foreground">🫀 Medical History</h2>
                <p className="text-sm text-muted-foreground">Do you have any of the following conditions?</p>
                <CheckboxGroup items={MEDICAL_HISTORY} selected={medicalHistory} onChange={setMedicalHistory} />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-foreground">🩸 Current Symptoms</h2>
                <p className="text-sm text-muted-foreground">Select any symptoms you're currently experiencing:</p>
                <CheckboxGroup items={SYMPTOMS} selected={symptoms} onChange={setSymptoms} />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-foreground">👨‍👩‍👧 Family History</h2>
                <p className="text-sm text-muted-foreground">Has anyone in your immediate family been diagnosed with:</p>
                <CheckboxGroup items={FAMILY_HISTORY} selected={familyHistory} onChange={setFamilyHistory} />
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-foreground">🧑‍💼 Lifestyle</h2>
                <p className="text-sm text-muted-foreground">Select factors that apply to your lifestyle:</p>
                <CheckboxGroup items={LIFESTYLE} selected={lifestyle} onChange={setLifestyle} />
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-foreground">🎯 Health Goal</h2>
                <p className="text-sm text-muted-foreground">What are you looking for?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HEALTH_GOALS.map((goal) => (
                    <button
                      key={goal}
                      onClick={() => setHealthGoal(goal)}
                      className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                        healthGoal === goal
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-border bg-card text-foreground hover:border-primary/40"
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="ghost"
            onClick={() => setCurrentStep((s) => s - 1)}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed() || loading}
            className="bg-primary text-primary-foreground font-semibold px-8"
          >
            {loading ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Analyzing...</>
            ) : currentStep === 5 ? (
              <><Sparkles className="h-4 w-4 mr-2" /> Get Recommendations</>
            ) : (
              <>Next <ChevronRight className="h-4 w-4 ml-1" /></>
            )}
          </Button>
        </div>

        {/* Data Protection */}
        <p className="text-xs text-muted-foreground text-center mt-6 flex items-center justify-center gap-1.5">
          <Lock className="h-3 w-3" /> Your data is private and not shared with third parties.
        </p>
      </div>
    </div>
  );
};

export default HealthAssessment;
