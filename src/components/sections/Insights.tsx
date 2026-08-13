"use client";

import { motion } from "framer-motion";
import { insights } from "@/config/content";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import { ArrowUpRight } from "lucide-react";

export function Insights() {
  return (
    <Section id="insights" className="bg-neutral-50 border-t border-neutral-200">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight"
        >
          Ideas Worth Sharing.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button variant="outline" icon={<ArrowUpRight size={16} />}>Explore Insights</Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insights.map((post, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer flex flex-col h-full"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-neutral-200">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground uppercase tracking-wider">
                {post.category}
              </div>
            </div>
            <div className="flex-grow flex flex-col">
              <h3 className="text-xl font-display font-medium leading-snug mb-3 group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <div className="mt-auto flex items-center justify-between text-neutral-500 text-sm">
                <span>{post.date}</span>
                <span className="flex items-center gap-1 group-hover:text-accent transition-colors font-medium">
                  Read <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
