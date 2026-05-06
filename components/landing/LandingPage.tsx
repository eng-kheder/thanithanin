import LandingHero from "./LandingHero";
import LandingProblem from "./LandingProblem";
import LandingFeatures from "./LandingFeatures";
import LandingFocus from "./LandingFocus";
import LandingCTA from "./LandingCTA";
import type { Locale } from "@/lib/i18n";
import type { LucideIcon } from "lucide-react";
import type { HeroVariant } from "../HeroVisual";

/**
 * Generic landing-page composition. Each product passes its own content
 * object — none of the products share a content file, so editing the
 * Pharma copy never touches Market or Enterprise.
 */
export type LandingContent = {
  /** Drives sector-specific data inside the hero dashboard mockup. */
  variant: HeroVariant;
  hero: {
    eyebrow: string;
    titleAr: string;
    titleEn: string;
    tagline: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
  problem: {
    eyebrow: string;
    title: string;
    description: string;
    pains: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    description: string;
    cols?: 2 | 3;
    items: { icon: LucideIcon; title: string; body: string }[];
  };
  focus: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; body: string }[];
  };
  cta: {
    productSlug: string;
    /**
     * Left-side card. Either a "read the manual" CTA or any other prominent
     * link/anchor (e.g. Enterprise uses it for "contact us to customize").
     */
    sideCard: {
      icon?: LucideIcon;
      eyebrow: string;
      title: string;
      description: string;
      cta: string;
      href: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
};

type Props = {
  locale: Locale;
  content: LandingContent;
};

export default function LandingPage({ locale, content }: Props) {
  return (
    <>
      <LandingHero locale={locale} variant={content.variant} {...content.hero} />
      <LandingProblem {...content.problem} />
      <LandingFeatures {...content.features} />
      <LandingFocus {...content.focus} />
      <LandingCTA
        locale={locale}
        productSlug={content.cta.productSlug}
        sideCard={content.cta.sideCard}
        contact={content.cta.contact}
      />
    </>
  );
}
