"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Coffee, Cake, Clock } from "lucide-react";

/* ─── Reusable fade-in wrapper ─── */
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
  const inView = useInView(ref, { once: true, margin: "-80px" });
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

/* ─── Pastry card data ─── */
const featuredPastries = [
  {
    name: "Custard Cake",
    desc: "Silky vanilla custard layered between feather-light sponge",
    tag: "Signature",
    color: "#EFE6DA",
    emoji: "🍰",
  },
  {
    name: "Croissant",
    desc: "Buttery, flaky layers baked fresh every morning",
    tag: "Daily Fresh",
    color: "#F7F3EE",
    emoji: "🥐",
  },
  {
    name: "Strawberry Tart",
    desc: "Crisp pastry shell, crème pâtissière, fresh strawberries",
    tag: "Seasonal",
    color: "#EFE6DA",
    emoji: "🍓",
  },
  {
    name: "Chocolate Ganache",
    desc: "Rich dark chocolate ganache on a moist cocoa sponge",
    tag: "Bestseller",
    color: "#F7F3EE",
    emoji: "🍫",
  },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    name: "Selam T.",
    text: "The most beautiful café in Addis. Every pastry feels like a work of art. The croissants are absolutely divine.",
    stars: 5,
  },
  {
    name: "Yonas M.",
    text: "La Patisserie is my weekly ritual. The atmosphere is so calm and the coffee is exceptional. Truly a hidden gem.",
    stars: 5,
  },
  {
    name: "Hana B.",
    text: "Ordered a custom cake for my birthday — it was stunning and tasted even better than it looked. Highly recommend.",
    stars: 5,
  },
];

/* ─── Stats ─── */
const stats = [
  { value: "8+", label: "Years of Craft" },
  { value: "40+", label: "Pastry Varieties" },
  { value: "500+", label: "Happy Guests Daily" },
  { value: "100%", label: "Handcrafted" },
];

