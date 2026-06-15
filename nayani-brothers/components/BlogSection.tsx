"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const articles = [
  {
    category: "CRAFTSMANSHIP",
    year: "2025",
    title: "The Art of the Triple Excellent Cut: Why Symmetry Matters",
    excerpt:
      "Understanding the technical brilliance behind our most sought-after certified diamonds and the precision required to achieve the highest GIA grades.",
    image: "/diamonds/examination.png",
  },
  {
    category: "TECHNOLOGY",
    year: "2025",
    title: "Precision Gemology: How Advanced Tech Shapes the Future",
    excerpt:
      "A deep dive into our manufacturing units in Surat and how we utilize laser-mapping to maximize fire and minimize inclusions.",
    image: "/diamonds/inspecting.png",
  },
];

function ArticleRow({ article, index }: { article: (typeof articles)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.article
      ref={ref}
      className="flex flex-col md:flex-row gap-6 md:gap-10 items-start md:items-center border-b border-black/10 pb-10 md:pb-12 group cursor-pointer overflow-hidden"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay: index * 0.2, ease }}
        className="absolute left-0 h-px bg-[#00AEEF]/20 origin-left hidden md:block"
        style={{ width: "100%" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.85, delay: index * 0.2, ease }}
        className="w-full md:w-1/3 aspect-video overflow-hidden shrink-0"
      >
        <motion.img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.7, ease }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: index * 0.2 + 0.15, ease }}
        className="w-full md:w-2/3"
      >
        <span
          className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.15em] uppercase mb-3 block"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {article.category} • {article.year}
        </span>
        <h3
          className="text-black text-[22px] md:text-[28px] font-normal leading-[1.4] mb-3 group-hover:text-[#00AEEF] transition-colors duration-300"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          {article.title}
        </h3>
        <p
          className="text-black/55 text-sm md:text-base mb-5 max-w-2xl group-hover:text-black/70 transition-colors duration-300 leading-relaxed"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          {article.excerpt}
        </p>
        <a
          href="#"
          className="relative inline-block text-[11px] font-semibold tracking-[0.15em] uppercase text-black group-hover:text-[#00AEEF] transition-colors"
          style={{ fontFamily: "var(--font-hanken), sans-serif" }}
        >
          Read Article
          <span className="absolute bottom-0 left-0 w-0 h-px bg-[#00AEEF] transition-all duration-300 group-hover:w-full" />
        </a>
      </motion.div>
    </motion.article>
  );
}

export default function BlogSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="blog" className="py-[80px] md:py-[120px] bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease }}
          className="text-center mb-12 md:mb-20"
        >
          <span
            className="block text-[#00AEEF] text-[11px] font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "var(--font-hanken), sans-serif" }}
          >
            Insights
          </span>
          <h2
            className="text-[28px] md:text-[48px] font-medium text-black leading-[1.2] mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Latest from the House
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="w-20 h-px bg-[#00AEEF] mx-auto origin-center"
          />
        </motion.div>

        <div className="space-y-10 md:space-y-12 relative">
          {articles.map((article, i) => (
            <ArticleRow key={article.title} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
