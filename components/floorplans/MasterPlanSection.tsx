"use client";
import Image from "next/image";
import { Open_Sans } from "next/font/google";
import { useModal } from "@/components/common/ModalProvider";
import { FaFileDownload } from "react-icons/fa";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400"],
  fallback: ["sans-serif"],
});

const plans = [
  {
    title: "Master Plan",
    img: "/images/fllorplans-page/master-plan.jpeg",
  },
  {
    title: "2 BHK",
    img: "/images/fllorplans-page/2bhk.jpeg",
  },
  {
    title: "3 BHK",
    img: "/images/fllorplans-page/3bhk.jpeg",
  },
];

export default function MasterPlanSection() {
  const { openModal } = useModal();

  const handleOpenForm = () => {
    openModal(
      "Download Now",
      <FaFileDownload className="w-4 h-4" />,
      "form",
      "Download Master Plan"
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-4">
      <h2 className="text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px]">
        Brigade Sevilla Master Plan & Floor Plans
      </h2>

      <p
        className={`mt-2 text-center ${openSans.className} text-[17px] leading-[26px]`}
      >
        The Brigade Sevilla master plan and floor plans are thoughtfully designed
        to offer a perfect blend of comfort, space, and modern living at Budigere
        Cross, Bangalore. The is planned with well-laid-out towers, open spaces,
        and efficient internal circulation to ensure privacy and convenience for
        residents. The floor plans are expected to focus on smart space
        utilization, natural ventilation, and ample daylight, creating homes that
        support relaxed living and everyday comfort. With careful attention to
        design and functionality, Brigade Sevilla aims to deliver a well-balanced
        lifestyle within a peaceful yet well-connected location.
      </p>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {plans.map((item, i) => (
          <div
            key={i}
            className="flex justify-center border border-[#BDBDBD] rounded-[10px] shadow-[1px_10px_15px_-6px_rgba(0,0,0,0.3)] p-[15px]"
          >
            <div className="w-full">
              <div className="relative h-[240px] overflow-hidden cursor-pointer group">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover blur-[2px]"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors transform duration-1500 ease-in-out"></div>

                <div className="absolute inset-0 flex justify-center items-center">
                  <button
                    onClick={handleOpenForm}
                    className="bg-[#FFDF00] border-2 border-black px-6 py-2 font-bold text-black"
                  >
                    View Plan
                  </button>
                </div>
              </div>

              <div className="bg-black text-white text-center font-roboto font-semibold text-[22px] mt-4">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}