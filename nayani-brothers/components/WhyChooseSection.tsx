"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
  useInView,
  useSpring,
} from "framer-motion";
import { Diamond } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const tValues = [
  { key: "TRUST", value: "Enhance Nature's beauty" },
  { key: "TRANSPARENCY", value: "Work together to win" },
  { key: "TEAMWORK", value: "Move forever forward" },
  { key: "TENACITY", value: "Add value blending skills and technology" },
  { key: "TRUTHFULNESS", value: "Uphold ethics to excel" },
];

const items = [
  {
    number: "01",
    title: "Sourced with Integrity",
    desc: "Every diamond is carefully sourced through ethical and transparent networks, ensuring integrity, traceability, and responsible practices at every stage.",
    image: "/diamonds/about-ethical-new.jpg",
    imageAlt: "Ethical diamond sourcing",
    imageSide: "left" as const,
    visionBlock: false,
  },
  {
    number: "02",
    title: "Certified with Precision",
    desc: "Every diamond undergoes precise evaluation and grading, reflecting the highest standards of quality, authenticity, and global trust.",
    image: "/diamonds/about-precision-new.png",
    imageAlt: "Diamond certification GIA IGI",
    imageSide: "right" as const,
    visionBlock: false,
  },
  {
    number: "03",
    title: "Worldwide Trading Network",
    desc: "Building lasting connections across global markets through trust, discretion, and uncompromising excellence.",
    image: "/diamonds/about-global-new.png",
    imageAlt: "Global diamond trading network",
    imageSide: "left" as const,
    visionBlock: false,
  },
  {
    number: "04",
    title: "Our Mission",
    desc: "Deliver the Nayani Brothers experience to our global clientele through an unmatched bouquet of products and services of the highest quality, backed by the assurance of our world-class manufacturing infrastructure, continuous appraisal and consistent innovation.",
    image: "/diamonds/our-vision.png",
    imageAlt: "Nayani Brothers mission",
    imageSide: "right" as const,
    visionBlock: false,
  },
  {
    number: "05",
    title: "Our Vision",
    desc: "To be the preferred diamantaire to the world by embracing the core values of:",
    image: "/diamonds/fancy-shapes.jpg",
    imageAlt: "Nayani Brothers vision",
    imageSide: "left" as const,
    visionBlock: true,
  },
];

/* ─────────────────────────────────────────────────────── */

