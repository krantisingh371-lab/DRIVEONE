/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Car } from '../types';
import { motion } from 'motion/react';
import { Gauge, Zap, Calendar, GitCompare, Check } from 'lucide-react';
import { CARS } from '../data/cars';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
  onToggleCompare: (car: Car) => void;
  isComparing: boolean;
  key?: string;
}

export default function CarCard({
  car,
  onViewDetails,
  onToggleCompare,
  isComparing,
}: CarCardProps) {
  // Format price helper in Indian Rupees (INR)
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(car.price * 83);

  // Performance category ranking calculations
  // Dynamically scaled based on current fleet boundaries (e.g., best HP and best 0-60 time)
  const maxHp = Math.max(...CARS.map(c => c.horsepower));
  const min060 = Math.min(...CARS.map(c => c.zeroToSixty));
  
  const hpPercent = maxHp > 0 ? Math.min(100, Math.round((car.horsepower / maxHp) * 100)) : 100;
  const zeroSixtyPercent = (5.0 - min060) > 0
    ? Math.min(100, Math.max(0, Math.round(((5.0 - car.zeroToSixty) / (5.0 - min060)) * 100)))
    : 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] transition-all duration-300 hover:border-luxury-gold/60 hover:shadow-[0_15px_40px_rgba(242,125,38,0.1)] hover:-translate-y-1.5"
    >
      {/* Visual Image Shell with Parallax & Kinetic Scanline */}
      <div className="relative h-64 w-full overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent z-10 opacity-90" />

        {/* Dynamic Kinetic Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-full h-full bg-gradient-to-b from-transparent via-luxury-gold/5 to-transparent absolute top-0 left-0 animate-pulse" />
          <div className="absolute top-0 left-0 w-full h-[2px] bg-luxury-gold/30 shadow-[0_0_8px_rgba(242,125,38,0.6)] animate-[bounce_3s_infinite]" />
        </div>

        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <div className="flex flex-col gap-1.5 items-start">
            <span className="rounded-md bg-black/90 px-3 py-1 text-[9px] font-bold tracking-wider text-white border border-white/10 uppercase">
              {car.category}
            </span>
            {car.provenance && (
              <span className="rounded-md bg-luxury-gold/15 px-2 py-0.5 text-[8px] font-bold tracking-widest text-luxury-gold border border-luxury-gold/30 uppercase flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-luxury-gold animate-ping" />
                {car.provenance}
              </span>
            )}
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(car);
            }}
            className={`flex h-8 items-center gap-1.5 rounded-md px-3 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-200 ${
              isComparing
                ? 'bg-luxury-gold text-black font-black'
                : 'bg-black/80 text-slate-300 hover:bg-black hover:text-white border border-white/10'
            }`}
          >
            {isComparing ? (
              <>
                <Check className="h-3 w-3 stroke-[3]" />
                <span>Comparing</span>
              </>
            ) : (
              <>
                <GitCompare className="h-3 w-3 text-luxury-gold" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>

        {/* Year Label - Asymmetrical break-out layout */}
        <div className="absolute bottom-4 left-4 z-20 group-hover:translate-x-1.5 transition-transform duration-300">
          <p className="font-mono text-[10px] font-semibold tracking-[0.25em] text-luxury-gold uppercase">
            {car.year} EDITION
          </p>
          <h3 className="font-display text-2xl font-black text-white italic uppercase tracking-tighter leading-none mt-1">
            {car.brand} <span className="text-luxury-gold font-bold">{car.model}</span>
          </h3>
        </div>
      </div>

      {/* Core Technical Grid */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-5 mb-5">
          {/* Power Stat */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-[#151515] text-luxury-gold">
                <Zap className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Power Out</p>
                <p className="font-mono text-sm font-bold text-white leading-none mt-0.5">{car.horsepower} HP</p>
              </div>
            </div>
            {/* Heatmap level bar */}
            <div className="space-y-1">
              <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                <div 
                  className="bg-luxury-gold h-full rounded-full transition-all duration-500" 
                  style={{ width: `${hpPercent}%` }} 
                />
              </div>
              <div className="flex justify-between text-[8px] font-mono text-slate-600">
                <span>{hpPercent}% of class</span>
                <span>Max: 1,001HP</span>
              </div>
            </div>
          </div>

          {/* 0-60 Acceleration Stat */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-[#151515] text-luxury-gold">
                <Gauge className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">0-60 Speed</p>
                <p className="font-mono text-sm font-bold text-white leading-none mt-0.5">{car.zeroToSixty}s</p>
              </div>
            </div>
            {/* Heatmap level bar */}
            <div className="space-y-1">
              <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                <div 
                  className="bg-luxury-gold h-full rounded-full transition-all duration-500" 
                  style={{ width: `${zeroSixtyPercent}%` }} 
                />
              </div>
              <div className="flex justify-between text-[8px] font-mono text-slate-600">
                <span>{zeroSixtyPercent}% rating</span>
                <span>Best: 2.5s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Brief Pitch / Description */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-6 leading-relaxed">
          {car.description}
        </p>

        {/* Bottom Action Section */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="text-[8px] uppercase tracking-[0.2em] text-slate-500 font-mono">Bespoke Price</p>
            <p className="font-mono text-base font-bold text-white">{formattedPrice}</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onViewDetails(car)}
            className="rounded px-4 py-2 bg-white/5 hover:bg-luxury-gold border border-white/10 hover:border-luxury-gold hover:text-black text-xs font-black uppercase tracking-widest text-white transition-all duration-300 italic"
          >
            Bespoke Config
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
