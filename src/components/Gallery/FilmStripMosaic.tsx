"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface GalleryPhoto {
  src: string;
  alt: string;
  location?: string;
}

interface FilmStripMosaicProps {
  photos: GalleryPhoto[];
}

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const reduced = useReducedMotion();
  const photo = photos[index];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? {} : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all z-10"
        aria-label="Close lightbox"
      >
        <X size={18} />
      </button>

      {/* Counter */}
      <p className="absolute top-5 left-5 font-mono text-xs text-white/40 z-10">
        {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
      </p>

      {/* Main image */}
      <div className="relative w-full max-w-4xl max-h-[80vh] aspect-video mx-auto px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={reduced ? {} : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? {} : { opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 896px"
              quality={90}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* EXIF strip */}
      <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4">
        <Camera size={14} className="text-white/30" />
        <p className="font-mono text-xs text-white/50">{photo.location || photo.alt}</p>
        <span className="text-white/20">·</span>
        <p className="font-mono text-xs text-iceland-green">
          {String(index + 1).padStart(3, "0")}.JPG
        </p>
      </div>

      {/* Navigation */}
      <button
        onClick={onPrev}
        aria-label="Previous photo"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={onNext}
        aria-label="Next photo"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
      >
        <ChevronRight size={20} />
      </button>
    </motion.div>
  );
}

export default function FilmStripMosaic({ photos }: FilmStripMosaicProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openAt = useCallback((i: number) => {
    setLightboxIndex(i);
    history.pushState(null, "", `?p=${i}`);
  }, []);

  const close = useCallback(() => {
    setLightboxIndex(null);
    history.pushState(null, "", location.pathname);
  }, []);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length));
  }, [photos.length]);

  // Read ?p= from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("p");
    if (p !== null) {
      const idx = parseInt(p);
      if (!isNaN(idx) && idx >= 0 && idx < photos.length) {
        setLightboxIndex(idx);
      }
    }
  }, [photos.length]);

  const stripPhotos = photos;
  const heroPhoto = photos[0];
  const grid1 = photos.slice(1, 3);
  const grid2 = photos.slice(3, 5);

  return (
    <>
      {/* Film strip */}
      <div className="border-b border-white/10 bg-iceland-dark">
        <div className="relative overflow-hidden">
          {/* Top sprockets */}
          <div className="flex items-center py-1.5 px-2 border-b border-dashed border-white/15">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="sprocket mx-2 opacity-40" />
            ))}
          </div>

          {/* Photos */}
          <div className="flex gap-px bg-white/5 overflow-x-auto scrollbar-hide">
            {stripPhotos.map((photo, i) => (
              <motion.button
                key={i}
                onClick={() => openAt(i)}
                whileHover={{ scale: 1.03 }}
                className="relative flex-shrink-0 w-28 sm:w-36 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-iceland-green"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="block w-full h-auto object-contain"
                  loading="lazy"
                />
                {i === 3 && (
                  <div className="absolute inset-0 bg-iceland-green/25 mix-blend-color" />
                )}
                <div className="absolute inset-0 bg-iceland-dark/20 hover:bg-transparent transition-all duration-200" />
              </motion.button>
            ))}
          </div>

          {/* Bottom sprockets */}
          <div className="flex items-center py-1.5 px-2 border-t border-dashed border-white/15">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="sprocket mx-2 opacity-40" />
            ))}
          </div>
        </div>
      </div>

      {/* Mosaic grid */}
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 sm:py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4">
          {/* Hero - spans 2 cols and 2 rows */}
          <motion.button
            onClick={() => openAt(0)}
            whileHover={{ scale: 1.01 }}
            className="relative w-full rounded-2xl overflow-hidden focus:outline-none mb-3 sm:mb-4 break-inside-avoid"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              className="block w-full h-auto hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-iceland-green/10 mix-blend-color opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          {/* Right column photos */}
          {[...grid1, ...grid2].map((photo, i) => (
            <motion.button
              key={i}
              onClick={() => openAt(i + 1)}
              whileHover={{ scale: 1.02 }}
              className="relative w-full rounded-xl overflow-hidden focus:outline-none mb-3 sm:mb-4 break-inside-avoid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="block w-full h-auto hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {i === 1 && (
                <div className="absolute inset-0 bg-iceland-green/20 mix-blend-color" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Remaining photos */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 mt-0 sm:mt-0">
          {photos.slice(5).map((photo, i) => (
            <motion.button
              key={i}
              onClick={() => openAt(i + 5)}
              whileHover={{ scale: 1.02 }}
              className="relative w-full rounded-xl overflow-hidden focus:outline-none mb-3 sm:mb-4 break-inside-avoid"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="block w-full h-auto hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            index={lightboxIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </>
  );
}
