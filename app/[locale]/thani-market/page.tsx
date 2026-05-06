import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { market } from "@/content/thani-market";
import LandingPage from "@/components/landing/LandingPage";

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
      ? "ثاني ماركت — نظام نقاط البيع وإدارة المخزون | ثاني اثنين"
      : "Thani Market — Point of Sale & Inventory | Thani Thanin",
    description: isAr
      ? "ثاني ماركت، نظام نقاط بيع وإدارة مخزون لمحلّات التجزئة والماركت، متعدّد الفروع ومتوافق مع ZATCA."
      : "Thani Market — point of sale and inventory management for retail and markets, multi-branch and ZATCA-compliant.",
  };
}

export default async function ThaniMarketPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = locale as Locale;
  return <LandingPage locale={typed} content={market(typed)} />;
}
