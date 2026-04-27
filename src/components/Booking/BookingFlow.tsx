"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";
import contentData from "@/data/content.json";
import tripsData from "@/data/trips.json";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// zod isn't set up with resolvers yet - let me do manual validation
const schema = z.object({
  trip: z.string().min(1, "Please select a trip"),
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const STEPS = contentData.booking.flow.steps;
const LIVE_TRIPS = tripsData.trips.filter((t) => t.status === "live");

interface BookingFlowProps {
  source?: string;
  initialTripSlug?: string;
  onClose: () => void;
}

export default function BookingFlow({ source, initialTripSlug, onClose }: BookingFlowProps) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    watch,
    setValue,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<FormData>({
    defaultValues: {
      trip: initialTripSlug || LIVE_TRIPS[0]?.slug || "",
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  // Persist draft to sessionStorage
  const values = watch();
  useEffect(() => {
    sessionStorage.setItem("booking-draft", JSON.stringify(values));
  }, [values]);

  useEffect(() => {
    const draft = sessionStorage.getItem("booking-draft");
    if (draft) {
      const saved = JSON.parse(draft) as Partial<FormData>;
      Object.entries(saved).forEach(([k, v]) => setValue(k as keyof FormData, v as string));
    }
  }, []);

  const fieldForStep = (s: number): keyof FormData | null => {
    const map: Record<number, keyof FormData> = { 0: "trip", 1: "name", 2: "email", 3: "phone" };
    return map[s] ?? null;
  };

  const advance = useCallback(async () => {
    const field = fieldForStep(step);
    if (field) {
      const valid = await trigger(field);
      if (!valid) return;
    }
    if (step < STEPS.length - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      await submit();
    }
  }, [step]);

  const back = () => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      const data = getValues();
      const trip = tripsData.trips.find((t) => t.slug === data.trip);
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, tripTitle: trip?.title, source }),
      });
      sessionStorage.removeItem("booking-draft");
      onClose();
      router.push("/thank-you");
    } catch {
      setSubmitting(false);
    }
  };

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") advance();
      if (e.key === "Backspace" && step > 0 && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) back();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance, step]);

  const current = STEPS[step];
  const variants = reduced
    ? { enter: {}, center: {}, exit: {} }
    : {
        enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
      };

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar total={STEPS.length} current={step} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col gap-5 min-h-[280px]"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-iceland-green mb-2">
              STEP {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </p>
            <h2
              className="font-sans font-black text-2xl sm:text-3xl text-white leading-tight whitespace-pre-line"
              style={{ fontSize: "clamp(22px, 4vw, 32px)" }}
            >
              {current.question}
            </h2>
          </div>

          {/* Step inputs */}
          {step === 0 && (
            <div className="flex flex-col gap-3">
              {LIVE_TRIPS.map((trip) => (
                <label
                  key={trip.slug}
                  className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    watch("trip") === trip.slug
                      ? "border-iceland-green bg-iceland-green/10 text-white"
                      : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <input
                    type="radio"
                    value={trip.slug}
                    {...register("trip")}
                    className="sr-only"
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      watch("trip") === trip.slug ? "border-iceland-green" : "border-white/30"
                    }`}
                  >
                    {watch("trip") === trip.slug && (
                      <div className="w-2 h-2 rounded-full bg-iceland-green" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-sans font-semibold text-sm">{trip.title}</p>
                    <p className="font-mono text-xs text-white/50 mt-0.5">
                      {new Date(trip.dates.start).toLocaleDateString("en-US", { month: "short", day: "numeric" })} –{" "}
                      {new Date(trip.dates.end).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-1.5">
              <input
                type="text"
                placeholder="Your full name"
                autoFocus
                {...register("name")}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/15 rounded-xl text-white placeholder-white/30 font-sans text-base focus:outline-none focus:border-iceland-green transition-colors duration-200"
              />
              {errors.name && <p className="text-red-400 text-xs font-mono">{errors.name.message}</p>}
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-1.5">
              <input
                type="email"
                placeholder="your@email.com"
                autoFocus
                {...register("email")}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/15 rounded-xl text-white placeholder-white/30 font-sans text-base focus:outline-none focus:border-iceland-green transition-colors duration-200"
              />
              {errors.email && <p className="text-red-400 text-xs font-mono">{errors.email.message}</p>}
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-1.5">
              <input
                type="tel"
                placeholder="+91 00000 00000"
                autoFocus
                {...register("phone")}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/15 rounded-xl text-white placeholder-white/30 font-sans text-base focus:outline-none focus:border-iceland-green transition-colors duration-200"
              />
              {errors.phone && <p className="text-red-400 text-xs font-mono">{errors.phone.message}</p>}
            </div>
          )}

          {step === 4 && (
            <textarea
              placeholder="Optional — any questions, dietary needs, photography level…"
              autoFocus
              rows={4}
              {...register("message")}
              className="w-full px-4 py-4 bg-white/5 border-2 border-white/15 rounded-xl text-white placeholder-white/30 font-sans text-base focus:outline-none focus:border-iceland-green transition-colors duration-200 resize-none"
            />
          )}

          <p className="font-mono text-xs text-white/30">{current.helper}</p>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={back}
          disabled={step === 0}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed font-sans text-sm"
        >
          <ChevronLeft size={16} />
          {contentData.booking.flow.back_label}
        </button>

        <button
          onClick={advance}
          disabled={submitting}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-iceland-green text-iceland-dark font-sans font-bold text-sm hover:bg-iceland-green/90 disabled:opacity-60 transition-all duration-200"
        >
          {submitting
            ? contentData.booking.flow.submitting_label
            : step === STEPS.length - 1
            ? contentData.booking.flow.submit_label
            : contentData.booking.flow.next_label}
        </button>
      </div>

      <p className="font-mono text-[10px] text-white/25 text-center">
        Private. Your details are used only to reach out about the expedition.
      </p>
    </div>
  );
}
