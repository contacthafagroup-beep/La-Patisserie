"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Heart, Leaf, Award, Users } from "lucide-react";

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

const values = [
  {
    icon: <Heart size={22} className="text-[#A67C52]" />,
    title: "Made with Love",
    desc: "Every pastry is crafted by hand with genuine care, using time-honoured French techniques passed down through generations.",
  },
  {
    icon: <Leaf size={22} className="text-[#A67C52]" />,
    title: "Finest Ingredients",
    desc: "We source the best local and imported ingredients — from Ethiopian single-origin coffee to premium European butter and chocolate.",
  },
  {
    icon: <Award size={22} className="text-[#A67C52]" />,
    title: "Artisan Excellence",
    desc: "Our pastry chefs bring years of training and a deep passion for the craft, ensuring every bite meets the highest standard.",
  },
  {
    icon: <Users size={22} className="text-[#A67C52]" />,
    title: "Warm Hospitality",
    desc: "We believe every guest deserves to feel at home. Our team is dedicated to creating a warm, welcoming experience every visit.",
  },
];

const team = [
  {
    name: "Chef Amara",
    role: "Head Pastry Chef",
    bio: "Trained in Paris and Lyon, Amara brings classical French technique to every creation at La Patisserie.",
    emoji: "👩‍🍳",
  },
  {
    name: "Chef Dawit",
    role: "Bread & Viennoiserie",
    bio: "Dawit's croissants and pain au chocolat have become legendary among Addis Ababa's café community.",
    emoji: "🥐",
  },
  {
    name: "Meron",
    role: "Café Manager",
    bio: "Meron ensures every guest experience is seamless, warm, and memorable from the moment they walk in.",
    emoji: "☕",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F7F3EE] pt-20">
      {/* Hero */}
      <section className="relative py-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#EFE6DA] to-[#F7F3EE]" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#CBB59E]/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Story
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl lg:text-6xl font-light text-[#5C4033] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              A Passion for
              <br />
              <em className="italic text-[#A67C52]">Artisan Craft</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-[#5C4033]/70 leading-relaxed mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              La Patisserie was founded with a single vision: to bring the
              elegance of French pastry culture to the heart of Addis Ababa.
              Nestled on Menelik II Avenue, our café is a sanctuary of calm,
              craft, and exceptional flavour.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-sm text-[#5C4033]/70 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Since opening our doors, we have welcomed thousands of guests who
              come not just for the pastries, but for the experience — the warm
              light, the scent of fresh bread, the quiet joy of a perfect cup of
              coffee.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#DCCDB8] to-[#CBB59E] flex items-center justify-center shadow-2xl">
              <div className="text-center p-12">
                <div className="text-9xl mb-6">🥐</div>
                <p
                  className="text-3xl font-light text-[#5C4033]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Handcrafted
                  <br />
                  <em>with love</em>
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#5C4033] rounded-2xl p-5 shadow-xl">
              <p
                className="text-2xl font-light text-[#F7F3EE]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Est. 2016
              </p>
              <p
                className="text-xs text-[#CBB59E] mt-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Addis Ababa
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#5C4033] py-24 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p
              className="text-xs tracking-[0.25em] text-[#CBB59E] uppercase mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Our Philosophy
            </p>
            <blockquote
              className="text-3xl lg:text-4xl font-light text-[#F7F3EE] leading-relaxed italic"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              &ldquo;We believe that a great pastry is not just food — it is a
              moment of beauty, a pause in the day, a small act of joy.&rdquo;
            </blockquote>
            <div className="w-16 h-px bg-[#A67C52] mx-auto mt-8" />
            <p
              className="text-sm text-[#CBB59E] mt-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              — The La Patisserie Team
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <p
            className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            What We Stand For
          </p>
          <h2
            className="text-4xl lg:text-5xl font-light text-[#5C4033]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our <em className="italic text-[#A67C52]">Values</em>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <FadeIn key={v.title} delay={i * 0.1}>
              <div className="p-8 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50 h-full">
                <div className="w-11 h-11 rounded-xl bg-[#A67C52]/10 flex items-center justify-center mb-5">
                  {v.icon}
                </div>
                <h3
                  className="text-xl font-medium text-[#5C4033] mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm text-[#5C4033]/60 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {v.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#EFE6DA] py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p
              className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              The People Behind the Pastries
            </p>
            <h2
              className="text-4xl lg:text-5xl font-light text-[#5C4033]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Meet Our <em className="italic text-[#A67C52]">Team</em>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.15}>
                <div className="bg-[#F7F3EE] rounded-2xl overflow-hidden border border-[#DCCDB8]/50 hover:shadow-lg transition-all duration-300">
                  <div className="h-52 bg-gradient-to-br from-[#DCCDB8] to-[#CBB59E] flex items-center justify-center">
                    <span className="text-7xl">{member.emoji}</span>
                  </div>
                  <div className="p-6">
                    <h3
                      className="text-2xl font-medium text-[#5C4033] mb-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-xs tracking-wide text-[#A67C52] uppercase mb-3"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {member.role}
                    </p>
                    <p
                      className="text-sm text-[#5C4033]/60 leading-relaxed"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {member.bio}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="text-4xl lg:text-5xl font-light text-[#5C4033] mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Come Visit Us
            </h2>
            <p
              className="text-sm text-[#5C4033]/60 leading-relaxed mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              We&apos;d love to welcome you to La Patisserie. Come for the
              pastries, stay for the atmosphere.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#5C4033] text-[#F7F3EE] rounded-full text-sm tracking-wide hover:bg-[#A67C52] transition-colors duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Find Us
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
