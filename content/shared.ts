import type { Locale } from "@/lib/i18n";

/**
 * Shared header / footer / common UI text used across the whole site.
 * Edit the strings here when you need to change navigation labels,
 * footer text, or button copy. Each product landing page has its OWN
 * separate content file under content/{slug}.ts and is unaffected.
 */
export const SHARED = {
  ar: {
    brand: {
      name: "ثاني اثنين",
      tagline: "حلول إدارية تقنية متكاملة",
    },
    nav: {
      home: "الرئيسية",
      products: "منتجاتنا",
      vision: "رؤيتنا",
      contact: "تواصل معنا",
    },
    productMenu: {
      pharma: "ثاني فارما",
      market: "ثاني ماركت",
      enterprise: "ثاني اثنين للشركات",
      osolk: "أصولك",
    },
    cta: {
      contact: "تواصل معنا",
      learnMore: "اعرف أكثر",
      explore: "استكشف الحلول",
    },
    footer: {
      brandLine:
        "ثاني اثنين — شركة سعودية تقدّم حلولاً إدارية تقنية متكاملة، مبنيّة وفق رؤية المملكة 2030.",
      productsTitle: "منتجاتنا",
      companyTitle: "الشركة",
      contactTitle: "تواصل",
      copyright: (year: number) =>
        `© ${year} ثاني اثنين. جميع الحقوق محفوظة.`,
      links: {
        about: "من نحن",
        vision: "رؤيتنا",
        contact: "تواصل معنا",
      },
    },
  },
  en: {
    brand: {
      name: "Thani Thanin",
      tagline: "Integrated Business & Technology Solutions",
    },
    nav: {
      home: "Home",
      products: "Our Products",
      vision: "Vision",
      contact: "Contact",
    },
    productMenu: {
      pharma: "Thani Pharma",
      market: "Thani Market",
      enterprise: "Thani Thanin Enterprise",
      osolk: "Osolk",
    },
    cta: {
      contact: "Contact us",
      learnMore: "Learn more",
      explore: "Explore solutions",
    },
    footer: {
      brandLine:
        "Thani Thanin — a Saudi company delivering integrated administrative and technical solutions, aligned with Vision 2030.",
      productsTitle: "Products",
      companyTitle: "Company",
      contactTitle: "Contact",
      copyright: (year: number) =>
        `© ${year} Thani Thanin. All rights reserved.`,
      links: {
        about: "About",
        vision: "Vision",
        contact: "Contact",
      },
    },
  },
} as const;

export function shared(locale: Locale) {
  return SHARED[locale];
}

/**
 * Route slugs for in-site product landing pages.
 */
export const PRODUCT_ROUTES = {
  pharma: "thani-pharma",
  market: "thani-market",
  enterprise: "thani-enterprise",
} as const;

/**
 * Osolk has its own external landing page — we link out to it instead of
 * hosting a landing page here.
 */
export const OSOLK_LANDING_URL = "https://osolk.netlify.app";
