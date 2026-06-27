/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RESTAURANT_INFO } from "../data";
import { Award, Clock, Leaf, Shield, User } from "lucide-react";

export default function AboutSection() {
  const { tagline, description, chef, hours, stats } = RESTAURANT_INFO;

  return (
    <section id="about" className="py-24 bg-[#FAF9F5] scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-amber-600 font-mono text-xs uppercase tracking-[0.3em] font-semibold block">
              Our Heritage & Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900 tracking-tight font-bold">
              Gastronomy Crafted <br />With Soul & Integrity
            </h2>
            <div className="h-0.5 w-16 bg-amber-500" />
            
            <p className="font-serif text-lg text-amber-900 italic font-medium">
              "{tagline}"
            </p>
            <p className="text-gray-600 font-sans text-sm md:text-base font-light leading-relaxed">
              {description}
            </p>
            
            {/* Core Values badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center space-x-3 bg-white p-4.5 rounded-2xl border border-neutral-100 shadow-sm">
                <div id="about-value-1" className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">100% Organic</h4>
                  <p className="text-gray-400 text-[11px]">Direct farm-to-table supply</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 bg-white p-4.5 rounded-2xl border border-neutral-100 shadow-sm">
                <div id="about-value-2" className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Culinary Rigor</h4>
                  <p className="text-gray-400 text-[11px]">No synthetic chemical agents</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Showcase (Story Photo) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl z-10 border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"
                alt="Chef plating exquisite recipe"
                className="w-full h-full object-cover transform hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Gold Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-100 rounded-full filter blur-xl opacity-70" />
            <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-amber-200/40 rounded-full filter blur-xl opacity-60" />
          </div>
        </div>

        {/* Dynamic Numerical Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 bg-white border border-neutral-100 rounded-3xl p-8 md:p-12 shadow-md mb-24">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1.5 border-r last:border-r-0 border-neutral-100">
              <span className="font-serif text-3xl md:text-4xl lg:text-5xl font-black text-amber-600 block">
                {stat.value}
              </span>
              <span className="text-gray-500 text-[11px] font-sans font-semibold uppercase tracking-wider block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Chef Introduction & Opening Hours Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Chef Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-100 shadow-sm p-8 flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden shadow-md flex-shrink-0 border-2 border-amber-100">
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2 bg-amber-50 px-3 py-1 rounded-md text-amber-800 text-[10px] font-semibold tracking-wider uppercase inline-block">
                <User className="h-3 w-3" />
                <span>Meet Our Visionary</span>
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-900">
                {chef.name}
              </h3>
              <p className="text-amber-600 text-xs tracking-wider uppercase font-medium -mt-1">
                {chef.role}
              </p>
              <div className="h-px bg-neutral-100 w-full" />
              <p className="text-gray-500 text-xs md:text-sm font-light leading-relaxed">
                {chef.bio}
              </p>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="lg:col-span-5 bg-gray-900 rounded-3xl p-8 md:p-10 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-32 h-32 bg-amber-500/10 rounded-full filter blur-xl" />
            
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-amber-400" />
                <h3 className="font-serif text-xl md:text-2xl font-bold tracking-tight">
                  Opening Schedules & Hours
                </h3>
              </div>
              <p className="text-gray-400 font-sans text-xs leading-relaxed">
                Please refer below lock hours for dining scheduling. Walk-in seating stops 30 minutes before closing time.
              </p>
              
              <div className="space-y-3 pt-2">
                {hours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs md:text-sm">
                    <span className="text-gray-300 font-medium">{item.days}</span>
                    <span className="font-mono text-amber-400 text-right">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">
                  Location Coordinates
                </span>
                <span className="text-white text-xs font-semibold">
                  472 Gourmet Blvd, NY
                </span>
              </div>
              <div className="inline-flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs hover:bg-white/10 transition-colors">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-gray-300">Valet Parking Available</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
