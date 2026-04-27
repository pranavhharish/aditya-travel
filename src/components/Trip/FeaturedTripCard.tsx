"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { openBooking, formatPrice, formatDateRange } from "@/lib/utils";
import tripsData from "@/data/trips.json";

export default function FeaturedTripCard() {
  const trip = tripsData.trips.find((t) => t.status === "live") || tripsData.trips[0];
  if (!trip) return null;

  const dateRange = formatDateRange(trip.dates.start, trip.dates.end);
  const month = new Date(trip.dates.start).toLocaleString("en-US", { month: "short" }).toUpperCase();

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="bg-iceland-blue/20 border border-iceland-blue/30 rounded-3xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-64 lg:h-auto lg:min-h-[400px] order-first lg:order-last">
            <Image
              src={trip.heroImage}
              alt={trip.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-iceland-dark/60 to-transparent" />
          </div>

          {/* Content */}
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
        </div>
      </motion.div>
    </section>
  );
}
