type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  invert?: boolean;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  invert = false,
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  return (
    <header className={`mb-10 max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <span
          className={`mb-3 inline-block text-xs font-bold uppercase tracking-[0.18em] ${
            invert ? "text-accent-200" : "text-accent-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-extrabold leading-tight sm:text-4xl ${
          invert ? "text-white" : "text-brand-500"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[16px] leading-8 sm:text-lg ${
            invert ? "text-white/80" : "text-ink-500"
          }`}
        >
          {description}
        </p>
      )}
    </header>
  );
}
