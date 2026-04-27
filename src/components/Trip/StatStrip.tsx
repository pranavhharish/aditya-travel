"use client";

import { motion } from "framer-motion";

interface Stat {
  value: string;
  label: string;
  accent?: boolean;
}

interface StatStripProps {
  stats: Stat[];
}

export default function StatStrip({ stats }: StatStripProps) {
  return (
    <div className="sticky top-20 lg:top-24 z-40 bg-iceland-dark/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="px-5 py-4 flex flex-col"
            >
              <span
                className="font-sans font-black text-xl sm:text-2xl leading-tight"
                style={{ color: stat.accent ? "#00D4AA" : "#F8FAFC" }}
              >
                {stat.value}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/40 mt-0.5">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
