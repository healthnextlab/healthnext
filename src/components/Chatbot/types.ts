export type ChatStep =
  | "main-menu"
  | "book-lab-type"
  | "book-lab-name"
  | "book-lab-phone"
  | "book-lab-date"
  | "book-lab-confirm"
  | "home-name"
  | "home-phone"
  | "home-address"
  | "home-date"
  | "home-confirm"
  | "opd-specialty"
  | "opd-date"
  | "opd-name"
  | "opd-phone"
  | "opd-confirm"
  | "report-phone"
  | "report-otp"
  | "report-result"
  | "price-search"
  | "price-result"
  | "support-options";

export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  content: string;
  options?: ChatOption[];
  isTyping?: boolean;
}

export interface ChatOption {
  label: string;
  value: string;
  icon?: string;
}

export interface BookingData {
  serviceType?: string;
  name?: string;
  phone?: string;
  date?: string;
  address?: string;
  specialty?: string;
  testSearch?: string;
}
