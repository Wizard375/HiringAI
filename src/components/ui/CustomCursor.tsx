"use client";

import { useEffect, useRef, useState } from "react";

export default function PremiumCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [invert, setInvert] = useState(false);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    const speed = 0.08;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.left = mouseX + "px";
        dotRef.current.style.top = mouseY + "px";
      }

      const target = e.target as HTMLElement;

      if (target.closest("[data-cursor='invert']")) {
        setInvert(true);
      } else {
        setInvert(false);
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * speed;
      ringY += (mouseY - ringY) * speed;

      if (ringRef.current) {
        ringRef.current.style.left = ringX + "px";
        ringRef.current.style.top = ringY + "px";
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    animate();

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className={`pointer-events-none fixed z-9998 w-14 h-14 rounded-full border -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 ${
          invert ? "border-white" : "border-primary"
        }`}
      />

      <div
        ref={dotRef}
        className={`pointer-events-none fixed z-9999 w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2 transition-colors duration-200 ${
          invert
            ? "bg-white shadow-[0_0_20px_white]"
            : "bg-primary shadow-[0_0_20px_var(--color-primary)]"
        }`}
      />
    </>
  );
}
