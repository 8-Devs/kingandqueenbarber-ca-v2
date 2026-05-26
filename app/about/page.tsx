import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "A Brampton salon for men, women, and kids — calm room, careful work, regulars since day one.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero band */}
      <section className="bg-obsidian pt-40 pb-20 sm:pt-48 sm:pb-28">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">The salon</p>
            <h1 className="font-display text-display-lg text-ivory">
              A calm room.<br />
              <span className="serif-italic text-champagne">Careful</span> work.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="font-serif text-xl text-parchment leading-relaxed">
              King &amp; Queen has been in Brampton long enough to have a regular
              for every chair. We earned them one good cut at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Image + Story */}
      <section className="bg-onyx border-t border-graphite py-20 sm:py-28">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image
                src="https://kingandqueenbarber.ca/storage/pages/banner-4.jpg"
                alt="Inside King & Queen — barber chairs, warm light, mirrors"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6 font-serif text-lg text-parchment leading-relaxed">
            <p>
              We're not a chain. There's one room, real mirrors, and a steady
              rotation of clients who keep coming back. That's not marketing — it's
              the only reason we've stayed open through everything.
            </p>
            <p>
              Men, women, kids. Quick walk-ins or hour-long color sessions. Every
              one of you gets the same answer when you walk in: a real welcome and
              a stylist who knows what they're doing.
            </p>
            <p>
              The neighbourhood is good to us. We try to be good to it back.
            </p>

            <Link href="/services" className="inline-flex items-center gap-3 mt-2 text-[12px] uppercase tracking-eyebrow text-champagne hover:text-bronze transition-colors">
              See what we do
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-obsidian border-t border-graphite py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="What you can expect" title={<>The basics, done right.</>} />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-graphite">
            {[
              { num: "01", t: "A warm welcome", b: "Greeted at the door, no rush, no upsell. You sit, we listen, then we cut." },
              { num: "02", t: "A clean station", b: "Tools sanitized between every visit. Capes fresh. It shouldn't be notable but it is." },
              { num: "03", t: "The honest answer", b: "If a color or treatment won't suit you, we say so. Better to keep you as a client than make one good sale." },
            ].map((p) => (
              <div key={p.num} className="bg-obsidian p-10 md:p-12">
                <p className="font-display text-5xl text-champagne mb-6">{p.num}</p>
                <h3 className="font-display text-2xl text-ivory mb-3">{p.t}</h3>
                <p className="font-serif text-lg text-parchment leading-relaxed">{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-onyx border-t border-graphite py-24">
        <div className="container-x text-center">
          <h2 className="font-display text-display-md text-ivory">
            {SITE.address.city} address, <span className="serif-italic text-champagne">always open.</span>
          </h2>
          <p className="mt-6 font-serif text-lg text-parchment">{SITE.address.full}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open in Maps
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
