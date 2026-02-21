import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/common/Footer";
// import Button from "@/components/ui/Button";
// import { FaRegEnvelope } from "react-icons/fa";
// import { FaBook } from "react-icons/fa";

import ModalProvider from "@/components/common/ModalProvider";
import StickyCTA from "@/components/common/StickyCTA";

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
      <body className={roboto.className}>
        <ModalProvider>
        <Navbar />
        {children}
        <Footer />/
        <StickyCTA />
        {/* <div className="fixed bottom-0 left-0 w-full bg-black/30 shadow-lg z-50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-center gap-3 p-3">
            <Button
              className="flex-1 sm:flex-none font-roboto p-0 bg-blue-500 text-white 
               hover:text-black transition duration-500 ease-in-out 
               text-[14px] sm:text-[18px] md:text-[20px]"
            >
              <FaRegEnvelope size={18} />
              Enquire Now
            </Button>

            <Button
              className="flex-1 sm:flex-none p-0 hover:bg-blue-600
              text-[14px] sm:text-[18px] md:text-[20px]"
            >
              <FaBook size={18} />
              Get Brochure
            </Button>
          </div>
        </div> */}
        </ModalProvider>
      </body>
    </html>
  );
}
