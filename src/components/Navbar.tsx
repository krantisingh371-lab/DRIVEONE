/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Compass, GitCompare, Briefcase, Sparkles, Activity, Clock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CARS } from '../data/cars';
import { Car } from '../types';

interface NavbarProps {
  activeTab: 'fleet' | 'inquiries' | 'chat';
  setActiveTab: (tab: 'fleet' | 'inquiries' | 'chat') => void;
  compareCount: number;
  inquiryCount: number;
  onOpenCompare: () => void;
  onSelectCar: (car: Car) => void;
}

const TELEMETRY_UPDATES = [
  "BMW M5 COMPETITION (2023): ₹1.17 CRORE // CURRENTLY IN HIGH DEMAND",
  "BMW M3 TOURER: VALUE INCREASING // SYMBOL OF GERMAN PERFORMANCE",
  "BMW M2 COUPE: AGILE MANUAL SPORTS CAR // BOOK A TEST DRIVE",
  "BMW ALPINA B8: HIGH PERFORMANCE GRAND TOURER // EXCLUSIVE COMFORT",
  "BMW XM LABEL RED: LIMITED EDITION HYBRID POWERHOUSE // EXTREMELY RARE",
  "BMW M8 COMPETITION: HIGHEST TRACK PERFORMANCE // EXCELLENT COMFORT",
];

