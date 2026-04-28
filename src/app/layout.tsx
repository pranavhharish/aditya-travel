import type { Metadata } from "next";
import { Unbounded } from "next/font/google";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Footer/Footer";
import BookingModalLazy from "@/components/Booking/BookingModalLazy";
import AuroraLoader from "@/components/Aurora/AuroraLoader";
import siteConfig from "@/data/site-config.json";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.default_title,
  description: siteConfig.seo.default_description,
  keywords: siteConfig.seo.keywords.join(", "),
  openGraph: {
    title: siteConfig.seo.default_title,
    description: siteConfig.seo.default_description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="w-full overflow-x-hidden">
      <body
        className={`${unbounded.variable} font-sans antialiased bg-iceland-dark text-white w-full min-h-screen flex flex-col overflow-x-hidden`}
      >
        <AuroraLoader />
        <Navigation />
        <main className="flex-1 pt-20 lg:pt-24">{children}</main>
        <Footer />
        <BookingModalLazy />
      </body>
    </html>
  );
}
