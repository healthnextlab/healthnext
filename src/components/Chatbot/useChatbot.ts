import { useState, useCallback, useRef } from "react";
import { ChatStep, ChatMessage, ChatOption, BookingData } from "./types";
import { supabase } from "@/integrations/supabase/client";

const genId = () => Math.random().toString(36).slice(2, 10);

const MAIN_MENU_OPTIONS: ChatOption[] = [
  { label: "Book Lab Test", value: "book-lab", icon: "🧪" },
  { label: "Home Sample Collection", value: "home-collection", icon: "🏠" },
  { label: "Book Doctor Appointment", value: "book-opd", icon: "👨‍⚕️" },
  { label: "View Lab Report", value: "view-report", icon: "📄" },
  { label: "Test Prices", value: "test-prices", icon: "💰" },
  { label: "Talk to Support", value: "support", icon: "📞" },
];

const SERVICE_OPTIONS: ChatOption[] = [
  { label: "Blood Test", value: "Blood Test" },
  { label: "MRI", value: "MRI" },
  { label: "CT Scan", value: "CT Scan" },
  { label: "Ultrasound", value: "Ultrasound" },
  { label: "Cardiac Test", value: "Cardiac Test" },
];

const SPECIALTY_OPTIONS: ChatOption[] = [
  { label: "Cardiology", value: "Cardiology" },
  { label: "ENT", value: "ENT" },
  { label: "Gynecology", value: "Gynecology" },
  { label: "Urology", value: "Urology" },
  { label: "Psychiatry", value: "Psychiatry" },
  { label: "Physiotherapy", value: "Physiotherapy" },
];

const SUPPORT_OPTIONS: ChatOption[] = [
  { label: "📞 Call Now", value: "call" },
  { label: "💬 WhatsApp", value: "whatsapp" },
  { label: "🔙 Back to Menu", value: "back" },
];

const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "bot",
  content: "👋 Welcome to Health Next Diagnostics & Clinics!\n\nHow can we assist you today?",
  options: MAIN_MENU_OPTIONS,
};

