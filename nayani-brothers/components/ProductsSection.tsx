"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Diamond } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ── Product profile table data ── */
const tableHeaders = [
  "Non-Certified\nRound Shape",
  "Non-Certified\nFancy Shape",
  "Certified Round\nShape",
  "Certified Fancy\nShape",
  "Certified Fancy\nColor",
];

const tableRows = [
  {
    label: "Clarity",
    values: ["IF to Pique", "VVS to Pique", "IF to SI2", "IF to SI2", "IF to I2"],
  },
  {
    label: "Size",
    values: [
      "0.005 Carats to 3 Carats",
      "0.005 Carats to 3 Carats",
      "0.18 Carats to 3 Carats",
      "0.30 Carats to 3 Carats",
      "0.20 Carats to 5 Carats",
    ],
  },
  {
    label: "Color",
    values: ["D-H, I-J, K-L", "D-H, I-J, K-L", "D-M", "D-M", "Fancy"],
  },
  {
    label: "Certification",
    values: ["NA", "NA", "GIA/IGI/HRD/\nNGTC/IIDGR", "GIA/IGI/HRD/\nIIDGR", "GIA"],
  },
];

/* ─────────────────────────────────────── */
/* Part 1 — intro split layout            */
/* ─────────────────────────────────────── */
function ProductIntro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-[80px] md:py-[120px] bg-white overflow-hidden">
      <div
        ref={ref}
        className="max-w-[1280px] mx-auto px-5 md:px-16 flex flex-col md:flex-row items-start gap-12 md:gap-16"
      >
        {/* ── Left: content ── */}
        <div className="flex-1 min-w-0">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2 text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            <Diamond size={10} />
            Our Collection
          </motion.span>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease, delay: 0.08 }}
            className="text-[32px] md:text-[52px] font-semibold text-black leading-[1.15] mb-3"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Products
          </motion.h2>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="text-[15px] md:text-[17px] font-semibold text-black/70 mb-7 leading-snug"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            We Offer{" "}
            <span className="text-[#00AEEF]">LUXURY</span>,{" "}
            <span className="text-[#00AEEF]">BEAUTY</span>,{" "}
            <span className="text-[#00AEEF]">STYLE</span>, and{" "}
            <span className="text-[#00AEEF]">SPARKLE</span> in Every Diamond
          </motion.p>

          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="origin-left w-14 h-[2px] bg-[#00AEEF] mb-8"
          />

          {/* Body paragraphs */}
          {[
            "Our product offerings reflect our signature excellence — combining wide variety, refined beauty, and trusted quality.",
            "We offer clients an unmatched range of products in rounds, pears, marquise, princess, emerald, cushion and heart shaped diamonds to choose from. A huge spectrum of sizes, qualities and packages. A selection of both certified and non-certified goods. Sizes ranging from the smallest up to 3 carats. Multiple options for certification. Extended inventories and a variety of assorted parcels.",
            "The rough diamonds used are 100% natural and purchased from ethical sources only. Manufacturing, at our state-of-the-art manufacturing set up, takes place under strict supervision, and the resultant polished is packaged into nearly 2,000 standard assortments. Each parcel goes through a thorough quality check and is also screened on Latest synthetic detection machines, before entering the market.",
            "An extraordinary range of premium diamonds, offering limitless choice without compromising on quality or beauty.",
          ].map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, ease, delay: 0.22 + i * 0.1 }}
              className="text-black/60 text-[14px] md:text-[15px] leading-[1.85] mb-4 last:mb-0"
              style={{ fontFamily: "var(--font-hanken), sans-serif" }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* ── Right: image ── */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.96 }}
          animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1.1, ease, delay: 0.12 }}
          className="w-full md:w-[46%] shrink-0 self-center"
        >
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            {/* Shimmer reveal overlay */}
            <motion.div
              initial={{ x: "0%" }}
              animate={inView ? { x: "100%" } : {}}
              transition={{ duration: 1.0, ease, delay: 0.4 }}
              className="absolute inset-0 z-10 bg-white pointer-events-none"
            />
            <img
              src="/diamonds/product-shapes.jpg"
              alt="Diamond shapes — round, cushion, marquise, pear, heart, emerald, oval, asscher"
              className="w-full object-cover"
              style={{ aspectRatio: "4/3" }}
            />
          </div>

          {/* Floating stat pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.9 }}
            className="mt-5 flex gap-4 justify-center"
          >
            {[
              { val: "8+", label: "Diamond Shapes" },
              { val: "~2,000", label: "Assortments" },
              { val: "3 ct", label: "Max Size" },
            ].map(({ val, label }) => (
              <div
                key={label}
                className="flex-1 text-center bg-[#f8f8f8] rounded-xl py-3 px-2 border border-black/5"
              >
                <p
                  className="text-black text-[18px] font-semibold leading-none mb-1"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {val}
                </p>
                <p
                  className="text-black/45 text-[10px] tracking-wide uppercase"
                  style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────── */
/* Part 2 — Product Profile table         */
/* ─────────────────────────────────────── */
function ProductProfile() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Blurred background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/diamonds/product-profile-bg.png"
          alt=""
          aria-hidden
          className="w-full h-full object-cover"
          style={{ filter: "blur(6px)", transform: "scale(1.08)" }}
        />
        {/* Dark overlay so table is readable */}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 py-[80px] md:py-[110px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-12"
        >
          <span
            className="inline-flex items-center gap-2 text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            <Diamond size={10} />
            Specifications
          </span>
          <h2
            className="text-white text-[26px] md:text-[40px] font-semibold tracking-[0.08em] uppercase"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Product Profile
          </h2>
          <div className="mt-4 w-12 h-[2px] bg-[#00AEEF] mx-auto" />
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse min-w-[700px]">
            {/* Column headers */}
            <thead>
              <tr>
                {/* Empty first cell */}
                <th className="w-[130px] md:w-[150px] border border-white/15 p-0" />
                {tableHeaders.map((header, i) => (
                  <th
                    key={i}
                    className="border border-white/15 px-4 py-4 text-center"
                  >
                    <span
                      className="text-[#00AEEF] text-[11px] md:text-[12px] font-semibold leading-[1.4] whitespace-pre-line"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {header}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Rows */}
            <tbody>
              {tableRows.map((row, ri) => (
                <motion.tr
                  key={row.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, ease, delay: 0.3 + ri * 0.08 }}
                  className="group"
                >
                  {/* Row label */}
                  <td className="border border-white/15 px-4 py-4 bg-white/5 group-hover:bg-white/10 transition-colors">
                    <span
                      className="text-white text-[12px] md:text-[13px] font-semibold"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {row.label}
                    </span>
                  </td>

                  {/* Values */}
                  {row.values.map((val, ci) => (
                    <td
                      key={ci}
                      className="border border-white/15 px-4 py-4 text-center bg-white/[0.03] group-hover:bg-white/[0.07] transition-colors"
                    >
                      <span
                        className="text-white/75 text-[11px] md:text-[13px] leading-[1.5] whitespace-pre-line"
                        style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                      >
                        {val}
                      </span>
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────── */
/* Main export                            */
/* ─────────────────────────────────────── */
export default function ProductsSection() {
  return (
    <div id="product">
      <ProductIntro />
      <ProductProfile />
    </div>
  );
}
