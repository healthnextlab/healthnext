import { createContext, useContext, useState, ReactNode } from "react";

interface BookingContextType {
  isOpen: boolean;
  defaultService: string;
  openBooking: (service?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextType | null>(null);

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
};

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  const openBooking = (service = "") => {
    setDefaultService(service);
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
    setDefaultService("");
  };

  return (
    <BookingContext.Provider value={{ isOpen, defaultService, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
};
