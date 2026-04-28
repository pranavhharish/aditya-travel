"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Highlight {
  title: string;
  description: string;
  image?: string;
}

export default function TripHighlights({ highlights }: { highlights: Highlight[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <section className="py-16 lg:py-20 border-t border-white/10">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-8 flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-2">
            TRIP
          </p>
          <h2
            className="font-sans font-black text-white tracking-[-0.02em]"
            style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
          >
            HIGHLIGHTS
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2.5 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2.5 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-5 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-12">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="flex-shrink-0 w-64 sm:w-72 rounded-2xl overflow-hidden border border-white/10 bg-white/5"
          >
            {h.image && (
              <div className="relative h-44">
                <Image
                  src={h.image}
                  alt={h.title}
                  fill
                  className="object-cover"
                  sizes="288px"
                />
              </div>
            )}
            <div className="p-5">
              <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-iceland-green mb-2">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-sans font-black text-white text-sm leading-tight mb-2">{h.title}</h3>
              <p className="font-sans text-xs text-white/50 leading-relaxed line-clamp-3">
                {h.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
