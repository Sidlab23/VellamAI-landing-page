import { SectionHeader } from "./ui/Section";
import { ContainerScroll } from "./ui/ContainerScroll";
import { DemoTerminal } from "./DemoTerminal";

export function LiveDemo() {
  return (
    <section id="demo">
      {/* The terminal lies tilted back, then rotates flat as it scrolls into the
          centre of the viewport — an Apple-keynote "device reveal". */}
      <ContainerScroll
        titleComponent={
          <SectionHeader
            title="Watch it think, then act."
            subtitle="VellamAI streams every step in real time — its reasoning, the actions it takes in the browser, and what it observes back."
          />
        }
      >
        <div className="mx-auto w-full max-w-3xl">
          <DemoTerminal />
        </div>
      </ContainerScroll>
    </section>
  );
}
