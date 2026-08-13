import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { WhyNexify } from "@/components/sections/WhyNexify";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader 
        title="Our Services" 
        description="A full-service creative growth approach. From strategy to execution, we provide everything your brand needs." 
      />
      <Services />
      <WhyNexify />
      <Process />
      <FinalCTA />
      <Footer />
    </main>
  );
}
