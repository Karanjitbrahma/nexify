"use client";

import { motion } from "framer-motion";
import { showreels } from "@/config/content";
import { Section } from "../ui/Section";
import { Play } from "lucide-react";

export function Showreels() {
  return (
    <Section id="shows" className="bg-neutral-50">
      <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6"
        >
          Watch Our Work.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-neutral-600"
        >
          Immerse yourself in our latest video campaigns, showreels, and brand films.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {showreels.map((reel, i) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-neutral-200">
              <img 
                src={reel.image} 
                alt={reel.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Play size={24} className="text-white ml-1" />
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-display font-semibold mb-1 group-hover:text-accent transition-colors">{reel.title}</h3>
                <p className="text-neutral-500 text-sm font-medium">{reel.category}</p>
              </div>
              <div className="text-neutral-300 font-display font-bold text-3xl opacity-50">
                {reel.id}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
