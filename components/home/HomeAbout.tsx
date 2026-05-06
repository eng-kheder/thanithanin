import Section from "../Section";
import SectionHeader from "../SectionHeader";

type Props = {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
};

export default function HomeAbout({ eyebrow, title, paragraphs }: Props) {
  return (
    <Section id="about">
      <SectionHeader eyebrow={eyebrow} title={title} />
      <div className="grid gap-6 max-w-4xl">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-[16px] leading-9 text-ink-600">
            {p}
          </p>
        ))}
      </div>
    </Section>
  );
}
