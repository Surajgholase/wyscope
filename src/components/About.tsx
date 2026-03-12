"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const stats = [
  { label: "Successful Projects", value: "100+" },
  { label: "Happy Clients", value: "50+" },
  { label: "Years Experience", value: "5+" },
  { label: "Awards Won", value: "12" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Illustration/Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 aspect-square md:aspect-video lg:aspect-square">
              <Image
                src="/hero.png" // Reuse for demo
                alt="About Wyscope"
                fill
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            </div>
            {/* Animated elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 glass rounded-3xl z-20 flex flex-col items-center justify-center animate-bounce duration-[3s]">
              <span className="text-3xl font-bold font-display">99%</span>
              <span className="text-[10px] uppercase font-bold text-white/50 text-center">Satisfaction</span>
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/30 rounded-full blur-[80px] z-0" />
          </motion.div>

          {/* Right: Content */}
          <div className="flex-1">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="px-4 py-1.5 rounded-full glass border border-white/10 text-secondary text-sm font-semibold mb-6 inline-block"
            >
              Building the Digital Future
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight"
            >
              Empowering Startups & NGOs with 
              <span className="text-gradient"> Modern Solutions.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg mb-10 leading-relaxed"
            >
              Wyscope is a youth-led digital innovation agency. Our goal is to empower startups, 
              NGOs, and local businesses with digital solutions that drive growth, visibility, and impact.
            </motion.p>

            <div className="space-y-6 mb-12">
              {[
                { label: "VISION", text: "To become a global digital innovation agency created by youth entrepreneurs." },
                { label: "MISSION", text: "To empower young developers and designers while delivering world-class digital products." },
                { label: "IMPACT", text: "Creating opportunities for young talent by building a youth-driven digital agency ecosystem." }
              ].map((item, i) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex flex-col gap-1"
                >
                  <span className="text-xs font-bold text-primary tracking-widest">{item.label}</span>
                  <span className="text-white/80 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-white/5">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <p className="text-3xl font-display font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-xs uppercase font-bold text-white/30 tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
