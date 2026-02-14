import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}