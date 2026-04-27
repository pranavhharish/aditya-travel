"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import BookingFlow from "./BookingFlow";

interface OpenDetail {
  source?: string;
  tripSlug?: string;
}

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<OpenDetail>({});

  useEffect(() => {
    const openHandler = (e: Event) => {
      const custom = e as CustomEvent<OpenDetail>;
      setDetail({ source: custom.detail?.source, tripSlug: custom.detail?.tripSlug });
      setOpen(true);
    };
    const closeHandler = () => setOpen(false);

    window.addEventListener("open-booking", openHandler as EventListener);
    window.addEventListener("close-booking", closeHandler);
    return () => {
      window.removeEventListener("open-booking", openHandler as EventListener);
      window.removeEventListener("close-booking", closeHandler);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center">
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 w-full h-[100dvh] sm:h-auto sm:max-h-[92dvh] sm:max-w-md sm:rounded-2xl bg-iceland-dark border border-white/10 p-6 sm:p-8 flex flex-col overflow-y-auto"
          >
            <button
              onClick={close}
              aria-label="Close booking"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              <X size={18} />
            </button>
            <div className="mb-6">
              <h1 className="font-sans font-black text-lg text-white">Hold your seat.</h1>
              <p className="font-mono text-[10px] tracking-widest text-white/30 uppercase mt-1">
                Aditya Adventures
              </p>
            </div>
            <BookingFlow source={detail.source} initialTripSlug={detail.tripSlug} onClose={close} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
