"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/content";
import { Button } from "../ui/Button";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-32 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 bg-neutral-50 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-medium tracking-wide uppercase">{siteConfig.name} — Powered by {siteConfig.parentCompany}</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-[6.5rem] font-display font-bold leading-[1.05] tracking-tighter mb-8 max-w-5xl text-balance"
        >
          {siteConfig.tagline}
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-neutral-600 max-w-lg leading-relaxed"
          >
            {siteConfig.description}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 md:justify-end"
          >
            <Link href="#contact">
              <Button size="lg" icon={<ArrowRight size={18} />}>Start a Project</Button>
            </Link>
            <Link href="#work">
              <Button variant="outline" size="lg">View Our Work</Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16 md:mt-24 w-full h-[40vh] md:h-[60vh] relative rounded-3xl overflow-hidden bg-neutral-100 group cursor-pointer"
      >
        <img 
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2000&auto=format&fit=crop" 
          alt="Showreel Preview" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white hover:bg-white/20 transition-colors">
            <div className="w-10 h-10 rounded-full bg-white text-foreground flex items-center justify-center">
              <Play size={18} className="ml-1" />
            </div>
            <span className="font-medium tracking-wide">WATCH SHOWREEL</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
