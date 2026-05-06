import Link from "next/link";
import Container from "./Container";
import { shared, PRODUCT_ROUTES, OSOLK_LANDING_URL } from "@/content/shared";
import type { Locale } from "@/lib/i18n";

type Props = { locale: Locale };

export default function Footer({ locale }: Props) {
  const t = shared(locale);
  const home = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-700 text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/brand/logo-full-white-ar.png"
                alt={t.brand.name}
                className="h-12 w-auto"
              />
            </div>
            <p className="mt-5 max-w-md text-[14px] leading-7 text-white/75">
              {t.footer.brandLine}
            </p>
          </div>

          <FooterCol title={t.footer.productsTitle}>
            <FooterLink href={`${home}/${PRODUCT_ROUTES.pharma}`}>
              {t.productMenu.pharma}
            </FooterLink>
            <FooterLink href={`${home}/${PRODUCT_ROUTES.market}`}>
              {t.productMenu.market}
            </FooterLink>
            <FooterLink href={`${home}/${PRODUCT_ROUTES.enterprise}`}>
              {t.productMenu.enterprise}
            </FooterLink>
            <FooterLink href={OSOLK_LANDING_URL} external>
              {t.productMenu.osolk}
            </FooterLink>
          </FooterCol>

          <FooterCol title={t.footer.companyTitle}>
            <FooterLink href={`${home}#vision`}>
              {t.footer.links.vision}
            </FooterLink>
            <FooterLink href={`${home}#about`}>
              {t.footer.links.about}
            </FooterLink>
            <FooterLink href={`${home}#contact`}>
              {t.footer.links.contact}
            </FooterLink>
          </FooterCol>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-[13px] text-white/60">
          {t.footer.copyright(year)}
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-4 text-[13px] font-extrabold uppercase tracking-wider text-white">
        {title}
      </h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <li>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-[14px] text-white/75 transition hover:text-accent-200"
        >
          {children}
        </a>
      </li>
    );
  }
  return (
    <li>
      <Link
        href={href}
        className="text-[14px] text-white/75 transition hover:text-accent-200"
      >
        {children}
      </Link>
    </li>
  );
}
