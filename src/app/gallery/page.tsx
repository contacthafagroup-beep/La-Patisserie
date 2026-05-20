"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const galleryItems = [
  {
    id: 1,
    emoji: "🥐",
    title: "Morning Croissants",
    category: "Pastries",
    desc: "Freshly baked croissants cooling on the counter",
    bg: "from-[#EFE6DA] to-[#DCCDB8]",
    size: "large",
  },
  {
    id: 2,
    emoji: "☕",
    title: "Artisan Espresso",
    category: "Coffee",
    desc: "A perfectly pulled double espresso",
    bg: "from-[#5C4033] to-[#3D2B1F]",
    size: "small",
  },
  {
    id: 3,
    emoji: "🍰",
    title: "Signature Cake",
    category: "Cakes",
    desc: "Our signature custard cake, elegantly plated",
    bg: "from-[#CBB59E] to-[#A67C52]",
    size: "small",
  },
  {
    id: 4,
    emoji: "🏪",
    title: "Café Interior",
    category: "Interior",
    desc: "Warm morning light fills our café space",
    bg: "from-[#EFE6DA] to-[#CBB59E]",
    size: "large",
  },
  {
    id: 5,
    emoji: "🍓",
    title: "Strawberry Tart",
    category: "Pastries",
    desc: "Fresh strawberry tart with crème pâtissière",
    bg: "from-[#F7F3EE] to-[#EFE6DA]",
    size: "small",
  },
  {
    id: 6,
    emoji: "🫘",
    title: "Coffee Ceremony",
    category: "Coffee",
    desc: "Traditional Ethiopian coffee ceremony",
    bg: "from-[#5C4033] to-[#A67C52]",
    size: "small",
  },
  {
    id: 7,
    emoji: "🎂",
    title: "Birthday Cake",
    category: "Cakes",
    desc: "Custom celebration cake for a special occasion",
    bg: "from-[#DCCDB8] to-[#CBB59E]",
    size: "large",
  },
  {
    id: 8,
    emoji: "🥮",
    title: "Mille Feuille",
    category: "Pastries",
    desc: "Classic mille feuille with vanilla cream",
    bg: "from-[#EFE6DA] to-[#F7F3EE]",
    size: "small",
  },
  {
    id: 9,
    emoji: "🍫",
    title: "Chocolate Ganache",
    category: "Cakes",
    desc: "Rich dark chocolate ganache cake",
    bg: "from-[#3D2B1F] to-[#5C4033]",
    size: "small",
  },
  {
    id: 10,
    emoji: "🌅",
    title: "Morning Light",
    category: "Interior",
    desc: "Soft daylight streaming through our windows",
    bg: "from-[#F7F3EE] to-[#EFE6DA]",
    size: "large",
  },
  {
    id: 11,
    emoji: "🍋",
    title: "Lemon Tart",
    category: "Pastries",
    desc: "Bright lemon tart with Italian meringue",
    bg: "from-[#EFE6DA] to-[#DCCDB8]",
    size: "small",
  },
  {
    id: 12,
    emoji: "🥛",
    title: "Flat White",
    category: "Coffee",
    desc: "Velvety flat white with latte art",
    bg: "from-[#CBB59E] to-[#EFE6DA]",
    size: "small",
  },
];

const filterCategories = ["All", "Pastries", "Cakes", "Coffee", "Interior"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<(typeof galleryItems)[0] | null>(null);

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-[#F7F3EE] pt-20">
      {/* Hero */}
      <section className="relative py-20 px-6 lg:px-10 bg-gradient-to-br from-[#EFE6DA] to-[#F7F3EE] overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#CBB59E]/20 blur-3xl" />
        <div className="max-w-7xl mx-auto text-center relative">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Visual Stories
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-light text-[#5C4033] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our{" "}
            <em className="italic text-[#A67C52]">Gallery</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm text-[#5C4033]/60 max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            A glimpse into the world of La Patisserie — our pastries, our café,
            our coffee, and the moments that make us who we are.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-20 z-30 bg-[#F7F3EE]/95 backdrop-blur-md border-b border-[#DCCDB8]/40 py-4 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex gap-3 overflow-x-auto">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs tracking-wide transition-all duration-300 whitespace-nowrap ${
                activeFilter === cat
                  ? "bg-[#5C4033] text-[#F7F3EE]"
                  : "bg-[#EFE6DA] text-[#5C4033] hover:bg-[#DCCDB8]"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 px-6 lg:px-10 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="masonry-grid columns-1 sm:columns-2 lg:columns-3"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="break-inside-avoid"
              >
                <div
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                    item.size === "large" ? "aspect-[4/5]" : "aspect-square"
                  }`}
                  onClick={() => setLightboxItem(item)}
                >
                  {/* Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.bg}`}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="text-7xl mb-4"
                    >
                      {item.emoji}
                    </motion.div>
                    <p
                      className="text-sm font-medium text-[#5C4033] text-center"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.title}
                    </p>
                  </div>

                  {/* Hover overlay — use opacity transition instead of bg-color/0 */}
                  <div className="absolute inset-0 bg-[#5C4033] opacity-0 group-hover:opacity-40 transition-opacity duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3">
                      <ZoomIn size={28} className="text-[#F7F3EE]" />
                      <p
                        className="text-xs text-[#F7F3EE] tracking-wide text-center px-4"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full bg-[#F7F3EE]/80 text-[#5C4033] text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Instagram CTA */}
      <section className="bg-[#5C4033] py-20 px-6 lg:px-10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-6">📸</div>
            <p
              className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Follow Our Journey
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#F7F3EE] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Find Us on{" "}
              <em className="italic text-[#CBB59E]">Instagram</em>
            </h2>
            <p
              className="text-sm text-[#CBB59E] leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Follow @lapatisserie.addis for daily pastry inspiration, behind-
              the-scenes moments, and seasonal specials.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F7F3EE] text-[#5C4033] rounded-full text-sm tracking-wide hover:bg-[#EFE6DA] transition-colors duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              @lapatisserie.addis
            </a>
          </div>
        </FadeIn>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1a1008]/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-lg w-full rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`aspect-square bg-gradient-to-br ${lightboxItem.bg} flex flex-col items-center justify-center p-12`}
              >
                <div className="text-9xl mb-6">{lightboxItem.emoji}</div>
                <h3
                  className="text-3xl font-light text-[#5C4033] text-center"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {lightboxItem.title}
                </h3>
                <p
                  className="text-sm text-[#5C4033]/60 mt-3 text-center"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {lightboxItem.desc}
                </p>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F7F3EE]/80 flex items-center justify-center hover:bg-[#F7F3EE] transition-colors"
              >
                <X size={18} className="text-[#5C4033]" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
