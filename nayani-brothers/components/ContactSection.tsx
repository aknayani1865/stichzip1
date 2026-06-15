"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [focused, setFocused] = useState<string | null>(null);

  const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

  const field = (name: string) =>
    `w-full bg-transparent border-0 border-b pb-3 text-black outline-none placeholder:text-black/30 transition-all duration-300 text-base ${
      focused === name
        ? "border-[#00AEEF]"
        : "border-black/15 hover:border-black/30"
    }`;

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label
      className="block text-black/40 text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
    >
      {children}
    </label>
  );

  return (
    <section id="contact" className="py-[80px] md:py-[120px] bg-[#f8f8f8] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00AEEF]/4 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 md:px-16 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: -40, filter: "blur(6px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease }}
          >
            <span
              className="block text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-5"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              We'd love to hear from you
            </span>

            <h2
              className="text-[28px] md:text-[52px] font-medium text-black leading-[1.15] mb-7"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Begin Your
              <br />
              <span className="italic font-normal text-black/65">Diamond Journey</span>
            </h2>

            <p
              className="text-black/55 text-[17px] leading-relaxed mb-14 max-w-md"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Whether you're sourcing certified stones, exploring custom cuts, or
              building a long-term trade partnership — our expert gemologists are
              ready to guide you every step of the way.
            </p>

            <div className="space-y-7">
              {[
                { icon: Mail,   text: "support@nayanibrothers.com" },
                { icon: MapPin, text: "Surat Diamond Bourse, Gujarat" },
              ].map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.35 + i * 0.12, ease }}
                  className="flex items-center gap-5 group cursor-default"
                >
                  <motion.div
                    whileHover={{ backgroundColor: "#00AEEF", color: "#ffffff" }}
                    transition={{ duration: 0.25 }}
                    className="w-11 h-11 flex items-center justify-center border border-black/12 text-[#00AEEF] shrink-0"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </motion.div>
                  <span
                    className="text-black/65 group-hover:text-[#00AEEF] transition-colors text-[15px]"
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  >
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="bg-white border border-black/8 shadow-sm p-7 md:p-12"
          >
            <form className="space-y-9">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Label>First Name <span className="text-[#00AEEF]">*</span></Label>
                  <input
                    type="text"
                    placeholder="e.g. Arjun"
                    className={field("firstname")}
                    onFocus={() => setFocused("firstname")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
                <div>
                  <Label>Last Name <span className="text-[#00AEEF]">*</span></Label>
                  <input
                    type="text"
                    placeholder="e.g. Nayani"
                    className={field("lastname")}
                    onFocus={() => setFocused("lastname")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Label>Phone</Label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={field("phone")}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
                <div>
                  <Label>Email <span className="text-[#00AEEF]">*</span></Label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={field("email")}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                  />
                </div>
              </div>

              <div>
                <Label>Your Message <span className="text-[#00AEEF]">*</span></Label>
                <textarea
                  rows={4}
                  placeholder="Tell us about the diamonds you're looking for — carat, cut, certification, quantity…"
                  className={`${field("message")} resize-none`}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#00AEEF] text-white py-5 text-[11px] font-semibold tracking-[0.22em] uppercase shimmer-btn hover:bg-[#0098d4] transition-colors"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                Send Inquiry
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
