/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MENU_ITEMS } from "../data";
import { MenuCategoryType, MenuItem } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, GlassWater, Sparkles, Flame } from "lucide-react";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryType>("lunch");

  const categories: { key: MenuCategoryType; label: string; icon: any }[] = [
    { key: "breakfast", label: "Sunday Brunch", icon: Coffee },
    { key: "lunch", label: "Lunch Affair", icon: Flame },
    { key: "dinner", label: "Signature Dinner", icon: Sparkles },
    { key: "drinks", label: "Artisanal Libations", icon: GlassWater },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#FAF9F5] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-amber-600 font-mono text-xs uppercase tracking-[0.3em] font-semibold block mb-3">
            Culinary Offerings
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 tracking-tight font-bold">
            Browse Our Digital Menu
          </h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          <p className="text-gray-600 mt-5 text-sm md:text-base font-light font-sans leading-relaxed">
            Every dish is handcrafted by our master chefs utilizing organic hand-harvested ingredients, 
            blending heritage culinary wisdom with revolutionary gastronomy.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                id={`menu-tab-${cat.key}`}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center space-x-2.5 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-sm cursor-pointer ${
                  isActive
                    ? "bg-[#1c1d1f] text-white shadow-md shadow-gray-950/10"
                    : "bg-white text-gray-800 hover:bg-gray-100 hover:text-amber-600 border border-neutral-100"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-amber-400" : "text-gray-400 group-hover:text-amber-500"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          id="menu-items-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: MenuItem, idx: number) => (
              <motion.div
                key={item.id}
                id={`menu-item-card-${item.id}`}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:border-amber-500/20 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Container with Zoom effect */}
                <div className="relative h-64 md:h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Backdrop overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Price Tag Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full border border-neutral-100/40 shadow-md">
                    <span className="font-serif font-bold text-amber-600 text-lg">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Tags list */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-amber-50 text-amber-800 text-[10px] font-semibold font-sans tracking-wide uppercase px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-900 mb-2.5 tracking-tight group-hover:text-amber-600 transition-colors duration-200">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm font-light font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Aesthetic Separation line */}
                  <div className="pt-5 mt-5 border-t border-neutral-100 flex items-center justify-between text-xs text-amber-700 font-medium">
                    <span className="tracking-wider uppercase font-mono text-[10px]">
                      Savor Quality Standard
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="font-sans">Freshly plated</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
