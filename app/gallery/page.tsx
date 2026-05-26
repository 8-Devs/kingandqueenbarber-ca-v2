import type { Metadata } from "next";
import Image from "next/image";
import { GALLERY } from "@/lib/gallery";
import { SITE } from "@/lib/site";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent work from the chairs at King & Queen Barber & Beauty Salon in Brampton — fades, classic cuts, color, and more.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-obsidian pt-40 pb-16 sm:pt-48 sm:pb-20">
        <div className="container-x">
          <SectionHeading eyebrow="Portfolio" title={<>Work from the <span className="serif-italic text-champagne">chairs.</span></>}>
            <p>
              A rolling sample of recent visits. The full chair is busier than the
              feed — book ahead and we'll add yours to it.
            </p>
          </SectionHeading>
        </div>
      </section>

      {/* Masonry-feel grid using varied aspect ratios */}
      <section className="bg-obsidian pb-24 sm:pb-32">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {GALLERY.map((img, i) => {
              // Alternate aspect ratios so the grid feels editorial, not robotic
              const ratio =
                i % 7 === 0 ? "aspect-[3/4]" :
                i % 5 === 0 ? "aspect-[4/5]" :
                i % 3 === 0 ? "aspect-square" : "aspect-[4/5]";
              return (
                <figure key={img.src} className={`relative overflow-hidden bg-graphite ${ratio} group`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-[11px] uppercase tracking-eyebrow text-ivory">{img.alt}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-onyx border-t border-graphite py-24">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="font-display text-display-md text-ivory">
            Book your <span className="serif-italic text-champagne">turn.</span>
          </h2>
          <p className="mt-6 font-serif text-lg text-parchment">
            Online or by phone — both work. Same chairs, same care.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Online
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
