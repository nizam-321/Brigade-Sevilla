"use client";

import Image from "next/image";
import { FaListAlt } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import { useModal } from "@/components/common/ModalProvider";

export default function CostingDetails() {
  const { openModal } = useModal();

  const handleOpen = () => {
    openModal(
      "Download Now",
      <FaFileDownload className="w-4 h-4" />,
      "form",
      "Download Complete Cost Sheet"
    );
  };

  return (
    <section className="max-w-6xl mx-auto text-center">
      <h2 className="font-roboto text-[30px] sm:text-[26px] md:text-[30px] font-semibold text-white underline text-center mt-2 mb-4 leading-none">
        Complete Costing Details
      </h2>

      <div className="mt-4 flex justify-center">
        <Image
          src="/images/costing-detail.jpg"
          alt="Costing Details"
          width={400}
          height={250}
        />
      </div>

      <button
        onClick={handleOpen}
        className="mt-4 bg-[#FFDF00] border border-black px-6 py-2 rounded-[7px] font-roboto font-bold text-[18px] flex items-center gap-2 mx-auto"
      >
        <FaListAlt />
        Download Cost Sheet
      </button>
    </section>
  );
}