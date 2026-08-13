"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/config/content";
import { Section } from "../ui/Section";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <Section className="bg-foreground text-background">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-20 text-center max-w-4xl mx-auto text-balance"
      >
        Good Work Gets Remembered. Great Work Gets Shared.
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl flex flex-col h-full"
          >
            <Quote className="text-accent mb-6 opacity-50" size={32} />
            <p className="text-xl md:text-2xl font-display font-medium leading-snug mb-8 flex-grow">
              "{t.quote}"
            </p>
            <div className="mt-auto">
              <p className="font-medium text-white">{t.name}</p>
              <p className="text-neutral-400 text-sm">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
