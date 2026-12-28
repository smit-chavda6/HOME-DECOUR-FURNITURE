/** Site-wide content that more than one component needs. */

export const site = {
  name: "Home Decor Furniture",
  tagline: "HomeSphere AR: see it in your room before you buy.",
  description:
    "Furniture for modern living. Preview pieces in 3D and place them in your own room with AR before you buy.",
  contact: {
    address: "Ahmedabad, Gujarat, India",
    phone: "+91 9825000000",
    email: "support@homedecorfurniture.com",
  },
} as const;

/** Public address of the site, used for absolute links (sitemap, social previews). */
export function siteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

/** Header links: the five rooms of the catalogue, then the AR room. */
export const mainNav = [
  { label: "Sofas", href: "/shop?category=sofa" },
  { label: "Chairs", href: "/shop?category=chair" },
  { label: "Tables", href: "/shop?category=table" },
  { label: "Beds", href: "/shop?category=bed" },
  { label: "Office", href: "/shop?category=office" },
  { label: "Try in your room", href: "/ar" },
] as const;

/** Categories that exist in the product database, in display order. */
export const categories = [
  {
    slug: "sofa",
    label: "Sofas",
    blurb: "Home & living",
    image: "image/catalog/linen-cloud-3-seater-sofa.svg",
  },
  {
    slug: "chair",
    label: "Chairs",
    blurb: "Sitting focus",
    image: "image/catalog/verdant-velvet-tub-chair.svg",
  },
  {
    slug: "table",
    label: "Tables",
    blurb: "Dining & coffee",
    image: "image/catalog/noir-marble-coffee-table.svg",
  },
  {
    slug: "bed",
    label: "Beds",
    blurb: "Rest & sleep",
    image: "image/catalog/haven-channel-tufted-bed.svg",
  },
  {
    slug: "office",
    label: "Office",
    blurb: "Work & study",
    image: "image/catalog/walnut-writing-desk.svg",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
