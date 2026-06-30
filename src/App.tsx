/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Sparkles, TrendingUp, Compass, Bot, Check, HelpCircle, ShieldCheck, X, ChevronRight, GitCompare } from 'lucide-react';

import Navbar from './components/Navbar';
import CarCard from './components/CarCard';
import DetailModal from './components/DetailModal';
import ComparePanel from './components/ComparePanel';
import AiConcierge from './components/AiConcierge';
import InquiryManager from './components/InquiryManager';
import LiveMarketTicker from './components/LiveMarketTicker';
import ClientVerificationModal from './components/ClientVerificationModal';
import ContactFloatingWidget from './components/ContactFloatingWidget';

import { CARS } from './data/cars';
import { Car } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'fleet' | 'inquiries' | 'chat'>('fleet');
  
  // Selection and Comparison state
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [comparedCars, setComparedCars] = useState<Car[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [inquiryCount, setInquiryCount] = useState(1); // Default to initial inbox seed

  // Interactive filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'power-desc'>('price-desc');

  // Client Verification and Accreditation states
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [isClientVerified, setIsClientVerified] = useState(false);
  const [verifiedClientName, setVerifiedClientName] = useState('');

  // Load client verification state on mount
  useEffect(() => {
    const verified = localStorage.getItem('d1_client_verified') === 'true';
    const name = localStorage.getItem('d1_client_name') || '';
    if (verified) {
      setIsClientVerified(true);
      setVerifiedClientName(name);
    }
  }, []);

  const handleVerifyClient = (name: string) => {
    setIsClientVerified(true);
    setVerifiedClientName(name);
    localStorage.setItem('d1_client_verified', 'true');
    localStorage.setItem('d1_client_name', name);
  };

  // Load active inquiry count from database session
  const updateInquiryCount = async () => {
    try {
      const response = await fetch('/api/inquiries');
      if (response.ok) {
        const data = await response.json();
        setInquiryCount(data.length);
      }
    } catch (err) {
      console.warn('Inquiry tracking offline:', err);
    }
  };

  useEffect(() => {
    updateInquiryCount();
  }, []);

  // Filter options
  const BRANDS = ['All', ...Array.from(new Set(CARS.map(c => c.brand)))];
  const FUELS = ['All', 'Petrol', 'Hybrid', 'Electric'];

  // Handle addition/removal from comparison
  const handleToggleCompare = (car: Car) => {
    setComparedCars((prev) => {
      const alreadyIn = prev.some(c => c.id === car.id);
      if (alreadyIn) {
        return prev.filter(c => c.id !== car.id);
      } else {
        if (prev.length >= 3) {
          // Absolute ceiling constraint: maximum 3 vehicles can be compared
          return prev;
        }
        return [...prev, car];
      }
    });
  };

  const handleRemoveCompare = (car: Car) => {
    setComparedCars((prev) => prev.filter(c => c.id !== car.id));
  };

  // Filter & Sort math
  const filteredCars = CARS.filter((car) => {
    const matchesSearch = `${car.brand} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
    const matchesFuel = selectedFuel === 'All' || car.fuelType === selectedFuel;
    
    return matchesSearch && matchesBrand && matchesFuel;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'power-desc') return b.horsepower - a.horsepower;
    return 0;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-luxury-gold/30 selection:text-white">
      
      {/* Premium Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        compareCount={comparedCars.length}
        inquiryCount={inquiryCount}
        onOpenCompare={() => setIsCompareOpen(true)}
        onSelectCar={(car) => setSelectedCar(car)}
      />

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10 sm:px-8">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: FLEET BOUTIQUE GALLERY */}
          {activeTab === 'fleet' && (
            <motion.div
              key="fleet-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Live Market Telemetry Ticker */}
              <LiveMarketTicker />

              {/* Bold Typography Hero Section with BMW M5 Background */}
              <div 
                className="relative overflow-hidden rounded-2xl border border-white/10 p-8 sm:p-12 md:p-16 bg-cover bg-center"
                style={{ 
                  backgroundImage: "linear-gradient(to right, rgba(3, 7, 18, 0.95) 40%, rgba(3, 7, 18, 0.3) 100%), url('https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1600&q=80')" 
                }}
              >
                
                {/* Massive D1 Background Text */}
                <div className="absolute -left-10 top-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none hidden md:block">
                  <h2 className="text-[20vw] font-black italic leading-none">D1</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                  {/* Left Branding block */}
                  <div className="lg:col-span-7 flex flex-col justify-center text-left">
                    <span className="text-luxury-gold text-xs font-bold uppercase tracking-[0.4em] block mb-4 drop-shadow">
                      Signature Performance
                    </span>
                    
                    <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] italic tracking-tighter uppercase mb-6 text-white drop-shadow-md">
                      Raw<br/>Prestige
                    </h1>

                    <p className="max-w-md text-sm text-white/75 leading-relaxed font-light drop-shadow">
                      A curated destination for the world’s most significant automotive achievements. Engineered for the visionary.
                    </p>

                    <div className="mt-8 flex items-center gap-8 border-t border-white/10 pt-6">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-widest text-white/50 mb-1">Curated Units</span>
                        <span className="text-2xl font-mono text-white">1,240</span>
                      </div>
                      <div className="h-8 w-[1px] bg-white/15"></div>
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-widest text-white/50 mb-1">Global Partners</span>
                        <span className="text-2xl font-mono text-white">42</span>
                      </div>
                      <div className="h-8 w-[1px] bg-white/15"></div>
                      <div className="flex flex-col text-left">
                        <button
                          onClick={() => setShowVerificationModal(true)}
                          className="flex flex-col items-start text-left focus:outline-none group/btn cursor-pointer"
                        >
                          <span className="text-[9px] uppercase tracking-widest text-white/50 mb-1 group-hover/btn:text-luxury-gold transition-colors">Client Access</span>
                          {isClientVerified ? (
                            <span className="text-xs uppercase tracking-wider text-green-400 font-bold flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                              ✓ Verified: {verifiedClientName.split(' ')[0]}
                            </span>
                          ) : (
                            <span className="text-xs uppercase tracking-wider text-luxury-gold font-bold underline decoration-dotted underline-offset-4 group-hover/btn:text-white transition-colors">
                              Request Pass →
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right side teaser: Featured Vehicle Specs in theme style */}
                  <div className="lg:col-span-5 bg-black/60 border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between backdrop-blur-md">
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-bold mb-1">Featured Vehicle</p>
                          <h3 className="text-xl font-bold italic tracking-tight uppercase text-white">2023 BMW M5 CS</h3>
                        </div>
                        <span className="text-[10px] font-mono py-1 px-2.5 bg-black/80 border border-luxury-gold/30 rounded text-luxury-gold">
                          ₹1,17,86,000
                        </span>
                      </div>

                      {/* Specification Cards */}
                      <div className="space-y-3 text-xs">
                        <div className="p-3 border border-white/5 bg-white/[0.01] rounded">
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] uppercase text-white/40 tracking-widest">Acceleration (0-60)</span>
                            <span className="text-lg font-bold tracking-tighter text-white">2.9s</span>
                          </div>
                          <div className="w-full bg-white/5 h-1 mt-2">
                            <div className="bg-luxury-gold h-full w-[98%]"></div>
                          </div>
                        </div>

                        <div className="p-3 border border-white/5 bg-white/[0.01] rounded">
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] uppercase text-white/40 tracking-widest">Top Speed</span>
                            <span className="text-lg font-bold tracking-tighter text-white">190 MPH</span>
                          </div>
                          <div className="w-full bg-white/5 h-1 mt-2">
                            <div className="bg-luxury-gold h-full w-[94%]"></div>
                          </div>
                        </div>

                        <div className="p-3 border border-white/5 bg-white/[0.01] rounded">
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] uppercase text-white/40 tracking-widest">Power Output</span>
                            <span className="text-lg font-bold tracking-tighter text-white">627 HP</span>
                          </div>
                          <div className="w-full bg-white/5 h-1 mt-2">
                            <div className="bg-luxury-gold h-full w-[96%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        const target = document.querySelector('input[placeholder*="Search"]');
                        if (target) {
                          (target as HTMLInputElement).focus();
                        }
                      }}
                      className="w-full mt-6 py-3.5 bg-luxury-gold text-black font-black uppercase text-xs tracking-[0.3em] italic hover:bg-white hover:text-black transition-colors"
                    >
                      Explore The Collection
                    </button>
                  </div>
                </div>
              </div>

              {/* Advanced Bento-Filter Module */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/10 p-5 sm:p-6 backdrop-blur-sm space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  
                  {/* Search input with custom icons */}
                  <div className="relative flex-1 max-w-lg">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search Porsche, Hybrid V12, track-focused supercars..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 p-3 pl-11 text-xs text-white placeholder-slate-600 focus:border-luxury-gold focus:outline-none"
                    />
                  </div>

                  {/* Filter action controllers */}
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    
                    {/* Fuel type */}
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-luxury-gold" />
                      <span className="text-slate-500 font-mono text-[10px] uppercase">Engine Type</span>
                      <div className="flex rounded-md border border-slate-800 bg-slate-950 p-0.5">
                        {FUELS.map((f) => (
                          <button
                            key={f}
                            onClick={() => setSelectedFuel(f)}
                            className={`rounded px-2.5 py-1 text-[10px] font-bold uppercase transition ${
                              selectedFuel === f ? 'bg-luxury-gold text-slate-950' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sorting criteria */}
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-mono text-[10px] uppercase">Order</span>
                      <select
                        value={sortBy}
                        onChange={(e: any) => setSortBy(e.target.value)}
                        className="rounded-md border border-slate-800 bg-slate-950 p-2 font-mono text-[10px] text-white uppercase focus:border-luxury-gold focus:outline-none cursor-pointer"
                      >
                        <option value="price-desc">Price: High to Low</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="power-desc">Performance: Power (HP)</option>
                      </select>
                    </div>

                  </div>
                </div>

                {/* Brand selection carousel pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-slate-900 pt-4 scrollbar-none">
                  <span className="font-mono text-[10px] text-slate-500 uppercase mr-3">Exquisite Marques:</span>
                  {BRANDS.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`rounded px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                        selectedBrand === brand
                          ? 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/30'
                          : 'bg-slate-950 border border-slate-900 text-slate-400 hover:border-slate-800 hover:text-white'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fleet Matrix Grid */}
              {filteredCars.length === 0 ? (
                <div className="py-24 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/10">
                  <p className="font-display text-lg font-semibold text-slate-400">No Matching Luxury Vehicles</p>
                  <p className="text-xs text-slate-500 mt-1">Try resetting your marque filter or expanding your propulsion requirements.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                  {filteredCars.map((car) => (
                    <CarCard
                      key={car.id}
                      car={car}
                      onViewDetails={setSelectedCar}
                      onToggleCompare={handleToggleCompare}
                      isComparing={comparedCars.some(c => c.id === car.id)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: AI CONCIERGE CHAT ENGINE */}
          {activeTab === 'chat' && (
            <motion.div
              key="chat-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="border-b border-slate-900 pb-4">
                <h2 className="font-display text-2xl font-bold text-white uppercase tracking-tight">
                  Portfolio Consultation
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Interact with our custom luxury automotive intelligence to choose models, review lease terms, or compare track behavior.
                </p>
              </div>

              <AiConcierge onSuggestCar={(id) => {
                const found = CARS.find(c => c.id === id);
                if (found) setSelectedCar(found);
              }} />
            </motion.div>
          )}

          {/* TAB 3: ACQUISITIONS LEDGER */}
          {activeTab === 'inquiries' && (
            <motion.div
              key="inquiries-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <InquiryManager />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating comparison status drawer (if not fully open, and items exist) */}
      <AnimatePresence>
        {comparedCars.length > 0 && !isCompareOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-30 w-[92%] max-w-xl"
          >
            <div className="rounded-xl border border-white/15 bg-black/95 backdrop-blur-md p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex h-8 w-8 items-center justify-center rounded bg-[#151515] text-luxury-gold">
                  <GitCompare className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-mono font-bold">Compare Ledger</h4>
                  <p className="text-[11px] text-white font-semibold">{comparedCars.length}/3 selected</p>
                </div>
              </div>

              {/* Thumbnails list */}
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((idx) => {
                  const car = comparedCars[idx];
                  return (
                    <div 
                      key={idx} 
                      className={`h-11 w-11 rounded border flex items-center justify-center relative overflow-hidden ${
                        car ? 'border-[#F27D26]/60 bg-black' : 'border-white/5 bg-white/[0.02] border-dashed'
                      }`}
                    >
                      {car ? (
                        <>
                          <img 
                            src={car.image} 
                            alt={car.model} 
                            className="h-full w-full object-cover" 
                          />
                          {/* Hover to quick delete */}
                          <button
                            onClick={() => handleRemoveCompare(car)}
                            className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-red-400"
                            title="Remove"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </>
                      ) : (
                        <span className="text-[8px] font-mono text-slate-700 font-bold">+{3 - comparedCars.length - (idx - comparedCars.length)}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setIsCompareOpen(true)}
                className="flex h-11 items-center gap-2 rounded bg-luxury-gold hover:bg-white text-black font-black uppercase text-[10px] tracking-widest px-4 transition-all italic"
              >
                <span>Launch Analysis</span>
                <ChevronRight className="h-3.5 w-3.5 stroke-[3]" />
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 1: VEHICLE BESPOKE CONFIGURATION DETAILS */}
      <AnimatePresence>
        {selectedCar && (
          <DetailModal
            car={selectedCar}
            onClose={() => setSelectedCar(null)}
            onInquirySubmitted={() => {
              updateInquiryCount();
            }}
          />
        )}
      </AnimatePresence>

      {/* MODAL 2: AUTOMOTIVE COMPARING MATRIX DRAWER */}
      <AnimatePresence>
        {isCompareOpen && (
          <ComparePanel
            isOpen={isCompareOpen}
            onClose={() => setIsCompareOpen(false)}
            comparedCars={comparedCars}
            onRemoveCar={handleRemoveCompare}
            onViewDetails={(car) => {
              setSelectedCar(car);
            }}
          />
        )}
      </AnimatePresence>

      {/* MODAL 3: PRIVATE VERIFICATION AND ACCREDITATION GATE */}
      <AnimatePresence>
        {showVerificationModal && (
          <ClientVerificationModal
            isOpen={showVerificationModal}
            onClose={() => setShowVerificationModal(false)}
            onVerified={handleVerifyClient}
          />
        )}
      </AnimatePresence>

      {/* FLOATING CONTACT & CONCIERGE WIDGET */}
      <ContactFloatingWidget
        onSwitchTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenVerification={() => setShowVerificationModal(true)}
        isClientVerified={isClientVerified}
        verifiedClientName={verifiedClientName}
      />

      {/* Corporate Luxury Footer */}
      <footer className="border-t border-white/10 bg-[#050505] py-12 px-6 mt-16 text-xs text-slate-400 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
              <span className="font-display text-2xl font-black tracking-tighter italic text-white">
                DRIVE<span className="text-luxury-gold font-black">ONE</span>
              </span>
              <span className="text-[9px] text-white/30 font-mono tracking-widest uppercase">
                PRIVATE RESERVE LUXURY MARKETPLACE
              </span>
            </div>

            <div className="hidden lg:flex h-8 w-[1px] bg-white/10" />

            <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest text-white/50">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Market Feed</span>
              </div>
              <span className="text-white/20">|</span>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-luxury-gold animate-pulse" />
                <span>Current global waitlist: <strong className="text-white font-mono">14</strong> prospective buyers</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-white/80">
            <span>Geneva</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Dubai</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>London</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Miami</span>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4 text-[10px] text-white/30">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} DriveOne Luxury Automotive LLC. All Rights Reserved. Private client allocations are handled exclusively under strict NDAs. Logistics executed via fully enclosed luxury transport.
          </p>
          <p className="shrink-0">
            Strictly invitation-only marketplace access.
          </p>
        </div>
      </footer>
    </div>
  );
}
