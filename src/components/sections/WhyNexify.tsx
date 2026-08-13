"use client";

import { motion } from "framer-motion";
import { whyNexify } from "@/config/content";
import { Section } from "../ui/Section";
import { CheckCircle2 } from "lucide-react";

export function WhyNexify() {
  return (
    <Section className="bg-neutral-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold tracking-tight"
        >
          Why Brands Choose Nexify
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {whyNexify.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <CheckCircle2 size={28} className="text-accent mb-6" />
            <h3 className="text-xl font-display font-semibold mb-3">{item.title}</h3>
            <p className="text-neutral-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
