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

  return (
    <>
      {/* Pinterest masonry grid */}
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-8 sm:py-12">
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4">
          {photos.map((photo, i) => (
            <motion.button
              key={i}
              onClick={() => openAt(i)}
              whileHover={{ scale: 1.02 }}
              className="relative w-full rounded-xl overflow-hidden focus:outline-none mb-3 sm:mb-4 break-inside-avoid"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="block w-full h-auto hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-200" />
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
