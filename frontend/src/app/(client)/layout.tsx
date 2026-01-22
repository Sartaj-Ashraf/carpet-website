"use client";

import type React from "react";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Suspense, useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { WhatsappFloatingButton } from "@/components/shared/whatsApp-floating-icon";
import { ReactQueryProvider } from "./reactQuery/react-query-provider";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { AOSProvider } from "@/components/shared/AOSProvider";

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
export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1, // scroll duration
      // smooth: true, // enable smooth scrolling
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easing fn
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <html lang="en">
      <body
        className={`relative not-last:font-sans ${inter.variable} ${playfair.variable} antialiased`}
      >
        <Suspense fallback={<LoadingSpinner />}>
          <Navigation />
          <AOSProvider>
          <ReactQueryProvider>{children}</ReactQueryProvider>
          </AOSProvider>
          <WhatsappFloatingButton />
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
