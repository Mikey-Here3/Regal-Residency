"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Calendar, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      gsap.from(".hero-subtitle", {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".hero-buttons", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "power2.out",
      });

      gsap.from(".hero-image", {
        scale: 1.2,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
          alt="Regal Residency Luxury Hotel"
          className="w-full h-full object-cover hero-image"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="hero-content">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-white text-sm font-medium">
              ⭐ 4.6 Rating - Highly Recommended
            </span>
          </div>

          <h1 className="hero-title text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Experience Comfort &<br />
            <span className="text-gold-400">Luxury</span> at Regal Residency
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
            Affordable elegance in the heart of Rawalpindi
          </p>

          <div className="hero-buttons flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#booking"
              className="group bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-gold flex items-center space-x-2"
            >
              <Calendar size={20} />
              <span>Check Availability</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={`https://wa.me/923334912200?text=Hello%20Regal%20Residency,%20I%20would%20like%20to%20book%20a%20room.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-luxury-dark px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-lg flex items-center space-x-2"
            >
              <span>📱</span>
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
}