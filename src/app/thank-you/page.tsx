import type { Metadata } from "next";
import Link from "next/link";
import contentData from "@/data/content.json";
import siteConfig from "@/data/site-config.json";

export const metadata: Metadata = {
  title: `Thank You | ${siteConfig.site.name}`,
};

export default function ThankYouPage() {
  const ty = contentData.thank_you;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md">
        <div className="w-16 h-16 rounded-full bg-iceland-green/15 border border-iceland-green/30 flex items-center justify-center mx-auto mb-8">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M6 16L13 23L26 10"
              stroke="#00D4AA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-5">
          Booking request received
        </p>

        <h1
          className="font-sans font-black text-white tracking-[-0.02em] leading-tight mb-5"
          style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
        >
          {ty.title}
        </h1>

        <p className="font-sans text-white/60 text-sm sm:text-base leading-relaxed mb-4">
          {ty.subtitle}
        </p>
        <p className="font-sans text-white/40 text-sm leading-relaxed mb-10">
          {ty.message}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={ty.cta.link}
            className="px-6 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm hover:bg-iceland-green/90 transition-all duration-200"
          >
            {ty.cta.text}
          </Link>
          <Link
            href="/adventures"
            className="px-6 py-3 rounded-full border border-white/20 text-white font-sans font-medium text-sm hover:bg-white/10 transition-all duration-200"
          >
            Explore more expeditions
          </Link>
        </div>
      </div>
    </div>
  );
}
