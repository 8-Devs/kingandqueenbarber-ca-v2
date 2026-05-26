import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: "Full service menu and pricing for King & Queen Barber & Beauty Salon in Brampton — men's cuts, hot-towel shaves, women's color, smoothing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      {/* Header band */}
      <section className="bg-obsidian pt-40 pb-20 sm:pt-48 sm:pb-28">
        <div className="container-x">
          <SectionHeading eyebrow="Pricing" title={<>Every service, every price — <span className="serif-italic text-champagne">honest.</span></>}>
            <p>
              No tricks, no surprises at the chair. Prices below are the full
              ticket. For color and smoothing, please call so we can ask the right
              questions and book the right amount of time.
            </p>
          </SectionHeading>
        </div>
      </section>

      {/* Category sections */}
      {SERVICE_CATEGORIES.map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`scroll-mt-28 ${ci % 2 === 0 ? "bg-onyx" : "bg-obsidian"} border-t border-graphite py-20 sm:py-28`}
        >
          <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Sticky category title */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow mb-4">{`0${ci + 1} / 0${SERVICE_CATEGORIES.length}`}</p>
              <h2 className="font-display text-display-md text-ivory">{cat.title}</h2>
              <p className="mt-4 font-serif text-lg text-parchment leading-relaxed max-w-sm">{cat.subtitle}</p>
            </div>

            {/* Price list */}
            <div className="lg:col-span-7 lg:col-start-6">
              <ul>
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-6 py-5 border-b border-graphite"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-xl sm:text-2xl text-ivory">{item.name}</p>
                      {item.callToBook && (
                        <p className="mt-1 text-[11px] uppercase tracking-eyebrow text-champagne">
                          Call to book
                        </p>
                      )}
                    </div>
                    <p className="font-sans text-base sm:text-lg text-ivory tabular-nums whitespace-nowrap">
                      {item.price}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-onyx border-t border-graphite py-24 sm:py-32">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="font-display text-display-md text-ivory">
            Ready when you are.
          </h2>
          <p className="mt-6 font-serif text-lg text-parchment">
            Online booking, or call us directly — your seat, your time.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Online
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
