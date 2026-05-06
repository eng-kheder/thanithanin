import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { home } from "@/content/home";
import { shared } from "@/content/shared";
import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeVision from "@/components/home/HomeVision";
import HomeProducts from "@/components/home/HomeProducts";
import HomeContact from "@/components/home/HomeContact";

type Params = { locale: string };

export default async function HomePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = locale as Locale;
  const t = home(typed);
  const s = shared(typed);

  return (
    <>
      <HomeHero
        locale={typed}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        tagline={t.hero.tagline}
        primary={t.hero.primary}
        secondary={t.hero.secondary}
        pillars={t.hero.pillars}
      />
      <HomeAbout
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        paragraphs={t.about.paragraphs}
      />
      <HomeVision
        eyebrow={t.vision.eyebrow}
        title={t.vision.title}
        description={t.vision.description}
        pillars={t.vision.pillars}
      />
      <HomeProducts
        locale={typed}
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        description={t.products.description}
        items={t.products.items}
        learnMoreLabel={s.cta.learnMore}
      />
      <HomeContact
        locale={typed}
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        description={t.cta.description}
      />
    </>
  );
}
