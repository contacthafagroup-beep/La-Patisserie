"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Clock, Camera, Share2, MessageCircle, CheckCircle, Mail } from "lucide-react";

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-[#F7F3EE] border border-[#DCCDB8] text-[#5C4033] text-sm placeholder-[#5C4033]/40 focus:outline-none focus:border-[#A67C52] transition-colors duration-200";

const labelClass = "block text-xs tracking-wide text-[#5C4033]/70 mb-2 uppercase";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-[#F7F3EE] pt-20">
      {/* Hero */}
      <section className="relative py-20 px-6 lg:px-10 bg-gradient-to-br from-[#EFE6DA] to-[#F7F3EE] overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#CBB59E]/20 blur-3xl" />
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.25em] text-[#A67C52] uppercase mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-light text-[#5C4033] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            <em className="italic text-[#A67C52]">Contact Us</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm text-[#5C4033]/60 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            We&apos;d love to hear from you. Whether you have a question, a
            special request, or just want to say hello — reach out anytime.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2
              className="text-3xl font-light text-[#5C4033] mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Find Us
            </h2>

            <div className="space-y-6 mb-10">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50">
                <div className="w-10 h-10 rounded-xl bg-[#A67C52]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#A67C52]" />
                </div>
                <div>
                  <p
                    className="text-xs tracking-wide text-[#A67C52] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Address
                  </p>
                  <p
                    className="text-sm text-[#5C4033] leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Menelik II Avenue
                    <br />
                    Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50">
                <div className="w-10 h-10 rounded-xl bg-[#A67C52]/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-[#A67C52]" />
                </div>
                <div>
                  <p
                    className="text-xs tracking-wide text-[#A67C52] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:0995069030"
                    className="text-sm text-[#5C4033] hover:text-[#A67C52] transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    099 506 9030
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50">
                <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} className="text-[#25D366]" />
                </div>
                <div>
                  <p
                    className="text-xs tracking-wide text-[#A67C52] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    WhatsApp
                  </p>
                  <a
                    href="https://wa.me/251995069030"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#5C4033] hover:text-[#25D366] transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#EFE6DA] border border-[#DCCDB8]/50">
                <div className="w-10 h-10 rounded-xl bg-[#A67C52]/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-[#A67C52]" />
                </div>
                <div>
                  <p
                    className="text-xs tracking-wide text-[#A67C52] uppercase mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Business Hours
                  </p>
                  <p
                    className="text-sm text-[#5C4033]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Monday – Sunday
                  </p>
                  <p
                    className="text-sm text-[#5C4033]/70"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    7:00 AM – 9:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <p
                className="text-xs tracking-[0.2em] text-[#A67C52] uppercase mb-4"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Follow Us
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFE6DA] border border-[#DCCDB8] text-[#5C4033] text-sm hover:bg-[#5C4033] hover:text-[#F7F3EE] hover:border-[#5C4033] transition-all duration-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <Camera size={15} />
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFE6DA] border border-[#DCCDB8] text-[#5C4033] text-sm hover:bg-[#5C4033] hover:text-[#F7F3EE] hover:border-[#5C4033] transition-all duration-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <Share2 size={15} />
                  Facebook
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-8 rounded-2xl overflow-hidden border border-[#DCCDB8]/50 h-56 bg-gradient-to-br from-[#DCCDB8] to-[#CBB59E] flex flex-col items-center justify-center">
              <MapPin size={32} className="text-[#5C4033]/40 mb-3" />
              <p
                className="text-sm text-[#5C4033]/60"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Menelik II Avenue, Addis Ababa
              </p>
              <a
                href="https://maps.google.com/?q=Menelik+II+Avenue+Addis+Ababa"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-xs text-[#A67C52] underline underline-offset-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2
              className="text-3xl font-light text-[#5C4033] mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Send a Message
            </h2>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="w-20 h-20 rounded-full bg-[#A67C52]/10 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle size={40} className="text-[#A67C52]" />
                  </motion.div>
                  <h3
                    className="text-2xl font-light text-[#5C4033] mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Message Sent
                  </h3>
                  <p
                    className="text-sm text-[#5C4033]/60 max-w-xs mx-auto mb-8"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Thank you for getting in touch. We&apos;ll respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-7 py-3 border border-[#5C4033]/30 text-[#5C4033] rounded-full text-sm hover:bg-[#5C4033] hover:text-[#F7F3EE] transition-all duration-300"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Name</label>
                      <input
                        type="text"
                        placeholder="Your name"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Phone</label>
                      <input
                        type="tel"
                        placeholder="09X XXX XXXX"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Subject</label>
                    <select required className={inputClass}>
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Custom Cake Order</option>
                      <option>Reservation</option>
                      <option>Private Event</option>
                      <option>Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Message</label>
                    <textarea
                      rows={5}
                      placeholder="How can we help you?"
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#5C4033] text-[#F7F3EE] rounded-xl text-sm tracking-wide hover:bg-[#A67C52] transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          className="w-4 h-4 border-2 border-[#F7F3EE]/30 border-t-[#F7F3EE] rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
