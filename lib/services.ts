/**
 * Full service menu — verbatim from the original scraped /services page.
 * "callToBook" services price-anchored ($45, $100, etc.) but require a phone call
 * to schedule because of timing/consultation needs.
 */
export type Service = {
  name: string;
  price: string;
  callToBook?: boolean;
  note?: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: Service[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "men",
    title: "Men",
    subtitle: "Cuts, shaves, and grooming — by appointment or walk-in.",
    items: [
      { name: "Men's Fade",              price: "$35" },
      { name: "Scissors Cut",            price: "$35" },
      { name: "Boy (under 10) — Fade",   price: "$30" },
      { name: "Beard Line-Up",           price: "$20" },
      { name: "Hot-Towel Shave",         price: "$40" },
      { name: "Cut + Beard",             price: "$50" },
      { name: "Color (grey coverage)",   price: "$45",  callToBook: true },
      { name: "Black Mask",              price: "$15",  callToBook: true },
      { name: "Perm",                    price: "$100", callToBook: true },
      { name: "Straightening",           price: "$100", callToBook: true },
    ],
  },
  {
    id: "women",
    title: "Women",
    subtitle: "Cuts, color, smoothing — consultations recommended.",
    items: [
      { name: "Cut & Style (under 10)",      price: "$35",   callToBook: true },
      { name: "Cut & Style",                 price: "$55",   callToBook: true },
      { name: "Root Touch-Up",               price: "$50",   callToBook: true },
      { name: "Shampoo & Style",             price: "$35+",  callToBook: true },
      { name: "Basic Color (one tone)",      price: "$120+", callToBook: true },
      { name: "Highlight",                   price: "$180+", callToBook: true },
      { name: "Ombre / Balayage",            price: "$220+", callToBook: true },
      { name: "Japanese Straightening",      price: "$250+", callToBook: true },
    ],
  },
];

/** Featured services for the homepage strip. Keep tight — 3 max. */
export const FEATURED_SERVICES = [
  {
    name: "Classic Fade",
    price: "From $35",
    blurb: "Skin, mid, or low — finished with a hot-towel neck line.",
  },
  {
    name: "Hot-Towel Shave",
    price: "$40",
    blurb: "Straight razor, steamed cloth, pre and post tonic. The full ritual.",
  },
  {
    name: "Color & Smoothing",
    price: "From $120",
    blurb: "Balayage, highlights, Japanese straightening — consult first, then book.",
  },
];
