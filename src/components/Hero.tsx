/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowDown, Calendar, Menu, Star, Award } from "lucide-react";

export default function Hero() {
  const handleSmoothScroll = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[96vh] md:min-h-screen bg-neutral-950 flex items-center justify-center overflow-hidden"
    >
      {/* Background Graphic with Vignette */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&auto=format&fit=crop&q=80"
          alt="Premium Dinning Scene"
          className="w-full h-full object-cover transform scale-105 filter brightness-35 contrast-105"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Radial and Linear Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-transparent to-neutral-950/85" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/75" />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 w-full z-10 flex flex-col items-center text-center">
        {/* Floating Honor Badge */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center space-x-2 bg-black/40 border border-amber-500/30 px-4 py-1.5 rounded-full mb-6 backdrop-blur-md"
        >
          <Award className="h-4 w-4 text-amber-400 animate-pulse" />
          <span className="text-amber-100 text-xs uppercase tracking-widest font-semibold font-sans">
            Award-winning Gastronomical Excellence
          </span>
        </motion.div>

        {/* Dynamic Main Headings */}
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-tight max-w-4xl"
        >
          Where Culinery <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 italic">Craft</span> Meets Timeless Elegance
        </motion.h1>

        {/* Short luxury tagline */}
        <motion.p
          id="hero-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="text-gray-300 font-sans text-lg md:text-xl max-w-2xl mt-6 font-light leading-relaxed"
        >
          Embark on a pristine sensory odyssey guided by Michelin-tier techniques, 
          organic heirloom agriculture, and spectacular custom hospitality.
        </motion.p>

        {/* Action Buttons (CTAs) */}
        <motion.div
          id="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto"
        >
          <button
            id="hero-view-menu-btn"
            onClick={() => handleSmoothScroll("#menu")}
            className="flex items-center justify-center space-x-2.5 px-8 py-4 sm:py-4.5 rounded-full text-sm font-semibold uppercase tracking-widest text-[#1c1d1f] bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 hover:from-amber-200 hover:to-yellow-400 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-95 transition-all duration-300"
          >
            <Menu className="h-4 w-4" />
            <span>Discover Menu</span>
          </button>
          
          <button
            id="hero-reserve-btn"
            onClick={() => handleSmoothScroll("#reservation")}
            className="flex items-center justify-center space-x-2.5 px-8 py-4 sm:py-4.5 rounded-full text-sm font-semibold uppercase tracking-widest text-white border border-white/45 bg-white/5 hover:bg-white hover:text-[#1c1d1f] active:scale-95 shadow-md backdrop-blur-sm transition-all duration-300"
          >
            <Calendar className="h-4 w-4" />
            <span>Reserve Table</span>
          </button>
        </motion.div>

        {/* Floating Michelin Rating Stamp on the right side */}
        <motion.div
          id="hero-michelin-stamp"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="hidden xl:absolute right-12 bottom-12 p-5 bg-black/55 border border-white/10 rounded-2xl backdrop-blur-md flex flex-col items-center space-y-2 text-center"
        >
          <div className="flex space-x-1">
            <Star className="h-5 w-5 fill-amber-400 text-amber-400 animate-spin-slow" />
            <Star className="h-5 w-5 fill-amber-400 text-amber-400 animate-spin-slow" />
          </div>
          <p className="text-[10px] tracking-[0.3em] font-mono uppercase text-gray-400">
            Rating Guide
          </p>
          <p className="text-white text-xs font-semibold uppercase">
            Michelin Star Level
          </p>
        </motion.div>

        {/* Elegant Scroll Down Mouse Indicator */}
        <motion.div
          id="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 cursor-pointer flex flex-col items-center space-y-1"
          onClick={() => handleSmoothScroll("#menu")}
        >
          <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-mono">
            Scroll to Savor
          </span>
          <ArrowDown className="h-4 w-4 text-amber-500" />
        </motion.div>
      </div>
    </section>
  );
}
