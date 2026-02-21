"use client";

import { Open_Sans } from "next/font/google";
import { FaLocationArrow, FaCar } from "react-icons/fa";
import { useModal } from "@/components/common/ModalProvider";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400"],
});

export default function LocationSection() {
  const { openModal } = useModal();

  const handleOpenForm = () => {
    openModal(
      "Book Now",
      <FaCar className="w-4 h-4" />,
      "form",
      "Book Free Site Visit"
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-4">
      {/* Heading */}
      <h2 className="text-center font-roboto font-bold text-[34px] md:text-[42px] text-black">
        Brigade Sevilla Location
      </h2>

      {/* Description */}
      <p
        className={`${openSans.className} mt-6 text-center text-[17px] leading-[26px] text-black`}
      >
        The location of Brigade Sevilla at Budigere Cross, Bangalore offers an
        ideal blend of connectivity and peaceful living. Situated in a rapidly
        developing residential corridor, the project enjoys seamless access to
        Whitefield, KR Puram, Old Madras Road, and key employment hubs. The
        surrounding area is well supported by established social infrastructure
        including schools, hospitals, shopping destinations, and daily
        conveniences. With excellent road connectivity and growing
        infrastructure, Brigade Sevilla’s location ensures ease of travel while
        providing a calm and comfortable environment for everyday living..
      </p>

      {/* Map */}
      <div className="mt-8">
        <iframe
          src="https://maps.google.com/maps?q=Brigade%20Sevilla&t=m&z=14&output=embed&iwloc=near"
          title="Brigade Sevilla Location"
          className="w-full h-[350px] md:h-[515px] rounded-md"
          loading="lazy"
        />
      </div>

      {/* Button */}
      <div className="mt-8 text-center">
        <button
          onClick={handleOpenForm}
          className="bg-[#FFDF00] text-black font-manrope font-extrabold text-[18px] border border-black rounded-[7px] px-6 py-2 inline-flex items-center gap-2"
        >
          <FaCar size={18} />
          Book Free Site Visit
        </button>
      </div>
    </section>
  );
}