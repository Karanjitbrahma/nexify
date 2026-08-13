"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/config/content";
import { Section } from "../ui/Section";

export function Process() {
  return (
    <Section id="process" dark>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-20 text-center"
      >
        From Idea to Impact.
      </motion.h2>

      <div className="relative">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-neutral-800 hidden md:block" />
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative bg-foreground z-10 flex flex-col md:items-center text-left md:text-center p-6 md:p-0 md:pt-8 rounded-2xl md:rounded-none border border-neutral-800 md:border-none"
            >
              <div className="hidden md:flex absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-foreground border border-neutral-800 items-center justify-center text-accent font-display text-xl z-20">
                {step.id}
              </div>
              
              <div className="md:hidden text-accent font-display text-2xl mb-4">{step.id}</div>
              
              <h3 className="text-2xl font-display font-medium mb-3">{step.title}</h3>
              <p className="text-neutral-400 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
