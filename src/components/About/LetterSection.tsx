"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import contentData from "@/data/content.json";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const FULL_TEXT = [
  contentData.about.bio.intro,
  contentData.about.bio.experience,
  contentData.about.bio.teaching,
].join("\n\n");

export default function LetterSection() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplayed(FULL_TEXT);
      setDone(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setDisplayed(FULL_TEXT.slice(0, i));
            if (i >= FULL_TEXT.length) {
              clearInterval(interval);
              setDone(true);
            }
          }, 1000 / 25);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  const paragraphs = displayed.split("\n\n");

  return (
    <section className="min-h-screen py-20 lg:py-0 px-4 sm:px-6 lg:px-0">
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[1.4fr_1fr] lg:min-h-screen">
        {/* Letter */}
        <div
          ref={containerRef}
          className="flex flex-col justify-center px-4 sm:px-6 lg:px-16 xl:px-20 py-16 lg:py-24"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-6"
          >
            {contentData.about.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="font-sans font-black text-white leading-[0.9] tracking-[-0.02em] mb-10"
            style={{ fontSize: "clamp(40px, 5vw, 64px)" }}
          >
            Hello,
            <br />
            traveller.
          </motion.h1>

          {/* Typewriter text */}
          <div className="max-w-lg">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="font-sans text-sm sm:text-base text-white/65 leading-relaxed mb-6 last:mb-0"
              >
                {para}
                {i === paragraphs.length - 1 && !done && (
                  <span className="animate-blink text-iceland-green ml-0.5">|</span>
                )}
              </p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={done ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans font-bold text-iceland-green italic text-xl mt-8"
          >
            — Adithya S.
          </motion.p>
        </div>

        {/* Portrait */}
        <div className="relative h-80 lg:h-full min-h-[360px] lg:min-h-screen overflow-hidden">
          <Image
            src="/images/aboutme/profile.jpg"
            alt="Adithya Subramaniam — expedition photographer"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 40vw"
            quality={85}
          />
          <div className="absolute inset-0 bg-iceland-green/15 mix-blend-color" />
          <div className="absolute inset-0 bg-gradient-to-t from-iceland-dark/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-iceland-dark/30 lg:to-transparent" />
        </div>
      </div>
    </section>
  );
}
