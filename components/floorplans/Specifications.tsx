"use client";
import Image from "next/image";

import { useState } from "react";
import { FaCheck, FaBook } from "react-icons/fa";


const tabs = [
  {
    name: "Living Room",
    image: "/images/Specifications/living-room.jpeg",
    points: [
      "Spacious family-friendly living area designed for daily comfort",
      "Large windows allow ample natural light and cross ventilation",
      "Premium flooring with elegant and modern interior finishes",
      "Ideal setting for family gatherings and leisure moments",
    ],
  },
  {
    name: "Kitchen",
    image: "/images/Specifications/kitchen.jpeg",
    points: [
      "Modern modular kitchen design",
      "Granite countertop with premium finish",
      "Efficient storage solutions",
      "High-quality fittings",
    ],
  },
  {
    name: "Bathroom",
    image: "/images/Specifications/bathroom.jpeg",
    points: [
      "Anti-skid flooring",
      "Premium sanitary fittings",
      "Elegant wall finishes",
      "Modern fixtures",
    ],
  },
  {
    name: "Bedroom",
    image: "/images/Specifications/bedroom.jpeg",
    points: [
      "Spacious layout",
      "Large windows",
      "Premium flooring",
      "Peaceful interior design",
    ],
  },
  {
    name: "Lobby Area",
    image: "/images/Specifications/lobby-area.jpeg",
    points: [
      "Elegant entrance lobby",
      "Modern lighting",
      "Premium flooring",
      "Well-designed waiting area",
    ],
  },
];

export default function Specifications() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">

      {/* Heading */}
      <h2 className="text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px] text-black">
        Brigade Sevilla Specifications
      </h2>

      {/* Blue Container */}
      <div className="mt-4 bg-[#006CB6] rounded-[15px] p-6 md:p-10">

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-8 ">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-3 rounded-[10px] font-roboto hover:bg-black hover:text-white
                ${
                  activeTab === index
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Content Layout */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <div>

            <h3 className="text-white font-roboto text-[24px] font-semibold underline mb-4">
              {tabs[activeTab].name}
            </h3>

            <ul className="space-y-4">
              {tabs[activeTab].points.map((item, i) => (
                <li key={i} className="flex gap-3 text-white font-roboto">
                  <FaCheck className="mt-1" />
                  {item}
                </li>
              ))}
            </ul>

          <button className="mt-6 bg-[#FFDF00] text-black font-roboto font-extrabold text-[18px] border border-black rounded-[7px] px-5 py-2 flex items-center gap-2">
  <FaBook className="w-5 h-5" />
  Get Complete Details
</button>

          </div>

          {/* Right Image */}
          <div>
            <Image
              src={tabs[activeTab].image}
              alt={tabs[activeTab].name}
             width={600}
             height={400}

              className="w-full rounded-[10px]"
            />
          </div>

        </div>

      </div>
    </section>
  );
}