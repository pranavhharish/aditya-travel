"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import contentData from "@/data/content.json";

const images = [
  { src: "https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=1200&auto=format&fit=crop", alt: "Behind camera in Iceland" },
  { src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop", alt: "Aurora panorama", accent: true },
];

export default function IcelandCaptured() {
  const about = contentData.home.about;

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 mb-5">
            02 / 06
          </p>
          <h2
            className="font-sans font-black text-white leading-[0.92] tracking-[-0.02em] mb-5"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            {about.headline}
          </h2>
          <p className="font-sans text-sm text-iceland-green mb-8 font-medium">
            {about.helper}
          </p>
          <p className="text-white/55 font-sans text-sm sm:text-base leading-relaxed max-w-md">
            {about.bio}
          </p>
        </motion.div>

        {/* Diptych */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className={`relative overflow-hidden rounded-2xl ${i === 0 ? "aspect-[3/4]" : "aspect-[3/4] mt-8"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {img.accent && (
                <div className="absolute inset-0 bg-iceland-green/20 mix-blend-color" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
