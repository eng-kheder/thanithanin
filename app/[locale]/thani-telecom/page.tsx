import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { telecom } from "@/content/thani-telecom";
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
      ? "ثاني اثنين اتصالات — نظام محلّات الجوال وورش الصيانة | ثاني اثنين"
      : "Thani Telecom — Mobile Shops & Repair Workshops | Thani Thanin",
    description: isAr
      ? "ثاني اثنين اتصالات، منصّة متكاملة لإدارة محلّات إكسسوارات الموبايل وورش الصيانة. ربح كل عملية صيانة، أداء الفنيّين، مخزون دقيق، ومتوافق مع ZATCA."
      : "Thani Telecom — integrated platform for mobile accessory shops and repair workshops. Per-repair profitability, technician scoring, granular inventory, ZATCA-compliant.",
  };
}

export default async function ThaniTelecomPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = locale as Locale;
  return <LandingPage locale={typed} content={telecom(typed)} />;
}
