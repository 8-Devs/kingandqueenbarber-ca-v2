import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { SITE, NAV } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-graphite bg-obsidian">
      {/* Top: brand + columns */}
      <div className="container-x py-20 lg:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        {/* Brand */}
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${SITE.fullName} home`}>
            <BrandMark />
          </Link>
          <p className="mt-6 font-serif text-xl text-parchment leading-snug max-w-md">
            {SITE.tagline}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Online
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">
              Call {SITE.phone}
            </a>
          </div>
        </div>

        {/* Visit */}
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Visit</p>
          <address className="not-italic font-serif text-lg text-ivory leading-relaxed">
            {SITE.address.street}<br />
            {SITE.address.city}, {SITE.address.region}<br />
            {SITE.address.postal}
          </address>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs uppercase tracking-eyebrow text-champagne hover:text-bronze transition-colors"
          >
            Open in Maps →
          </a>
        </div>

        {/* Hours */}
        <div className="md:col-span-4">
          <p className="eyebrow mb-5">Hours</p>
          <dl className="space-y-1.5 font-sans text-sm">
            {SITE.hours.map((h) => (
              <div key={h.day} className="flex items-baseline justify-between gap-4 border-b border-graphite/60 pb-1.5">
                <dt className="text-parchment">{h.day}</dt>
                <dd className="text-ivory tabular-nums">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Sitemap row */}
      <div className="border-t border-graphite">
        <div className="container-x py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] uppercase tracking-eyebrow text-parchment hover:text-champagne transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] uppercase tracking-eyebrow text-parchment hover:text-champagne transition-colors"
            >
              Facebook
            </a>
          </nav>
          <p className="text-[11px] uppercase tracking-eyebrow text-parchment/60">
            © {year} {SITE.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
