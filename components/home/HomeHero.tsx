import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Container from "../Container";
import HeroVisual from "../HeroVisual";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  eyebrow: string;
  title: string;
  tagline: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  pillars: readonly string[];
};

export default function HomeHero({
  locale,
  eyebrow,
  title,
  tagline,
  primary,
  secondary,
  pillars,
}: Props) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white">
      <div className="absolute inset-0 bg-brand-radial opacity-90" />
      <div className="absolute inset-0 bg-dotted opacity-[0.07]" />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Text column */}
          <div>
            <span className="mb-5 inline-block rounded-full border border-accent-300/40 bg-accent-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent-200">
              {eyebrow}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-[3.5rem] md:leading-[1.1]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
              {tagline}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={primary.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-500 px-7 text-sm font-bold text-brand-700 shadow-glow transition hover:bg-accent-400 focus-ring"
              >
                {primary.label}
                <Arrow size={16} />
              </Link>
              <Link
                href={secondary.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-7 text-sm font-bold text-white transition hover:border-accent-300 hover:text-accent-200 focus-ring"
              >
                {secondary.label}
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {pillars.map((p, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-sm font-medium text-white/85"
                >
                  <Check size={16} className="text-accent-300" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual column */}
          <HeroVisual locale={locale} variant="home" />
        </div>
      </Container>
    </section>
  );
}
