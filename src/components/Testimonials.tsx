"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO, TechFlow",
    text: "Wyscope transformed our platform into a world-class experience. Their attention to detail and technical expertise is unmatched in the industry.",
    image: "SJ"
  },
  {
    name: "Marcello Russo",
    role: "Marketing Director, LuxCloud",
    text: "The SEO results we've seen since partnering with Wyscope have been staggering. Our organic traffic increased by 300% in just six months.",
    image: "MR"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, GreenPulse",
    text: "The mobile app they built for us is beautiful, fast, and exactly what our users needed. Highly recommended for any serious startup.",
    image: "ER"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-block p-4 bg-primary/10 rounded-full mb-8"
        >
          <Quote className="w-8 h-8 text-primary" />
        </motion.div>

        <div className="relative h-[400px] md:h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-2xl md:text-3xl italic font-medium mb-12 text-white/90 leading-relaxed">
                "{testimonials[current].text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-lg">
                  {testimonials[current].image}
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-bold">{testimonials[current].name}</h4>
                  <p className="text-sm text-white/50">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="p-4 rounded-full glass border border-white/5 hover:border-white/20 transition-all hover:bg-white/5"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <div 
                key={i} 
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-8' : 'bg-white/20'}`}
              />
            ))}
          </div>
          <button 
            onClick={next}
            className="p-4 rounded-full glass border border-white/5 hover:border-white/20 transition-all hover:bg-white/5"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
