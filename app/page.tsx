import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { FEATURED_SERVICES } from "@/lib/services";
import { GALLERY } from "@/lib/gallery";
import { SectionHeading } from "@/components/SectionHeading";

export default function Home() {
  // Pick the 4 strongest portfolio shots for the homepage tease
  const heroGallery = GALLERY.slice(0, 4);

  return (
    <>
      {/* ─────────────────────────  HERO  ───────────────────────── */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-obsidian">
        {/* Backdrop image */}
        <div className="absolute inset-0">
          <Image
            src="https://kingandqueenbarber.ca/storage/pages/banner-2.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          {/* Layered gradients for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-transparent" />
        </div>

        <div className="container-x relative pb-24 pt-40 sm:pb-32 sm:pt-48 lg:pb-40 lg:pt-56">
          <div className="max-w-4xl">
            <p className="eyebrow reveal mb-8">Established · Brampton, Ontario</p>
            <h1 className="reveal reveal-delay-1 font-display text-display-xl text-ivory">
              Sharp cuts.<br />
              <span className="serif-italic text-champagne">Soft</span> ceremony.
            </h1>
            <p className="reveal reveal-delay-2 mt-8 max-w-xl font-serif text-xl sm:text-2xl text-parchment leading-relaxed">
              Old-world barbering with a modern hand. Hot-towel shaves, classic fades,
              and full-service beauty — seven days a week.
            </p>
            <div className="reveal reveal-delay-3 mt-10 flex flex-col sm:flex-row gap-4">
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book an Appointment
              </a>
              <a href={SITE.phoneHref} className="btn-ghost">
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-3 text-parchment/70">
          <span className="text-[10px] uppercase tracking-eyebrow">Scroll</span>
          <span className="block w-px h-12 bg-gradient-to-b from-champagne to-transparent" />
        </div>
      </section>

      {/* ─────────────────────────  PHILOSOPHY  ───────────────────────── */}
      <section className="bg-obsidian py-24 sm:py-32 lg:py-40">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="eyebrow mb-6">Our craft</p>
            <h2 className="font-display text-display-lg text-ivory">
              A chair, a mirror,<br />
              and <span className="serif-italic text-champagne">no shortcuts.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-6 font-serif text-xl text-parchment leading-relaxed">
            <p>
              For over a decade, King &amp; Queen has been the address in Brampton
              for clients who care about the difference between <em>a haircut</em> and
              <em> the right one</em>.
            </p>
            <p>
              We greet every visit the same way — warmly, unhurried, and with the
              understanding that you'll sit in our chair again. That's the job.
              Everything else is technique.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 mt-4 text-[12px] uppercase tracking-eyebrow text-champagne hover:text-bronze transition-colors"
            >
              More about the salon
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────  FEATURED SERVICES  ───────────────────────── */}
      <section className="bg-onyx py-24 sm:py-32 border-t border-graphite">
        <div className="container-x">
          <SectionHeading eyebrow="Signatures" title={<>The services we're known for.</>} />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-graphite">
            {FEATURED_SERVICES.map((svc) => (
              <article
                key={svc.name}
                className="group bg-onyx p-10 md:p-12 transition-colors duration-500 hover:bg-obsidian"
              >
                <p className="font-sans text-xs uppercase tracking-eyebrow text-champagne mb-6">
                  {svc.price}
                </p>
                <h3 className="font-display text-3xl text-ivory mb-4">{svc.name}</h3>
                <p className="font-serif text-lg text-parchment leading-relaxed">{svc.blurb}</p>
                <div className="mt-8 h-px w-12 bg-champagne/40 group-hover:w-20 group-hover:bg-champagne transition-all duration-500 ease-luxe" />
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/services" className="btn-ghost">
              See full price list
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────  GALLERY TEASE  ───────────────────────── */}
      <section className="bg-obsidian py-24 sm:py-32 border-t border-graphite">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <SectionHeading eyebrow="Recent work" title={<>From the chair.</>} />
            <Link
              href="/gallery"
              className="text-[12px] uppercase tracking-eyebrow text-champagne hover:text-bronze transition-colors"
            >
              See full gallery →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {heroGallery.map((img, idx) => (
              <div
                key={img.src}
                className={`relative overflow-hidden bg-graphite ${
                  idx === 0 ? "aspect-[3/4]" : idx === 1 ? "aspect-square" : idx === 2 ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-luxe hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────  HOURS + VISIT  ───────────────────────── */}
      <section className="bg-onyx py-24 sm:py-32 border-t border-graphite">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: invitation */}
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">The visit</p>
            <h2 className="font-display text-display-lg text-ivory">
              Open <span className="serif-italic text-champagne">seven</span> days.
            </h2>
            <p className="mt-6 font-serif text-xl text-parchment leading-relaxed">
              Walk-ins welcome when the chairs are free, but the easiest path to a
              good day is a quick call or a tap on the booking link.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book Online
              </a>
              <Link href="/contact" className="btn-ghost">
                Find Us
              </Link>
            </div>
          </div>

          {/* Right: hours table */}
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-6">Hours</p>
            <dl>
              {SITE.hours.map((h) => (
                <div
                  key={h.day}
                  className="flex items-baseline justify-between gap-4 py-4 border-b border-graphite"
                >
                  <dt className="font-display text-2xl text-ivory">{h.day}</dt>
                  <dd className="font-sans text-sm tracking-wide text-parchment tabular-nums">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
