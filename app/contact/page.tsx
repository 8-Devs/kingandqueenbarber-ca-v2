import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description: "Phone, address, hours, and online booking for King & Queen Barber & Beauty Salon in Brampton.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  // Embed the Google Maps location — built directly from address for static export
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.full)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <section className="bg-obsidian pt-40 pb-16 sm:pt-48 sm:pb-24">
        <div className="container-x">
          <SectionHeading eyebrow="Find us" title={<>Stop in, or <span className="serif-italic text-champagne">ring ahead.</span></>} />
        </div>
      </section>

      {/* Contact + hours grid */}
      <section className="bg-onyx border-t border-graphite py-16 sm:py-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Phone / book column */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Call</p>
            <a href={SITE.phoneHref} className="font-display text-3xl sm:text-4xl text-ivory hover:text-champagne transition-colors block">
              {SITE.phone}
            </a>
            <p className="mt-3 font-serif text-base text-parchment">
              Quickest way to book color, smoothing, or a same-day cut.
            </p>

            <p className="eyebrow mt-12 mb-5">Book online</p>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Booking
            </a>

            <p className="eyebrow mt-12 mb-5">Connect</p>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-ivory hover:text-champagne transition-colors"
            >
              Facebook →
            </a>
          </div>

          {/* Address column */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Visit</p>
            <address className="not-italic font-display text-2xl text-ivory leading-snug">
              {SITE.address.street}<br />
              {SITE.address.city}, {SITE.address.region}<br />
              {SITE.address.postal}
            </address>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-[12px] uppercase tracking-eyebrow text-champagne hover:text-bronze transition-colors"
            >
              Get directions →
            </a>
          </div>

          {/* Hours column */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Hours</p>
            <dl>
              {SITE.hours.map((h) => (
                <div key={h.day} className="flex items-baseline justify-between gap-3 py-2.5 border-b border-graphite">
                  <dt className="font-sans text-sm text-parchment">{h.day}</dt>
                  <dd className="font-sans text-sm text-ivory tabular-nums">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-obsidian border-t border-graphite">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-graphite">
          <iframe
            src={mapEmbed}
            title={`Map showing ${SITE.fullName}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full grayscale brightness-75 contrast-110"
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
