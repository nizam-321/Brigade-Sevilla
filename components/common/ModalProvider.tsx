"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import Modal from "./Modal";

type ModalContextType = {
  openModal: (
    text: string,
    icon?: ReactNode,
    mode?: "form" | "call",
    heading?: string
  ) => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used inside ModalProvider");
  return ctx;
}

export default function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonText, setButtonText] = useState("");
  const [buttonIcon, setButtonIcon] = useState<ReactNode>(null);
  const [mode, setMode] = useState<"form" | "call">("form");
  const [formHeading, setFormHeading] = useState<string>("");

  const openModal = (
    text: string,
    icon?: ReactNode,
    mode: "form" | "call" = "form",
    heading?: string
  ) => {
    setButtonText(text);
    setButtonIcon(icon);
    setMode(mode);
    setFormHeading(heading || "");
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <ModalContext.Provider value={{ openModal }}>
      {children}
      {isOpen && (
        <Modal
          buttonText={buttonText}
          buttonIcon={buttonIcon}
          onClose={closeModal}
          mode={mode}
          headingText={formHeading}
        />
      )}
    </ModalContext.Provider>
  );
}