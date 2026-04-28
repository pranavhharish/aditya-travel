"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { openBooking, formatPrice, formatDateRange } from "@/lib/utils";
import tripsData from "@/data/trips.json";

const AUTOPLAY_MS = 5000;

export default function FeaturedTripCard() {
  const trips = tripsData.trips.filter((t) => t.status === "live");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex(next);
    },
    [index]
  );

  const prev = () => go((index - 1 + trips.length) % trips.length);
  const next = useCallback(() => go((index + 1) % trips.length), [go, index, trips.length]);

  useEffect(() => {
    if (trips.length <= 1) return;
    const id = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, next, trips.length]);

  if (!trips.length) return null;

  const trip = trips[index];
  const dateRange = formatDateRange(trip.dates.start, trip.dates.end);
  const month = new Date(trip.dates.start)
    .toLocaleString("en-US", { month: "short" })
    .toUpperCase();

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* header */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40">
            Active Expeditions · {trips.length} trip{trips.length > 1 ? "s" : ""}
          </p>

          {trips.length > 1 && (
            <div className="flex items-center gap-3">
              {/* dot indicators */}
              <div className="flex gap-1.5">
                {trips.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index
                        ? "w-5 bg-iceland-green"
                        : "w-1.5 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={`Go to trip ${i + 1}`}
                  />
                ))}
              </div>

              {/* arrows */}
              <div className="flex gap-1">
                <button
                  onClick={prev}
                  className="w-8 h-8 rounded-full border border-white/20 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center text-xs"
                  aria-label="Previous trip"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  className="w-8 h-8 rounded-full border border-white/20 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center text-xs"
                  aria-label="Next trip"
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* card */}
        <div className="bg-iceland-blue/20 border border-iceland-blue/30 rounded-3xl overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={trip.slug}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.32, 0, 0.67, 0] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-0"
            >
              {/* image */}
              <div className="relative h-64 lg:h-auto lg:min-h-[400px] order-first lg:order-last">
                <Image
                  src={trip.heroImage}
                  alt={trip.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-iceland-dark/60 to-transparent" />

                {/* trip counter badge */}
                {trips.length > 1 && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 font-mono text-[10px] text-white/60 tracking-widest">
                    {index + 1} / {trips.length}
                  </div>
                )}
              </div>

              {/* content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-iceland-green animate-pulse" />
                  UPCOMING · {month} {dateRange}
                </p>

                <h2
                  className="font-sans font-black text-white leading-tight tracking-[-0.02em] mb-6"
                  style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
                >
                  {trip.title}
                </h2>

                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    { label: "duration", value: "11 days" },
                    { label: "group", value: `${trip.groupSize} ppl` },
                    { label: "from", value: formatPrice(trip.price), accent: true },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className={`px-4 py-2 rounded-full border font-sans text-sm font-semibold ${
                        stat.accent
                          ? "border-iceland-green/40 bg-iceland-green/10 text-iceland-green"
                          : "border-white/20 bg-white/5 text-white"
                      }`}
                    >
                      {stat.value}
                    </div>
                  ))}
                </div>

                <p className="text-white/60 font-sans text-sm leading-relaxed mb-8 max-w-sm">
                  {trip.shortDesc}
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => openBooking(trip.slug, "featured-card")}
                    className="px-6 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm tracking-wide hover:bg-iceland-green/90 transition-all duration-200"
                  >
                    hold my seat →
                  </button>
                  <Link
                    href={`/adventures/${trip.slug}`}
                    className="px-6 py-3 rounded-full border border-white/20 text-white font-sans font-medium text-sm hover:bg-white/10 transition-all duration-200"
                  >
                    view itinerary
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
