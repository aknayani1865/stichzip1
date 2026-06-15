"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

/* ── Single animated letter — own component so hooks are valid ── */
function Letter({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], ["28px", "0px"]);
  const filter = useTransform(progress, [start, end], ["blur(8px)", "blur(0px)"]);

  return (
    <motion.span style={{ opacity, y, filter, display: "inline-block" }}>
      {char}
    </motion.span>
  );
}

/* ── Letter-split title with staggered reveal ── */
function SplitTitle({
  text,
  progress,
  rangeStart,
  rangeEnd,
}: {
  text: string;
  progress: MotionValue<number>;
  rangeStart: number;
  rangeEnd: number;
}) {
  const chars = text.split("");
  const nonSpaceCount = chars.filter((c) => c !== " ").length;
  let idx = 0;

  return (
    <span aria-label={text}>
      {chars.map((char, i) => {
        if (char === " ") return <span key={i} style={{ display: "inline-block", width: "0.4em" }} />;
        const ci = idx++;
        const letterStart = rangeStart + (ci / nonSpaceCount) * (rangeEnd - rangeStart) * 0.65;
        const letterEnd = letterStart + (rangeEnd - rangeStart) * 0.35;
        return (
          <Letter key={i} char={char} progress={progress} start={letterStart} end={letterEnd} />
        );
      })}
    </span>
  );
}

/* ── Single full-screen showcase panel ── */
function ShowcasePanel({
  image,
  imageAlt,
  title,
  subtitle,
  overlayColor,
}: {
  image: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  overlayColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 18, restDelta: 0.0001 });

  // Parallax: image drifts slightly against scroll direction
  const imgY = useTransform(smooth, [0, 1], ["-10%", "10%"]);
  // Ken Burns: starts scaled up, settles as scroll increases
  const imgScale = useTransform(smooth, [0, 0.4, 1], [1.2, 1.05, 1.02]);
  // Opacity: reveal in, hold, then gently dim at exit
  const imgOpacity = useTransform(smooth, [0, 0.22, 0.5, 0.85, 1], [0, 0.5, 1, 1, 0.55]);

  // Overlay deepens as image fully reveals
  const overlayOpacity = useTransform(smooth, [0.18, 0.45, 0.82, 1], [0, 0.42, 0.42, 0.6]);

  // Title container
  const titleOpacity = useTransform(smooth, [0.14, 0.32, 0.82, 1], [0, 1, 1, 0]);
  const titleY = useTransform(smooth, [0.14, 0.42], ["36px", "0px"]);

  // Subtitle
  const subOpacity = useTransform(smooth, [0.28, 0.48, 0.82, 1], [0, 1, 1, 0]);
  const subY = useTransform(smooth, [0.28, 0.48], ["18px", "0px"]);

  // Decorative line grows in
  const lineScaleX = useTransform(smooth, [0.36, 0.54], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background image — parallax + Ken Burns */}
      <motion.div className="absolute inset-0 z-0 will-change-transform" style={{ y: imgY }}>
        <motion.img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
          style={{ scale: imgScale, opacity: imgOpacity }}
        />
      </motion.div>

      {/* Dark colour overlay */}
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{ backgroundColor: overlayColor, opacity: overlayOpacity }}
      />

      {/* Text content */}
      <div className="relative z-10 text-center px-6 select-none pointer-events-none">

        {/* Eyebrow subtitle */}
        <motion.p
          style={{ opacity: subOpacity, y: subY }}
          className="text-white/70 text-[10px] md:text-[11px] font-semibold tracking-[0.45em] uppercase mb-6"
        >
          {subtitle}
        </motion.p>

        {/* Main title */}
        <motion.h2
          style={{ opacity: titleOpacity, y: titleY }}
          className="text-white font-semibold leading-none tracking-[0.08em] uppercase"

        >
          <span
            style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              display: "block",
            }}
          >
            <SplitTitle
              text={title}
              progress={smooth}
              rangeStart={0.2}
              rangeEnd={0.52}
            />
          </span>
        </motion.h2>

        {/* Accent rule */}
        <div className="flex justify-center mt-7">
          <motion.div
            className="h-[1.5px] w-[60px] bg-white/55 origin-left"
            style={{ scaleX: lineScaleX }}
          />
        </div>

      </div>
    </section>
  );
}

/* ── Main export ── */
export default function DiamondShowcaseSection() {
  return (
    <>
      <ShowcasePanel
        image="/diamonds/white-diamond-showcase.jpg"
        imageAlt="White diamonds — emerald, pear, round, cushion, oval cuts"
        title="White Diamonds"
        subtitle="Natural · Certified · Precision Cut"
        overlayColor="#000000"
      />
      <ShowcasePanel
        image="/diamonds/fancy-color-showcase.jpg"
        imageAlt="Fancy colour diamonds — green, yellow, pink, orange, blue"
        title="Fancy Color"
        subtitle="Rare · Vibrant · Exceptional"
        overlayColor="#0a0514"
      />
    </>
  );
}
