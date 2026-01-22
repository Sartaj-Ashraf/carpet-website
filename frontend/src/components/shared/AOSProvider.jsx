"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export function AOSProvider({ children }) {
  useEffect(() => {
    AOS.init({
      duration: 700, // animation duration
      once: true,     // whether animation should happen only once
      easing: "ease-in-out",
    });
  }, []);

  return <>{children}</>;
}
