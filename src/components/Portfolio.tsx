"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Company Registration",
    category: "Legal Establishment",
    image: "/project1.png",
    slug: "registration"
  },
  {
    title: "Tech & Infrastructure",
    category: "Software, Platforms, Hosting",
    image: "/project2.png",
    slug: "tech-infra"
  },
  {
    title: "Marketing & Branding",
    category: "Social Media, Brand Identity",
    image: "/project1.png",
    slug: "marketing"
  },
  {
    title: "Team Development",
    category: "Training, Workshops, Internships",
    image: "/project2.png",
    slug: "team"
  },
  {
    title: "Office & Operations",
    category: "Workspace, Internet, Tools",
    image: "/project1.png",
    slug: "operations"
  },
  {
    title: "Special Projects",
    category: "NGO & Startup Support",
    image: "/project2.png",
    slug: "innovation"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block"
            >
              Strategic Growth
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold leading-[1.1]"
            >
              Planned <span className="text-white/20">Funding</span> Usage
            </motion.h2>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-surface"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-secondary font-semibold text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  {project.category}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
