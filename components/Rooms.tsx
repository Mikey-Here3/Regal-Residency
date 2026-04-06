// components/Rooms.tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wifi, Tv, Wind, Coffee, Star } from "lucide-react";
import { formatPrice, generateWhatsAppMessage } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    price: 8500,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    features: ["King Bed", "City View", "WiFi", "AC", "TV", "Mini Bar"],
    size: "28 sqm",
    maxGuests: 2,
  },
  {
    id: 2,
    name: "Executive Room",
    price: 12000,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["King Bed", "Mountain View", "WiFi", "AC", "Smart TV", "Work Desk", "Bathtub"],
    size: "35 sqm",
    maxGuests: 2,
  },
  {
    id: 3,
    name: "Family Suite",
    price: 18000,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    features: ["2 Queen Beds", "Living Area", "WiFi", "AC", "TV", "Kitchenette", "Balcony"],
    size: "55 sqm",
    maxGuests: 4,
  },
];

export default function Rooms() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Refresh ScrollTrigger after mount
    setTimeout(() => ScrollTrigger.refresh(), 100);

    const ctx = gsap.context(() => {
      gsap.from(".room-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookNow = (room: (typeof rooms)[0]) => {
    const message = generateWhatsAppMessage(
      room.name,
      "Not specified",
      "Not specified",
      room.maxGuests,
      "",
      ""
    );
    window.open(`https://wa.me/923334912200?text=${message}`, "_blank");
  };

  return (
    <section id="rooms" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
            Our Accommodations
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mt-2 mb-4">
            Luxurious Rooms & Suites
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our range of elegantly appointed rooms designed for your comfort and convenience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="room-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                  <span className="text-gold-600 font-bold">{formatPrice(room.price)}</span>
                  <span className="text-gray-600 text-sm">/night</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-luxury-dark mb-1">
                      {room.name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {room.size} • Up to {room.maxGuests} guests
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 bg-gold-50 px-2 py-1 rounded">
                    <Star size={14} className="text-gold-500 fill-gold-500" />
                    <span className="text-sm font-semibold text-gold-700">4.8</span>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {room.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      {feature.includes("WiFi") && <Wifi size={14} className="text-gold-500" />}
                      {feature.includes("TV") && <Tv size={14} className="text-gold-500" />}
                      {feature.includes("AC") && <Wind size={14} className="text-gold-500" />}
                      {feature.includes("Bar") && <Coffee size={14} className="text-gold-500" />}
                      {!feature.includes("WiFi") &&
                        !feature.includes("TV") &&
                        !feature.includes("AC") &&
                        !feature.includes("Bar") && <div className="w-3.5 h-3.5 rounded-full bg-gold-400" />}
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleBookNow(room)}
                  className="w-full bg-luxury-dark hover:bg-gold-600 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-gold"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}