"use client";

import { motion } from "framer-motion";
import { aboutStory } from "@/config/content";
import { Section } from "../ui/Section";

export function AboutStory() {
  return (
    <Section className="bg-background pt-12 pb-24">
      <div className="max-w-4xl mx-auto space-y-20">
        {aboutStory.map((section, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-6 md:gap-16"
          >
            <div className="md:w-1/3 flex-shrink-0">
              <h2 className="text-2xl md:text-3xl font-display font-semibold sticky top-32">
                {section.heading}
              </h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg md:text-xl text-neutral-600 leading-relaxed text-balance">
                {section.content}
              </p>
            </div>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-neutral-50 p-8 md:p-12 rounded-3xl border border-neutral-200 mt-24"
        >
          <h3 className="text-3xl font-display font-bold mb-4">What Nexify Does</h3>
          <p className="text-lg text-neutral-600 mb-6">Nexify focuses on the complete creative and marketing layer:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Branding & Creative Design",
              "Video Editing & Content Production",
              "Social Media Management",
              "Influencer & Creator Marketing",
              "Performance Marketing",
              "Content Strategy",
              "Campaign Development",
              "Digital Brand Growth"
            ].map((service, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-neutral-700 font-medium">{service}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
