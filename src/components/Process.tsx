"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

const steps = [
  {
    title: "50+ Websites",
    desc: "Building digital homes for startups and NGOs within 12 months.",
    icon: <Code className="w-6 h-6" />,
    color: "bg-blue-500"
  },
  {
    title: "20+ Trainees",
    desc: "Empowering young developers with industry-ready skills.",
    icon: <Search className="w-6 h-6" />,
    color: "bg-purple-500"
  },
  {
    title: "Employment",
    desc: "Generating career opportunities for young talent.",
    icon: <Rocket className="w-6 h-6" />,
    color: "bg-pink-500"
  },
  {
    title: "Impact",
    desc: "Driving digital transformation for small organizations.",
    icon: <PenTool className="w-6 h-6" />,
    color: "bg-emerald-500"
  }
];

export default function Process() {
  return (
    <section id="outcomes" className="py-24 px-6 relative bg-gradient-mesh">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 text-balance">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6"> Expected <span className="text-primary">Outcomes</span></h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Within the first 12 months, Wyscope plans to achieve significant milestones 
            in digital development and youth empowerment.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 group">
          {/* Connector line (desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 hidden lg:block -translate-y-8 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group/item"
            >
              <div className={`w-16 h-16 rounded-full ${step.color} p-0.5 mb-8 shadow-2xl transition-transform duration-500 group-hover/item:scale-110`}>
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-white font-bold text-xl">
                  {step.icon}
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 text-8xl font-display font-black text-white/5 select-none z-0">
                0{index + 1}
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
