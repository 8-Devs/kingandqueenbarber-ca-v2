/**
 * Single source of truth for the business. NAP, hours, links — all live here.
 * Lifted verbatim from the original site's scraped data.
 */
export const SITE = {
  name: "King & Queen",
  fullName: "King & Queen Barber & Beauty Salon",
  shortName: "King & Queen Barber",
  tagline: "Brampton's address for classic barbering and modern beauty.",
  description:
    "Old-world barbering with a modern hand. Men's fades, hot-towel shaves, women's color and smoothing — by appointment or walk-in, seven days a week in Brampton.",
  baseUrl: "https://8-devs.github.io/kingandqueenbarber-ca-v2",

  phone: "(905) 230-6868",
  phoneHref: "tel:+19052306868",

  address: {
    street: "50 Sky Harbour Dr, Unit 2",
    city: "Brampton",
    region: "ON",
    postal: "L6Y 6G9",
    country: "CA",
    full: "50 Sky Harbour Dr, Unit 2, Brampton, ON L6Y 6G9",
  },

  bookingUrl: "https://bellebooking.com/center/5227e5909d9d27c6ebbea1f84b47901b",
  facebookUrl: "https://www.facebook.com/kingqueen.barber.1",
  mapsUrl: "https://www.google.com/maps/place/?q=King+%26+Queen+Barber+and+Beauty+Salon",

  geo: { lat: 43.6302929, lng: -79.7789556 },

  hours: [
    { day: "Monday",    label: "10:00 am – 8:00 pm" },
    { day: "Tuesday",   label: "2:00 pm – 8:00 pm"  },
    { day: "Wednesday", label: "10:00 am – 8:00 pm" },
    { day: "Thursday",  label: "10:00 am – 8:00 pm" },
    { day: "Friday",    label: "10:00 am – 8:00 pm" },
    { day: "Saturday",  label: "9:00 am – 7:00 pm"  },
    { day: "Sunday",    label: "10:00 am – 6:00 pm" },
  ],
} as const;

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Gallery",  href: "/gallery"  },
  { label: "About",    href: "/about"    },
  { label: "Contact",  href: "/contact"  },
] as const;
