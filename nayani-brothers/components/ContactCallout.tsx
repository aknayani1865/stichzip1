"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function ContactCallout() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-[100px] md:py-[140px] bg-white overflow-hidden flex flex-col items-center justify-center text-center"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#00AEEF]/5 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 px-5 max-w-3xl mx-auto">
        {/* Quote */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="text-black text-[32px] md:text-[58px] font-medium leading-[1.2] mb-10"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Clarity in every cut.
          <br />
          <span className="italic font-normal text-black/60">
            Partnership in every deal.
          </span>
        </motion.h2>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.18 }}
        >
          <Link href="/contact">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full text-[11px] font-semibold tracking-[0.25em] uppercase cursor-pointer select-none"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Contact Us
              <ArrowRight size={13} strokeWidth={2} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
