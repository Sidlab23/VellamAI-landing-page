import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LiveDemo } from "@/components/LiveDemo";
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
