import type { Metadata } from "next";
import TripStrip from "@/components/Adventures/TripStrip";
import tripsData from "@/data/trips.json";
import contentData from "@/data/content.json";
import siteConfig from "@/data/site-config.json";

export const metadata: Metadata = {
  title: `Adventures | ${siteConfig.site.name}`,
  description: contentData.adventures.hero.description,
};

export default function AdventuresPage() {
  const { trips } = tripsData;

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="pt-8 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto border-b border-white/10">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-4">
          02 / 06
        </p>
        <h1
          className="font-sans font-black text-white tracking-[-0.02em] leading-[0.9] mb-4"
          style={{ fontSize: "clamp(40px, 7vw, 96px)" }}
        >
          {contentData.adventures.hero.title}
          <br />
          <span className="text-iceland-green">{contentData.adventures.hero.subtitle}</span>
        </h1>
        <p className="font-sans text-white/50 text-sm sm:text-base max-w-xl">
          {contentData.adventures.hero.description}
        </p>
      </div>

      {/* Cinema strips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <div className="border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/10">
          {trips.map((trip, i) => (
            <TripStrip key={trip.id} trip={trip} index={i} />
          ))}
        </div>
      </div>

      {/* Coming soon notice */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 border-t border-white/10 mt-6">
        <div className="rounded-2xl border border-white/10 bg-white/3 p-8 text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30 mb-3">
            More destinations
          </p>
          <h3 className="font-sans font-black text-white text-xl sm:text-2xl mb-3">
            {contentData.adventures.coming_soon.title}
          </h3>
          <p className="font-sans text-white/50 text-sm mb-6 max-w-sm mx-auto">
            {contentData.adventures.coming_soon.description}
          </p>
          <a
            href={`https://wa.me/917373076000?text=${encodeURIComponent(contentData.adventures.coming_soon.cta.message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-full border border-white/20 text-white font-sans font-medium text-sm hover:bg-white/10 hover:border-white/40 transition-all duration-200"
          >
            {contentData.adventures.coming_soon.cta.text}
          </a>
        </div>
      </div>
    </div>
  );
}
