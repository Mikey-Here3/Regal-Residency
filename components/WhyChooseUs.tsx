// components/WhyChooseUs.tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Bed, Wallet, Star, Clock, Shield } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Located on Main Murree Road, Faizabad with easy access to all major areas",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Bed,
    title: "Comfortable Rooms",
    description: "Premium bedding, modern amenities, and spotless cleanliness guaranteed",
    color: "bg-gold-100 text-gold-600",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Luxury experience at competitive rates with best price guarantee",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Star,
    title: "4.6★ Rating",
    description: "Highly rated by guests for exceptional service and hospitality",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Clock,
    title: "24/7 Service",
    description: "Round-the-clock front desk and room service for your convenience",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Shield,
    title: "Secure & Safe",
    description: "24/7 security, CCTV surveillance, and safe parking facilities",
    color: "bg-red-100 text-red-600",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    setTimeout(() => ScrollTrigger.refresh(), 100);

    const ctx = gsap.context(() => {
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-gold-50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mt-2 mb-4">
            Experience the Difference
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide exceptional hospitality with attention to every detail
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6`}
              >
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-luxury-dark mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}