"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";
import { FaBook, FaFileDownload } from "react-icons/fa";
import { useModal } from "@/components/common/ModalProvider";

export default function Hero() {
  const { openModal } = useModal();

  const handleOpen = () => {
    openModal("Download Now", <FaFileDownload className="w-4 h-4" />, "form", "Download Project Brochure");
  };

  return (
    <section className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh] flex items-center justify-center text-center">
      <div className="absolute inset-0 bg-black/70 z-10"></div>

      <Image
        src="/images/balcony-view.jpeg"
        alt="balcony-view"
        fill
        priority
        className="object-cover"
      />

      <div className="relative z-20 px-4">
        <h1 className="text-[#ffdf00] text-[36px] md:text-[48px] lg:text-[68px] font-bold">
          Brigade Sevilla
        </h1>

        <p className="text-white text-[16px] md:text-[26px] font-normal mt-2">
          Premium 1, 2 & 3 BHK Apartments in Budigere Cross, Bangalore
        </p>

        <Button onClick={handleOpen} className="mt-6 font-bold">
          <FaBook className="w-5 h-5" />
          Download Brochure
        </Button>
      </div>
    </section>
  );
}