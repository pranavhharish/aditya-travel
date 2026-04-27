import type { Metadata } from "next";
import FilmStripMosaic from "@/components/Gallery/FilmStripMosaic";
import contentData from "@/data/content.json";
import siteConfig from "@/data/site-config.json";

export const metadata: Metadata = {
  title: `Gallery | ${siteConfig.site.name}`,
  description: contentData.gallery.hero.description,
};

const GALLERY_PHOTOS = Array.from({ length: 37 }, (_, i) => ({
  src: `/images/gallery/gallery${i + 1}.${[8, 11, 21].includes(i + 1) ? "JPG" : "jpg"}`,
  alt: `Iceland photography ${i + 1}`,
  location: [
    "Reykjavik, Iceland",
    "Jökulsárlón Glacier Lagoon",
    "Kirkjufell Mountain",
    "Diamond Beach",
    "Skógafoss Waterfall",
    "Vatnajökull Ice Cave",
    "Vestrahorn",
    "Snæfellsnes Peninsula",
    "Seljalandsfoss",
    "Myvatn Geothermal Area",
    "Black Sand Beach",
    "Þingvellir National Park",
    "Gullfoss Waterfall",
    "Akureyri",
    "DC-3 Plane Wreck",
    "Studlagil Canyon",
    "Northern Lights, Iceland",
    "Arnarstapi",
    "Landmannalaugar",
    "Hverir",
    "Dettifoss",
    "Mýrdalsjökull Glacier",
    "Fjaðrárgljúfur Canyon",
    "Reynisfjara",
    "Stokksnes Peninsula",
    "Glymur Waterfall",
    "Háifoss Waterfall",
    "Kerid Crater",
    "Geysir Hot Spring",
    "Svartifoss",
    "Systrafoss",
    "Aldeyjarfoss",
    "Bruarfoss",
    "Hraunfossar",
    "Dynjandi",
    "Barnafoss",
    "Goðafoss",
  ][i] || `Iceland, Photo ${i + 1}`,
}));

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="pt-8 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-iceland-green mb-4">
          04 / 06
        </p>
        <h1
          className="font-sans font-black text-white tracking-[-0.02em] leading-[0.9]"
          style={{ fontSize: "clamp(40px, 7vw, 96px)" }}
        >
          {contentData.gallery.hero.title}
        </h1>
        <p className="font-sans text-iceland-green font-medium mt-3 text-sm sm:text-base">
          {contentData.gallery.hero.subtitle}
        </p>
        <p className="font-mono text-xs text-white/40 mt-1">
          {GALLERY_PHOTOS.length} photographs · Use ← → keys to navigate · ESC to close
        </p>
      </div>

      <FilmStripMosaic photos={GALLERY_PHOTOS} />
    </div>
  );
}
