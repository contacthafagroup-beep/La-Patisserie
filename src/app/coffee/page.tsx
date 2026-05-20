"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

const coffeeMenu = [
  {
    category: "Espresso",
    items: [
      { name: "Espresso", desc: "Single or double shot of our Ethiopian single-origin blend", emoji: "☕" },
      { name: "Macchiato", desc: "Espresso marked with a touch of steamed milk foam", emoji: "🍵" },
      { name: "Cortado", desc: "Equal parts espresso and warm milk, perfectly balanced", emoji: "☕" },
      { name: "Americano", desc: "Espresso diluted with hot water for a smooth, long coffee", emoji: "🫖" },
    ],
  },
  {
    category: "Milk Coffee",
    items: [
      { name: "Flat White", desc: "Velvety microfoam over a double ristretto shot", emoji: "🥛" },
      { name: "Cappuccino", desc: "Classic Italian cappuccino with thick, airy foam", emoji: "☕" },
      { name: "Café Latte", desc: "Smooth espresso with steamed milk and light foam", emoji: "🥛" },
      { name: "Café au Lait", desc: "French-style coffee with warm steamed milk", emoji: "☕" },
    ],
  },
  {
    category: "Specialty",
    items: [
      { name: "Ethiopian Ceremony", desc: "Traditional Ethiopian coffee ceremony experience", emoji: "🫘" },
      { name: "Iced Latte", desc: "Cold espresso over ice with chilled milk", emoji: "🧊" },
      { name: "Cold Brew", desc: "12-hour cold-steeped Ethiopian coffee, smooth and rich", emoji: "🧊" },
      { name: "Spiced Macchiato", desc: "Macchiato with cardamom and cinnamon — our house special", emoji: "✨" },
    ],
  },
];

const bakeryItems = [
  { name: "Pain au Chocolat", desc: "Flaky croissant dough wrapped around dark chocolate", emoji: "🍫", tag: "Morning" },
  { name: "Almond Croissant", desc: "Twice-baked croissant filled with almond frangipane", emoji: "🥐", tag: "Bestseller" },
  { name: "Cinnamon Roll", desc: "Soft, pillowy roll with cinnamon sugar and cream cheese glaze", emoji: "🌀", tag: "Warm" },
  { name: "Banana Bread", desc: "Moist, fragrant banana bread with walnut and honey", emoji: "🍌", tag: "Wholesome" },
  { name: "Quiche Lorraine", desc: "Buttery pastry shell with egg, cream, and smoked bacon", emoji: "🥧", tag: "Savoury" },
  { name: "Focaccia", desc: "Rosemary and sea salt focaccia, baked fresh daily", emoji: "🍞", tag: "Artisan" },
];

export default function CoffeePage() {
  return (
    <div className="bg-[#F7F3EE] pt-20">
      {/* Hero */}
      <section className="relative py-20 px-6 lg:px-10 bg-gradient-to-br from-[#5C4033] to-[#3D2B1F] overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#A67C52]/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#CBB59E]/5 blur-3xl" />

        <div className="max-w-7xl mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Artisan Coffee & Fresh Bakery
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl lg:text-6xl font-light text-[#F7F3EE] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Coffee &{" "}
              <em className="italic text-[#CBB59E]">Bakery</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-[#CBB59E]/80 leading-relaxed max-w-md"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              From the birthplace of coffee, we celebrate Ethiopia&apos;s rich
              coffee heritage with specialty brews and freshly baked goods that
              make every morning extraordinary.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { emoji: "☕", label: "Specialty Espresso" },
              { emoji: "🫘", label: "Ethiopian Origin" },
              { emoji: "🥐", label: "Fresh Viennoiserie" },
              { emoji: "🍞", label: "Artisan Bread" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#F7F3EE]/5 border border-[#A67C52]/20 rounded-2xl p-6 text-center hover:bg-[#F7F3EE]/10 transition-colors"
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <p
                  className="text-xs text-[#CBB59E] tracking-wide"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Coffee Menu */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <p
            className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Our Coffee Menu
          </p>
          <h2
            className="text-4xl lg:text-5xl font-light text-[#5C4033]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Brewed with{" "}
            <em className="italic text-[#A67C52]">Intention</em>
          </h2>
        </FadeIn>

        <div className="space-y-16">
          {coffeeMenu.map((section, si) => (
            <FadeIn key={section.category} delay={si * 0.1}>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <h3
                    className="text-2xl font-light text-[#5C4033]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {section.category}
                  </h3>
                  <div className="flex-1 h-px bg-[#DCCDB8]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {section.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="group p-6 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50 hover:border-[#A67C52]/40 hover:shadow-md transition-all duration-300"
                    >
                      <div className="text-4xl mb-4">{item.emoji}</div>
                      <h4
                        className="text-lg font-medium text-[#5C4033] mb-2"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {item.name}
                      </h4>
                      <p
                        className="text-xs text-[#5C4033]/60 leading-relaxed"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Bakery Section */}
      <section className="bg-[#EFE6DA] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Fresh from the Oven
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#5C4033]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Morning{" "}
              <em className="italic text-[#A67C52]">Bakery</em>
            </h2>
            <p
              className="text-sm text-[#5C4033]/60 max-w-md mx-auto mt-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our bakers arrive before dawn so you can enjoy warm, fresh-baked
              goods from the moment we open at 7 AM.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bakeryItems.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.1}>
                <div className="bg-[#F7F3EE] rounded-2xl overflow-hidden border border-[#DCCDB8]/50 hover:shadow-lg transition-all duration-300 group">
                  <div className="h-40 bg-gradient-to-br from-[#DCCDB8] to-[#CBB59E] flex items-center justify-center relative">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="text-6xl"
                    >
                      {item.emoji}
                    </motion.div>
                    <span
                      className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#5C4033]/10 text-[#5C4033] text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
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
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Coffee Story */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#5C4033] to-[#3D2B1F] flex items-center justify-center shadow-2xl">
              <div className="text-center p-12">
                <div className="text-8xl mb-6">🫘</div>
                <p
                  className="text-2xl font-light text-[#F7F3EE]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Ethiopian
                  <br />
                  <em>Single Origin</em>
                </p>
                <div className="w-12 h-px bg-[#A67C52] mx-auto mt-4" />
                <p
                  className="text-xs text-[#CBB59E] mt-3 tracking-widest uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Yirgacheffe · Sidama · Harrar
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Coffee Story
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#5C4033] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              From Ethiopia&apos;s
              <br />
              <em className="italic text-[#A67C52]">Highlands to Your Cup</em>
            </h2>
            <p
              className="text-sm text-[#5C4033]/70 leading-relaxed mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Ethiopia is the birthplace of coffee, and we honour that heritage
              in every cup. We source our beans directly from small farms in
              Yirgacheffe, Sidama, and Harrar — regions celebrated for their
              complex, aromatic profiles.
            </p>
            <p
              className="text-sm text-[#5C4033]/70 leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our baristas are trained in both traditional Ethiopian coffee
              ceremony and modern specialty coffee techniques, creating a unique
              experience that bridges heritage and craft.
            </p>
            <Link
              href="/reservations"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#5C4033] text-[#F7F3EE] rounded-full text-sm tracking-wide hover:bg-[#A67C52] transition-colors duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Book a Coffee Experience
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
