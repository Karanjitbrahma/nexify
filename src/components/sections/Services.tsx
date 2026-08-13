"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/config/content";
import { Section } from "../ui/Section";
import { ArrowRight } from "lucide-react";

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <Section id="services">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-16"
      >
        Everything Your Brand<br/>Needs to Grow.
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
        <div className="w-full lg:w-1/2 flex flex-col">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              className="group border-b border-neutral-200 py-8 cursor-pointer relative"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-6">
                  <span className="text-neutral-400 font-display text-sm group-hover:text-accent transition-colors">{service.id}</span>
                  <h3 className="text-2xl md:text-3xl font-display font-medium group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                </div>
                <ArrowRight className="text-neutral-300 transform -rotate-45 group-hover:rotate-0 group-hover:text-accent transition-all duration-300 opacity-0 group-hover:opacity-100" />
              </div>
              
              <AnimatePresence>
                {(hoveredIndex === i || window.innerWidth < 1024) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="pl-11 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 pb-4">
                      {service.items.map((item, j) => (
                        <li key={j} className="text-neutral-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="hidden lg:block w-1/2 sticky top-32 h-[600px]">
          <AnimatePresence mode="wait">
            {hoveredIndex !== null && (
              <motion.div
                key={hoveredIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full rounded-2xl overflow-hidden bg-neutral-100"
              >
                <img 
                  src={services[hoveredIndex].image} 
                  alt={services[hoveredIndex].title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
