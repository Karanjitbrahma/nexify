import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Insights } from "@/components/sections/Insights";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function InsightsPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader 
        title="Insights & Thinking" 
        description="Our thoughts on creative strategy, modern marketing, and how to build attention in a noisy world." 
      />
      <div className="py-12 bg-neutral-50">
        <Insights />
      </div>
      <FinalCTA />
      <Footer />
    </main>
  );
}
