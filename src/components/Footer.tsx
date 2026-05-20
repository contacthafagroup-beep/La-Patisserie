"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Camera, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#5C4033] text-[#EFE6DA]">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#A67C52] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h3
            className="text-3xl font-semibold text-[#F7F3EE] mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            La Patisserie
          </h3>
          <p
            className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-5"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Addis Ababa
          </p>
          <p
            className="text-sm text-[#CBB59E] leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            An artisan French-style café and patisserie where handcrafted
            pastries, exceptional coffee, and warm hospitality come together.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#A67C52]/40 flex items-center justify-center text-[#CBB59E] hover:bg-[#A67C52] hover:text-[#F7F3EE] hover:border-[#A67C52] transition-all duration-300"
              aria-label="Instagram"
            >
              <Camera size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#A67C52]/40 flex items-center justify-center text-[#CBB59E] hover:bg-[#A67C52] hover:text-[#F7F3EE] hover:border-[#A67C52] transition-all duration-300"
              aria-label="Facebook"
            >
              <Share2 size={16} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4
            className="text-xs tracking-[0.2em] uppercase text-[#A67C52] mb-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Explore
          </h4>
          <ul className="space-y-3">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/pastries", label: "Pastries & Cakes" },
              { href: "/coffee", label: "Coffee & Bakery" },
              { href: "/gallery", label: "Gallery" },
              { href: "/reservations", label: "Reservations" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[#CBB59E] hover:text-[#F7F3EE] transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4
            className="text-xs tracking-[0.2em] uppercase text-[#A67C52] mb-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Hours
          </h4>
          <div className="flex items-start gap-3 mb-4">
            <Clock size={16} className="text-[#A67C52] mt-0.5 flex-shrink-0" />
            <div>
              <p
                className="text-sm text-[#F7F3EE] font-medium mb-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Monday – Sunday
              </p>
              <p
                className="text-sm text-[#CBB59E]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                7:00 AM – 9:30 PM
              </p>
            </div>
          </div>
          <p
            className="text-xs text-[#A67C52] mt-4 italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Open every day of the week
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4
            className="text-xs tracking-[0.2em] uppercase text-[#A67C52] mb-6"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Visit Us
          </h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#A67C52] mt-0.5 flex-shrink-0" />
              <p
                className="text-sm text-[#CBB59E] leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Menelik II Avenue
                <br />
                Addis Ababa, Ethiopia
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-[#A67C52] flex-shrink-0" />
              <a
                href="tel:0995069030"
                className="text-sm text-[#CBB59E] hover:text-[#F7F3EE] transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                099 506 9030
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#A67C52]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs text-[#A67C52]/70"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            © {new Date().getFullYear()} La Patisserie. All rights reserved.
          </p>
          <p
            className="text-xs text-[#A67C52]/50 italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Handcrafted with love in Addis Ababa
          </p>
        </div>
      </div>
    </footer>
  );
}
