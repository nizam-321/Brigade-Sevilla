import Image from "next/image";
import { FaListAlt } from "react-icons/fa";

export default function CostingDetails() {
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

      <button className="mt-4 bg-[#FFDF00] border border-black px-6 py-2 rounded-[7px] font-roboto font-bold text-[18px] flex items-center gap-2 mx-auto">
        <FaListAlt />
        Download Cost Sheet
      </button>

    </section>
  );
}