"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[500px] flex items-center justify-center overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/diamonds/hero-home.jpg"
          alt="Nayani Brothers diamonds"
          aria-hidden
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Centered content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease }}
        className="relative z-10 text-center px-6"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="text-white font-bold tracking-[0.18em] uppercase mb-5"
          style={{
            fontFamily: "var(--font-hanken), sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.8rem)",
            letterSpacing: "0.18em",
          }}
        >
          NAYANI BROTHERS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.45 }}
          className="text-white/90 font-semibold tracking-[0.12em] uppercase text-center leading-relaxed"
          style={{
            fontFamily: "var(--font-hanken), sans-serif",
            fontSize: "clamp(0.75rem, 1.8vw, 1.05rem)",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Crafting Excellence in Natural Diamonds<br />
          Trusted Manufacturing &amp; Global Diamond Solution
        </motion.p>
      </motion.div>
    </section>
  );
}
