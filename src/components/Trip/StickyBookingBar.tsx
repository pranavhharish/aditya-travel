"use client";

import { motion } from "framer-motion";
import { openBooking, formatPrice } from "@/lib/utils";

interface StickyBookingBarProps {
  title: string;
  price: number;
  currency: string;
  slug: string;
}

export default function StickyBookingBar({ title, price, currency, slug }: StickyBookingBarProps) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-iceland-dark/95 backdrop-blur-md border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-3 flex items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="font-sans font-black text-white text-sm">{title}</p>
          <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase">Photography Expedition</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] tracking-wider uppercase text-white/40">from</span>
          <span className="font-sans font-black text-iceland-green text-lg sm:text-xl">
            {formatPrice(price, currency)}
          </span>
        </div>

        <button
          onClick={() => openBooking(slug, "sticky-bar")}
          className="px-5 sm:px-8 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm hover:bg-iceland-green/90 transition-all duration-200 hover:scale-105 whitespace-nowrap"
        >
          hold my seat →
        </button>
      </div>
    </motion.div>
  );
}
