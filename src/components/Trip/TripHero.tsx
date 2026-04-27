"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { openBooking, formatPrice, formatDateRange } from "@/lib/utils";

interface TripHeroProps {
  title: string;
  heroImage: string;
  dates: { start: string; end: string };
  duration: string;
  price: number;
  currency: string;
  slug: string;
}

export default function TripHero({ title, heroImage, dates, duration, price, currency, slug }: TripHeroProps) {
  const dateRange = formatDateRange(dates.start, dates.end);

  return (
    <section className="relative w-full min-h-[70vh] flex items-end overflow-hidden">
      <Image
        src={heroImage}
        alt={title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
        quality={90}
      />
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 bg-iceland-dark/20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-3">
            Epic Pictures Guaranteed
          </p>
          <h1
            className="font-sans font-black text-white leading-[0.9] tracking-[-0.02em] mb-5"
            style={{ fontSize: "clamp(40px, 7vw, 96px)" }}
          >
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-mono text-sm text-white/60">{dateRange} · {duration}</p>
            <span className="text-white/20">·</span>
            <p className="font-sans font-bold text-iceland-green text-lg">{formatPrice(price, currency)}</p>
            <button
              onClick={() => openBooking(slug, "trip-hero")}
              className="ml-auto px-6 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm hover:bg-iceland-green/90 transition-all duration-200"
            >
              hold my seat →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
