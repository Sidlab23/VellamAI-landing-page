import { SectionHeader } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { AgentWorkflow } from "./AgentWorkflow";

export function Architecture() {
  return (
    <section id="architecture" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Under the hood"
          title="See how the agent thinks."
          subtitle="Follow the arrows: each loop the agent plans, reasons, checks, acts, browses, and remembers. Click any block for detail."
        />
        <Reveal delay={0.1} className="mt-12">
          <AgentWorkflow />
        </Reveal>
      </div>
    </section>
  );
}
