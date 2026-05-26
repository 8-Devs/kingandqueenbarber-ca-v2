import Image from "next/image";

/**
 * Brand mark — official King & Queen Barber & Beauty Salon logo (v2).
 *
 * Drop the PNG at /public/logo.png. We render at a generous height in the
 * header so the crest reads clearly against the dark canvas. `compact` is
 * a smaller variant for tight surfaces.
 */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center" aria-label="King & Queen Barber & Beauty Salon">
      <Image
        src="/logo.png"
        alt="King & Queen Barber & Beauty Salon"
        width={220}
        height={220}
        priority
        className={compact ? "h-10 w-auto" : "h-14 md:h-16 w-auto"}
      />
    </span>
  );
}
