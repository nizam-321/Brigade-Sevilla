import { ReactNode } from "react";

type HeadingProps = {
  children: ReactNode;
  className?: string;
};

export default function Heading({
  children,
  className = "",
}: HeadingProps) {
  return (
    <h2
      className={
       `font-roboto
        font-bold
        text-[28px]
        md:text-[36px]
        lg:text-[42px]
        leading-tight
        text-black
        ${className}`
      }
    >
      {children}
    </h2>
  );
}