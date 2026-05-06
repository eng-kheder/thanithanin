import { Sparkles } from "lucide-react";
import Section from "../Section";
import SectionHeader from "../SectionHeader";

export type FocusItem = {
  title: string;
  body: string;
};

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  items: FocusItem[];
};

export default function LandingFocus({
  eyebrow,
  title,
  description,
  items,
}: Props) {
  return (
    <Section tone="muted">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <ol className="grid gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <li
            key={idx}
            className="relative rounded-2xl border border-ink-100 bg-white p-6 shadow-card"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-extrabold text-white">
                {idx + 1}
              </span>
              <Sparkles size={16} className="text-accent-600" />
            </div>
            <h3 className="mb-2 text-[17px] font-extrabold text-brand-500">
              {item.title}
            </h3>
            <p className="text-[14px] leading-7 text-ink-500">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
