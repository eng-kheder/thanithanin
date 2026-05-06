import { AlertTriangle } from "lucide-react";
import Section from "../Section";
import SectionHeader from "../SectionHeader";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  pains: string[];
};

export default function LandingProblem({
  eyebrow,
  title,
  description,
  pains,
}: Props) {
  return (
    <Section tone="muted">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <ul className="grid gap-3 sm:grid-cols-2">
        {pains.map((p, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-4"
          >
            <AlertTriangle
              size={18}
              className="mt-0.5 shrink-0 text-accent-600"
            />
            <span className="text-[15px] leading-7 text-ink-700">{p}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
