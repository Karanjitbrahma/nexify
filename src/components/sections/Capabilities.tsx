"use client";

import { motion } from "framer-motion";
import { Section } from "../ui/Section";

export function Capabilities() {
  const keywords = ["VIDEO", "DESIGN", "SOCIAL", "INFLUENCE", "ADS", "BRANDING", "CONTENT", "GROWTH"];
  
  return (
    <section className="py-24 md:py-32 overflow-hidden bg-accent text-white flex flex-col justify-center relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay pointer-events-none" />
      
      <div className="text-center mb-16 z-10 px-6">
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
          We Don't Just Create.<br/>We Create Attention.
        </h2>
      </div>
      
      <div className="relative w-full flex flex-col gap-4 md:gap-8 z-10 rotate-[-2deg] scale-105 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
          className="flex whitespace-nowrap"
        >
          {[...keywords, ...keywords, ...keywords].map((keyword, i) => (
            <div 
              key={i} 
              className="px-6 md:px-12 text-5xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "2px rgba(255,255,255,0.8)" }}
            >
              {keyword}
            </div>
          ))}
        </motion.div>
        
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 50 }}
          className="flex whitespace-nowrap"
        >
          {[...keywords, ...keywords, ...keywords].map((keyword, i) => (
            <div 
              key={i} 
              className="px-6 md:px-12 text-5xl md:text-8xl lg:text-9xl font-display font-black uppercase tracking-tighter"
            >
              {keyword}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
