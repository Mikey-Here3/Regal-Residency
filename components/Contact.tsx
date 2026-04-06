"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-info", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.from(".contact-map", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        x: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mt-2 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions? We're here to help you plan your perfect stay
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="contact-info space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-luxury-dark mb-1">Address</h3>
                <p className="text-gray-600">Main Murree Road, Faizabad<br />Rawalpindi, Pakistan</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-luxury-dark mb-1">Phone / WhatsApp</h3>
                <a href="tel:+923334912200" className="text-gold-600 font-semibold hover:underline">
                  +92 333 4912200
                </a>
                <p className="text-gray-500 text-sm">Available 24/7</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-luxury-dark mb-1">Check-in / Check-out</h3>
                <p className="text-gray-600">Check-in: 2:00 PM</p>
                <p className="text-gray-600">Check-out: 12:00 PM</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-luxury-dark mb-1">Email</h3>
                <a href="mailto:info@regalresidency.com" className="text-gold-600 font-semibold hover:underline">
                  info@regalresidency.com
                </a>
              </div>
            </div>

            <div className="pt-8">
              <a
                href="https://wa.me/923334912200"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg"
              >
                <span>💬</span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="contact-map rounded-2xl overflow-hidden shadow-lg h-96 lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.1234567890123!2d73.12345678901234!3d33.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDA3JzI0LjQiTiA3M8KwMDcnMjQuNCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Regal Residency Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}