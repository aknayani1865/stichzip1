"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Diamond } from "lucide-react";
import Image from "next/image";

const EMAIL = "support@nayanibrothers.com";
const PHONE_DISPLAY = "+91 98765 43210";
const PHONE_RAW = "919876543210";
const WHATSAPP = `https://wa.me/${PHONE_RAW}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20diamonds.`;

const socials = [
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: "https://instagram.com",
    label: "Instagram",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    href: `mailto:${EMAIL}`,
    label: "Email",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    href: WHATSAPP,
    label: "WhatsApp",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

const companyLinks = [
  { label: "About",            href: "#about" },
  { label: "Product",          href: "#product" },
  { label: "Diamond Insights", href: "#insights" },
];

const legalLinks = [
  { label: "Terms & Service", href: "#" },
  { label: "Privacy Policy",  href: "#" },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

  const ColTitle = ({ children }: { children: React.ReactNode }) => (
    <h4
      className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.18em] uppercase mb-7"
      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
    >
      {children}
    </h4>
  );

  const FooterLink = ({ label, href }: { label: string; href: string }) => (
    <li>
      <motion.a
        href={href}
        whileHover={{ x: 4, color: "#00AEEF" }}
        transition={{ duration: 0.18 }}
        className="text-black/55 text-[14px] leading-none inline-block transition-colors"
        style={{ fontFamily: "var(--font-hanken), sans-serif" }}
      >
        {label}
      </motion.a>
    </li>
  );

  return (
    <footer className="bg-white border-t border-black/8 pt-[80px] md:pt-[100px] pb-12">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease }}
        className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-20"
      >
        {/* ── Col 1: Brand ── */}
        <div className="col-span-2 md:col-span-1">
          <div className="mb-5">
            <Image
              src="/nayani-logo.png"
              alt="Nayani Brothers"
              width={160}
              height={66}
              className="h-14 w-auto object-contain"
            />
          </div>

          <p
            className="text-black/50 text-[13px] leading-[1.8] mb-8"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Since 1990, Nayani Brothers has defined ethical luxury and
            precision in the global diamond industry.
          </p>

          {/* Social icons — LinkedIn, Instagram, Mail, WhatsApp */}
          <div className="flex gap-2.5 flex-wrap">
            {socials.map(({ svg, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                whileHover={{ y: -3, borderColor: "#00AEEF", color: "#00AEEF" }}
                transition={{ duration: 0.18 }}
                className="w-9 h-9 flex items-center justify-center border border-black/12 text-black/45 hover:text-[#00AEEF] transition-all duration-200 rounded-sm"
              >
                {svg}
              </motion.a>
            ))}
          </div>
        </div>

        {/* ── Col 2: Company & Resources ── */}
        <div>
          <ColTitle>Company &amp; Resources</ColTitle>
          <ul className="space-y-4">
            {companyLinks.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </ul>
        </div>

        {/* ── Col 3: Legal ── */}
        <div>
          <ColTitle>Legal</ColTitle>
          <ul className="space-y-4">
            {legalLinks.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </ul>
        </div>

        {/* ── Col 4: Get In Touch ── */}
        <div>
          <ColTitle>Get In Touch</ColTitle>
          <div className="space-y-4">
            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={{ x: 4, color: "#00AEEF" }}
              transition={{ duration: 0.18 }}
              className="text-black/55 text-[13px] leading-snug block transition-colors break-all"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              {EMAIL}
            </motion.a>

            <motion.a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4, color: "#00AEEF" }}
              transition={{ duration: 0.18 }}
              className="text-black/55 text-[13px] leading-snug block transition-colors"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              {PHONE_DISPLAY}
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom bar ── */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <div className="border-t border-black/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-black/40 text-[13px]"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            © {new Date().getFullYear()} Nayani Brothers. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-black/30">
            <Diamond size={10} className="text-[#00AEEF]/60" />
            <span
              className="text-[10px] tracking-[0.12em] uppercase"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Elevating Brilliance Since 1990
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
