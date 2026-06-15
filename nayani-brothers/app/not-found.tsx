"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#070322] flex flex-col items-center justify-center px-5 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00AEEF]/6 blur-[140px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00AEEF]/20 to-transparent" />

      {/* Logo */}
      <motion.a
        href="/"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="absolute top-8 left-1/2 -translate-x-1/2"
      >
        <Image
          src="/nayani-logo.png"
          alt="Nayani Brothers"
          width={140}
          height={46}
          className="h-9 w-auto object-contain brightness-[1.1]"
          priority
        />
      </motion.a>

      {/* 404 number */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease }}
        className="relative mb-6 select-none"
      >
        <span
          className="text-[120px] md:text-[180px] font-semibold leading-none text-transparent"
          style={{
            fontFamily: "var(--font-playfair), serif",
            WebkitTextStroke: "1px rgba(0, 174, 239, 0.18)",
          }}
        >
          404
        </span>
        {/* Glowing overlay number */}
        <span
          className="absolute inset-0 flex items-center justify-center text-[120px] md:text-[180px] font-semibold leading-none text-[#00AEEF]/10"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          404
        </span>
      </motion.div>

      {/* Divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease }}
        className="w-16 h-px bg-[#00AEEF] mb-8 origin-center"
      />

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className="text-[28px] md:text-[40px] font-medium text-white text-center leading-[1.3] mb-4"
        style={{ fontFamily: "var(--font-playfair), serif" }}
      >
        Page Not Found
      </motion.h1>

      {/* Sub-text */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease }}
        className="text-[#E5E4E2]/50 text-base text-center max-w-sm leading-relaxed mb-10"
        style={{ fontFamily: "var(--font-hanken), sans-serif" }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let us guide you back to our diamond collection.
      </motion.p>

      {/* CTA */}
      <motion.a
        href="/"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.44, ease }}
        whileHover={{ x: -4 }}
        className="flex items-center gap-2.5 text-[#00AEEF] text-[11px] font-semibold tracking-[0.2em] uppercase group"
        style={{ fontFamily: "var(--font-hanken), sans-serif" }}
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform duration-200"
        />
        Return to Home
      </motion.a>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00AEEF]/20 to-transparent" />
    </main>
  );
}
