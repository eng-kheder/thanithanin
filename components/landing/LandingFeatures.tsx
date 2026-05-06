import Section from "../Section";
import SectionHeader from "../SectionHeader";
import FeatureGrid, { type Feature } from "../FeatureGrid";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  items: Feature[];
  cols?: 2 | 3;
};

export default function LandingFeatures({
  eyebrow,
  title,
  description,
  items,
  cols = 3,
}: Props) {
  return (
    <Section id="features">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <FeatureGrid features={items} cols={cols} />
    </Section>
  );
}
