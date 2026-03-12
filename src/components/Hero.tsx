"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Generated Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Digital Landscape"
          fill
          className="object-cover opacity-40 grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      {/* Decorative Circles */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-white/10 text-primary text-sm font-semibold mb-6">
            See Beyond the Possible
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tighter mb-8 leading-[1.1]">
            <span className="text-gradient">Wyscope</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-12">
            A youth-led digital innovation agency focused on helping businesses and organizations 
            build powerful online presence through modern web technology.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-primary text-white font-bold text-lg hover:bg-white hover:text-black transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group">
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-full glass border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white translate-x-0.5" />
              </div>
              Watch Showreel
            </button>
          </div>
        </motion.div>

        {/* Client Logos Strip placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 pt-12 border-t border-white/5"
        >
          <p className="text-sm font-medium text-white/30 uppercase tracking-[0.2em] mb-8">
            Trusted by global industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all">
            {["NETFLIX", "GOOGLE", "SPOTIFY", "APPLE", "META"].map((logo) => (
              <span key={logo} className="text-2xl font-bold font-display tracking-widest">{logo}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
