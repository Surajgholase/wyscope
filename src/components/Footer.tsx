"use client";

import React from "react";
import Link from "next/link";
import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center font-bold text-xl group-hover:rotate-12 transition-transform">
                W
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter text-white">
                WYSCOPE<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-white/40 leading-relaxed mb-8">
              A youth-led digital innovation agency focused on helping businesses 
              and organizations build powerful online presence.
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <Link 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Services", "Portfolio", "About", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-white/40 hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              {[
                "Web Development",
                "Mobile UI Design",
                "AI Engineering",
                "Cloud Architecture",
                "SEO Strategy",
                "Branding"
              ].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/40 hover:text-secondary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Newsletter</h4>
            <p className="text-white/40 mb-6">Subscribe to get latest news and case studies.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-12 focus:outline-none focus:border-accent transition-colors text-white"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-4 bg-white text-black rounded-xl font-bold hover:bg-accent hover:text-white transition-all overflow-hidden"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-sm">
            © 2026 Wyscope — See Beyond the Possible
          </p>
          <div className="flex gap-8 text-sm font-medium text-white/20">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
