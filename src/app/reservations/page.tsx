"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Calendar, Cake, Users } from "lucide-react";

type FormType = "table" | "cake" | "event";

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-[#F7F3EE] border border-[#DCCDB8] text-[#5C4033] text-sm placeholder-[#5C4033]/40 focus:outline-none focus:border-[#A67C52] transition-colors duration-200";

const labelClass =
  "block text-xs tracking-wide text-[#5C4033]/70 mb-2 uppercase";

export default function ReservationsPage() {
  const [formType, setFormType] = useState<FormType>("table");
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

  const formTypes: { id: FormType; label: string; icon: React.ReactNode }[] = [
    {
      id: "table",
      label: "Table Reservation",
      icon: <Calendar size={18} />,
    },
    {
      id: "cake",
      label: "Custom Cake Order",
      icon: <Cake size={18} />,
    },
    {
      id: "event",
      label: "Private Event",
      icon: <Users size={18} />,
    },
  ];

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
            Book Your Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-light text-[#5C4033] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            <em className="italic text-[#A67C52]">Reservations</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm text-[#5C4033]/60 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Reserve a table, order a custom cake, or enquire about hosting a
            private event at La Patisserie.
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 px-6 lg:px-10 max-w-3xl mx-auto">
        {/* Form Type Selector */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          {formTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setFormType(type.id);
                setSubmitted(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm transition-all duration-300 ${
                formType === type.id
                  ? "bg-[#5C4033] text-[#F7F3EE] shadow-md"
                  : "bg-[#EFE6DA] text-[#5C4033] hover:bg-[#DCCDB8]"
              }`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {type.icon}
              {type.label}
            </button>
          ))}
        </div>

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
              <h2
                className="text-3xl font-light text-[#5C4033] mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Request Received
              </h2>
              <p
                className="text-sm text-[#5C4033]/60 leading-relaxed max-w-sm mx-auto mb-8"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Thank you for reaching out. Our team will confirm your
                reservation within 24 hours via phone or WhatsApp.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-7 py-3 border border-[#5C4033]/30 text-[#5C4033] rounded-full text-sm hover:bg-[#5C4033] hover:text-[#F7F3EE] transition-all duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Make Another Request
              </button>
            </motion.div>
          ) : (
            <motion.form
              key={formType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Common fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="09X XXX XXXX"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </div>

              {/* Table Reservation */}
              {formType === "table" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Date</label>
                      <input type="date" required className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Time</label>
                      <select required className={inputClass}>
                        <option value="">Select time</option>
                        {[
                          "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM",
                          "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM",
                          "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
                          "7:00 PM", "8:00 PM", "9:00 PM",
                        ].map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Number of Guests</label>
                    <select required className={inputClass}>
                      <option value="">Select guests</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                      <option value="9+">9+ Guests</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Special Requests</label>
                    <textarea
                      rows={3}
                      placeholder="Dietary requirements, occasion, seating preferences..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </>
              )}

              {/* Custom Cake */}
              {formType === "cake" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Occasion</label>
                      <select required className={inputClass}>
                        <option value="">Select occasion</option>
                        <option>Birthday</option>
                        <option>Wedding</option>
                        <option>Anniversary</option>
                        <option>Baby Shower</option>
                        <option>Corporate Event</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Pickup / Delivery Date</label>
                      <input type="date" required className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Cake Size</label>
                      <select required className={inputClass}>
                        <option value="">Select size</option>
                        <option>Small (6 inch — 6-8 servings)</option>
                        <option>Medium (8 inch — 10-12 servings)</option>
                        <option>Large (10 inch — 16-20 servings)</option>
                        <option>Tiered (custom)</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Flavour</label>
                      <select required className={inputClass}>
                        <option value="">Select flavour</option>
                        <option>Vanilla Custard</option>
                        <option>Chocolate Ganache</option>
                        <option>Strawberry</option>
                        <option>Lemon</option>
                        <option>Carrot</option>
                        <option>Red Velvet</option>
                        <option>Custom</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Cake Description & Design Notes</label>
                    <textarea
                      rows={4}
                      placeholder="Describe your dream cake — colours, decorations, inscriptions, dietary needs..."
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </>
              )}

              {/* Private Event */}
              {formType === "event" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Event Date</label>
                      <input type="date" required className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Event Time</label>
                      <input type="time" required className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Number of Guests</label>
                      <input
                        type="number"
                        min="10"
                        placeholder="Estimated guest count"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Event Type</label>
                      <select required className={inputClass}>
                        <option value="">Select type</option>
                        <option>Birthday Party</option>
                        <option>Corporate Gathering</option>
                        <option>Bridal Shower</option>
                        <option>Baby Shower</option>
                        <option>Anniversary</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Event Details</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your event, catering needs, décor preferences..."
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </>
              )}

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
                    {formType === "table" && "Confirm Reservation"}
                    {formType === "cake" && "Submit Cake Order"}
                    {formType === "event" && "Send Event Enquiry"}
                  </>
                )}
              </button>

              <p
                className="text-xs text-center text-[#5C4033]/40"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                We&apos;ll confirm within 24 hours via phone or WhatsApp.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </section>

      {/* Info Strip */}
      <section className="bg-[#EFE6DA] py-16 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { emoji: "📅", title: "Table Reservations", desc: "Book up to 2 weeks in advance. Walk-ins welcome subject to availability." },
            { emoji: "🎂", title: "Custom Cakes", desc: "Please order at least 5 days in advance. Minimum 24 hours for simple designs." },
            { emoji: "🎉", title: "Private Events", desc: "We can host intimate gatherings. Contact us to discuss your vision." },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-4xl mb-4">{item.emoji}</div>
              <h3
                className="text-xl font-medium text-[#5C4033] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {item.title}
              </h3>
              <p
                className="text-xs text-[#5C4033]/60 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
