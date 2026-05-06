import Section from "../Section";
import SectionHeader from "../SectionHeader";
import ContactForm from "../ContactForm";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
};

export default function HomeContact({
  locale,
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <Section id="contact" tone="muted">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </div>
        <div className="lg:col-span-3">
          <ContactForm locale={locale} productSlug="parent-home" />
        </div>
      </div>
    </Section>
  );
}
