"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Cpu } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const CRAFT_IMG = "/diamonds/our-vision.png";

const values = [
  {
    icon: CheckCircle,
    title: "THE FIVE TS",
    desc: "Trust, Transparency, Teamwork, Tenacity, and Truthfulness guiding every step.",
  },
  {
    icon: Cpu,
    title: "TECH INTEGRATION",
    desc: "Advanced hi-tech systems for rounds and fancy shapes across all sizes and clarity grades.",
  },
];

export default function CraftsmanshipSection() {
  const ref = useRef(null);
  const imgRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const imgInView = useInView(imgRef, { once: true, margin: "-60px" });

  return (
    <section id="vision" className="py-[80px] md:py-[120px] bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#00AEEF]/4 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
          animate={inView ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}}
          transition={{ duration: 1.1, ease }}
          className="order-2 lg:order-1"
        >
          <span
            className="block text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-5"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Our Core Values
          </span>
          <h2
            className="text-[28px] md:text-[48px] font-medium text-black leading-[1.2] mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Ethical Craftsmanship &amp; Excellence
          </h2>
          <p
            className="text-black/60 text-base md:text-[18px] leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Based in Surat, we are a manufacturer of ethically sourced natural
            diamonds, setting benchmarks in precision, variety, and
            technological integration.
          </p>

          <div className="space-y-5 md:space-y-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: -24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.6 + i * 0.15, ease }}
                  whileHover={{ x: 8 }}
                  className="flex items-start gap-4 group cursor-default"
                >
                  <div className="text-[#00AEEF] mt-1 shrink-0">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4
                      className="text-black text-[11px] font-semibold tracking-[0.15em] uppercase mb-1 group-hover:text-[#00AEEF] transition-colors"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {v.title}
                    </h4>
                    <p
                      className="text-black/50 text-sm leading-relaxed"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="border-l-2 border-[#00AEEF] pl-6 md:pl-8 py-2 mt-10 md:mt-12"
          >
            <p
              className="text-black/75 text-[20px] md:text-[28px] font-normal italic leading-[1.4]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              "Delivering trust through precision, quality, and integrity."
            </p>
          </motion.blockquote>
        </motion.div>

        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
          animate={imgInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, ease }}
          className="order-1 lg:order-2 relative"
        >
          <div className="aspect-[4/5] overflow-hidden border border-black/8 p-3 md:p-4 hover:border-[#00AEEF]/40 transition-all duration-500">
            <motion.img
              src={CRAFT_IMG}
              alt="Diamond craftsman"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1, ease }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={imgInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            whileHover={{ y: -8 }}
            className="absolute -bottom-8 -left-8 bg-white p-7 md:p-10 hidden md:block border border-black/8 shadow-xl"
          >
            <span
              className="text-[#00AEEF] text-3xl md:text-4xl font-semibold block mb-2"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              34+
            </span>
            <span
              className="text-black/50 text-[11px] font-semibold tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Years of Expertise
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
