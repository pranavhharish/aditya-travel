"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { openBooking, formatPrice, formatDateRange } from "@/lib/utils";

interface Trip {
  id: number;
  slug: string;
  status: string;
  title: string;
  dates: { start: string; end: string };
  duration: string;
  price: number;
  currency: string;
  heroImage: string;
  contact: { whatsappMessage: string };
}

interface TripStripProps {
  trip: Trip;
  index: number;
}

export default function TripStrip({ trip, index }: TripStripProps) {
  const [hovered, setHovered] = useState(false);
  const isLive = trip.status === "live";
  const dateRange = formatDateRange(trip.dates.start, trip.dates.end);
  const priceDisplay = formatPrice(trip.price, trip.currency);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative border-b border-white/10 last:border-b-0"
    >
      {/* ── Desktop strip ─────────────────────────────── */}
      <motion.div
        layout
        animate={{ height: isLive && hovered ? 240 : isLive ? 180 : 110 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="hidden md:grid overflow-hidden"
        style={{ gridTemplateColumns: "1fr 2fr 1fr" }}
      >
        {/* Left: trip info */}
        <div className="flex flex-col justify-center px-8 py-5 gap-1.5">
          <p
            className={`font-mono text-[10px] tracking-[0.16em] uppercase flex items-center gap-1.5 ${
              isLive ? "text-iceland-green" : "text-white/30"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-iceland-green animate-pulse" : "bg-white/30"}`}
            />
            {isLive ? "BOOKING OPEN" : "COMING SOON"}
          </p>
          <h3
            className="font-sans font-black text-white leading-tight tracking-[-0.01em]"
            style={{ fontSize: isLive ? "clamp(20px, 2.5vw, 30px)" : "clamp(16px, 2vw, 22px)" }}
          >
            {trip.title}
          </h3>
          <p className="font-mono text-xs text-white/40">
            {dateRange} · {trip.duration}
          </p>
        </div>

        {/* Center: image */}
        <div className="relative overflow-hidden">
          <Image
            src={trip.heroImage}
            alt={trip.title}
            fill
            className={`object-cover transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"}`}
            sizes="50vw"
          />
          {isLive && (
            <div className="absolute inset-0 bg-gradient-to-r from-iceland-dark/40 via-transparent to-iceland-dark/40" />
          )}
          {!isLive && (
            <div className="absolute inset-0 bg-iceland-dark/60 backdrop-grayscale" />
          )}
        </div>

        {/* Right: price + CTA */}
        <div className="flex flex-col justify-center items-end px-8 py-5 gap-3">
          <p
            className="font-sans font-black"
            style={{
              fontSize: "clamp(18px, 2.5vw, 26px)",
              color: isLive ? "#00D4AA" : "rgba(255,255,255,0.3)",
            }}
          >
            {priceDisplay}
          </p>
          {isLive ? (
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => openBooking(trip.slug, "adventures-strip")}
                className="px-5 py-2.5 rounded-full bg-iceland-green text-iceland-dark font-sans font-bold text-sm hover:bg-iceland-green/90 transition-all duration-200 hover:scale-105"
              >
                book →
              </button>
              <Link
                href={`/adventures/${trip.slug}`}
                className="px-5 py-2.5 rounded-full border border-iceland-green/40 text-iceland-green font-sans font-medium text-sm hover:bg-iceland-green/10 hover:border-iceland-green/70 transition-all duration-200 text-center"
              >
                view itinerary
              </Link>
            </div>
          ) : (
            <a
              href={`https://wa.me/917373076000?text=${encodeURIComponent(trip.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-white/20 text-white/60 font-sans font-medium text-sm hover:text-white hover:border-white/40 transition-all duration-200"
            >
              notify me
            </a>
          )}
        </div>
      </motion.div>

      {/* ── Mobile card ───────────────────────────────── */}
      <div className="md:hidden overflow-hidden">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={trip.heroImage}
            alt={trip.title}
            fill
            className={`object-cover ${!isLive ? "opacity-40 grayscale" : ""}`}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-iceland-dark/70 to-transparent" />
          <span
            className={`absolute top-3 left-4 font-mono text-[10px] tracking-[0.16em] uppercase flex items-center gap-1.5 ${
              isLive ? "text-iceland-green" : "text-white/40"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-iceland-green animate-pulse" : "bg-white/40"}`}
            />
            {isLive ? "BOOKING OPEN" : "COMING SOON"}
          </span>
        </div>

        {/* Content */}
        <div className="px-5 py-4 flex items-start justify-between gap-4">
          {/* Left: title + dates */}
          <div className="flex-1 min-w-0">
            <h3 className="font-sans font-black text-white text-lg leading-tight tracking-tight mb-1">
              {trip.title}
            </h3>
            <p className="font-mono text-[11px] text-white/40 tracking-wide">
              {dateRange} · {trip.duration}
            </p>
          </div>

          {/* Right: price + buttons */}
          <div className="flex-none flex flex-col items-end gap-2">
            <span
              className="font-sans font-black text-xl"
              style={{ color: isLive ? "#00D4AA" : "rgba(255,255,255,0.3)" }}
            >
              {priceDisplay}
            </span>
            {isLive ? (
              <>
                <button
                  onClick={() => openBooking(trip.slug, "adventures-strip-mobile")}
                  className="px-5 py-2 rounded-full bg-iceland-green text-iceland-dark font-sans font-bold text-sm hover:bg-iceland-green/90 transition-colors"
                >
                  book →
                </button>
                <Link
                  href={`/adventures/${trip.slug}`}
                  className="px-5 py-2 rounded-full border border-iceland-green/40 text-iceland-green font-sans font-medium text-sm hover:bg-iceland-green/10 transition-all text-center"
                >
                  view itinerary
                </Link>
              </>
            ) : (
              <a
                href={`https://wa.me/917373076000?text=${encodeURIComponent(trip.contact.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full border border-white/20 text-white/60 font-sans font-medium text-sm hover:text-white hover:border-white/40 transition-all"
              >
                notify me
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
