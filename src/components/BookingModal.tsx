import { useState, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle, MessageCircle, X, ArrowRight, ArrowLeft, Copy, Check } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useBooking } from "@/contexts/BookingContext";

const serviceOptions: Record<string, string[]> = {
  Lab: ["Complete Blood Count", "Lipid Profile", "Liver Function Test", "Thyroid Profile", "HbA1c", "Urine Analysis", "Other"],
  Imaging: ["MRI (Open)", "CT Scan (64-Slice)", "X-Ray", "Ultrasound", "Color Doppler", "Other"],
  OPD: ["Cardiology", "ENT", "Physiotherapy", "Psychiatry", "Gynecology", "Urology", "Other"],
  Cardiac: ["ECG", "ECHO", "ETT", "Calcium Scoring", "Full Cardiac Package", "Other"],
};

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
  "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
];

const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15, "Phone number is too long").regex(/^[\d+\-\s()]+$/, "Invalid phone format"),
  serviceType: z.string().min(1, "Select a service type"),
  specificTest: z.string().min(1, "Select a specific test or specialty"),
  preferredDate: z.date({ required_error: "Select a preferred date" }),
  preferredTime: z.string().min(1, "Select a preferred time"),
  homeSampling: z.boolean(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

function generateAppointmentId(): string {
  const now = new Date();
  const dateStr = format(now, "yyyyMMdd");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let rand = "";
  for (let i = 0; i < 5; i++) rand += chars[Math.floor(Math.random() * chars.length)];
  return `HN-${dateStr}-${rand}`;
}

const BookingModal = () => {
  const { isOpen, defaultService, closeBooking } = useBooking();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(null);
  const [appointmentId, setAppointmentId] = useState("");
  const [copied, setCopied] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      serviceType: "",
      specificTest: "",
      preferredDate: undefined,
      preferredTime: "",
      homeSampling: false,
    },
  });

  const serviceType = form.watch("serviceType");

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmitted(false);
      setSubmittedData(null);
      setAppointmentId("");
      setCopied(false);
      form.reset({
        fullName: "",
        phone: "",
        serviceType: defaultService,
        specificTest: "",
        preferredDate: undefined,
        preferredTime: "",
        homeSampling: false,
      });
    }
  }, [isOpen, defaultService, form]);

  const onSubmit = (data: BookingFormData) => {
    const id = generateAppointmentId();
    setAppointmentId(id);
    setSubmittedData(data);
    setSubmitted(true);
  };

  const handleNext = async () => {
    if (step <= 3) {
      const fieldsToValidate: (keyof BookingFormData)[][] = [
        ["fullName", "phone"],
        ["serviceType", "specificTest"],
        ["preferredDate", "preferredTime"],
      ];
      const valid = await form.trigger(fieldsToValidate[step - 1]);
      if (valid) setStep(step + 1);
    } else {
      // Step 4 confirm
      form.handleSubmit(onSubmit)();
    }
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(appointmentId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateWhatsAppMessage = (data: BookingFormData) => {
    const msg = `Hi, I'd like to book an appointment at Health Next.\n\nAppointment ID: ${appointmentId}\nName: ${data.fullName}\nPhone: ${data.phone}\nService: ${data.serviceType} — ${data.specificTest}\nDate: ${format(data.preferredDate, "PPP")}\nTime: ${data.preferredTime}\nHome Sampling: ${data.homeSampling ? "Yes" : "No"}`;
    return `https://wa.me/923109732222?text=${encodeURIComponent(msg)}`;
  };

  const stepLabels = ["Personal Info", "Service", "Schedule", "Confirm"];

  const formValues = form.getValues();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeBooking()}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden border-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-navy-light p-6 text-white relative">
          <button onClick={closeBooking} className="absolute top-4 right-4 text-white/70 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          <h2 className="text-xl font-bold">{submitted ? "Booking Confirmed!" : "Book an Appointment"}</h2>
          {!submitted && (
            <div className="flex gap-2 mt-4">
              {stepLabels.map((label, i) => (
                <div key={label} className="flex-1">
                  <div className={`h-1 rounded-full ${i + 1 <= step ? "bg-white" : "bg-white/30"} transition-all`} />
                  <span className={`text-xs mt-1 block ${i + 1 <= step ? "text-white" : "text-white/50"}`}>{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6">
          {submitted && submittedData ? (
            /* Confirmation */
            <div className="text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>

              {/* Appointment ID Badge */}
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Appointment ID</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-bold text-primary tracking-wide">{appointmentId}</span>
                  <button onClick={handleCopyId} className="p-1.5 rounded-lg hover:bg-secondary transition-colors" title="Copy ID">
                    {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">Please save your Appointment ID for reference</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">Thank You, {submittedData.fullName}!</h3>
                <p className="text-sm text-muted-foreground">Your appointment request has been received. Our team will contact you shortly to confirm.</p>
              </div>
              <div className="bg-secondary rounded-xl p-4 text-left text-sm space-y-1">
                <p><span className="font-semibold text-foreground">Service:</span> <span className="text-muted-foreground">{submittedData.serviceType} — {submittedData.specificTest}</span></p>
                <p><span className="font-semibold text-foreground">Date:</span> <span className="text-muted-foreground">{format(submittedData.preferredDate, "PPP")}</span></p>
                <p><span className="font-semibold text-foreground">Time:</span> <span className="text-muted-foreground">{submittedData.preferredTime}</span></p>
                {submittedData.homeSampling && <p className="text-accent font-semibold">🏠 Home sampling requested</p>}
              </div>
              <div className="flex flex-col gap-3">
                <a href={generateWhatsAppMessage(submittedData)} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold">
                    <MessageCircle className="h-4 w-4 mr-2" /> Confirm via WhatsApp
                  </Button>
                </a>
                <Button variant="outline" onClick={closeBooking} className="w-full">Close</Button>
              </div>
            </div>
          ) : (
            /* Steps */
            <div className="space-y-5">
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" placeholder="Enter your full name" {...form.register("fullName")} />
                    {form.formState.errors.fullName && <p className="text-xs text-accent">{form.formState.errors.fullName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+92 300 1234567" {...form.register("phone")} />
                    {form.formState.errors.phone && <p className="text-xs text-accent">{form.formState.errors.phone.message}</p>}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={serviceType} onValueChange={(v) => { form.setValue("serviceType", v); form.setValue("specificTest", ""); form.clearErrors("serviceType"); }}>
                      <SelectTrigger><SelectValue placeholder="Select service type" /></SelectTrigger>
                      <SelectContent>
                        {Object.keys(serviceOptions).map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.serviceType && <p className="text-xs text-accent">{form.formState.errors.serviceType.message}</p>}
                  </div>
                  {serviceType && (
                    <div className="space-y-2">
                      <Label>Specific Test / Specialty</Label>
                      <Select value={form.watch("specificTest")} onValueChange={(v) => { form.setValue("specificTest", v); form.clearErrors("specificTest"); }}>
                        <SelectTrigger><SelectValue placeholder="Select test or specialty" /></SelectTrigger>
                        <SelectContent>
                          {serviceOptions[serviceType]?.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      {form.formState.errors.specificTest && <p className="text-xs text-accent">{form.formState.errors.specificTest.message}</p>}
                    </div>
                  )}
                  {serviceType === "Lab" && (
                    <div className="flex items-center justify-between bg-secondary rounded-xl p-4">
                      <div>
                        <Label htmlFor="homeSampling" className="text-sm font-semibold">Home Sampling</Label>
                        <p className="text-xs text-muted-foreground">We'll collect your sample at home</p>
                      </div>
                      <Switch id="homeSampling" checked={form.watch("homeSampling")} onCheckedChange={(v) => form.setValue("homeSampling", v)} />
                    </div>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <Label>Preferred Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !form.watch("preferredDate") && "text-muted-foreground")}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {form.watch("preferredDate") ? format(form.watch("preferredDate"), "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={form.watch("preferredDate")}
                          onSelect={(d) => { if (d) { form.setValue("preferredDate", d); form.clearErrors("preferredDate"); } }}
                          disabled={(date) => date < new Date()}
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                    {form.formState.errors.preferredDate && <p className="text-xs text-accent">{form.formState.errors.preferredDate.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Time</Label>
                    <Select value={form.watch("preferredTime")} onValueChange={(v) => { form.setValue("preferredTime", v); form.clearErrors("preferredTime"); }}>
                      <SelectTrigger><SelectValue placeholder="Select time slot" /></SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.preferredTime && <p className="text-xs text-accent">{form.formState.errors.preferredTime.message}</p>}
                  </div>
                </>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <p className="text-sm font-semibold text-foreground">Review Your Booking</p>
                  <div className="bg-secondary rounded-xl p-4 text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name</span>
                      <span className="font-semibold text-foreground">{formValues.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-semibold text-foreground">{formValues.phone}</span>
                    </div>
                    <div className="border-t border-border my-1" />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service</span>
                      <span className="font-semibold text-foreground">{formValues.serviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Test / Specialty</span>
                      <span className="font-semibold text-foreground">{formValues.specificTest}</span>
                    </div>
                    {formValues.homeSampling && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Home Sampling</span>
                        <span className="font-semibold text-accent">Yes 🏠</span>
                      </div>
                    )}
                    <div className="border-t border-border my-1" />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-semibold text-foreground">{formValues.preferredDate ? format(formValues.preferredDate, "PPP") : ""}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-semibold text-foreground">{formValues.preferredTime}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-2">
                {step > 1 ? (
                  <Button variant="outline" onClick={() => setStep(step - 1)}>
                    <ArrowLeft className="h-4 w-4 mr-1" /> Back
                  </Button>
                ) : <div />}
                <Button onClick={handleNext} className="bg-primary text-primary-foreground font-semibold">
                  {step === 4 ? "Confirm Booking" : "Next"} {step < 4 && <ArrowRight className="h-4 w-4 ml-1" />}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
