"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const PHONE = "+91 98765 43210";
const PHONE_RAW = "919876543210";
const EMAIL = "support@nayanibrothers.com";
const LOCATION = "Surat Diamond Bourse, Gujarat, India";
const MAPS_URL = "https://maps.google.com/?q=Surat+Diamond+Bourse,+Gujarat,+India";
const WHATSAPP_URL = `https://wa.me/${PHONE_RAW}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20diamonds.`;
const MAILTO_URL = `mailto:${EMAIL}`;

const contactItems = [
  {
    icon: Phone,
    label: "WhatsApp / Call",
    value: PHONE,
    href: WHATSAPP_URL,
    ariaLabel: "Open WhatsApp chat",
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: MAILTO_URL,
    ariaLabel: "Send an email",
  },
  {
    icon: MapPin,
    label: "Location",
    value: LOCATION,
    href: MAPS_URL,
    ariaLabel: "Open in Google Maps",
  },
];

export default function ContactPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [focused, setFocused] = useState<string | null>(null);

  const inputClass = (name: string) =>
    `w-full bg-transparent border-0 border-b-2 pb-3 text-black text-[15px] outline-none placeholder:text-black/25 transition-all duration-300 ${
      focused === name
        ? "border-[#00AEEF]"
        : "border-black/12 hover:border-black/25"
    }`;

  const Label = ({
    children,
    required,
  }: {
    children: React.ReactNode;
    required?: boolean;
  }) => (
    <label
      className="block text-black/40 text-[10px] font-semibold tracking-[0.2em] uppercase mb-2.5"
      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
    >
      {children}
      {required && <span className="text-[#00AEEF] ml-1">*</span>}
    </label>
  );

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#f7f7f7] pt-24 pb-20">
        {/* Page hero */}
        <div className="max-w-[1280px] mx-auto px-5 md:px-16 pt-10 md:pt-16 pb-14 md:pb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="block text-[#00AEEF] text-[11px] font-semibold tracking-[0.35em] uppercase mb-4"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            We'd love to hear from you
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.06 }}
            className="text-[30px] md:text-[54px] font-medium text-black leading-[1.15]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Begin Your
            <br />
            <span className="italic font-normal text-black/55">
              Diamond Journey
            </span>
          </motion.h1>
        </div>

        {/* Main grid */}
        <div
          ref={ref}
          className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 md:gap-16 items-start"
        >
          {/* ── Left: contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease }}
          >
            <p
              className="text-black/50 text-[15px] md:text-[16px] leading-[1.85] mb-10 max-w-sm"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Whether you're sourcing certified stones, exploring custom cuts,
              or building a long-term trade partnership — our expert gemologists
              are ready to guide you every step of the way.
            </p>

            <div className="space-y-6">
              {contactItems.map(({ icon: Icon, label, value, href, ariaLabel }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={ariaLabel}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: 0.2 + i * 0.1, ease }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-5 group"
                >
                  <motion.div
                    whileHover={{ backgroundColor: "#00AEEF", color: "#ffffff" }}
                    transition={{ duration: 0.22 }}
                    className="w-11 h-11 flex items-center justify-center border border-black/12 text-[#00AEEF] shrink-0 rounded-sm"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </motion.div>
                  <div>
                    <p
                      className="text-black/35 text-[9px] font-semibold tracking-[0.22em] uppercase mb-0.5"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-black/65 group-hover:text-[#00AEEF] transition-colors text-[14px] md:text-[15px] leading-snug"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: form card ── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.12, ease }}
            className="bg-white border border-black/6 shadow-[0_8px_60px_rgba(0,0,0,0.05)] rounded-2xl p-8 md:p-14"
          >
            <form className="space-y-10">
              {/* Row 1: First + Last name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Label required>First Name</Label>
                  <input
                    type="text"
                    placeholder="e.g. Arjun"
                    className={inputClass("firstname")}
                    onFocus={() => setFocused("firstname")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
                <div>
                  <Label required>Last Name</Label>
                  <input
                    type="text"
                    placeholder="e.g. Nayani"
                    className={inputClass("lastname")}
                    onFocus={() => setFocused("lastname")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
              </div>

              {/* Row 2: Phone + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Label>Phone</Label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={inputClass("phone")}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
                <div>
                  <Label required>Email</Label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={inputClass("email")}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
              </div>

              {/* Row 3: Company */}
              <div>
                <Label>Company / Organisation</Label>
                <input
                  type="text"
                  placeholder="Your business name (optional)"
                  className={inputClass("company")}
                  onFocus={() => setFocused("company")}
                  onBlur={() => setFocused(null)}
                  style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                />
              </div>

              {/* Row 4: Message */}
              <div>
                <Label required>Your Message</Label>
                <textarea
                  rows={5}
                  placeholder="Tell us about the diamonds you're looking for — carat, cut, certification, quantity…"
                  className={`${inputClass("message")} resize-none`}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.015, backgroundColor: "#0098d4" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#00AEEF] text-white py-5 rounded-xl text-[11px] font-semibold tracking-[0.25em] uppercase transition-colors"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                Send Inquiry
              </motion.button>
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
