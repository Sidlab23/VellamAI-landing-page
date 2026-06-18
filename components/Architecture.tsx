import { AgentWorkflow } from "./AgentWorkflow";
import { ContainerScroll } from "./ui/ContainerScroll";

export function Architecture() {
  return (
    <section id="architecture">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-4">
            <span className="inline-flex w-fit items-center rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent-text">
              Under the hood
            </span>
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
