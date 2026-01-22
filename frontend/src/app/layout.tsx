import type React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Home Furnishing Store | Curtains, Carpets, Bedding & Decor ",
  description: "Discover premium home furnishing solutions at Aijaz Furnishers. Explore a wide range of carpets, curtains, bedding, cushions, blinds, and decor essentials. Bring comfort, style, and quality craftsmanship to your living spaces with our curated furnishing collection.",
  favicon: "/favicon.ico",
};
export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`relative not-last:font-sans ${inter.variable} ${playfair.variable} antialiased`}
      >
        <Toaster />
        {children}
      </body>
    </html>
  );
}
