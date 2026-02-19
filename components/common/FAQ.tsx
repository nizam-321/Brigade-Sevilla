"use client";

import { FaPlus, FaMinus } from "react-icons/fa";
import { useState } from "react";

const faqData = [
  {
    question: "Where is Brigade Sevilla located?",
    answer: "Brigade Sevilla is located at Budigere Cross, Bangalore",
  },
  {
    question: "What type of apartments are available in Brigade Sevilla?",
    answer: "1, 2 and 3 BHK Apartments are available in Brigade Sevilla project.",
  },
  {
    question: "What is the total project area of Brigade Sevilla?",
    answer: "The total area of Brigade Sevilla Project is 10.75 Acres.",
  },
  {
    question: "What are the size variants of the apartments?",
    answer: "The Various sizes of Brigade Sevilla apartments are 705 sq.ft. to 2010 sq.ft.",
  },
  {
    question: "What amenities are available?",
    answer:
      "Amenities at Brigade Sevilla include Pet Park, Supermarket, Library, Sauna, Amphitheatre, Swimming Pool, Gym – Indoor, Gym – Outdoor, Cafe/Restaurant, Running Track, Badminton, Cricket Ground, Squash.",
  },
  {
    question: "How many floors and units are there in Brigade Sevilla?",
    answer:
      "The project has 1750+ Apartments and G + 43 Floors with 80% Open Space for Better Ventilation.",
  },
  {
    question: "What is the possession date of the project?",
    answer: "The project is expected to be ready for possession by Q2 2025.",
  },
  {
    question: "What is the construction status of the project?",
    answer: "The construction status is currently upcoming.",
  },
  {
    question: "Is Brigade Sevilla project RERA approved?",
    answer: "Yes, Brigade Sevilla is RERA approved.",
  },
];

export default function FAQ({className, headingColor }: { className?: string; headingColor?: string; }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={` py-10 ${className || "bg-[#006CB6]"}`}>
      <div className="max-w-6xl mx-auto px-4">
        <h3 className={`text-center font-roboto font-bold text-[28px] md:text-[36px] lg:text-[42px] ${headingColor || "text-white"}`}>
          Frequently Asked Questions
        </h3>

        <div className="mt-10 space-y-3 max-w-[804px] mx-auto">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-[5px] overflow-hidden"
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="w-full flex justify-between items-center px-4 py-3 text-left font-openSans font-bold "
                >
                  {faq.question}
                  <span className="transition-transform duration-300 transform">
                    {isOpen ? <FaMinus className="rotate-180" /> : <FaPlus />}
                  </span>
                </button>

                {/* Answer (Smooth Animation) */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden  ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="px-4 pb-4 font-openSans text-black">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}