function VisionTable() {
  return (
    <div className="mt-5 space-y-[10px]">
      {tValues.map(({ key, value }) => (
        <div key={key} className="flex items-center gap-3">
          <span
            className="text-white text-[10px] font-semibold tracking-[0.15em] uppercase shrink-0 w-[110px]"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            {key}
          </span>
          <span className="flex-1 h-px bg-white/25" />
          <span
            className="text-white/60 text-[11px] leading-snug text-right"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Content card — own component so hooks are top-level ── */
function ContentCard({
  item,
  isLeft,
  progress,
  triggerAt,
}: {
  item: (typeof items)[0];
  isLeft: boolean;
  progress: MotionValue<number>;
  triggerAt: number;
}) {
  const fadeStart = triggerAt;
  const fadeEnd = triggerAt + 0.07;

  const cardOpacity = useTransform(progress, [fadeStart, fadeEnd], [0, 1]);
  const cardY = useTransform(progress, [fadeStart, fadeEnd], ["22px", "0px"]);

  return (
    <motion.div
      style={{
        opacity: cardOpacity,
        y: cardY,
        width: item.visionBlock ? "clamp(320px, 46vw, 540px)" : "clamp(290px, 42vw, 490px)",
      }}
      className={`absolute bottom-0 z-20 ${isLeft ? "right-0" : "left-0"}`}
    >
      <div className="bg-[#0F172A] rounded-2xl shadow-2xl border border-white/5 p-8 xl:p-10">
        <span
          className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.28em] uppercase block mb-3"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {item.number}
        </span>
        <h3
          className="text-white text-[22px] xl:text-[26px] font-normal leading-[1.3] mb-4"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {item.title}
        </h3>
        <p
          className="text-white/65 text-[14px] xl:text-[15px] leading-relaxed"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {item.desc}
        </p>
        {item.visionBlock && <VisionTable />}
        <div className="mt-6 w-10 h-[2px] bg-[#00AEEF]" />
      </div>
    </motion.div>
  );
}

/* ── First panel card — always visible, simple inView animation ── */
function FirstContentCard({ item }: { item: (typeof items)[0] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const isLeft = item.imageSide === "left";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease, delay: 0.3 }}
      style={{
        width: item.visionBlock ? "clamp(320px, 46vw, 540px)" : "clamp(290px, 42vw, 490px)",
      }}
      className={`absolute bottom-0 z-20 ${isLeft ? "right-0" : "left-0"}`}
    >
      <div className="bg-[#0F172A] rounded-2xl shadow-2xl border border-white/5 p-8 xl:p-10">
        <span
          className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.28em] uppercase block mb-3"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {item.number}
        </span>
        <h3
          className="text-white text-[22px] xl:text-[26px] font-normal leading-[1.3] mb-4"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {item.title}
        </h3>
        <p
          className="text-white/65 text-[14px] xl:text-[15px] leading-relaxed"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {item.desc}
        </p>
        {item.visionBlock && <VisionTable />}
        <div className="mt-6 w-10 h-[2px] bg-[#00AEEF]" />
      </div>
    </motion.div>
  );
}

/* ── Panel that slides up from below (items 1-4) ── */
function SlidePanel({
  item,
  index,
  total,
  progress,
}: {
  item: (typeof items)[0];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const isLeft = item.imageSide === "left";
  const triggerAt = index / total;
  const slideWindow = 0.09;

  // Panel slides from 100% → 0%
  const panelY = useTransform(
    progress,
    [triggerAt - slideWindow, triggerAt + slideWindow],
    ["100%", "0%"]
  );

  // Subtle image scale as it settles
  const imgScale = useTransform(
    progress,
    [triggerAt - slideWindow, triggerAt + slideWindow * 2],
    [1.05, 1]
  );

  return (
    <motion.div
      className="absolute inset-0 bg-white"
      style={{ y: panelY, zIndex: index + 1 }}
    >
      <div className="w-full h-full flex items-center">
        <div className="max-w-[1280px] w-full mx-auto px-5 md:px-16">

          {/* Desktop */}
          <div
            className="hidden md:block relative"
            style={{ paddingBottom: "clamp(90px, 11vw, 120px)" }}
          >
            <div className={`overflow-hidden rounded-2xl w-[62%] ${isLeft ? "ml-0" : "ml-auto"}`}>
              <motion.img
                src={item.image}
                alt={item.imageAlt}
                className="w-full object-cover"
                style={{ aspectRatio: "16/10", scale: imgScale }}
              />
            </div>
            <ContentCard
              item={item}
              isLeft={isLeft}
              progress={progress}
              triggerAt={triggerAt}
            />
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-0">
            <div className="overflow-hidden rounded-t-2xl">
              <img
                src={item.image}
                alt={item.imageAlt}
                className="w-full object-cover"
                style={{ aspectRatio: "16/9" }}
              />
            </div>
            <div className="bg-[#0F172A] rounded-b-2xl shadow-xl p-6">
              <span
                className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.25em] uppercase block mb-3"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                {item.number}
              </span>
              <h3
                className="text-white text-[18px] font-normal leading-[1.3] mb-3"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {item.title}
              </h3>
              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-hanken), sans-serif" }}
              >
                {item.desc}
              </p>
              {item.visionBlock && <VisionTable />}
              <div className="mt-5 w-8 h-[2px] bg-[#00AEEF]" />
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

/* ── Nav dot — own component so hooks are top-level ── */
function NavDot({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const n = total;
  const start = index / n;
  const end = (index + 1) / n;
  const buf = 0.04;

  const dotOpacity = useTransform(
    progress,
    [Math.max(0, start - buf), start + buf, Math.min(1, end - buf), Math.min(1, end + buf)],
    [0.25, 1, 1, 0.25]
  );
  const dotScale = useTransform(
    progress,
    [Math.max(0, start - buf), start + buf, Math.min(1, end - buf), Math.min(1, end + buf)],
    [0.75, 1.4, 1.4, 0.75]
  );

  return (
    <motion.div
      style={{ opacity: dotOpacity, scale: dotScale }}
      className="w-[7px] h-[7px] rounded-full bg-[#0F172A]"
    />
  );
}

/* ────────────────────────────────────────────────────── */
/* ── Main export                                      ── */
/* ────────────────────────────────────────────────────── */
export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring so transitions feel silky
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.0001,
  });

  const firstItem = items[0];
  const firstIsLeft = firstItem.imageSide === "left";

  return (
    <section id="about" className="bg-white">

      {/* Section header — scrolls normally above the sticky zone */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 28 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease }}
        className="text-center pt-[80px] md:pt-[110px] pb-10 md:pb-14"
      >
        <span
          className="inline-flex items-center gap-2 text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-4"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          <Diamond size={10} />
          About Us
        </span>
        <h2
          className="text-[26px] md:text-[46px] font-semibold text-black leading-[1.2] tracking-[-0.01em] max-w-3xl mx-auto"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          A Trusted Name in Diamond Manufacturing
        </h2>
        <div className="mt-5 w-14 h-[2px] bg-[#00AEEF] mx-auto" />
      </motion.div>

      {/* ── Sticky scroll zone ── */}
      <div
        ref={sectionRef}
        style={{ height: `${items.length * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden bg-white">

          {/* Dot nav */}
          <div className="absolute right-5 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-[10px]">
            {items.map((_, i) => (
              <NavDot key={i} index={i} total={items.length} progress={progress} />
            ))}
          </div>

          {/* ── Item 0: always visible, no slide animation ── */}
          <div className="absolute inset-0 bg-white" style={{ zIndex: 1 }}>
            <div className="w-full h-full flex items-center">
              <div className="max-w-[1280px] w-full mx-auto px-5 md:px-16">

                {/* Desktop */}
                <div
                  className="hidden md:block relative"
                  style={{ paddingBottom: "clamp(90px, 11vw, 120px)" }}
                >
                  <div
                    className={`overflow-hidden rounded-2xl w-[62%] ${firstIsLeft ? "ml-0" : "ml-auto"}`}
                  >
                    <img
                      src={firstItem.image}
                      alt={firstItem.imageAlt}
                      className="w-full object-cover"
                      style={{ aspectRatio: "16/10" }}
                    />
                  </div>
                  <FirstContentCard item={firstItem} />
                </div>

                {/* Mobile */}
                <div className="md:hidden flex flex-col gap-0">
                  <div className="overflow-hidden rounded-t-2xl">
                    <img
                      src={firstItem.image}
                      alt={firstItem.imageAlt}
                      className="w-full object-cover"
                      style={{ aspectRatio: "16/9" }}
                    />
                  </div>
                  <div className="bg-[#0F172A] rounded-b-2xl shadow-xl p-6">
                    <span
                      className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.25em] uppercase block mb-3"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {firstItem.number}
                    </span>
                    <h3
                      className="text-white text-[18px] font-normal leading-[1.3] mb-3"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {firstItem.title}
                    </h3>
                    <p
                      className="text-white/60 text-sm leading-relaxed"
                      style={{ fontFamily: "var(--font-hanken), sans-serif" }}
                    >
                      {firstItem.desc}
                    </p>
                    <div className="mt-5 w-8 h-[2px] bg-[#00AEEF]" />
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ── Items 1-4: slide up panels ── */}
          {items.slice(1).map((item, i) => (
            <SlidePanel
              key={item.number}
              item={item}
              index={i + 1}
              total={items.length}
              progress={progress}
            />
          ))}

        </div>
      </div>

    </section>
  );
}
