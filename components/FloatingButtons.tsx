"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (show) {
      gsap.fromTo(
        ".float-button",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/923334912200?text=Hello%20Regal%20Residency,%20I%20would%20like%20to%20book%20a%20room.`}
        target="_blank"
        rel="noopener noreferrer"
        className="float-button flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Book on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call Button */}
      <a
        href="tel:+923334912200"
        className="float-button flex items-center justify-center w-14 h-14 bg-gold-500 hover:bg-gold-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Call Now"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}