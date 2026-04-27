"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram } from "lucide-react";
import { openBooking } from "@/lib/utils";
import navData from "@/data/navigation.json";
import tripsData from "@/data/trips.json";

const LIVE_DAYS_THRESHOLD = 60;

function useLiveBadge() {
  const liveTrip = tripsData.trips.find((t) => t.status === "live");
  if (!liveTrip) return false;
  const daysUntil = Math.ceil(
    (new Date(liveTrip.dates.start).getTime() - Date.now()) / 86400000
  );
  return daysUntil <= LIVE_DAYS_THRESHOLD;
}

const allNavItems = [...navData.navbar.left, ...navData.navbar.right];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const showLive = useLiveBadge();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
    scrolled
      ? "backdrop-blur-md bg-iceland-dark/80 border-b border-white/10"
      : "bg-transparent"
  }`;

  return (
    <>
      {/* Desktop nav */}
      <motion.nav
        className={`${navClass} hidden lg:block`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="max-w-7xl mx-auto px-8 xl:px-12">
          <div className="flex items-center h-20 xl:h-24">
            {/* Left */}
            <div className="flex items-center gap-8 flex-1">
              {navData.navbar.left.map((item) => (
                <NavLink key={item.id} item={item} active={pathname === item.href} />
              ))}
            </div>

            {/* Center logo */}
            <div className="flex items-center justify-center flex-1">
              <Link href="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-iceland-green rounded">
                <Image
                  src="/images/ags_logo_white.jpeg"
                  alt="Aditya Adventures"
                  width={200}
                  height={72}
                  className="h-14 xl:h-18 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Right */}
            <div className="flex items-center justify-end gap-8 flex-1">
              {navData.navbar.right.map((item) => (
                <NavLink key={item.id} item={item} active={pathname === item.href} />
              ))}
              {showLive && (
                <button
                  onClick={() => openBooking(undefined, "nav")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-iceland-green/10 border border-iceland-green/40 text-iceland-green text-xs font-sans font-semibold tracking-wider uppercase hover:bg-iceland-green hover:text-iceland-dark transition-all duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-iceland-green animate-pulse" />
                  LIVE
                </button>
              )}
              <div className="flex items-center gap-2 ml-2">
                <a
                  href={navData.social.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={navData.social.whatsapp.label}
                  className="p-2 rounded-lg text-white/60 hover:text-iceland-green hover:bg-white/5 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={navData.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={navData.social.instagram.label}
                  className="p-2 rounded-lg text-white/60 hover:text-iceland-green hover:bg-white/5 transition-all duration-200"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile nav */}
      <motion.nav
        className={`${navClass} lg:hidden`}
        initial={{ y: -64 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="p-2.5 rounded-full glass text-white hover:text-iceland-green transition-colors"
            >
              <Menu size={20} />
            </button>

            <Link href="/" className="focus:outline-none">
              <Image
                src="/images/ags_logo_white.jpeg"
                alt="Aditya Adventures"
                width={160}
                height={58}
                className="h-11 w-auto"
                priority
              />
            </Link>

            {showLive ? (
              <button
                onClick={() => openBooking(undefined, "nav-mobile")}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-iceland-green/10 border border-iceland-green/40 text-iceland-green text-[10px] font-semibold tracking-wider uppercase"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-iceland-green animate-pulse" />
                LIVE
              </button>
            ) : (
              <div className="w-10" />
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 z-50 w-80 max-w-[90vw] h-full glass-dark flex flex-col lg:hidden"
            >
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute top-5 right-5 p-2.5 rounded-full bg-white/5 text-white/70 hover:text-white transition-all"
              >
                <X size={18} />
              </button>

              <div className="flex justify-center pt-10 pb-7 border-b border-white/10">
                <Image
                  src="/images/ags_logo_white.jpeg"
                  alt="Aditya Adventures"
                  width={150}
                  height={54}
                  className="h-11 w-auto"
                />
              </div>

              <nav className="px-5 py-7 flex flex-col gap-2 flex-1 overflow-y-auto">
                {allNavItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center px-4 py-3.5 rounded-xl font-sans font-medium text-base transition-all duration-200 ${
                        pathname === item.href
                          ? "bg-iceland-green/10 text-iceland-green border border-iceland-green/30"
                          : "text-white/80 hover:text-white hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="mt-4"
                >
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      openBooking(undefined, "mobile-menu");
                    }}
                    className="w-full py-3.5 rounded-xl bg-iceland-green text-iceland-dark font-sans font-bold text-base hover:bg-iceland-green/90 transition-all duration-200"
                  >
                    Book Expedition →
                  </button>
                </motion.div>
              </nav>

              <div className="px-5 py-5 border-t border-white/10">
                <p className="font-mono text-[10px] tracking-widest uppercase text-white/30 mb-3">Connect</p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={navData.social.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-iceland-green hover:border-iceland-green/30 transition-all font-sans text-sm font-medium"
                  >
                    <Phone size={15} /> WhatsApp
                  </a>
                  <a
                    href={navData.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-iceland-green hover:border-iceland-green/30 transition-all font-sans text-sm font-medium"
                  >
                    <Instagram size={15} /> Instagram
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ item, active }: { item: { id: string; label: string; href: string }; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={`relative px-2 py-2 text-sm xl:text-base font-sans font-medium transition-colors duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-iceland-green rounded-md ${
        active ? "text-iceland-green" : "text-white/80 hover:text-white"
      }`}
    >
      {item.label}
      <span
        className={`absolute bottom-0 left-0 right-0 h-px bg-iceland-green transition-transform duration-200 origin-left ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}
