"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { shared, PRODUCT_ROUTES } from "@/content/shared";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/lib/i18n";

type Props = { locale: Locale };

const OSOLK_URL = "https://osolk.netlify.app";

export default function Header({ locale }: Props) {
  const t = shared(locale);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const home = `/${locale}`;

  const productLinks = [
    {
      label: t.productMenu.pharma,
      href: `/${locale}/${PRODUCT_ROUTES.pharma}`,
      external: false,
    },
    {
      label: t.productMenu.market,
      href: `/${locale}/${PRODUCT_ROUTES.market}`,
      external: false,
    },
    {
      label: t.productMenu.enterprise,
      href: `/${locale}/${PRODUCT_ROUTES.enterprise}`,
      external: false,
    },
    {
      label: t.productMenu.osolk,
      href: OSOLK_URL,
      external: true,
    },
  ];

  /**
   * Hover-friendly dropdown: a small close delay + a hover bridge (pt-2 inside
   * the absolute panel) prevents the menu from disappearing when the cursor
   * crosses the gap between the trigger and the menu.
   */
  function openProducts() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setProductsOpen(true);
  }
  function scheduleCloseProducts() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setProductsOpen(false), 180);
  }

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    },
    []
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-24 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link
          href={home}
          className="flex items-center gap-3"
          aria-label={t.brand.name}
        >
          <img
            src="/brand/7-07.png"
            alt={t.brand.name}
            className="h-16 w-auto sm:h-[72px]"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href={home}>{t.nav.home}</NavLink>

          <div
            className="relative"
            onMouseEnter={openProducts}
            onMouseLeave={scheduleCloseProducts}
          >
            <button
              type="button"
              className="inline-flex h-10 items-center gap-1 rounded-md px-4 text-sm font-bold text-brand-500 transition hover:text-accent-600 focus-ring"
              onClick={() => setProductsOpen((v) => !v)}
              aria-expanded={productsOpen}
            >
              {t.nav.products}
              <ChevronDown
                size={16}
                className={`transition ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Hover bridge: pt-2 lives inside the absolute element so the
                gap between trigger and menu remains hoverable. */}
            {productsOpen && (
              <div className="absolute top-full z-50 pt-2">
                <div className="min-w-[240px] overflow-hidden rounded-xl border border-ink-100 bg-white shadow-card animate-fadeIn">
                  <ul className="py-2">
                    {productLinks.map((p) => (
                      <li key={p.href}>
                        {p.external ? (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer"
                            className="block px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-canvas hover:text-brand-500"
                          >
                            {p.label}
                          </a>
                        ) : (
                          <Link
                            href={p.href}
                            className="block px-4 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-canvas hover:text-brand-500"
                          >
                            {p.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <NavLink href={`${home}#vision`}>{t.nav.vision}</NavLink>
          <NavLink href={`${home}#contact`}>{t.nav.contact}</NavLink>
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`${home}#contact`}
            className="hidden h-10 items-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white shadow-card transition hover:bg-brand-600 sm:inline-flex focus-ring"
          >
            {t.cta.contact}
          </Link>
          <button
            type="button"
            aria-label="menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-500 md:hidden focus-ring"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-ink-100 bg-white md:hidden">
          <nav className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            <MobileLink href={home} onClick={() => setOpen(false)}>
              {t.nav.home}
            </MobileLink>
            <div className="mt-1">
              <p className="px-2 pt-3 text-[11px] font-extrabold uppercase tracking-wider text-ink-400">
                {t.nav.products}
              </p>
              {productLinks.map((p) =>
                p.external ? (
                  <a
                    key={p.href}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-[15px] font-medium text-ink-700 transition hover:bg-canvas hover:text-brand-500"
                  >
                    {p.label}
                  </a>
                ) : (
                  <MobileLink
                    key={p.href}
                    href={p.href}
                    onClick={() => setOpen(false)}
                  >
                    {p.label}
                  </MobileLink>
                )
              )}
            </div>
            <MobileLink href={`${home}#vision`} onClick={() => setOpen(false)}>
              {t.nav.vision}
            </MobileLink>
            <MobileLink href={`${home}#contact`} onClick={() => setOpen(false)}>
              {t.nav.contact}
            </MobileLink>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex h-10 items-center rounded-md px-4 text-sm font-bold text-brand-500 transition hover:text-accent-600 focus-ring"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-md px-3 py-2.5 text-[15px] font-medium text-ink-700 transition hover:bg-canvas hover:text-brand-500"
    >
      {children}
    </Link>
  );
}
