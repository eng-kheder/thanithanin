import Link from "next/link";
import { BookOpen, ArrowLeft, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Section from "../Section";
import ContactForm from "../ContactForm";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  productSlug: string;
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

export default function LandingCTA({
  locale,
  productSlug,
  sideCard,
  contact,
}: Props) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const Icon = sideCard.icon ?? BookOpen;
  const isExternal = sideCard.href.startsWith("http");

  const linkProps = isExternal
    ? { target: "_blank", rel: "noreferrer" as const }
    : {};

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-5">
        {/* Side card */}
        <div className="lg:col-span-2">
          <div className="h-full rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-500 to-brand-700 p-8 text-white shadow-card">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent-200">
              <Icon size={22} />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent-200">
              {sideCard.eyebrow}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight">
              {sideCard.title}
            </h3>
            <p className="mt-3 text-[14px] leading-7 text-white/75">
              {sideCard.description}
            </p>
            <Link
              href={sideCard.href}
              {...linkProps}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent-500 px-5 text-sm font-bold text-brand-700 shadow-glow transition hover:bg-accent-400 focus-ring"
            >
              {sideCard.cta}
              <Arrow size={16} />
            </Link>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-3">
          <div className="mb-6">
            <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.18em] text-accent-600">
              {contact.eyebrow}
            </span>
            <h3 className="text-2xl font-extrabold text-brand-500 sm:text-3xl">
              {contact.title}
            </h3>
            <p className="mt-2 text-[15px] leading-7 text-ink-500">
              {contact.description}
            </p>
          </div>
          <ContactForm locale={locale} productSlug={productSlug} />
        </div>
      </div>
    </Section>
  );
}
