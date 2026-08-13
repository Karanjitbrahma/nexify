import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Showreels } from "@/components/sections/Showreels";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function WorkPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader 
        title="Our Work" 
        description="Explore a selection of our most impactful campaigns, brand identities, and digital experiences." 
      />
      <FeaturedWork />
      <Showreels />
      <FinalCTA />
      <Footer />
    </main>
  );
}
