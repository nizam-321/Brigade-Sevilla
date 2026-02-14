import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";

import Navbar from "@/components/Navbar";


const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});


export const metadata: Metadata = {
  title:
    "Brigade Sevilla | Pre Launch Offer | Price, Location, Floor Plan, Brochure, Review | Budigere Cross, Bangalore - Brigade Sevilla",
  description:
    "Brigade Sevilla is a newly launched residential project in Budigere Cross, Bangalore by Brigade Group, offering premium 2, 3 and 4 BHK apartments. Contact us for more details.",
  keywords: ["Brigade Sevilla"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={roboto.className}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}