"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useSpring,
} from "framer-motion";
import { Diamond } from "lucide-react";

/* ───────────────────────────────────────── */
/*  CONTENT DATA                             */
/* ───────────────────────────────────────── */
const TOPICS = [
  {
    id: "shapes",
    label: "Diamond Shapes",
    shortLabel: "Shapes",
    tagline: "THE ART OF EVERY OUTLINE",
    body: "A diamond's beauty is not defined by sparkle alone, but by the shape that gives it personality. Every silhouette tells its own story — from classic brilliance to modern sophistication.",
    points: [
      {
        title: "Round",
        desc: "Engineered for extraordinary sparkle. Pure brilliance in every facet.",
      },
      {
        title: "Oval, Marquise & Pear",
        desc: "Refined proportions that enhance brilliance and create a larger appearance.",
      },
      {
        title: "Emerald",
        desc: "Clean lines and step-cut elegance reveal remarkable clarity and understated luxury.",
      },
    ],
  },
  {
    id: "cut",
    label: "Cut & Brilliance",
    shortLabel: "Cut",
    tagline: "MASTERING THE JOURNEY OF LIGHT",
    body: "Every facet is carefully designed to capture, reflect, and return light, creating breathtaking brilliance and visual impact.",
    points: [
      {
        title: "Optimal Proportions",
        desc: "Every angle is precisely engineered to maximize brilliance and light return.",
      },
      {
        title: "Symmetry",
        desc: "Expertly balanced facets work together to maximize brilliance and visual harmony.",
      },
      {
        title: "Polish",
        desc: "Exceptional surface refinement enhances transparency and radiant brilliance.",
      },
    ],
  },
  {
    id: "color",
    label: "Color & Clarity",
    shortLabel: "Color",
    tagline: "PURITY IN EVERY FACET",
    body: "Color and clarity define a diamond's individuality, showcasing its purity, brilliance, and natural rarity.",
    points: [
      {
        title: "Color Scale",
        desc: "Color is graded from D to Z, where less color reflects greater rarity and value.",
      },
      {
        title: "Clarity Grades",
        desc: "Carefully analyzing inclusions and surface details under magnified inspection.",
      },
      {
        title: "Visual Purity",
        desc: "Defined by perfection, distinguished by nature.",
      },
    ],
  },
  {
    id: "cert",
    label: "Certification & Grading",
    shortLabel: "Certification",
    tagline: "TRUST THROUGH TRANSPARENCY",
    body: "Each diamond is examined by renowned gemological experts to ensure confidence and credibility. Certification ensures transparency and authenticity.",
    points: [
      {
        title: "4Cs",
        desc: "Cut, Color, Clarity, and Carat — recognized globally as the benchmark of quality.",
      },
      {
        title: "Independent Laboratories",
        desc: "Expert grading conducted by globally trusted gemological institutions such as GIA and IGI.",
      },
      {
        title: "Authentication",
        desc: "Verifying authenticity, quality, origin and value through precise documentation.",
      },
    ],
  },
  {
    id: "trade",
    label: "Trading Process",
    shortLabel: "Trading",
    tagline: "FROM SOURCE TO SPARKLE",
    body: "From mine to market to delivery, every stage of the diamond trade is guided by expertise, precision, and unwavering trust.",
    points: [
      {
        title: "Origin Selection",
        desc: "Selected from trusted origins where ethics, quality, and transparency come first.",
      },
      {
        title: "Diamond Processing",
        desc: "Expert craftsmanship transforms rough diamonds into extraordinary brilliance.",
      },
      {
        title: "Global Distribution",
        desc: "Delivered worldwide through a supply chain defined by efficiency and integrity.",
      },
    ],
  },
  {
    id: "ethical",
    label: "Ethical Sourcing",
    shortLabel: "Ethical",
    tagline: "ACCOUNTABILITY IN EVERY STONE",
    body: "From source to destination, every diamond is handled with care. True luxury begins with accountability, and respect.",
    points: [
      {
        title: "Conflict-Free",
        desc: "Adhering to strict certification protocols for responsible diamond trade.",
      },
      {
        title: "Sustainability",
        desc: "Responsible practices across every stage of sourcing and production.",
      },
      {
        title: "Transparency",
        desc: "From origin to masterpiece, every step is traceable and verified.",
      },
    ],
  },
];

const N = TOPICS.length;

