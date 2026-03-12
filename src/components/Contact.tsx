"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Side: Info */}
          <div className="flex-1">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              Ready to <span className="text-gradient">Innovate?</span>
            </h2>
            <p className="text-xl text-white/50 mb-12 max-w-lg">
              Partner with us to build the future of your business. Drop us a line and 
              let's start something extraordinary.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-colors">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white/30 uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-xl font-medium">wyscopesolutions@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border border-white/5 group-hover:border-secondary/50 transition-colors">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white/30 uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-xl font-medium">+91 7219358952</p>
                </div>
              </div>


            </div>
          </div>

          {/* Right Side: Form */}
          <div className="flex-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] border border-white/10"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/50 pl-2">FULL NAME</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/50 pl-2">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/50 pl-2">CHOOSE SERVICE</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors text-white appearance-none">
                    <option className="bg-dark">Web Development</option>
                    <option className="bg-dark">Mobile Design</option>
                    <option className="bg-dark">AI Solutions</option>
                    <option className="bg-dark">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/50 pl-2">YOUR MESSAGE</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your project..." 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary transition-colors text-white resize-none"
                  ></textarea>
                </div>

                <button className="w-full py-5 rounded-2xl bg-white text-black font-bold text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3 group">
                  Send Message
                  <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
