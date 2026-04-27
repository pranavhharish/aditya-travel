"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { openBooking } from "@/lib/utils";
import contentData from "@/data/content.json";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function HeroCinematic() {
  const reduced = useReducedMotion();
  const hero = contentData.home.hero;
  const heroImg = contentData.home.hero_slides[0].src;

  return (
    <section className="relative w-full min-h-screen flex items-end overflow-hidden bg-iceland-dark">
      {/* Background image (poster until video is available) */}
      <div className="absolute inset-0">
        <Image
          src={heroImg}
          alt="Iceland Aurora"
          fill
          priority
          className="object-cover scale-105"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-iceland-dark/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-iceland-green mb-4"
          >
            01 / 06
          </motion.p>

          <motion.h1
            initial={reduced ? {} : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="font-sans font-black text-white leading-[0.88] tracking-[-0.02em] mb-4"
            style={{ fontSize: "clamp(52px, 10vw, 120px)" }}
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={reduced ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="font-sans font-medium text-iceland-green mb-8"
            style={{ fontSize: "clamp(16px, 2.5vw, 26px)" }}
          >
            {hero.subtitle.toLowerCase()} — 11 days
          </motion.p>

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
              book the expedition →
            </button>
            <a
              href="/adventures/iceland-aurora-2025"
              className="px-6 py-3 rounded-full border border-white/30 text-white font-sans font-medium text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-200"
            >
              view itinerary ▷
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2"
      >
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/40 rotate-90 origin-center mb-2">
          scroll
        </p>
        <div className="w-px h-12 bg-gradient-to-b from-white/0 via-white/30 to-white/0 animate-float" />
      </motion.div>
    </section>
  );
}
