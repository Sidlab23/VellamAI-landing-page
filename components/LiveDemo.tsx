import { Section, SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { DemoTerminal } from "./DemoTerminal";

export function LiveDemo() {
  return (
    <Section id="demo">
      <SectionHeader
        eyebrow="Live agent loop"
        title="Watch it think, then act."
        subtitle="FlowWiseAI streams every step in real time — its reasoning, the actions it takes in the browser, and what it observes back."
      />
      <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
        <DemoTerminal />
      </Reveal>
    </Section>
  );
}
