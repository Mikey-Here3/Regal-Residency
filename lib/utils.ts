// lib/utils.ts
"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins (client-side only)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// GSAP Provider - passes children through
export function GSAPProvider({ children }: { children: ReactNode }): ReactNode {
  return children;
}

// Custom hook for GSAP animations
export function useGSAPAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    setTimeout(() => ScrollTrigger.refresh(), 100);

    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      gsap.from(".scroll-reveal", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

// Generate WhatsApp booking message
export function generateWhatsAppMessage(
  room: string,
  checkIn: string,
  checkOut: string,
  guests: number,
  name: string,
  contact: string
): string {
  const message = `Hello Regal Residency, I would like to book:

Room: ${room}
Check-in: ${checkIn}
Check-out: ${checkOut}
Guests: ${guests}

My Name: ${name}
My Contact: ${contact}`;
  return encodeURIComponent(message);
}

// Format price in PKR
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  }).format(price);
}