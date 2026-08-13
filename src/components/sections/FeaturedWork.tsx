"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { portfolio } from "@/config/content";
import { Section } from "../ui/Section";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/Button";

export function FeaturedWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <Section id="work" className="bg-neutral-50">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6"
          >
            Work That Speaks<br/>Before We Do.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-lg text-neutral-600"
          >
            A selection of campaigns, identities, content and digital experiences created for ambitious brands.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button variant="outline">View All Work</Button>
        </motion.div>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {portfolio.map((project, i) => {
          const isEven = i % 2 === 0;
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`group flex flex-col ${isEven ? "md:mt-0" : "md:mt-24"}`}
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/5] md:aspect-[3/4] bg-neutral-200">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight size={20} className="text-foreground" />
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-display font-semibold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-neutral-500 font-medium text-sm mb-1">{project.category}</p>
                  <p className="text-neutral-600 text-sm max-w-sm line-clamp-2">{project.description}</p>
                </div>
                <div className="text-neutral-400 font-display text-sm px-4 py-2 rounded-full border border-neutral-200 shrink-0">
                  {project.year}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
