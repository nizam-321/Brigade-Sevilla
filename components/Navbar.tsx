"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { FiMenu } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Price", href: "/price" },
  { name: "Location", href: "/location" },
  { name: "Floor Plans", href: "/floor-plans" },
  { name: "Amenities", href: "/amenities" },
  { name: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full px-2.5 bg-white">
      <div className="max-w-6xl mx-auto p-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-roboto text-[29px] md:text-[32px] lg:text-[34px] font-semibold text-black"
        >
          Brigade Sevilla
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-roboto text-[16px] font-semibold leading-5 px-5 py-3 
              transition duration-300 ${
                pathname === link.href
                  ? "text-blue-600"
                  : "text-black hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          title="menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2"
        >
          {open ? (
            <MdOutlineClose className="w-7 h-7 text-black" />
          ) : (
            <FiMenu className="w-7 h-7 text-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-16 left-0 w-full bg-white transition-all duration-500 ease-in-out ${
          open ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        } origin-top overflow-hidden z-50`}
      >
        <div className="flex flex-col p-0 items-center gap-4 bg-white">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-[13px]  font-roboto font-medium ${
                pathname === link.href
                  ? "text-white bg-[#3F444B] mx-0 py-2 rounded w-full text-center"
                  : "text-[#3F444B] hover:text-blue-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
