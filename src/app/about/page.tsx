import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutStats } from "@/components/sections/AboutStats";
import { AboutStory } from "@/components/sections/AboutStory";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Testimonials } from "@/components/sections/Testimonials";
import { Capabilities } from "@/components/sections/Capabilities";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader 
        title="About Us" 
        description="We are a team of creators, strategists, and technologists dedicated to building brands that are impossible to ignore." 
      />
      <AboutStory />
      <AboutStats />
      <Capabilities />
      <Testimonials />
      <LogoMarquee />
      <Footer />
    </main>
  );
}
