import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LiveDemo } from "@/components/LiveDemo";
import { Stats } from "@/components/Stats";
import { ScrollStatement } from "@/components/ScrollStatement";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Architecture } from "@/components/Architecture";
import { UseCases } from "@/components/UseCases";
import { Security } from "@/components/Security";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LiveDemo />
        <Stats />
        <ScrollStatement />
        <Features />
        <HowItWorks />
        <Architecture />
        <UseCases />
        <Security />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
