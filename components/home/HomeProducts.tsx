import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Section from "../Section";
import SectionHeader from "../SectionHeader";
import type { Locale } from "@/lib/i18n";

type ProductItem = {
  icon: LucideIcon;
  /** Either an in-site slug ("thani-pharma") or an absolute URL. */
  slug: string | null;
  nameAr: string;
  nameEn: string;
  target: string;
  body: string;
  available: boolean;
  comingSoon?: string;
};

type Props = {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ProductItem[];
  learnMoreLabel: string;
};

export default function HomeProducts({
  locale,
  eyebrow,
  title,
  description,
  items,
  learnMoreLabel,
}: Props) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <Section id="products">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((p) => {
          const Icon = p.icon;
          // The big, prominent name follows the active locale; the smaller
          // line shows the other-language name as a secondary cue.
          const primaryName = locale === "ar" ? p.nameAr : p.nameEn;
          const secondaryName = locale === "ar" ? p.nameEn : p.nameAr;

          const isExternalSlug = !!p.slug && p.slug.startsWith("http");
          const cardBase =
            "group relative flex h-full flex-col rounded-2xl border p-7 transition";
          const cardCls = p.available
            ? `${cardBase} border-ink-100 bg-white shadow-card hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-soft`
            : `${cardBase} border-dashed border-ink-200 bg-canvas`;

          const inner = (
            <>
              <div className="mb-5 flex items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 group-hover:bg-accent-50 group-hover:text-accent-700 transition">
                  <Icon size={24} />
                </div>
                {!p.available && p.comingSoon && (
                  <span className="rounded-full bg-accent-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-700">
                    {p.comingSoon}
                  </span>
                )}
                {isExternalSlug && p.available && (
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-500">
                    {locale === "ar" ? "موقع مستقلّ" : "Standalone"}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-2xl font-extrabold text-brand-500">
                  {primaryName}
                </h3>
                <span className="text-[15px] font-semibold text-accent-700">
                  {secondaryName}
                </span>
              </div>
              <p className="mt-1 text-[13px] font-bold uppercase tracking-wider text-ink-400">
                {p.target}
              </p>

              <p className="mt-4 flex-1 text-[15px] leading-7 text-ink-500">
                {p.body}
              </p>

              {p.available && p.slug && (
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-700 group-hover:text-accent-600">
                  {learnMoreLabel}
                  <Arrow size={16} />
                </span>
              )}
            </>
          );

          if (p.available && p.slug) {
            if (isExternalSlug) {
              return (
                <a
                  key={p.nameEn}
                  href={p.slug}
                  target="_blank"
                  rel="noreferrer"
                  className={cardCls}
                >
                  {inner}
                </a>
              );
            }
            return (
              <Link
                key={p.nameEn}
                href={`/${locale}/${p.slug}`}
                className={cardCls}
              >
                {inner}
              </Link>
            );
          }
          return (
            <div key={p.nameEn} className={cardCls}>
              {inner}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
