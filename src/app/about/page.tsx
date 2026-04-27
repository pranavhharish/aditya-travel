import type { Metadata } from "next";
import LetterSection from "@/components/About/LetterSection";
import Link from "next/link";
import siteConfig from "@/data/site-config.json";
import contentData from "@/data/content.json";

export const metadata: Metadata = {
  title: `About | ${siteConfig.site.name}`,
  description: contentData.about.bio.intro,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Eyebrow */}
      <div className="pt-4 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green">
          05 / 06
        </p>
      </div>

      <LetterSection />

      {/* CTA strip */}
      <div className="border-t border-white/10 py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-sans font-black text-white text-xl sm:text-2xl mb-1">
              Ready for the expedition?
            </p>
            <p className="font-sans text-white/50 text-sm">
              Small groups. Professional guidance. Unforgettable photographs.
            </p>
          </div>
          <Link
            href="/adventures"
            className="px-6 py-3 rounded-full bg-iceland-green text-iceland-dark font-sans font-black text-sm hover:bg-iceland-green/90 transition-all duration-200 whitespace-nowrap"
          >
            {contentData.about.cta.text}
          </Link>
        </div>
      </div>
    </div>
  );
}
