import Link from "next/link";
import { ReactNode } from "react";
import  { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["800"],
})



type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
};

export default function Button({
  children,
  href,
  onClick,
  className = "",
}: ButtonProps) {
  const baseStyles =
    `${manrope.className} inline-flex items-center justify-center gap-2 bg-[#FFDF00] font-manrope text-[18px] font-extrabold text-black border border-black rounded-[7px] px-6 py-2 transition duration-300 hover:bg-yellow-400 ease-in-out`;

  if (href) {
    return (
      <Link href={href} className={`${baseStyles} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${className}`}>
      {children}
    </button>
  );
}