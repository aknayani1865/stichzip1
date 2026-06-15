"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface LoadingScreenProps {
  isVisible: boolean;
}

export default function LoadingScreen({ isVisible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
        >
          {/* Subtle radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,174,239,0.06) 0%, transparent 100%)",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.5 } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative z-10 mb-12"
          >
            <Image
              src="/nayani-logo.png"
              alt="Nayani Brothers"
              width={240}
              height={100}
              priority
              className="w-[200px] md:w-[240px] h-auto object-contain"
            />
          </motion.div>

          {/* Progress line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="relative z-10 w-[140px] md:w-[180px] h-px overflow-hidden"
            style={{ background: "rgba(0,0,0,0.08)" }}
          >
            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.8, ease: [0.43, 0.13, 0.23, 0.96], delay: 0.8 }}
              className="absolute inset-0 h-full"
              style={{
                background: "linear-gradient(90deg, #00AEEF, rgba(0,174,239,0.4))",
                transformOrigin: "left center",
              }}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="relative z-10 mt-6 text-[10px] tracking-[0.28em] uppercase text-black/35"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Est. 1990
          </motion.p>

          {/* Corner accents */}
          {[
            { top: 32, left: 32, rotate: 0 },
            { top: 32, right: 32, rotate: 90 },
            { bottom: 32, right: 32, rotate: 180 },
            { bottom: 32, left: 32, rotate: 270 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
              className="absolute pointer-events-none"
              style={{
                top: pos.top,
                left: (pos as { left?: number }).left,
                right: (pos as { right?: number }).right,
                bottom: pos.bottom,
                width: 20,
                height: 20,
                transform: `rotate(${pos.rotate}deg)`,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M0 10 L0 0 L10 0" stroke="rgba(0,174,239,0.4)" strokeWidth="1" />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
