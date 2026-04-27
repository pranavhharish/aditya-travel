"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQSection({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 lg:py-20 border-t border-white/10 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-3">Common questions</p>
        <h2
          className="font-sans font-black text-white tracking-[-0.02em]"
          style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
        >
          FAQ
        </h2>
      </motion.div>

      <div className="flex flex-col divide-y divide-white/10 max-w-3xl">
        {faqs.map((faq, i) => (
          <motion.div
            key={faq.question}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-start justify-between gap-4 py-5 text-left focus:outline-none group"
            >
              <span className="font-sans font-semibold text-white/80 group-hover:text-white text-sm sm:text-base leading-relaxed transition-colors">
                {faq.question}
              </span>
              <div className="flex-shrink-0 w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:border-iceland-green group-hover:text-iceland-green transition-all duration-200 mt-0.5">
                {open === i ? <Minus size={14} /> : <Plus size={14} />}
              </div>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="font-sans text-sm text-white/55 leading-relaxed pb-5 max-w-2xl">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
