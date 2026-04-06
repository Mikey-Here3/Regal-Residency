"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.fromTo(
        ".mobile-menu-item",
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.5 }
      );
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Rooms", href: "#rooms" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">R</span>
            </div>
            <div>
              <h1 className={`font-serif font-bold text-xl ${isScrolled ? 'text-luxury-dark' : 'text-white'}`}>
                Regal Residency
              </h1>
              <p className={`text-xs ${isScrolled ? 'text-gray-600' : 'text-white/80'}`}>
                Luxury Hotel
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-gold-500 transition-colors ${
                  isScrolled ? "text-luxury-dark" : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+923334912200"
              className="flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded-full transition-all hover:shadow-gold"
            >
              <Phone size={16} />
              <span className="text-sm font-medium">Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? 'text-luxury-dark' : 'text-white'}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mobile-menu-item block py-3 text-luxury-dark font-medium border-b border-gray-100"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 space-y-2">
              <a
                href="tel:+923334912200"
                className="flex items-center space-x-2 text-luxury-dark py-2"
              >
                <Phone size={16} className="text-gold-500" />
                <span>+92 333 4912200</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-600 py-2">
                <MapPin size={16} className="text-gold-500" />
                <span className="text-sm">Main Murree Rd, Faizabad</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}