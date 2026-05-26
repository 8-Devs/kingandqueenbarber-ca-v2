import Image from "next/image";
import logo from "../public/KingQueenLogo.png";

/**
 * Brand mark — official King & Queen Barber & Beauty Salon logo (v2).
 *
 * Static import so webpack includes the basePath in the rendered src.
 * (See v1's BrandMark for the long explanation — same gotcha.)
 *
 * `compact` is a smaller variant for tight surfaces.
 */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center" aria-label="King & Queen Barber & Beauty Salon">
      <Image
        src={logo}
        alt="King & Queen Barber & Beauty Salon"
        priority
        placeholder="blur"
        className={compact ? "h-10 w-auto" : "h-14 md:h-16 w-auto"}
      />
    </span>
  );
}
