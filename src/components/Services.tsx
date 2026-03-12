"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  Smartphone, 
  Palette, 
  Search, 
  Cpu, 
  Cloud,
  Rocket,
  ArrowRight
} from "lucide-react";

const services = [
  {
    title: "Web & App Development",
    description: "Specialized in Business, Startup, and NGO websites, along with high-conversion landing pages.",
    icon: <Code2 className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Digital Marketing",
    description: "Social media marketing, paid advertising campaigns, and strategic brand growth solutions.",
    icon: <Search className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Startup Support",
    description: "Helping new ventures with website launches, digital brand identity, and product landing pages.",
    icon: <Rocket className="w-8 h-8" />,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Training & Dev",
    description: "Training young developers and creating freelancing opportunities in our ecosystem.",
    icon: <Cpu className="w-8 h-8" />,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Brand Identity",
    description: "Creating unique digital identities that resonate with your target audience and mission.",
    icon: <Palette className="w-8 h-8" />,
    color: "from-indigo-500 to-blue-500"
  },
  {
    title: "Digital Strategy",
    description: "Comprehensive roadmaps for digital transformation and long-term online success.",
    icon: <Cloud className="w-8 h-8" />,
    color: "from-cyan-500 to-teal-500"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Our <span className="text-secondary">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            We offer a comprehensive suite of digital solutions designed to help your business 
            thrive in the modern technological landscape.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl group border border-white/5 hover:border-white/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Glow background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} p-4 mb-6 shadow-lg shadow-black/20`}>
                <div className="bg-black/20 w-full h-full rounded-lg flex items-center justify-center text-white">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 leading-relaxed mb-6">
                {service.description}
              </p>
              
              <button className="text-sm font-bold text-white group-hover:text-primary flex items-center gap-2 transition-colors">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


