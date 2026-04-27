"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface InclusionsExclusionsProps {
  includes: string[];
  excludes: string[];
}

export default function InclusionsExclusions({ includes, excludes }: InclusionsExclusionsProps) {
  return (
    <section className="py-16 lg:py-20 border-t border-white/10 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-3">The details</p>
        <h2
          className="font-sans font-black text-white tracking-[-0.02em]"
          style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          WHAT&apos;S INCLUDED
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        {/* Included */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-iceland-green mb-5">
            Included ✓
          </p>
          <ul className="flex flex-col gap-3">
            {includes.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 w-5 h-5 rounded-full bg-iceland-green/15 border border-iceland-green/30 flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-iceland-green" />
                </div>
                <span className="font-sans text-sm text-white/70 leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Excluded */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/30 mb-5">
            Not included ✗
          </p>
          <ul className="flex flex-col gap-3">
            {excludes.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 w-5 h-5 rounded-full bg-white/5 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <X size={11} className="text-white/30" />
                </div>
                <span className="font-sans text-sm text-white/40 leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
