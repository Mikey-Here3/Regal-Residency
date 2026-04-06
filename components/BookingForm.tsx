"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Calendar, Users, Search } from "lucide-react";
import { generateWhatsAppMessage } from "@/lib/utils";

export default function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".booking-card", {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }, formRef);

    return () => ctx.revert();
  }, []);

  const handleCheckAvailability = () => {
    // Scroll to rooms section
    document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookNow = (roomName: string) => {
    const message = generateWhatsAppMessage(
      roomName,
      checkIn || "Not specified",
      checkOut || "Not specified",
      guests,
      "",
      ""
    );
    window.open(`https://wa.me/923334912200?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-20 bg-gray-50" ref={formRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="booking-card bg-white rounded-2xl shadow-luxury p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-luxury-dark mb-3">
              Book Your Stay
            </h2>
            <p className="text-gray-600">Check availability and get the best rates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Check In */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                <Calendar size={16} className="text-gold-500" />
                <span>Check In</span>
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Check Out */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                <Calendar size={16} className="text-gold-500" />
                <span>Check Out</span>
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                <Users size={16} className="text-gold-500" />
                <span>Guests</span>
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            {/* Button */}
            <div className="flex items-end">
              <button
                onClick={handleCheckAvailability}
                className="w-full bg-gold-500 hover:bg-gold-600 text-white py-3 rounded-lg font-semibold transition-all hover:shadow-gold flex items-center justify-center space-x-2"
              >
                <Search size={20} />
                <span>Check Availability</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}