export default function HomePage() {
  return (
    <div className="bg-[#F7F3EE]">
      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient — warm daylight */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#EFE6DA] via-[#F7F3EE] to-[#DCCDB8]" />

        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#CBB59E]/20 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-[#A67C52]/10 blur-3xl" />

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #5C4033 0px, #5C4033 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #5C4033 0px, #5C4033 1px, transparent 1px, transparent 60px)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#A67C52]/10 border border-[#A67C52]/20 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#A67C52]" />
              <span
                className="text-xs tracking-[0.2em] text-[#A67C52] uppercase"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Artisan Patisserie · Addis Ababa
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-light text-[#5C4033] leading-[1.1] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Handcrafted
              <br />
              <em className="italic text-[#A67C52]">Pastries.</em>
              <br />
              Timeless Café
              <br />
              Moments.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base text-[#5C4033]/70 leading-relaxed max-w-md mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Discover one of Addis Ababa&apos;s favorite artisan patisseries —
              where elegant pastries, exceptional coffee, and warm hospitality
              come together on Menelik II Avenue.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/pastries"
                className="group flex items-center gap-2 px-7 py-3.5 bg-[#5C4033] text-[#F7F3EE] rounded-full text-sm tracking-wide hover:bg-[#A67C52] transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Explore Menu
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-2 px-7 py-3.5 border border-[#5C4033]/30 text-[#5C4033] rounded-full text-sm tracking-wide hover:border-[#A67C52] hover:text-[#A67C52] transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Visit Us
              </Link>
            </motion.div>

            {/* Hours badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-2 mt-10"
            >
              <Clock size={14} className="text-[#A67C52]" />
              <span
                className="text-xs text-[#5C4033]/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Open daily · 7:00 AM – 9:30 PM
              </span>
            </motion.div>
          </div>

          {/* Right — Visual card stack */}
          <div className="relative hidden lg:block">
            {/* Main card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-[#DCCDB8] shadow-2xl"
            >
              {/* Café interior illustration */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#EFE6DA] to-[#CBB59E]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10">
                <div className="text-8xl mb-6">🥐</div>
                <div
                  className="text-2xl font-light text-[#5C4033] text-center"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Fresh from our
                  <br />
                  <em>artisan kitchen</em>
                </div>
                <div className="mt-6 w-16 h-px bg-[#A67C52]" />
                <p
                  className="mt-4 text-xs text-[#5C4033]/60 tracking-widest uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Baked daily
                </p>
              </div>
            </motion.div>

            {/* Floating card 1 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-6 -left-10 bg-[#F7F3EE] rounded-2xl p-5 shadow-xl border border-[#DCCDB8]/60 w-52"
            >
              <div className="text-3xl mb-2">☕</div>
              <p
                className="text-sm font-medium text-[#5C4033]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Artisan Coffee
              </p>
              <p
                className="text-xs text-[#A67C52] mt-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Specialty espresso & macchiato
              </p>
            </motion.div>

            {/* Floating card 2 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="absolute -top-6 -right-6 bg-[#5C4033] rounded-2xl p-5 shadow-xl w-44"
            >
              <div className="text-3xl mb-2">🍰</div>
              <p
                className="text-sm font-medium text-[#F7F3EE]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                40+ Pastries
              </p>
              <p
                className="text-xs text-[#CBB59E] mt-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Made fresh daily
              </p>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span
            className="text-xs tracking-[0.2em] text-[#A67C52]/60 uppercase"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-gradient-to-b from-[#A67C52]/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          STATS SECTION
      ═══════════════════════════════════════ */}
      <section className="bg-[#5C4033] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p
                  className="text-4xl lg:text-5xl font-light text-[#F7F3EE] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-xs tracking-[0.15em] text-[#CBB59E] uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PASTRIES
      ═══════════════════════════════════════ */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <p
            className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Our Signature Creations
          </p>
          <h2
            className="text-4xl lg:text-5xl font-light text-[#5C4033]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Pastries Made with{" "}
            <em className="italic text-[#A67C52]">Passion</em>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPastries.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.1}>
              <div
                className="group relative rounded-2xl overflow-hidden border border-[#DCCDB8]/50 hover:border-[#A67C52]/40 hover:shadow-xl transition-all duration-500 cursor-pointer"
                style={{ backgroundColor: item.color }}
              >
                {/* Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className="px-3 py-1 rounded-full bg-[#5C4033]/10 text-[#5C4033] text-xs tracking-wide"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Emoji visual */}
                <div className="h-52 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="text-7xl"
                  >
                    {item.emoji}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-5 border-t border-[#DCCDB8]/40">
                  <h3
                    className="text-xl font-medium text-[#5C4033] mb-1"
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

        <FadeIn className="text-center mt-12">
          <Link
            href="/pastries"
            className="group inline-flex items-center gap-2 text-sm text-[#A67C52] border-b border-[#A67C52]/40 pb-0.5 hover:border-[#A67C52] transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            View Full Menu
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </FadeIn>
      </section>

      {/* ═══════════════════════════════════════
          ABOUT STRIP
      ═══════════════════════════════════════ */}
      <section className="bg-[#EFE6DA] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <FadeIn>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#DCCDB8] to-[#CBB59E] flex items-center justify-center shadow-xl">
                <div className="text-center p-10">
                  <div className="text-8xl mb-6">🏪</div>
                  <p
                    className="text-2xl font-light text-[#5C4033]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Our Café
                  </p>
                  <p
                    className="text-sm text-[#5C4033]/60 mt-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Menelik II Avenue, Addis Ababa
                  </p>
                </div>
              </div>
              {/* Accent card */}
              <div className="absolute -bottom-6 -right-6 bg-[#5C4033] rounded-2xl p-6 shadow-xl">
                <p
                  className="text-3xl font-light text-[#F7F3EE]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Since 2016
                </p>
                <p
                  className="text-xs text-[#CBB59E] mt-1"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Crafting moments
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.2}>
            <p
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Story
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#5C4033] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Where French Craft Meets{" "}
              <em className="italic">Addis Soul</em>
            </h2>
            <p
              className="text-sm text-[#5C4033]/70 leading-relaxed mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              La Patisserie was born from a love of French pastry tradition and
              the vibrant café culture of Addis Ababa. Every item on our menu is
              handcrafted with the finest ingredients — from our buttery
              croissants to our layered mille-feuille.
            </p>
            <p
              className="text-sm text-[#5C4033]/70 leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              We believe a great café is more than just food — it&apos;s a
              sanctuary. A place to slow down, savour, and connect. That&apos;s
              the experience we create every day on Menelik II Avenue.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 px-7 py-3.5 border border-[#5C4033]/30 text-[#5C4033] rounded-full text-sm tracking-wide hover:bg-[#5C4033] hover:text-[#F7F3EE] transition-all duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Story
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          COFFEE HIGHLIGHT
      ═══════════════════════════════════════ */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Coffee size={28} className="text-[#A67C52]" />,
              title: "Specialty Coffee",
              desc: "Ethiopian single-origin beans, expertly roasted and brewed to perfection. From macchiato to flat white.",
              link: "/coffee",
            },
            {
              icon: <Cake size={28} className="text-[#A67C52]" />,
              title: "Custom Cakes",
              desc: "Celebrate life's moments with a bespoke cake crafted to your vision. Birthdays, weddings, and more.",
              link: "/reservations",
            },
            {
              icon: <Star size={28} className="text-[#A67C52]" />,
              title: "Daily Bakes",
              desc: "Fresh croissants, pain au chocolat, and seasonal pastries baked every morning before you arrive.",
              link: "/pastries",
            },
          ].map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.15}>
              <Link href={card.link} className="group block">
                <div className="p-8 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50 hover:border-[#A67C52]/40 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#A67C52]/10 flex items-center justify-center mb-6">
                    {card.icon}
                  </div>
                  <h3
                    className="text-2xl font-light text-[#5C4033] mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-sm text-[#5C4033]/60 leading-relaxed mb-5"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {card.desc}
                  </p>
                  <span
                    className="inline-flex items-center gap-2 text-xs text-[#A67C52] transition-all"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Learn more <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <section className="bg-[#5C4033] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p
              className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              What Our Guests Say
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#F7F3EE]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Moments Worth{" "}
              <em className="italic text-[#CBB59E]">Remembering</em>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.15}>
                <div className="bg-[#F7F3EE]/5 border border-[#A67C52]/20 rounded-2xl p-8 hover:bg-[#F7F3EE]/10 transition-colors duration-300">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className="star-filled"
                      />
                    ))}
                  </div>
                  <p
                    className="text-base text-[#EFE6DA] leading-relaxed mb-6 italic"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <p
                    className="text-xs text-[#CBB59E] tracking-wide"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    — {t.name}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA SECTION
      ═══════════════════════════════════════ */}
      <section className="py-24 px-6 lg:px-10">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <p
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Reserve Your Table
            </p>
            <h2
              className="text-4xl lg:text-6xl font-light text-[#5C4033] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Come Experience the{" "}
              <em className="italic text-[#A67C52]">Art of Pastry</em>
            </h2>
            <p
              className="text-sm text-[#5C4033]/60 leading-relaxed max-w-xl mx-auto mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Whether it&apos;s a quiet morning coffee, a celebratory cake, or
              an afternoon with friends — La Patisserie is your place.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/reservations"
                className="px-8 py-4 bg-[#5C4033] text-[#F7F3EE] rounded-full text-sm tracking-wide hover:bg-[#A67C52] transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Make a Reservation
              </Link>
              <Link
                href="/gallery"
                className="px-8 py-4 border border-[#5C4033]/30 text-[#5C4033] rounded-full text-sm tracking-wide hover:border-[#A67C52] hover:text-[#A67C52] transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                View Gallery
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
