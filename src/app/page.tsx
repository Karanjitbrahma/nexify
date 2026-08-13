import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Showreels } from "@/components/sections/Showreels";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Capabilities } from "@/components/sections/Capabilities";
import { AboutStats } from "@/components/sections/AboutStats";
import { WhyNexify } from "@/components/sections/WhyNexify";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Insights } from "@/components/sections/Insights";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <Hero />
      <LogoMarquee />
      <FeaturedWork />
      <Showreels />
      <Services />
      <Process />
      <Capabilities />
      <AboutStats />
      <WhyNexify />
      <Testimonials />
      <FAQ />
      <Insights />
      <FinalCTA />
      <Contact />
      
      <Footer />
    </main>
  );
}
