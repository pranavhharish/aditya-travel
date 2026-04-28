"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { openBooking } from "@/lib/utils";
import contentData from "@/data/content.json";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SLIDE_INTERVAL = 5000;

export default function HeroCinematic() {
  const reduced = useReducedMotion();
  const hero = contentData.home.hero;
  const slides = contentData.home.hero_slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number) => {
    setActiveIndex(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [slides.length]);

  const padded = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative w-full min-h-screen flex items-end overflow-hidden bg-iceland-dark -mt-20 lg:-mt-24">
      {/* Slideshow backgrounds */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeIndex}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Image
            src={slides[activeIndex].src}
            alt={slides[activeIndex].alt}
            fill
            priority={activeIndex === 0}
            className="object-cover scale-105"
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 bg-iceland-dark/30" />
        </motion.div>
      </AnimatePresence>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-30">
        <motion.div
          key={activeIndex}
          className="h-full bg-iceland-green"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
        />
      </div>

      {/* Slide counter — right side */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden md:flex flex-col items-center gap-2 z-20">
        <span className="text-iceland-green font-bold text-xl tabular-nums">{padded(activeIndex + 1)}</span>
        <div className="w-px h-12 bg-white/20" />
        <span className="text-white/40 text-sm tabular-nums">{padded(slides.length)}</span>
      </div>

      {/* Dot navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-iceland-green"
            style={{
              backgroundColor: i === activeIndex ? "#00D4AA" : "rgba(255,255,255,0.35)",
              transform: i === activeIndex ? "scale(1.35)" : "scale(1)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <div className="max-w-2xl">
          {/* Static eyebrow */}
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-iceland-green mb-4">
            {padded(activeIndex + 1)} / {padded(slides.length)}
          </p>

          {/* Per-slide title — animates on change */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${activeIndex}`}
              initial={reduced ? {} : { opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduced ? {} : { opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              className="font-sans font-black text-white leading-[0.88] tracking-[-0.02em] mb-4"
              style={{ fontSize: "clamp(52px, 10vw, 120px)" }}
            >
              {slides[activeIndex].title}
            </motion.h1>
          </AnimatePresence>

          {/* Per-slide description — animates on change */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${activeIndex}`}
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
              className="font-sans text-white/70 mb-8 leading-relaxed"
              style={{ fontSize: "clamp(14px, 1.4vw, 18px)" }}
            >
              {slides[activeIndex].description}
            </motion.p>
          </AnimatePresence>

          {/* Static CTAs */}
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => openBooking(undefined, "hero")}
              className="px-6 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm tracking-wide hover:bg-iceland-green/90 transition-all duration-200 hover:scale-105"
            >
              {hero.cta_primary.text} →
            </button>
            <a
              href={hero.cta_secondary.link}
              className="px-6 py-3 rounded-full border border-white/30 text-white font-sans font-medium text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-200"
            >
              {hero.cta_secondary.text} ▷
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2 z-20"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/40 rotate-90 origin-center mb-2">
          scroll
        </p>
        <div className="w-px h-12 bg-gradient-to-b from-white/0 via-white/30 to-white/0 animate-float" />
      </motion.div>
    </section>
  );
}
