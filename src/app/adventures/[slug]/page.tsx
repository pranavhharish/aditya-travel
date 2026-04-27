import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TripHero from "@/components/Trip/TripHero";
import StatStrip from "@/components/Trip/StatStrip";
import PlaybookCards from "@/components/Trip/PlaybookCards";
import TripHighlights from "@/components/Trip/TripHighlights";
import InclusionsExclusions from "@/components/Trip/InclusionsExclusions";
import FAQSection from "@/components/Trip/FAQSection";
import StickyBookingBar from "@/components/Trip/StickyBookingBar";
import tripsData from "@/data/trips.json";
import siteConfig from "@/data/site-config.json";
import { formatPrice } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tripsData.trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trip = tripsData.trips.find((t) => t.slug === slug);
  if (!trip) return {};
  return {
    title: `${trip.title} | ${siteConfig.site.name}`,
    description: trip.description,
  };
}

export default async function TripDetailPage({ params }: Props) {
  const { slug } = await params;
  const trip = tripsData.trips.find((t) => t.slug === slug);
  if (!trip) notFound();

  const stats = [
    { value: "11d", label: "duration" },
    { value: trip.stats.cars ? "1,847 km" : "—", label: "road" },
    { value: trip.groupSize, label: "group" },
    { value: formatPrice(trip.price, trip.currency), label: "from", accent: true },
  ];

  return (
    <div className="min-h-screen pb-24">
      <TripHero
        title={trip.title}
        heroImage={trip.heroImage}
        dates={trip.dates}
        duration={trip.duration}
        price={trip.price}
        currency={trip.currency}
        slug={trip.slug}
      />

      <StatStrip stats={stats} />

      {trip.itinerary.length > 0 && (
        <PlaybookCards itinerary={trip.itinerary} />
      )}

      {trip.highlights.length > 0 && (
        <TripHighlights highlights={trip.highlights} />
      )}

      {trip.includes.length > 0 && (
        <InclusionsExclusions includes={trip.includes} excludes={trip.excludes} />
      )}

      {trip.faq.length > 0 && (
        <FAQSection faqs={trip.faq} />
      )}

      {trip.status === "live" && (
        <StickyBookingBar
          title={trip.title}
          price={trip.price}
          currency={trip.currency}
          slug={trip.slug}
        />
      )}
    </div>
  );
}