/* ───────────────────────────────────────── */
/*  PROGRESS BAR                             */
/* ───────────────────────────────────────── */
function ProgressBar({
  activeIdx,
  fillWidth,
}: {
  activeIdx: number;
  fillWidth: any;
}) {
  return (
    <div className="w-full px-2 md:px-0">
      {/* Labels row */}
      <div className="flex items-end justify-between mb-3">
        {TOPICS.map((t, i) => (
          <div
            key={t.id}
            className="flex-1 text-center px-1"
            style={{ minWidth: 0 }}
          >
            <span
              className="block text-[9px] md:text-[10px] font-semibold tracking-wide uppercase transition-colors duration-300 leading-tight"
              style={{
                fontFamily: "var(--font-hanken), sans-serif",
                color:
                  i === activeIdx
                    ? "#00AEEF"
                    : i < activeIdx
                    ? "#1a1a1a"
                    : "#b0b0b0",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {t.shortLabel}
            </span>
          </div>
        ))}
      </div>

      {/* Line + dots */}
      <div className="relative h-[2px]">
        {/* Background track */}
        <div className="absolute inset-0 bg-black/10 rounded-full" />

        {/* Filled track */}
        <motion.div
          className="absolute left-0 top-0 h-full bg-[#00AEEF] rounded-full origin-left"
          style={{ width: fillWidth }}
        />

        {/* Dots */}
        {TOPICS.map((t, i) => {
          const pct = i === 0 ? 0 : i === N - 1 ? 100 : (i / (N - 1)) * 100;
          const isPast = i < activeIdx;
          const isActive = i === activeIdx;
          return (
            <div
              key={t.id}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-400"
              style={{ left: `${pct}%` }}
            >
              {/* Outer ring (active only) */}
              {isActive && (
                <motion.div
                  layoutId="active-ring"
                  className="absolute inset-[-4px] rounded-full border-2 border-[#00AEEF]/40"
                />
              )}
              <div
                className="w-3 h-3 rounded-full border-2 transition-all duration-400"
                style={{
                  backgroundColor: isActive
                    ? "#00AEEF"
                    : isPast
                    ? "#1a1a1a"
                    : "#ffffff",
                  borderColor: isActive
                    ? "#00AEEF"
                    : isPast
                    ? "#1a1a1a"
                    : "#c0c0c0",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Step numbers */}
      <div className="flex justify-between mt-3">
        {TOPICS.map((_, i) => (
          <div key={i} className="flex-1 text-center">
            <span
              className="text-[8px] md:text-[9px] tabular-nums transition-colors duration-300"
              style={{
                fontFamily: "var(--font-hanken), sans-serif",
                color: i <= activeIdx ? "#00AEEF" : "#c0c0c0",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────── */
/*  CONTENT CARD                             */
/* ───────────────────────────────────────── */
function ContentCard({ topic }: { topic: (typeof TOPICS)[0] }) {
  return (
    <motion.div
      key={topic.id}
      initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-full bg-white rounded-2xl border border-black/8 shadow-[0_4px_40px_rgba(0,0,0,0.06)] p-6 md:p-8 flex flex-col"
    >
      {/* Card header */}
      <div className="mb-5">
        <h3
          className="text-black text-[18px] md:text-[22px] font-semibold mb-2 leading-tight"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {topic.label}
        </h3>
        <p
          className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.28em] uppercase"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {topic.tagline}
        </p>
        <div className="mt-3 w-8 h-[1.5px] bg-[#00AEEF]" />
      </div>

      {/* Body */}
      <p
        className="text-black/55 text-[13px] md:text-[14px] leading-[1.8] mb-6"
        style={{ fontFamily: "var(--font-hanken), sans-serif" }}
      >
        {topic.body}
      </p>

      {/* Points */}
      <div className="flex flex-col gap-4 mt-auto">
        {topic.points.map((pt, i) => (
          <motion.div
            key={pt.title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.15 + i * 0.07,
            }}
            className="flex items-start gap-3"
          >
            <Diamond
              size={10}
              className="text-[#00AEEF] shrink-0 mt-[5px]"
              fill="currentColor"
            />
            <div>
              <p
                className="text-black text-[13px] md:text-[14px] font-semibold leading-snug"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                {pt.title}
              </p>
              <p
                className="text-black/50 text-[12px] md:text-[13px] leading-[1.7] mt-0.5"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                {pt.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ───────────────────────────────────────── */
/*  MAIN SECTION                             */
/* ───────────────────────────────────────── */
export default function DiamondInsightsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.0001,
  });

  // Drive which topic is active
  useMotionValueEvent(smooth, "change", (latest) => {
    const raw = latest * N;
    const idx = Math.min(Math.floor(raw), N - 1);
    setActiveIdx(idx);
  });

  // Fill width for progress bar: 0% → 100%
  const fillWidth = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    /* Outer tall container — gives scroll room */
    <div
      ref={containerRef}
      id="insights"
      style={{ height: `${(N + 1) * 100}vh` }}
      className="relative"
    >
      {/* Sticky inner panel */}
      <div className="sticky top-0 h-screen overflow-hidden bg-white flex flex-col">
        {/* Top header */}
        <div className="flex-shrink-0 pt-10 md:pt-14 pb-5 md:pb-6 px-5 md:px-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 text-[#00AEEF] text-[11px] font-semibold tracking-[0.35em] uppercase mb-3"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            <Diamond size={9} fill="currentColor" />
            Knowledge Hub
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
            className="text-black text-[26px] md:text-[42px] font-semibold tracking-[0.04em] uppercase leading-tight"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Diamond Insights
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="text-black/45 text-[13px] md:text-[15px] mt-2 leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Learn about the quality, craftsmanship, and certification that shape
            every outstanding diamond.
          </motion.p>
        </div>

        {/* Progress bar */}
        <div className="flex-shrink-0 px-5 md:px-16 pb-4 md:pb-5">
          <ProgressBar activeIdx={activeIdx} fillWidth={fillWidth} />
        </div>

        {/* Horizontal divider */}
        <div className="flex-shrink-0 mx-5 md:mx-16 h-px bg-black/8 mb-4 md:mb-5" />

        {/* Content card — grows to fill remaining space */}
        <div className="flex-1 min-h-0 px-5 md:px-16 pb-8 md:pb-10">
          <AnimatePresence mode="wait">
            <ContentCard key={activeIdx} topic={TOPICS[activeIdx]} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
