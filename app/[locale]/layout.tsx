import { notFound } from "next/navigation";
import { LOCALES, LOCALE_META, isLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const isAr = locale === "ar";
  return {
    title: isAr
      ? "ثاني اثنين — حلول إدارية متكاملة"
      : "Thani Thanin — Integrated Business Solutions",
    description: isAr
      ? "شركة ثاني اثنين — حلول إدارية تقنية متكاملة للمنشآت التجارية والخدمية، مبنيّة وفق رؤية المملكة 2030."
      : "Thani Thanin delivers integrated administrative & technical solutions for commercial and service enterprises, aligned with Saudi Vision 2030.",
    openGraph: {
      title: isAr ? "ثاني اثنين" : "Thani Thanin",
      description: isAr
        ? "حلول إدارية تقنية متكاملة للمنشآت التجارية والخدمية."
        : "Integrated administrative & technical solutions for commercial and service enterprises.",
      type: "website",
      locale: isAr ? "ar_SA" : "en_US",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const meta = LOCALE_META[typedLocale];

  return (
    <div lang={meta.htmlLang} dir={meta.dir} className="flex min-h-screen flex-col">
      <Header locale={typedLocale} />
      <main className="flex-1">{children}</main>
      <Footer locale={typedLocale} />
      <LocaleHtmlAttrs locale={typedLocale} />
    </div>
  );
}

/**
 * Updates <html lang/dir> to match the active locale segment without a full
 * page reload. The root layout renders without these attrs so static export
 * works for both locales from one HTML shell.
 */
function LocaleHtmlAttrs({ locale }: { locale: Locale }) {
  const meta = LOCALE_META[locale];
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){var h=document.documentElement;h.lang=${JSON.stringify(meta.htmlLang)};h.dir=${JSON.stringify(meta.dir)};})();`,
      }}
    />
  );
}
