"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function FinalCTA() {
  return (
    <Section className="relative bg-foreground text-background py-32 md:py-48 overflow-hidden flex items-center justify-center text-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-overlay pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-8 text-balance"
        >
          Have Something<br/>Worth Building?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-neutral-300 mb-12 max-w-2xl"
        >
          Let's turn your next idea into something people remember.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link href="#contact">
            <Button size="lg" className="bg-white text-foreground hover:bg-neutral-200" icon={<ArrowUpRight size={20} />}>
              Start a Project
            </Button>
          </Link>
          <a href={`mailto:${siteConfig.email}`} className="text-white hover:text-neutral-300 transition-colors font-medium border-b border-transparent hover:border-neutral-300 pb-1">
            {siteConfig.email}
          </a>
        </motion.div>
      </div>
    </Section>
  );
}
