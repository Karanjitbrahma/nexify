import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <PageHeader 
        title="Start a Project" 
        description="Ready to scale your brand? Tell us about your goals and we'll get back to you within 24 hours." 
      />
      <Contact />
      <FAQ />
      <Footer />
    </main>
  );
}
