"use client";

import { ReactNode, useRef, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { FaUser } from "react-icons/fa6";
import { BsTelephoneFill } from "react-icons/bs";
import { useForm, ValidationError } from "@formspree/react";

type Props = {
  buttonText: string;
  buttonIcon?: ReactNode;
  onClose: () => void;
  mode?: "form" | "call";
  headingText?: string;
};

export default function Modal({
  buttonText,
  buttonIcon,
  onClose,
  mode = "form",
  headingText,
}: Props) {
  const [state, handleSubmit] = useForm("mojnnpzp");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.succeeded) {
      if (nameRef.current) nameRef.current.value = "";
      if (phoneRef.current) phoneRef.current.value = "";
    }
  }, [state.succeeded]);

  if (state.succeeded && mode === "form") {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="bg-[#006CB6] p-6 rounded text-white text-center max-w-[90%] sm:max-w-md">
          <h2 className="text-xl sm:text-2xl font-bold">Thank you!</h2>
          <p className="mt-2">Your details have been submitted successfully.</p>
          <button
            onClick={onClose}
            className="mt-4 bg-[#FFD800] text-black px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
      <div className="relative bg-[#006CB6] border-[3px] border-[#FFC10E] rounded-[5px] w-full max-w-lg p-6">
        <button onClick={onClose} className="absolute right-3 top-3 text-white">
          <FaTimes />
        </button>
        <div className="flex items-center justify-center mb-2">
          <span className="flex-grow border-t border-white"></span>
          <span className="px-4 text-white font-bold text-lg">Brigade Sevilla</span>
          <span className="flex-grow border-t border-white"></span>
        </div>
        <h2 className="text-white text-center text-[22px] sm:text-3xl font-bold">
          {headingText ?? (mode === "form" ? "Download Project Brochure" : "Call Us Now")}
        </h2>
        <p className="text-white text-center text-sm sm:text-base mt-2 mb-6">
          {mode === "form"
            ? "Please share your details below to download brochure"
            : "Click below to initiate a call"}
        </p>
        {mode === "form" ? (
          <form onSubmit={handleSubmit} className="space-y-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={nameRef}
                id="name"
                type="text"
                name="name"
                placeholder="Name"
                required
                className="w-full bg-white focus:outline-none focus:ring-0 border-2 font-semibold border-black rounded-[5px] pl-10 pr-4 py-3"
              />
              <ValidationError prefix="Name" field="name" errors={state.errors} />
            </div>
            <div className="relative w-full max-w-sm">
              <BsTelephoneFill className="absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={phoneRef}
                id="phone"
                type="tel"
                name="phone"
                placeholder="Contact Number"
                required
                maxLength={10}
                pattern="\d{10}"
                className="w-full bg-white focus:outline-none focus:ring-0 font-semibold border-2 border-black rounded-[5px] pl-10 pr-4 py-3"
              />
              <ValidationError prefix="Phone" field="phone" errors={state.errors} />
            </div>
            <button
              type="submit"
              disabled={state.submitting}
              className="w-full sm:w-[240px] text-sm sm:text-lg bg-[#FFD800] text-black font-bold rounded-[35px] py-3 flex justify-center items-center gap-2"
            >
              {buttonIcon}
              {state.submitting ? "Submitting..." : buttonText}
            </button>
          </form>
        ) : (
          <div className="flex justify-center">
            <a
              href="tel:+911234567890"
              className="w-full sm:w-[240px] text-sm sm:text-lg bg-[#FFD800] text-black font-bold rounded-[35px] py-3 flex justify-center items-center gap-2"
            >
              {buttonIcon}
              {buttonText}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}