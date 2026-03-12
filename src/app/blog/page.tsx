"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">Insights & <span className="text-gradient">Innovation</span></h1>
          <p className="text-xl text-white/50 max-w-2xl mb-16">
            Explore the latest trends in AI, web development, and digital strategy from our team of experts.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-video rounded-3xl overflow-hidden glass mb-6 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/10 text-4xl font-bold">
                    POST {i}
                  </div>
                </div>
                <div className="flex gap-4 mb-4">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">Technology</span>
                  <span className="text-xs font-bold text-white/30 tracking-widest uppercase">March 11, 2026</span>
                </div>
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors mb-4">
                  The Future of AI in Modern Web Architecture
                </h3>
                <p className="text-white/50 leading-relaxed">
                  Discover how generative AI is transforming the way we build and scale modern web applications...
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
