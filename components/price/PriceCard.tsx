"use client";

import { FaArrowRight } from "react-icons/fa";
import { FaPlay } from "react-icons/fa6";
import { useModal } from "@/components/common/ModalProvider";

type PriceCardProps = {
  title: string;
  size: string;
  price: string;
};

export default function PriceCard({ title, size, price }: PriceCardProps) {
  const { openModal } = useModal();

  const handleOpen = () => {
   openModal("Get Price Now", <FaPlay className="w-4 h-4" />, "form", "Get Special Price + Foor Plan");
  };

  return (
    <div className="bg-white border border-black rounded-[10px] shadow-[3px_2px_5px_rgba(0,0,0,0.31)] w-full sm:w-[48%] lg:w-[30%] min-h-[310px] flex flex-col justify-center items-center p-6 text-center">
      <div className="bg-black text-white font-roboto font-bold text-[30px] border border-black rounded-[5px] px-10 py-[2px]">
        {title}
      </div>

      <div className="border-b border-dashed border-black mt-6 pb-4 font-roboto text-[20px] leading-[36px]">
        <p>
          Size: <strong>{size}</strong>
        </p>
        <p>
          Price: <strong>{price}</strong>
        </p>
      </div>

      <button
        onClick={handleOpen}
        className="mt-6 bg-[#FFDF00] text-black font-roboto font-extrabold text-[18px] border border-black rounded-[7px] px-5 py-2 flex items-center gap-2"
      >
        <FaArrowRight />
        Get Special Price
      </button>
    </div>
  );
}