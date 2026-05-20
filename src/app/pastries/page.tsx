"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";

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

const categories = [
  "All",
  "Cheesecakes",
  "Chocolate Cakes",
  "Millefoglie",
  "Carrot Cakes",
  "Tarts",
  "Cookies",
  "Signature Cakes",
  "Seasonal",
];

const pastries = [
  {
    name: "Custard Cake",
    category: "Signature Cakes",
    desc: "Silky vanilla custard layered between feather-light sponge, finished with a delicate cream topping.",
    tag: "Signature",
    emoji: "🍰",
    bg: "#EFE6DA",
  },
  {
    name: "Butter Croissant",
    category: "Seasonal",
    desc: "Classic French croissant with 27 layers of buttery, flaky pastry. Baked fresh every morning.",
    tag: "Daily Fresh",
    emoji: "🥐",
    bg: "#F7F3EE",
  },
  {
    name: "Cheesecake Slice",
    category: "Cheesecakes",
    desc: "New York-style cheesecake with a buttery graham cracker base and velvety cream cheese filling.",
    tag: "Bestseller",
    emoji: "🍮",
    bg: "#EFE6DA",
  },
  {
    name: "Soft Vanilla Cake",
    category: "Signature Cakes",
    desc: "Light, airy vanilla sponge with whipped cream and fresh seasonal fruit.",
    tag: "Light",
    emoji: "🎂",
    bg: "#F7F3EE",
  },
  {
    name: "Strawberry Tart",
    category: "Tarts",
    desc: "Crisp shortcrust pastry shell filled with crème pâtissière and topped with fresh strawberries.",
    tag: "Seasonal",
    emoji: "🍓",
    bg: "#EFE6DA",
  },
  {
    name: "Jumbo Choc Chip Cookie",
    category: "Cookies",
    desc: "Thick, chewy cookies loaded with premium dark chocolate chips. Warm from the oven.",
    tag: "Comfort",
    emoji: "🍪",
    bg: "#F7F3EE",
  },
  {
    name: "Chocolate Ganache Cake",
    category: "Chocolate Cakes",
    desc: "Rich dark chocolate ganache poured over a moist cocoa sponge. Intensely indulgent.",
    tag: "Indulgent",
    emoji: "🍫",
    bg: "#EFE6DA",
  },
  {
    name: "Mille Feuille",
    category: "Millefoglie",
    desc: "A thousand layers of crisp puff pastry with vanilla crème pâtissière and caramelised top.",
    tag: "Classic",
    emoji: "🥮",
    bg: "#F7F3EE",
  },
  {
    name: "Lemon Tart",
    category: "Tarts",
    desc: "Bright, tangy lemon curd in a buttery pastry shell, topped with Italian meringue.",
    tag: "Zesty",
    emoji: "🍋",
    bg: "#EFE6DA",
  },
  {
    name: "Carrot Cake",
    category: "Carrot Cakes",
    desc: "Moist spiced carrot cake with cream cheese frosting and candied walnut decoration.",
    tag: "Wholesome",
    emoji: "🥕",
    bg: "#F7F3EE",
  },
  {
    name: "Blueberry Cheesecake",
    category: "Cheesecakes",
    desc: "Creamy cheesecake topped with a vibrant blueberry compote and fresh berries.",
    tag: "Fruity",
    emoji: "🫐",
    bg: "#EFE6DA",
  },
  {
    name: "Opera Cake",
    category: "Signature Cakes",
    desc: "Layers of almond sponge, coffee buttercream, and dark chocolate ganache. A French classic.",
    tag: "Premium",
    emoji: "🎵",
    bg: "#F7F3EE",
  },
];

export default function PastriesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? pastries
      : pastries.filter((p) => p.category === activeCategory);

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
            Handcrafted Daily
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-light text-[#5C4033] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Pastries &{" "}
            <em className="italic text-[#A67C52]">Cakes</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm text-[#5C4033]/60 max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Every item is made by hand in our kitchen using the finest
            ingredients. From classic French pastries to signature creations
            unique to La Patisserie.
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-30 bg-[#F7F3EE]/95 backdrop-blur-md border-b border-[#DCCDB8]/40 py-4 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-3 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs tracking-wide transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-[#5C4033] text-[#F7F3EE]"
                    : "bg-[#EFE6DA] text-[#5C4033] hover:bg-[#DCCDB8]"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative rounded-2xl overflow-hidden border border-[#DCCDB8]/50 hover:border-[#A67C52]/40 hover:shadow-xl transition-all duration-500 cursor-pointer"
                style={{ backgroundColor: item.bg }}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className="px-3 py-1 rounded-full bg-[#5C4033]/10 text-[#5C4033] text-xs"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className="px-2 py-1 rounded-full bg-[#A67C52]/10 text-[#A67C52] text-[10px] tracking-wide"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.category}
                  </span>
                </div>

                {/* Visual */}
                <div className="h-52 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-7xl"
                  >
                    {item.emoji}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-5 border-t border-[#DCCDB8]/40">
                  <h3
                    className="text-xl font-medium text-[#5C4033] mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-xs text-[#5C4033]/60 leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#5C4033] opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none rounded-2xl" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Custom Cake CTA */}
      <section className="bg-[#5C4033] py-20 px-6 lg:px-10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <p
              className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Special Occasions
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#F7F3EE] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Order a{" "}
              <em className="italic text-[#CBB59E]">Custom Cake</em>
            </h2>
            <p
              className="text-sm text-[#CBB59E] leading-relaxed mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Celebrate birthdays, weddings, and special moments with a
              bespoke cake crafted to your exact vision. Contact us to discuss
              your dream cake.
            </p>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F7F3EE] text-[#5C4033] rounded-full text-sm tracking-wide hover:bg-[#EFE6DA] transition-colors duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Enquire About Custom Cakes
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
