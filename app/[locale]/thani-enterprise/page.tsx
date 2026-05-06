import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { enterprise } from "@/content/thani-enterprise";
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
      ? "ثاني اثنين انتربرايز — ERP للشركات الكبيرة | ثاني اثنين"
      : "Thani Thanin Enterprise — ERP for Large Companies | Thani Thanin",
    description: isAr
      ? "ثاني اثنين انتربرايز، نظام ERP متعدّد الشركات والفروع للشركات الكبيرة والمنشآت الخدمية: محاسبة، موارد بشرية، أصول، وسير عمل."
      : "Thani Thanin Enterprise — multi-company, multi-branch ERP for large companies and service enterprises: accounting, HR, assets, and workflows.",
  };
}

export default async function ThaniEnterprisePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = locale as Locale;
  return <LandingPage locale={typed} content={enterprise(typed)} />;
}