export const useChatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [step, setStep] = useState<ChatStep>("main-menu");
  const [data, setData] = useState<BookingData>({});
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const addBotMessage = useCallback(
    (content: string, options?: ChatOption[], delay = 600) => {
      // show typing indicator
      const typingId = genId();
      setMessages((prev) => [...prev, { id: typingId, role: "bot", content: "", isTyping: true }]);

      setTimeout(() => {
        setMessages((prev) =>
          prev
            .filter((m) => m.id !== typingId)
            .concat({ id: genId(), role: "bot", content, options })
        );
      }, delay);
    },
    []
  );

  const addUserMessage = useCallback((content: string) => {
    setMessages((prev) => [...prev, { id: genId(), role: "user", content }]);
  }, []);

  const resetChat = useCallback(() => {
    setMessages([welcomeMessage]);
    setStep("main-menu");
    setData({});
  }, []);

  const handleOptionClick = useCallback(
    (option: ChatOption) => {
      addUserMessage(option.label);

      switch (option.value) {
        case "book-lab":
          setStep("book-lab-type");
          addBotMessage("Which type of service do you need?", SERVICE_OPTIONS);
          break;
        case "home-collection":
          setStep("home-name");
          addBotMessage("Great! Let's schedule a home sample collection.\n\nPlease enter your full name:");
          break;
        case "book-opd":
          setStep("opd-specialty");
          addBotMessage("Select your preferred specialty:", SPECIALTY_OPTIONS);
          break;
        case "view-report":
          setStep("report-phone");
          addBotMessage("Please enter your registered phone number to verify your identity:");
          break;
        case "test-prices":
          setStep("price-search");
          addBotMessage("Please enter the test name you'd like to check pricing for:");
          break;
        case "support":
          setStep("support-options");
          addBotMessage("How would you like to reach us?", SUPPORT_OPTIONS);
          break;
        case "call":
          window.open("tel:+923001234567", "_self");
          addBotMessage("Connecting you to our team...\n\n🔙 Need anything else?", [
            { label: "🔙 Back to Menu", value: "back" },
          ]);
          break;
        case "whatsapp":
          window.open(
            "https://wa.me/923001234567?text=Hi%20Health%20Next,%20I%20need%20assistance",
            "_blank"
          );
          addBotMessage("Opening WhatsApp...\n\n🔙 Need anything else?", [
            { label: "🔙 Back to Menu", value: "back" },
          ]);
          break;
        case "back":
          resetChat();
          break;
        default:
          // Service type selection for lab booking
          if (step === "book-lab-type") {
            setData((prev) => ({ ...prev, serviceType: option.value }));
            setStep("book-lab-name");
            addBotMessage(`You selected: ${option.value}\n\nPlease enter your full name:`);
          }
          // Specialty selection for OPD
          else if (step === "opd-specialty") {
            setData((prev) => ({ ...prev, specialty: option.value }));
            setStep("opd-date");
            addBotMessage(`You selected: ${option.value}\n\nPlease enter your preferred date (e.g. 15 March 2026):`);
          }
          break;
      }
    },
    [step, addUserMessage, addBotMessage, resetChat]
  );

  const handleTextSubmit = useCallback(async () => {
    const val = inputValue.trim();
    if (!val) return;
    addUserMessage(val);
    setInputValue("");

    const backOption: ChatOption[] = [{ label: "🔙 Back to Menu", value: "back" }];

    switch (step) {
      // ---- BOOK LAB ----
      case "book-lab-name":
        setData((prev) => ({ ...prev, name: val }));
        setStep("book-lab-phone");
        addBotMessage("Enter your phone number:");
        break;
      case "book-lab-phone":
        setData((prev) => ({ ...prev, phone: val }));
        setStep("book-lab-date");
        addBotMessage("Enter your preferred date (e.g. 15 March 2026):");
        break;
      case "book-lab-date": {
        const finalData = { ...data, date: val };
        setData(finalData);
        setStep("book-lab-confirm");

        // Generate WhatsApp link
        const msg = `New Lab Booking:\nService: ${finalData.serviceType}\nName: ${finalData.name}\nPhone: ${finalData.phone}\nDate: ${val}`;
        const waLink = `https://wa.me/923001234567?text=${encodeURIComponent(msg)}`;

        addBotMessage(
          `✅ Thank you, ${finalData.name}!\n\nYour ${finalData.serviceType} booking request has been received.\n\n📞 Our team will contact you at ${finalData.phone} shortly to confirm your appointment for ${val}.\n\nBooking ID: HN-${Date.now().toString().slice(-8)}`,
          [
            { label: "💬 Confirm on WhatsApp", value: "whatsapp-confirm" },
            ...backOption,
          ]
        );

        // Store in window for WhatsApp button
        (window as any).__chatbotWhatsApp = waLink;
        break;
      }

      // ---- HOME COLLECTION ----
      case "home-name":
        setData((prev) => ({ ...prev, name: val }));
        setStep("home-phone");
        addBotMessage("Enter your phone number:");
        break;
      case "home-phone":
        setData((prev) => ({ ...prev, phone: val }));
        setStep("home-address");
        addBotMessage("Enter your full address (including area/sector):");
        break;
      case "home-address":
        setData((prev) => ({ ...prev, address: val }));
        setStep("home-date");
        addBotMessage("Enter your preferred date (e.g. 15 March 2026):");
        break;
      case "home-date": {
        const homeData = { ...data, date: val };
        setData(homeData);
        setStep("home-confirm");
        addBotMessage(
          `✅ Home collection request received!\n\n👤 ${homeData.name}\n📞 ${homeData.phone}\n📍 ${homeData.address}\n📅 ${val}\n\nOur phlebotomist will visit at your preferred time. You'll receive a WhatsApp confirmation shortly.`,
          backOption
        );
        break;
      }

      // ---- OPD ----
      case "opd-date":
        setData((prev) => ({ ...prev, date: val }));
        setStep("opd-name");
        addBotMessage("Enter your full name:");
        break;
      case "opd-name":
        setData((prev) => ({ ...prev, name: val }));
        setStep("opd-phone");
        addBotMessage("Enter your phone number:");
        break;
      case "opd-phone": {
        const opdData = { ...data, phone: val, name: data.name };
        setData(opdData);
        setStep("opd-confirm");
        addBotMessage(
          `✅ Appointment request received!\n\n🏥 ${opdData.specialty}\n👤 ${opdData.name}\n📞 ${val}\n📅 ${opdData.date}\n\nOur reception team will confirm your appointment shortly.`,
          backOption
        );
        break;
      }

      // ---- VIEW REPORT ----
      case "report-phone":
        setData((prev) => ({ ...prev, phone: val }));
        setStep("report-otp");
        setIsLoading(true);
        try {
          await supabase.functions.invoke("send-otp", {
            body: { phone: val },
          });
          addBotMessage("🔐 A 6-digit OTP has been sent to your phone.\n\nPlease enter the OTP:");
        } catch {
          addBotMessage("We couldn't send an OTP right now. Please try again or visit our Report Portal at /view-report.", backOption);
          setStep("main-menu");
        }
        setIsLoading(false);
        break;
      case "report-otp":
        setIsLoading(true);
        try {
          const { data: otpResult } = await supabase.functions.invoke("verify-otp", {
            body: { phone: data.phone, code: val },
          });
          if (otpResult?.verified) {
            // Fetch reports
            const { data: patient } = await supabase
              .from("patients")
              .select("id")
              .eq("phone_number", data.phone!)
              .maybeSingle();

            if (patient) {
              addBotMessage(
                `✅ Verified!\n\nYour reports are available. Please visit our Report Portal to download them securely.\n\n🔗 Go to: /view-report`,
                backOption
              );
            } else {
              addBotMessage("No reports found for this phone number. Please contact our reception.", backOption);
            }
          } else {
            addBotMessage("❌ Invalid OTP. Please try again or contact support.", backOption);
          }
        } catch {
          addBotMessage("Verification failed. Please try again.", backOption);
        }
        setIsLoading(false);
        setStep("report-result");
        break;

      // ---- TEST PRICES ----
      case "price-search":
        setIsLoading(true);
        try {
          const { data: tests } = await supabase
            .from("test_pricing")
            .select("test_name, price, department")
            .ilike("test_name", `%${val}%`)
            .eq("is_active", true)
            .limit(5);

          if (tests && tests.length > 0) {
            const results = tests
              .map((t) => `• ${t.test_name} — Rs. ${t.price.toLocaleString()} (${t.department})`)
              .join("\n");
            addBotMessage(
              `Here are the matching tests:\n\n${results}\n\nFor exact pricing and discounts, our team will confirm when you book.\n\nWould you like to book?`,
              [
                { label: "🧪 Book a Test", value: "book-lab" },
                ...backOption,
              ]
            );
          } else {
            addBotMessage(
              "No tests found matching your search. Our team can help you find the right test.\n\nWould you like to speak with support?",
              [
                { label: "📞 Talk to Support", value: "support" },
                ...backOption,
              ]
            );
          }
        } catch {
          addBotMessage("Unable to search prices right now. Please try again.", backOption);
        }
        setIsLoading(false);
        setStep("price-result");
        break;

      default:
        break;
    }
  }, [inputValue, step, data, addUserMessage, addBotMessage]);

  const needsInput =
    step !== "main-menu" &&
    step !== "book-lab-type" &&
    step !== "opd-specialty" &&
    step !== "support-options" &&
    step !== "book-lab-confirm" &&
    step !== "home-confirm" &&
    step !== "opd-confirm" &&
    step !== "report-result" &&
    step !== "price-result";

  return {
    messages,
    inputValue,
    setInputValue,
    handleOptionClick,
    handleTextSubmit,
    needsInput,
    isLoading,
    scrollRef,
    resetChat,
  };
};
