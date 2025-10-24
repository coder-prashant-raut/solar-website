"use client";

import { useEffect, useRef } from "react";
import  Lenis from "@studio-freight/lenis";

export default function SmoothScrollWrapper({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!lenisRef.current) {
      const lenis = new Lenis({
        duration: 0.2,     // smoothness duration
        easing: (t) => t,  // easing function
        smooth: true,      // enable smooth scroll
        direction: "vertical",
        gestureDirection: "vertical",
        infinite: false,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
      lenisRef.current = lenis;
    }
  }, []);

  return <div>{children}</div>;
}
