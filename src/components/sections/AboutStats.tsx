"use client";

import { motion } from "framer-motion";
import { stats } from "@/config/content";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";

export function AboutStats() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-8 text-balance"
          >
            Creative Thinking.<br/>Powered by Technology.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-neutral-600 mb-8 max-w-lg leading-relaxed"
          >
            Nexify Media is the creative growth division of Devnex AI. We combine creative thinking, digital strategy and AI-powered workflows to help brands move faster and communicate better.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-display font-medium text-lg mb-4">We work across:</h3>
            <div className="flex flex-wrap gap-3">
              {['Startups', 'Businesses', 'Personal Brands', 'Creators', 'Organizations', 'E-commerce'].map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full border border-neutral-200 text-sm font-medium text-neutral-600 bg-neutral-50">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="bg-neutral-50 rounded-3xl p-8 flex flex-col justify-center aspect-square border border-neutral-100"
            >
              <h4 className="text-5xl md:text-6xl font-display font-bold text-accent mb-2">{stat.value}</h4>
              <p className="text-neutral-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
