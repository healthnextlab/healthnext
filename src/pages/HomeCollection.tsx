import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Check, CheckCircle2, ClipboardList, Home, ShieldCheck, Download, Syringe, HardHat, Package, Award, X, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  full_name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().regex(/^(\+92|0)?3\d{9}$/, "Enter a valid Pakistani phone number"),
  address: z.string().trim().min(5, "Full address is required").max(500),
  area: z.string().trim().min(2, "Area is required").max(100),
  selected_tests: z.array(z.string()).min(1, "Select at least one test"),
  preferred_date: z.date({ required_error: "Select a date" }),
  preferred_time_slot: z.enum(["Morning", "Afternoon", "Evening"], { required_error: "Select a time slot" }),
  special_instructions: z.string().max(500).optional(),
});

type FormData = z.infer<typeof formSchema>;

const trustPoints = [
  { icon: CheckCircle2, text: "Trained Phlebotomists" },
  { icon: ShieldCheck, text: "Sterile Equipment" },
  { icon: ClipboardList, text: "Same-Day Processing" },
  { icon: Download, text: "Digital Report Access" },
];

const steps = [
  { icon: ClipboardList, title: "Book Online", desc: "Fill the form with your details" },
  { icon: Home, title: "Technician Visits", desc: "Our trained staff comes to you" },
  { icon: Syringe, title: "Safe Collection", desc: "Hygienic sample collection at home" },
  { icon: Download, title: "Download Report", desc: "Get results online" },
];

const safetyPoints = [
  { icon: Syringe, text: "Single-use sterile needles" },
  { icon: HardHat, text: "PPE compliance" },
  { icon: Package, text: "Sealed sample transport" },
  { icon: Award, text: "Accredited lab processing" },
];

