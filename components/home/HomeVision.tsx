import type { LucideIcon } from "lucide-react";
import Section from "../Section";
import SectionHeader from "../SectionHeader";

type Pillar = {
  icon: LucideIcon;
  title: string;
  body: string;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  pillars: readonly Pillar[];
};

export default function HomeVision({
  eyebrow,
  title,
  description,
  pillars,
}: Props) {
  return (
    <Section id="vision" tone="muted">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <div
              key={i}
              className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 text-[17px] font-extrabold text-brand-500">
                {p.title}
              </h3>
              <p className="text-[14px] leading-7 text-ink-500">{p.body}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
