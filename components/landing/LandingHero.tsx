import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "../Container";
import HeroVisual, { type HeroVariant } from "../HeroVisual";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  variant: HeroVariant;
  eyebrow: string;
  titleAr: string;
  titleEn: string;
  tagline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function LandingHero({
  locale,
  variant,
  eyebrow,
  titleAr,
  titleEn,
  tagline,
  description,
  primaryCta,
  secondaryCta,
}: Props) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white">
      <div className="absolute inset-0 bg-brand-radial opacity-80" />
      <div className="absolute inset-0 bg-dotted opacity-[0.07]" />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Text column */}
          <div>
            <span className="mb-5 inline-block rounded-full border border-accent-300/40 bg-accent-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent-200">
              {eyebrow}
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              {titleAr}
            </h1>
            <p className="mt-3 text-lg font-semibold text-accent-200 sm:text-xl">
              {titleEn}
            </p>

            <p className="mt-6 text-lg font-medium text-white/90 sm:text-xl">
              {tagline}
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-white/75">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={primaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-500 px-6 text-sm font-bold text-brand-700 shadow-glow transition hover:bg-accent-400 focus-ring"
              >
                {primaryCta.label}
                <Arrow size={16} />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-bold text-white transition hover:border-accent-300 hover:text-accent-200 focus-ring"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>

          {/* Visual column */}
          <HeroVisual locale={locale} variant={variant} />
        </div>
      </Container>
    </section>
  );
}
