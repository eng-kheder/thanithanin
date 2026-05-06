import Container from "./Container";

type Props = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "muted" | "dark";
};

const TONE_CLASSES: Record<NonNullable<Props["tone"]>, string> = {
  default: "bg-white",
  muted: "bg-canvas",
  dark: "bg-brand-500 text-white",
};

export default function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  tone = "default",
}: Props) {
  return (
    <section
      id={id}
      className={`scroll-anchor py-16 sm:py-24 ${TONE_CLASSES[tone]} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