export default function Navbar({
  activeTab,
  setActiveTab,
  compareCount,
  inquiryCount,
  onOpenCompare,
  onSelectCar,
}: NavbarProps) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [timeStr, setTimeStr] = useState('22:58:07');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const tickerInterval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TELEMETRY_UPDATES.length);
    }, 4500);

    const clockInterval = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toUTCString().substring(17, 25));
    }, 1000);

    return () => {
      clearInterval(tickerInterval);
      clearInterval(clockInterval);
    };
  }, []);

  const navItems = [
    { id: 'fleet', label: 'Our Cars', icon: Compass },
    { id: 'chat', label: 'AI Assistant', icon: Sparkles },
    { id: 'inquiries', label: 'My Enquiries', icon: Briefcase },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-900 bg-slate-950/90 backdrop-blur-md">
      {/* Slim, high-contrast Market Telemetry ticker bar */}
      <div className="w-full bg-black border-b border-slate-900/60 py-1 px-6 sm:px-8 flex items-center justify-between text-[9px] font-mono tracking-[0.2em] text-white/90 relative overflow-hidden">
        {/* Subtle background tech grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_100%] pointer-events-none opacity-50" />
        
        <div className="flex items-center gap-2 shrink-0 relative z-10">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e3001b] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#e3001b]"></span>
          </span>
          <span className="font-extrabold text-white flex items-center gap-1.5">
            <Activity className="h-3 w-3 text-[#0066b2] animate-pulse" />
            M DIVISION TELEMETRY
          </span>
        </div>

        <div className="flex-1 overflow-hidden relative h-4 mx-4 z-10 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={tickerIndex}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center gap-2 font-mono text-[9px] uppercase font-bold text-slate-400"
            >
              <span className="text-luxury-gold">//</span>
              <span>{TELEMETRY_UPDATES[tickerIndex]}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-slate-500 text-[8px] font-bold shrink-0 relative z-10">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            UTC: {timeStr}
          </span>
          <span className="text-[#0066b2]">SYS_OK</span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        {/* Brand Identity Logo */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex h-10 w-10 items-center justify-center rounded border border-[#0066b2]/30 bg-gradient-to-br from-slate-900 to-black text-luxury-gold font-display font-bold text-lg shadow-[0_0_15px_rgba(0,102,178,0.1)] relative overflow-hidden group"
          >
            {/* Minimal M-Tricolor accent strip inside the logo box */}
            <div className="absolute top-0 left-0 h-full w-[3px] bg-gradient-to-b from-[#0066b2] via-[#1c39bb] to-[#e3001b]" />
            <span className="ml-[3px]">D1</span>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-display text-2xl font-black tracking-tighter italic text-white">
              DRIVE<span className="text-luxury-gold font-black">ONE</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500">
              Elite Fleet
            </span>
          </div>
        </div>

        {/* Navigation Tabs - Motorsport style */}
        <nav className="hidden md:flex items-center gap-2 rounded border border-slate-900 bg-black/60 p-1 relative overflow-hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group relative flex items-center gap-2 px-5 py-3 text-[10px] font-bold tracking-[0.2em] uppercase italic transition-all duration-300 font-mono focus:outline-none ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 relative z-10 transition-transform group-hover:scale-110 duration-300 ${isActive ? 'text-luxury-gold' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="relative z-10">{item.label}</span>
                
                {/* Active Underline with sliding tricolor animation */}
                {isActive && (
                  <motion.div
                    layoutId="nav-line-active"
                    className="absolute bottom-0 left-0 h-[2.5px] w-full bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Hover Underline (M-signature tricolor gradient) */}
                {!isActive && (
                  <div className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover:w-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Model Choice Dropdown Selector */}
          <div className="relative" ref={dropdownRef}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="group relative flex items-center gap-2 overflow-hidden rounded border border-slate-900 bg-slate-950 px-4 py-2.5 font-mono text-[10px] font-bold uppercase italic tracking-[0.18em] text-slate-300 hover:text-white hover:border-slate-800 transition-all duration-300 focus:outline-none"
            >
              <Compass className={`h-4 w-4 text-luxury-gold transition-transform duration-500 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              <span>Select Car</span>
              <ChevronDown className="h-3 w-3 text-slate-500 transition-transform duration-300" />
              
              {/* M-signature tricolor gradient underline on hover */}
              <div className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover:w-full" />
            </motion.button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-64 origin-top-right rounded border border-slate-900 bg-black p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 select-none"
                >
                  <div className="px-3 py-1.5 border-b border-slate-900 mb-1 flex items-center justify-between">
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-slate-500 font-extrabold">
                      BMW M Models
                    </span>
                    <span className="text-[7px] font-mono text-luxury-gold tracking-[0.1em]">// ACTIVE</span>
                  </div>
                  {CARS.map((car) => (
                    <button
                      key={car.id}
                      onClick={() => {
                        onSelectCar(car);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded text-[10px] font-mono uppercase tracking-wider text-slate-300 hover:text-white hover:bg-slate-900/50 transition-all relative overflow-hidden group/item flex items-center justify-between"
                    >
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-white group-hover/item:text-luxury-gold transition-colors duration-200">
                          {car.model}
                        </span>
                        <span className="text-[8px] text-slate-500 font-sans tracking-normal font-normal">
                          {car.brand} • {car.year}
                        </span>
                      </div>
                      <span className="text-slate-400 text-[9px] font-bold shrink-0 ml-2 font-mono">
                        ₹{(car.price * 110).toLocaleString('en-IN')}
                      </span>
                      
                      {/* BMW M-signature tricolor hover strip */}
                      <div className="absolute left-0 top-0 bottom-0 w-0 bg-gradient-to-b from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover/item:w-[3px]" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Comparison Panel Trigger */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenCompare}
            className="group relative flex items-center gap-2 overflow-hidden rounded border border-slate-900 bg-slate-950 px-4 py-2.5 font-mono text-[10px] font-bold uppercase italic tracking-[0.18em] text-slate-300 hover:text-white hover:border-slate-800 transition-all duration-300 focus:outline-none"
          >
            <GitCompare className="h-4 w-4 text-luxury-gold transition-transform group-hover:rotate-12 duration-300" />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 ? (
              <span className="flex h-5 w-5 items-center justify-center rounded bg-gradient-to-r from-[#0066b2] to-[#e3001b] font-mono text-[9px] font-black text-white ml-1">
                {compareCount}
              </span>
            ) : (
              <span className="hidden sm:inline-block font-mono text-[9px] text-slate-500 ml-1">
                (0)
              </span>
            )}

            {/* Hover Underline (M-signature tricolor gradient) */}
            <div className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover:w-full" />
          </motion.button>

          {/* Quick AI Concierge Trigger (Mobile friendly) */}
          <button
            onClick={() => setActiveTab('chat')}
            className="group relative md:hidden flex h-10 w-10 items-center justify-center rounded border border-slate-900 bg-slate-950 text-slate-400 hover:text-white transition-all duration-300 focus:outline-none"
            aria-label="AI Concierge"
          >
            <Sparkles className="h-4 w-4 text-luxury-gold" />
            <div className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover:w-full" />
          </button>

          {/* My Enquiries Mobile tab */}
          <button
            onClick={() => setActiveTab('inquiries')}
            className="group relative md:hidden flex h-10 w-10 items-center justify-center rounded border border-slate-900 bg-slate-950 text-slate-400 hover:text-white transition-all duration-300 focus:outline-none"
            aria-label="My Enquiries"
          >
            <Briefcase className="h-4 w-4 text-slate-500 group-hover:text-slate-300" />
            {inquiryCount > 0 && (
              <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-[#e3001b] border border-black animate-pulse" />
            )}
            <div className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] transition-all duration-300 group-hover:w-full" />
          </button>
        </div>
      </div>
    </header>
  );
}
