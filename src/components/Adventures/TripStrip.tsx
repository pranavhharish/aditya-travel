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

  const notifyUrl = `https://wa.me/${trip.contact.whatsappMessage.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(trip.contact.whatsappMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative border-b border-white/10 last:border-b-0 overflow-hidden"
    >
      <motion.div
        layout
        animate={{ height: isLive && hovered ? 240 : isLive ? 180 : 110 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] items-stretch"
      >
        {/* Left: trip info */}
        <div className="flex flex-col justify-center px-6 py-5 md:py-0 order-2 md:order-1 border-t md:border-t-0 border-white/10 md:border-none">
          <p
            className={`font-mono text-[10px] tracking-[0.16em] uppercase mb-2 flex items-center gap-1.5 ${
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
          <p className="font-mono text-xs text-white/40 mt-1.5">
            {dateRange} · {trip.duration}
          </p>
        </div>

        {/* Center: image */}
        <div className="relative overflow-hidden order-1 md:order-2">
          <Image
            src={trip.heroImage}
            alt={trip.title}
            fill
            className={`object-cover transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"}`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {isLive && (
            <div className="absolute inset-0 bg-gradient-to-r from-iceland-dark/40 via-transparent to-iceland-dark/40" />
          )}
          {!isLive && (
            <div className="absolute inset-0 bg-iceland-dark/60 backdrop-grayscale" />
          )}
        </div>

        {/* Right: price + CTA */}
        <div className="flex flex-col justify-center items-end px-6 py-5 md:py-0 order-3">
          <p
            className="font-sans font-black mb-3"
            style={{
              fontSize: "clamp(18px, 2.5vw, 26px)",
              color: isLive ? "#00D4AA" : "rgba(255,255,255,0.3)",
            }}
          >
            {priceDisplay}
          </p>
          {isLive ? (
            <button
              onClick={() => openBooking(trip.slug, "adventures-strip")}
              className="px-5 py-2.5 rounded-full bg-iceland-green text-iceland-dark font-sans font-bold text-sm hover:bg-iceland-green/90 transition-all duration-200 hover:scale-105"
            >
              book →
            </button>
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
    </motion.div>
  );
}
