"use client";

import { motion } from "framer-motion";
import { Section } from "./Section";

interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <Section className="pt-40 md:pt-48 pb-16 md:pb-24 bg-background border-b border-neutral-100">
      <div className="max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6"
        >
          {title}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl md:text-2xl text-neutral-600 leading-relaxed"
        >
          {description}
        </motion.p>
      </div>
    </Section>
  );
}
