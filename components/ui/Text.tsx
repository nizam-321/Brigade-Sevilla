import { ReactNode } from "react";

type TextProps = {
  children: ReactNode;
  className?: string;
};

export default function Text({
  children,
  className = "",
}: TextProps) {
  return (
    <p
      className={
      `font-sans
        font-normal
        text-[12px]
        md:text-[14px]
        lg:text-[17px]
        leading-relaxed
        text-black
        ${className}`
      }
    >
      {children}
    </p>
  );
}