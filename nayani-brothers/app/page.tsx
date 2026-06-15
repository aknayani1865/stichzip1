"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ProductsSection from "@/components/ProductsSection";
import DiamondShowcaseSection from "@/components/DiamondShowcaseSection";
import DiamondInsightsSection from "@/components/DiamondInsightsSection";
import ContactCallout from "@/components/ContactCallout";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isVisible={loading} />

      <AnimatePresence>
        {!loading && (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="bg-white text-black"
          >
            <Header />
            <HeroSection />
            <WhyChooseSection />
            <ProductsSection />
            <DiamondShowcaseSection />
            <DiamondInsightsSection />
            <ContactCallout />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
