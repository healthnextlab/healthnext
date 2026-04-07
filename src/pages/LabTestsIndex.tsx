import { useState, useMemo, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter, FlaskConical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useBooking } from "@/contexts/BookingContext";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/seo/SEOHead";

const DISEASE_MAP: Record<string, string[]> = {
  "Diabetes": ["Chemistry"],
  "Heart / Cardiac": ["Cardiac"],
  "Infection": ["Microbiology"],
  "Anemia / Blood": ["Hematology"],
  "Thyroid": ["Chemistry"],
  "Kidney": ["Chemistry"],
  "Liver": ["Chemistry"],
  "Hormonal": ["Chemistry"],
  "Cancer Markers": ["Chemistry"],
  "Allergy": ["Immunology"],
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

interface TestRow {
  id: string;
  test_name: string;
  department: string;
  code: string;
  price: number;
  discounted_price: number | null;
}

const LabTestsIndex = () => {
  const { openBooking } = useBooking();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(searchParams.get("department") || "all");
  const [disease, setDisease] = useState("all");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const { data: tests = [], isLoading } = useQuery({
    queryKey: ["lab-tests-all"],
    queryFn: async () => {
      // Fetch all active tests (handle >1000 rows)
      let allTests: TestRow[] = [];
      let from = 0;
      const batchSize = 1000;
      while (true) {
        const { data, error } = await supabase
          .from("test_pricing")
          .select("id, test_name, department, code, price, discounted_price")
          .eq("is_active", true)
          .order("test_name")
          .range(from, from + batchSize - 1);
        if (error) throw error;
        if (!data || data.length === 0) break;
        allTests = [...allTests, ...data];
        if (data.length < batchSize) break;
        from += batchSize;
      }
      return allTests;
    },
  });

  const departments = useMemo(
    () => [...new Set(tests.map((t) => t.department))].sort(),
    [tests]
  );

  const filtered = useMemo(() => {
    let result = tests;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.test_name.toLowerCase().includes(q));
    }

    if (department !== "all") {
      result = result.filter((t) => t.department === department);
    }

    if (disease !== "all") {
      const depts = DISEASE_MAP[disease] || [];
      result = result.filter((t) => depts.includes(t.department));
    }

    if (activeLetter) {
      result = result.filter((t) => t.test_name[0]?.toUpperCase() === activeLetter);
    }

    return result;
  }, [tests, search, department, disease, activeLetter]);

  const grouped = useMemo(() => {
    const map: Record<string, TestRow[]> = {};
    filtered.forEach((t) => {
      const letter = t.test_name[0]?.toUpperCase() || "#";
      if (!map[letter]) map[letter] = [];
      map[letter].push(t);
    });
    return map;
  }, [filtered]);

  const availableLetters = useMemo(
    () => new Set(tests.map((t) => t.test_name[0]?.toUpperCase())),
    [tests]
  );

  const scrollToLetter = (letter: string) => {
    setActiveLetter((prev) => (prev === letter ? null : letter));
  };

  // Reset disease when department changes and vice versa
  useEffect(() => {
    if (department !== "all") setDisease("all");
  }, [department]);
  useEffect(() => {
    if (disease !== "all") setDepartment("all");
  }, [disease]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="A-Z Lab Tests Islamabad | Health Next Diagnostics"
        description="Browse 866+ lab tests at Health Next Islamabad. Search by name, filter by department or disease. CBC, thyroid, liver, kidney, cardiac & more at discounted rates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Lab Tests", href: "/lab-tests" },
        ]}
        canonicalPath="/lab-tests"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[hsl(var(--navy-dark))] via-primary to-[hsl(var(--navy-light))] py-16 md:py-20">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">
            A-Z Lab Tests
          </h1>
          <p className="text-lg text-white/75 mt-4 max-w-2xl">
            Browse our complete catalog of {tests.length}+ diagnostic tests. Search by name, filter by department or health condition.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border py-4">
        <div className="container mx-auto px-4 space-y-4">
          {/* Search + Dropdowns */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by test name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={disease} onValueChange={setDisease}>
              <SelectTrigger className="w-full md:w-[200px]">
                <FlaskConical className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Disease / Condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Conditions</SelectItem>
                {Object.keys(DISEASE_MAP).map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* A-Z Bar */}
          <div className="flex flex-wrap gap-1">
            {ALPHABET.map((letter) => {
              const hasTests = availableLetters.has(letter);
              const isActive = activeLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => hasTests && scrollToLetter(letter)}
                  disabled={!hasTests}
                  className={`w-8 h-8 rounded-md text-xs font-bold transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : hasTests
                      ? "bg-muted text-foreground hover:bg-primary/10"
                      : "bg-muted/40 text-muted-foreground/40 cursor-not-allowed"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
            {activeLetter && (
              <button
                onClick={() => setActiveLetter(null)}
                className="ml-2 text-xs font-medium text-primary hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-20 text-muted-foreground">Loading tests...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">No tests found matching your criteria.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setDepartment("all"); setDisease("all"); setActiveLetter(null); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              <p className="text-sm text-muted-foreground">{filtered.length} tests found</p>
              {Object.keys(grouped).sort().map((letter) => (
                <div
                  key={letter}
                  ref={(el) => { sectionRefs.current[letter] = el; }}
                >
                  <h2 className="text-2xl font-extrabold text-primary mb-4 border-b border-border pb-2">
                    {letter}
                  </h2>
                  <div className="grid gap-3">
                    {grouped[letter].map((test) => (
                      <div
                        key={test.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card border border-border rounded-xl px-5 py-4 hover:border-primary/30 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground truncate">{test.test_name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">{test.department}</Badge>
                            <span className="text-xs text-muted-foreground">Code: {test.code}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            {test.discounted_price ? (
                              <>
                                <span className="text-lg font-bold text-foreground">PKR {test.discounted_price.toLocaleString()}</span>
                                <span className="text-xs text-muted-foreground line-through ml-2">PKR {test.price.toLocaleString()}</span>
                              </>
                            ) : (
                              <span className="text-lg font-bold text-foreground">PKR {test.price.toLocaleString()}</span>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => openBooking(test.test_name)}
                          >
                            Book
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Can't Find Your Test?</h2>
          <p className="text-white/75 max-w-lg mx-auto">
            Call us or book an appointment and our team will help you find the right test.
          </p>
          <Button
            size="lg"
            onClick={() => openBooking()}
            className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base"
          >
            Book Appointment
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LabTestsIndex;
