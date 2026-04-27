import HeroCinematic from "@/components/Hero/HeroCinematic";
import IcelandCaptured from "@/components/Hero/IcelandCaptured";
import FeaturedTripCard from "@/components/Trip/FeaturedTripCard";
import type { Metadata } from "next";
import siteConfig from "@/data/site-config.json";

export const metadata: Metadata = {
  title: siteConfig.seo.default_title,
  description: siteConfig.seo.default_description,
};

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <IcelandCaptured />
      <FeaturedTripCard />
    </>
  );
}
