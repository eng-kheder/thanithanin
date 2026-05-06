"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_META, otherLocale, withLocale, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  className?: string;
};

export default function LanguageSwitcher({ locale, className = "" }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const target = otherLocale(locale);
  const targetMeta = LOCALE_META[target];
  const href = withLocale(pathname, target);

  return (
    <Link
      href={href}
      aria-label={targetMeta.label}
      className={`inline-flex h-10 min-w-[44px] items-center justify-center rounded-full border border-brand-100 bg-white px-3 text-sm font-bold text-brand-500 transition hover:border-accent-400 hover:text-accent-600 focus-ring ${className}`}
    >
      {targetMeta.switchLabel}
    </Link>
  );
}
