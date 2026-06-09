import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { CaseStudies } from "@/components/CaseStudies";
import { TechStack } from "@/components/TechStack";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { StatsBand } from "@/components/StatsBand";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <HowItWorks />
        <CaseStudies />
        <TechStack />
        <Testimonials />
        <Pricing />
        <StatsBand />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
