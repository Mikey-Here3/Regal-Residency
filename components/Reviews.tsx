"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Ahmed Khan",
    rating: 5,
    date: "2 weeks ago",
    text: "Exceptional service and beautiful rooms. The location on Murree Road is perfect for business and leisure. Highly recommend the Executive Room!",
    verified: true,
  },
  {
    id: 2,
    name: "Fatima Ali",
    rating: 5,
    date: "1 month ago",
    text: "Stayed here for a family event. The Family Suite was spacious and clean. Staff was incredibly helpful. Will definitely return!",
    verified: true,
  },
  {
    id: 3,
    name: "Muhammad Hassan",
    rating: 4,
    date: "3 weeks ago",
    text: "Great value for money. Rooms are well-maintained and the breakfast was delicious. Only minor issue was parking space during peak hours.",
    verified: true,
  },
  {
    id: 4,
    name: "Sana Malik",
    rating: 5,
    date: "1 week ago",
    text: "Best hotel in Rawalpindi! The attention to detail is impressive. Booked via WhatsApp and the process was seamless. 10/10!",
    verified: true,
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".review-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="reviews" className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mt-2 mb-4">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gold-500 fill-gold-500" />
              ))}
            </div>
            <span className="text-2xl font-bold text-luxury-dark">4.6</span>
            <span className="text-gray-600">(Based on 200+ reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
                  ))}
                </div>
                <span className="text-gray-500 text-sm">{review.date}</span>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">"{review.text}"</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                    <span className="text-gold-700 font-bold">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-luxury-dark">{review.name}</h4>
                    {review.verified && (
                      <span className="text-xs text-green-600 flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Verified Guest
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}