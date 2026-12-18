"use client";

import React, { createContext, useContext, useState } from "react";

interface QuoteModalContextType {
  isOpen: boolean;
  /** initialEmail: prefill from a form that already asked for it (the footer) */
  openQuoteModal: (initialService?: string, initialEmail?: string) => void;
  closeQuoteModal: () => void;
  selectedService: string;
  initialEmail: string;
}

const QuoteModalContext = createContext<QuoteModalContextType>({
  isOpen: false,
  openQuoteModal: () => {},
  closeQuoteModal: () => {},
  selectedService: "",
  initialEmail: "",
});

export const QuoteModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [initialEmail, setInitialEmail] = useState("");

  const openQuoteModal = (initialService = "", email = "") => {
    setSelectedService(initialService);
    setInitialEmail(email);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
  };

  return (
    <QuoteModalContext.Provider
      value={{ isOpen, openQuoteModal, closeQuoteModal, selectedService, initialEmail }}
    >
      {children}
    </QuoteModalContext.Provider>
  );
};

export const useQuoteModal = () => useContext(QuoteModalContext);
