import Link from "next/link";
import Image from "next/image";
import { Phone, Instagram, Mail } from "lucide-react";
import Container from "@/components/Layout/Container";
import navData from "@/data/navigation.json";
import siteConfig from "@/data/site-config.json";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-iceland-dark">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Image
              src="/images/ags_logo_white.jpeg"
              alt="Aditya Adventures"
              width={160}
              height={58}
              className="h-12 w-auto"
            />
            <p className="text-white/50 font-sans text-sm leading-relaxed max-w-xs">
              {siteConfig.site.description}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href={navData.social.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 rounded-lg border border-white/10 text-white/50 hover:text-iceland-green hover:border-iceland-green/30 transition-all duration-200"
              >
                <Phone size={16} />
              </a>
              <a
                href={navData.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg border border-white/10 text-white/50 hover:text-iceland-green hover:border-iceland-green/30 transition-all duration-200"
              >
                <Instagram size={16} />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email"
                className="p-2.5 rounded-lg border border-white/10 text-white/50 hover:text-iceland-green hover:border-iceland-green/30 transition-all duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Nav sections */}
          {navData.footer.sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/30">
                {section.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-iceland-green font-sans text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-white/60 hover:text-iceland-green font-sans text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-7 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 font-sans text-xs">{navData.footer.bottom.copyright}</p>
          <p className="text-white/30 font-sans text-xs">{navData.footer.bottom.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
