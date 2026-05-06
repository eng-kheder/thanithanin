import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { pharma } from "@/content/thani-pharma";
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
      ? "ثاني فارما — نظام إدارة الصيدليات | ثاني اثنين"
      : "Thani Pharma — Pharmacy Management System | Thani Thanin",
    description: isAr
      ? "ثاني فارما، نظام متكامل لإدارة الصيدليات: المخزون، الصلاحيات، التأمين، والفوترة الإلكترونية ZATCA."
      : "Thani Pharma — a complete pharmacy management system: inventory, permissions, insurance, and ZATCA e-invoicing.",
  };
}

export default async function ThaniPharmaPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = locale as Locale;
  return <LandingPage locale={typed} content={pharma(typed)} />;
}
