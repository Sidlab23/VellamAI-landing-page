import { AgentWorkflow } from "./AgentWorkflow";
import { ContainerScroll } from "./ui/ContainerScroll";

export function Architecture() {
  return (
    <section id="architecture">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl font-bold leading-tight text-text-primary sm:text-3xl">
              See how the agent thinks.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-text-tertiary sm:text-lg">
              Follow the arrows: each loop the agent plans, reasons, checks, acts,
              browses, and remembers. Click any block for detail.
            </p>
          </div>
        }
      >
        <AgentWorkflow />
      </ContainerScroll>
    </section>
  );
}
