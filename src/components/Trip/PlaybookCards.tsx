"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface Day {
  day: number;
  date: string;
  title: string;
  activities: string;
}

interface PlaybookCardsProps {
  itinerary: Day[];
}

function PlaybookCard({ day, index }: { day: Day; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const rotation = (index % 3 - 1) * 1.5;
  const isAccent = index === 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="perspective-1000 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
      style={{ height: 160 }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: [0.68, -0.55, 0.265, 1.55] }}
        className="relative w-full h-full preserve-3d"
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-xl border backface-hidden flex flex-col p-4 ${
            isAccent
              ? "border-iceland-green/40 bg-iceland-green/10"
              : "border-white/15 bg-white/5"
          }`}
          style={{ transform: "rotateY(0deg)" }}
        >
          {/* Tape */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 rounded-sm opacity-70"
            style={{
              background: "rgba(0, 212, 170, 0.5)",
              border: "1px dashed rgba(0, 212, 170, 0.6)",
              transform: "translateX(-50%) rotate(-2deg)",
            }}
          />

          <p
            className="font-mono text-[9px] tracking-[0.18em] uppercase mb-2"
            style={{ color: isAccent ? "#00D4AA" : "rgba(255,255,255,0.35)" }}
          >
            DAY {String(day.day).padStart(2, "0")}
          </p>
          <h3
            className="font-sans font-black text-white text-sm leading-tight flex-1"
          >
            {day.title.toUpperCase()}
          </h3>
          <p className="font-mono text-[9px] text-white/40 mt-2 line-clamp-2 leading-relaxed">
            {day.date}
          </p>
          <motion.div
            className="absolute bottom-2 right-2 text-white/20"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <RotateCcw size={10} />
          </motion.div>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 rounded-xl border backface-hidden flex flex-col p-4 overflow-hidden ${
            isAccent
              ? "border-iceland-green/40 bg-iceland-green/15"
              : "border-white/15 bg-white/8"
          }`}
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-iceland-green mb-2">
            Activities
          </p>
          <p className="font-sans text-xs text-white/70 leading-relaxed">
            {day.activities}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PlaybookCards({ itinerary }: PlaybookCardsProps) {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="mb-10">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-3">Day-by-day</p>
        <h2
          className="font-sans font-black text-white tracking-[-0.02em]"
          style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          ITINERARY
        </h2>
        <p className="text-white/40 font-sans text-sm mt-2">Click any card to flip for details ↺</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
        {itinerary.map((day, i) => (
          <PlaybookCard key={day.day} day={day} index={i} />
        ))}
      </div>
    </section>
  );
}
