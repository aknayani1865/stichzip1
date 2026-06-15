"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home",            href: "#home",            id: "home" },
  { label: "About",           href: "#about",           id: "about" },
  { label: "Product",         href: "#product",         id: "product" },
  { label: "Diamond Insight", href: "#blog",            id: "blog" },
];

export default function Header() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId]     = useState("home");
  const observerRef                  = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const visible = new Map<string, number>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        });

        if (visible.size === 0) return;

        let best = "";
        let bestRatio = -1;
        ids.forEach((id) => {
          const ratio = visible.get(id) ?? -1;
          if (ratio > bestRatio) { bestRatio = ratio; best = id; }
        });

        if (best) setActiveId(best);
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current!.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-16 h-[72px] flex items-center justify-between">

          {/* Logo — larger */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo("home"); }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="flex items-center"
          >
            <Image
              src="/nayani-logo.png"
              alt="Nayani Brothers"
              width={200}
              height={66}
              className="h-14 w-auto object-contain"
              priority
            />
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
                  className={`relative text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 group ${
                    isActive
                      ? "text-[#00AEEF]"
                      : scrolled
                        ? "text-black/70 hover:text-[#00AEEF]"
                        : "text-white/85 hover:text-white"
                  }`}
                  style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                >
                  {link.label}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-[2px] bg-[#00AEEF]"
                    initial={false}
                    animate={{ width: isActive ? "100%" : "0%" }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                </a>
              );
            })}
          </nav>

          {/* Contact Us button */}
          <div className="flex items-center gap-5">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
              className={`hidden md:block px-6 py-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase transition-all active:scale-95 rounded-sm ${
                scrolled
                  ? "bg-[#00AEEF] text-white shimmer-btn hover:bg-[#0098d4]"
                  : "bg-white/15 text-white border border-white/50 hover:bg-white/25 backdrop-blur-sm"
              }`}
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              Contact Us
            </a>
            <button
              onClick={() => setMobileOpen(true)}
              className={`md:hidden transition-colors ${scrolled ? "text-black/70 hover:text-[#00AEEF]" : "text-white hover:text-white/70"}`}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Image
                src="/nayani-logo.png"
                alt="Nayani Brothers"
                width={160}
                height={54}
                className="h-12 w-auto object-contain"
              />
              <button onClick={() => setMobileOpen(false)} className="text-black/60 hover:text-[#00AEEF]">
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-8">
              {navLinks.map((link, i) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                      setMobileOpen(false);
                    }}
                    className={`text-3xl font-medium transition-colors ${
                      isActive ? "text-[#00AEEF]" : "text-black hover:text-[#00AEEF]"
                    }`}
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {link.label}
                    {isActive && (
                      <span className="inline-block ml-3 w-1.5 h-1.5 rounded-full bg-[#00AEEF] align-middle mb-1" />
                    )}
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-auto">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo("contact"); setMobileOpen(false); }}
                className="block w-full text-center bg-[#00AEEF] text-white py-4 text-[11px] font-semibold tracking-[0.2em] uppercase shimmer-btn rounded-sm"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
