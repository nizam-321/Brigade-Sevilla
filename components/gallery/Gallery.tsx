"use client";
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useState } from "react";

const images = [
  { src: "/images/gallery/modern-living-room-design-ideas.jpeg", alt: "Living Room" },
  { src: "/images/gallery/interior.jpeg", alt: "Interior" },
  { src: "/images/gallery/dining-area.jpeg", alt: "Dining Area" },
  { src: "/images/gallery/balcony-view.jpeg", alt: "Balcony View" },
];

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <section className="max-w-6xl mx-auto px-4 py-6 mb-2">
      {/* Heading */}
      <h2 className="text-center font-roboto font-bold text-[34px] md:text-[42px] text-black">
        Brigade Sevilla Gallery
      </h2>

      {/* Gallery Grid */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[10px]">
        {images.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden group aspect-[3/2] cursor-pointer"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width:768px) 100vw, 25vw"
              className="object-cover"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <button className="bg-[#FFDF00] font-manrope font-extrabold text-[18px] text-black border border-black rounded-[7px] px-6 py-2 inline-flex items-center gap-2">
          <FaPhoneAlt />
          Get Instant Call Back
        </button>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={images}
      />
    </section>
  );
}