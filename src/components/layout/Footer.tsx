"use client";

import { siteConfig } from "@/config/content";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-neutral-400 py-16 md:py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-display font-bold tracking-tighter text-background mb-2">
              {siteConfig.name.toUpperCase()}
            </h2>
            <p className="text-sm">Powered by {siteConfig.parentCompany}</p>
          </div>
          
          <div>
            <h3 className="text-background font-medium mb-6 uppercase text-sm tracking-widest">Navigation</h3>
            <ul className="flex flex-col gap-3">
              {['Home', 'Work', 'Services', 'About', 'Insights', 'Contact'].map(link => (
                <li key={link}>
                  <Link href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="hover:text-background transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-background font-medium mb-6 uppercase text-sm tracking-widest">Services</h3>
            <ul className="flex flex-col gap-3">
              {['Video & Content', 'Graphic Design', 'Social Media', 'Influencer Marketing', 'Performance Marketing', 'Brand Strategy'].map(service => (
                <li key={service} className="hover:text-background transition-colors cursor-pointer">
                  {service}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-background font-medium mb-6 uppercase text-sm tracking-widest">Social</h3>
            <ul className="flex flex-col gap-3">
              {Object.entries(siteConfig.socials).map(([platform, url]) => (
                <li key={platform}>
                  <a href={url} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-background transition-colors capitalize">
                    {platform} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>{siteConfig.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms</a>
            <a href="#" className="hover:text-background transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
