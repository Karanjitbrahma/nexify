"use client";

import { motion } from "framer-motion";
import { clients } from "@/config/content";

export function LogoMarquee() {
  return (
    <section className="py-20 bg-background overflow-hidden border-y border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 text-center">
        <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">Built for Brands Ready to Grow.</h2>
      </div>
      
      <div className="relative w-full flex">
        <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex whitespace-nowrap"
        >
          {[...clients, ...clients].map((client, i) => (
            <div 
              key={i} 
              className="px-12 md:px-20 text-xl md:text-2xl font-display font-bold text-neutral-300 uppercase tracking-wider select-none hover:text-neutral-500 transition-colors"
            >
              {client}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
