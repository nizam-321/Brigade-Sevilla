"use client";

import { FaEnvelope, FaBook, FaFileDownload } from "react-icons/fa";
import { FaRegEnvelope, FaPlay } from "react-icons/fa6";
import { useModal } from "@/components/common/ModalProvider";

export default function StickyCTA() {
  const { openModal } = useModal();

  return (
    <div
      className="
        fixed bottom-0 left-0 right-0 z-50 
        flex flex-row justify-center items-center
        bg-gradient-to-b from-transparent to-black
        py-3 px-0
        max-md:justify-evenly max-md:pt-[10px] max-md:pb-[15px]
      "
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000000 100%)",
      }}
    >
      <div className="flex items-center justify-center gap-4 max-md:gap-2 w-full px-4">
        {/* Enquire Now Button */}
        <button
          onClick={() =>
            openModal(
              "Enquire Now",
              <FaEnvelope className="w-4 h-4" />,
              "form",
              "Get Complete Project Details"
            )
          }
          className="
            flex items-center justify-center gap-2 
            font-['Roboto',sans-serif] text-[20px] font-normal
            text-white cursor-pointer
            bg-[#006CB6] border border-solid border-black
            px-[10px] py-[0px] rounded-[5px]
            max-md:text-[18px] max-md:px-[7px] max-md:py-[2px] max-md:rounded-[4px]
          "
          aria-label="Enquire Now"
        >
          <FaRegEnvelope size={18} />
          <span className="whitespace-nowrap">Enquire Now</span>
        </button>

        {/* Get Brochure Button */}
        <button
          onClick={() =>
            openModal(
              "Download Now",
              <FaFileDownload className="w-4 h-4" />,
              "form",
              "Download Project Brochure"
            )
          }
          className="
            flex items-center justify-center gap-2 
            font-['Roboto',sans-serif] text-[20px] font-normal
            text-black cursor-pointer
            bg-[#FFDF00] border border-solid border-black
            px-[10px] py-[0px] rounded-[5px]
            max-md:text-[18px] max-md:px-[7px] max-md:py-[2px] max-md:rounded-[4px]
          "
          aria-label="Get Brochure"
        >
          <FaPlay />
          <span className="whitespace-nowrap">Get Brochure</span>
        </button>
      </div>
    </div>
  );
}