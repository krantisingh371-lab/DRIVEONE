/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, TrendingUp, Cpu, Globe } from 'lucide-react';

const TELEMETRY_ITEMS = [
  { text: "BMW M8 GRAN COUPE: SECURE INTAKE ALLOCATED TO MUMBAI PRIVATE RESERVE PORTFOLIO", icon: Cpu, color: "text-[#F27D26]" },
  { text: "BMW M5 CS: +6.24% VALUE FLUX ENHANCED BY GLOBAL COLLECTOR DEMAND", icon: TrendingUp, color: "text-green-400" },
  { text: "BMW i7 M70: ACTIVE PRIVATE CONFIGURATION DETECTED IN BENGALURU METRO AREA", icon: Globe, color: "text-blue-400" },
  { text: "BMW ALPINA B8: PRIVATE DEPOSIT RECEIVED // ENCLOSED TRANSPORT EN ROUTE TO NEW DELHI", icon: ShieldAlert, color: "text-purple-400" },
  { text: "BMW XM LABEL RED: 1-OF-500 ACQUISITION CONFIRMED IN HYDERABAD PRIVATE SECTOR", icon: TrendingUp, color: "text-amber-400" }
];

export default function LiveMarketTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TELEMETRY_ITEMS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = TELEMETRY_ITEMS[index];
  const Icon = current.icon;

  return (
    <div className="w-full bg-[#050505] border border-white/10 rounded-lg py-2.5 px-4 overflow-hidden flex items-center justify-between gap-4 font-mono text-[10px] tracking-wider">
      <div className="flex items-center gap-2 text-white/50 border-r border-white/10 pr-4 shrink-0">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
        </span>
        <span className="font-bold text-white uppercase text-[9px]">LIVE TELEMETRY FEED</span>
      </div>

      <div className="flex-1 overflow-hidden relative h-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0 flex items-center gap-2 font-mono text-white/90 text-[9px] uppercase font-bold"
          >
            <Icon className={`h-3 w-3 ${current.color}`} />
            <span className={current.color}>{current.text.split('//')[0]}</span>
            {current.text.includes('//') && (
              <span className="text-white/40">// {current.text.split('//')[1]}</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="hidden md:flex items-center gap-4 text-white/40 text-[9px] shrink-0 font-bold">
        <span>EST: +0.22% FLUX</span>
        <span>SYS_STATUS: ACTIVE</span>
      </div>
    </div>
  );
}
