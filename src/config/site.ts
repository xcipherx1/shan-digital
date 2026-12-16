/** Brand and contact details (NAP must match the Google Business Profile). */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  return "https://shandigitalmarketing.com";
}

export const site = {
  name: "Shan Digital Marketing",
  shortName: "Shan",
  description:
    "Local SEO agency for UK trades and local businesses: websites, Google Business Profile, Google Ads and social media.",
  url: resolveSiteUrl(),
  email: "info@shandigitalmarketing.com",
  phone: "+44 7733 236 110",
  /** Tel-href form, no spaces. */
  phoneHref: "+447733236110",
  address: {
    street: "7 Salcombe Road",
    postcode: "BS4 1AH",
    city: "Bristol",
    country: "United Kingdom",
    mapUrl: "https://maps.app.goo.gl/rfUUcCCTFzkB15bP6",
  },
  /** Footer social links. `label` is rendered verbatim, so brand
   *  casing (TikTok, YouTube) survives; array order is display order. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/syedattique-seo/" },
    { label: "Facebook", href: "https://www.facebook.com/danish.shah.735" },
    { label: "Instagram", href: "https://www.instagram.com/shandigital.localseo" },
    { label: "TikTok", href: "https://www.tiktok.com/@shandigitaluk" },
    { label: "YouTube", href: "https://www.youtube.com/@Shandigitalmarketing-x4q" },
    { label: "WhatsApp", href: "tel:+44 7733 236110" },
  ],
} as const;
