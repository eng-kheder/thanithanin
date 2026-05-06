import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export default function FeatureCard({ icon: Icon, title, body }: Props) {
  return (
    <div className="group rounded-2xl border border-ink-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-soft">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-700 transition group-hover:bg-accent-100">
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-[17px] font-extrabold text-brand-500">{title}</h3>
      <p className="text-[14px] leading-7 text-ink-500">{body}</p>
    </div>
  );
}