const HomeCollection = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [testDropdownOpen, setTestDropdownOpen] = useState(false);

  const [form, setForm] = useState<Partial<FormData>>({
    full_name: "",
    phone: "",
    address: "",
    area: "",
    selected_tests: [],
    preferred_time_slot: undefined,
    special_instructions: "",
  });

  const { data: tests } = useQuery({
    queryKey: ["test_pricing_active"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("test_pricing")
        .select("id, test_name, department, price, discounted_price")
        .eq("is_active", true)
        .order("department")
        .order("test_name");
      if (error) throw error;
      return data;
    },
  });

  const groupedTests = tests?.reduce((acc, t) => {
    if (!acc[t.department]) acc[t.department] = [];
    acc[t.department].push(t);
    return acc;
  }, {} as Record<string, typeof tests>);

  const filteredGroups = groupedTests
    ? Object.entries(groupedTests).reduce((acc, [dept, items]) => {
        const filtered = items.filter(t =>
          t.test_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dept.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (filtered.length) acc[dept] = filtered;
        return acc;
      }, {} as Record<string, NonNullable<typeof tests>>)
    : {};

  const toggleTest = (name: string) => {
    const current = form.selected_tests || [];
    setForm({
      ...form,
      selected_tests: current.includes(name)
        ? current.filter(t => t !== name)
        : [...current, name],
    });
  };

  const handleSubmit = async () => {
    const result = formSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(e => {
        fieldErrors[e.path[0] as string] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);

    const { error } = await supabase.from("home_collections" as any).insert({
      full_name: result.data.full_name,
      phone: result.data.phone,
      address: result.data.address,
      area: result.data.area,
      selected_tests: result.data.selected_tests,
      preferred_date: format(result.data.preferred_date, "yyyy-MM-dd"),
      preferred_time_slot: result.data.preferred_time_slot,
      special_instructions: result.data.special_instructions || null,
    } as any);

    setLoading(false);
    if (error) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
      return;
    }

    const msg = encodeURIComponent(
      `Home Collection Request\n\nName: ${result.data.full_name}\nPhone: ${result.data.phone}\nAddress: ${result.data.address}\nArea: ${result.data.area}\nTests: ${result.data.selected_tests.join(", ")}\nDate: ${format(result.data.preferred_date, "PPP")}\nTime: ${result.data.preferred_time_slot}\n${result.data.special_instructions ? `Instructions: ${result.data.special_instructions}` : ""}`
    );
    setWhatsappLink(`https://wa.me/923109732222?text=${msg}`);
    setSubmitted(true);
  };

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth" });

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-24 text-center max-w-lg">
          <div className="bg-card rounded-2xl shadow-lg p-10 border border-border">
            <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-3">Request Received!</h2>
            <p className="text-muted-foreground mb-8">Your home collection request has been received. Our team will contact you shortly to confirm.</p>
            <div className="space-y-3">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] text-primary-foreground font-semibold">
                  Confirm via WhatsApp
                </Button>
              </a>
              <Button variant="outline" className="w-full" onClick={() => { setSubmitted(false); setForm({ full_name: "", phone: "", address: "", area: "", selected_tests: [], special_instructions: "" }); }}>
                Book Another
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO + FORM */}
      <section className="bg-gradient-to-br from-secondary via-background to-light-blue py-16 lg:py-24" ref={formRef}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left — Trust */}
            <div className="space-y-8 lg:pt-8">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
                  Home Lab Sample Collection <span className="text-primary">at Your Doorstep</span>
                </h1>
                <p className="text-lg text-muted-foreground mt-4 font-medium">Safe. Hygienic. Accurate. Convenient.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trustPoints.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border shadow-sm">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <Card className="shadow-xl border-border/50">
              <CardContent className="p-6 md:p-8 space-y-5">
                <h2 className="text-xl font-bold text-foreground">Book Home Collection</h2>

                {/* Name & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name *</Label>
                    <Input value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} placeholder="Muhammad Ali" />
                    {errors.full_name && <p className="text-xs text-destructive mt-1">{errors.full_name}</p>}
                  </div>
                  <div>
                    <Label>Phone Number *</Label>
                    <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="03001234567" />
                    {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Address & Area */}
                <div>
                  <Label>Full Address *</Label>
                  <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="House 12, Street 5, G-8/1" />
                  {errors.address && <p className="text-xs text-destructive mt-1">{errors.address}</p>}
                </div>
                <div>
                  <Label>Area *</Label>
                  <Input value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} placeholder="G-8, Islamabad" />
                  {errors.area && <p className="text-xs text-destructive mt-1">{errors.area}</p>}
                </div>

                {/* Test Multi-Select */}
                <div>
                  <Label>Select Tests *</Label>
                  <div className="relative">
                    <div
                      className="min-h-[42px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm cursor-pointer flex flex-wrap gap-1.5 items-center"
                      onClick={() => setTestDropdownOpen(!testDropdownOpen)}
                    >
                      {(form.selected_tests || []).length === 0 && <span className="text-muted-foreground">Search and select tests...</span>}
                      {(form.selected_tests || []).map(t => (
                        <span key={t} className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded-md">
                          {t}
                          <X className="h-3 w-3 cursor-pointer" onClick={e => { e.stopPropagation(); toggleTest(t); }} />
                        </span>
                      ))}
                    </div>
                    {testDropdownOpen && (
                      <div className="absolute z-50 mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-64 overflow-y-auto">
                        <div className="sticky top-0 bg-card p-2 border-b border-border">
                          <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              value={searchQuery}
                              onChange={e => setSearchQuery(e.target.value)}
                              placeholder="Search tests..."
                              className="pl-8 h-9"
                              autoFocus
                              onClick={e => e.stopPropagation()}
                            />
                          </div>
                        </div>
                        {Object.entries(filteredGroups).map(([dept, items]) => (
                          <div key={dept}>
                            <div className="px-3 py-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wider bg-muted">{dept}</div>
                            {items.map(t => {
                              const selected = (form.selected_tests || []).includes(t.test_name);
                              return (
                                <div
                                  key={t.id}
                                  className={cn("px-3 py-2 text-sm cursor-pointer flex items-center justify-between hover:bg-secondary transition-colors", selected && "bg-primary/5")}
                                  onClick={e => { e.stopPropagation(); toggleTest(t.test_name); }}
                                >
                                  <span className={cn(selected && "font-medium text-primary")}>{t.test_name}</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">Rs. {t.discounted_price || t.price}</span>
                                    {selected && <Check className="h-4 w-4 text-primary" />}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                        {Object.keys(filteredGroups).length === 0 && (
                          <p className="p-4 text-sm text-muted-foreground text-center">No tests found</p>
                        )}
                      </div>
                    )}
                  </div>
                  {errors.selected_tests && <p className="text-xs text-destructive mt-1">{errors.selected_tests}</p>}
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Preferred Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !form.preferred_date && "text-muted-foreground")}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {form.preferred_date ? format(form.preferred_date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={form.preferred_date}
                          onSelect={d => setForm({ ...form, preferred_date: d })}
                          disabled={d => d < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                          className="p-3 pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                    {errors.preferred_date && <p className="text-xs text-destructive mt-1">{errors.preferred_date}</p>}
                  </div>
                  <div>
                    <Label>Preferred Time *</Label>
                    <RadioGroup value={form.preferred_time_slot} onValueChange={v => setForm({ ...form, preferred_time_slot: v as any })} className="flex gap-2 mt-2">
                      {["Morning", "Afternoon", "Evening"].map(slot => (
                        <Label key={slot} className={cn("flex items-center gap-1.5 border rounded-lg px-3 py-2 cursor-pointer text-sm transition-colors", form.preferred_time_slot === slot ? "border-primary bg-primary/5 text-primary font-medium" : "border-input text-muted-foreground hover:border-primary/50")}>
                          <RadioGroupItem value={slot} className="sr-only" />
                          {slot}
                        </Label>
                      ))}
                    </RadioGroup>
                    {errors.preferred_time_slot && <p className="text-xs text-destructive mt-1">{errors.preferred_time_slot}</p>}
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <Label>Special Instructions (Optional)</Label>
                  <Textarea value={form.special_instructions} onChange={e => setForm({ ...form, special_instructions: e.target.value })} placeholder="e.g. Fasting sample, gate code 1234..." rows={2} />
                </div>

                <Button onClick={handleSubmit} disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base h-12">
                  {loading ? "Submitting..." : "Confirm Home Collection"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.title} className="relative flex flex-col items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center">{i + 1}</span>
                <h3 className="font-bold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Safe & Professional Home Collection</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Our trained phlebotomists follow strict safety protocols to ensure a hygienic, comfortable, and accurate sample collection experience — right at your home.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="bg-card rounded-xl p-6 border border-border shadow-sm flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <span className="font-semibold text-foreground text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-navy-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">Need Lab Testing Without Leaving Home?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8">Book Your Home Collection Today</p>
          <Button onClick={scrollToForm} size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold text-base px-10 h-12">
            Schedule Now
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomeCollection;
