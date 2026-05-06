import FeatureCard from "./FeatureCard";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

type Props = {
  features: Feature[];
  cols?: 2 | 3;
};

const COLS_CLS: Record<NonNullable<Props["cols"]>, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

export default function FeatureGrid({ features, cols = 3 }: Props) {
  return (
    <div className={`grid gap-4 ${COLS_CLS[cols]}`}>
      {features.map((f, i) => (
        <FeatureCard key={i} {...f} />
      ))}
    </div>
  );
}
