"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import Modal from "./Modal";

type ModalContextType = {
  openModal: (text: string, icon?: ReactNode) => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used inside ModalProvider");
  return ctx;
}

export default function ModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonText, setButtonText] = useState("");
  const [buttonIcon, setButtonIcon] = useState<ReactNode>(null);

  const openModal = (text: string, icon?: ReactNode) => {
    setButtonText(text);
    setButtonIcon(icon);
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
        />
      )}
    </ModalContext.Provider>
  );
}