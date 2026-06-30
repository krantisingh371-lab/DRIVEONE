/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Car, Inquiry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Check, CheckCircle2, Calculator, ShieldCheck, Truck, KeySquare, BookOpen, ExternalLink } from 'lucide-react';

interface DetailModalProps {
  car: Car | null;
  onClose: () => void;
  onInquirySubmitted: () => void;
}

export default function DetailModal({ car, onClose, onInquirySubmitted }: DetailModalProps) {
  if (!car) return null;

  // Gallery state
  const [activeImage, setActiveImage] = useState(car.image);

  // Financial Calculator states
  const [calcMode, setCalcMode] = useState<'Finance' | 'Lease'>('Finance');
  const [downPayment, setDownPayment] = useState(50000);
  const [interestRate, setInterestRate] = useState(5.9);
  const [term, setTerm] = useState(48); // months

  // Inquiry form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [inquiryType, setInquiryType] = useState<'Purchase' | 'Finance' | 'Lease' | 'Test Drive'>('Purchase');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

// Reset states on car shift
  useEffect(() => {
    setActiveImage(car.image);
    setIsSuccess(false);
    setErrorMsg('');
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    // Adapt default finance/lease term
    setTerm(calcMode === 'Finance' ? 48 : 36);
  }, [car, calcMode]);

  // Heritage states
  const [heritageText, setHeritageText] = useState('');
  const [heritageSources, setHeritageSources] = useState<{ title: string; uri: string }[]>([]);
  const [isHeritageLoading, setIsHeritageLoading] = useState(false);
  const [heritageError, setHeritageError] = useState('');

  // Fetch heritage whenever car changes
  useEffect(() => {
    if (!car) return;
    
    setHeritageText('');
    setHeritageSources([]);
    setHeritageError('');
    setIsHeritageLoading(true);

    fetch('/api/heritage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ carBrand: car.brand, carModel: car.model })
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Could not fetch heritage information');
        }
        return res.json();
      })
      .then(data => {
        setHeritageText(data.text);
        setHeritageSources(data.sources || []);
      })
      .catch(err => {
        console.error(err);
        setHeritageError('Historical archive temporarily offline.');
      })
      .finally(() => {
        setIsHeritageLoading(false);
      });
  }, [car]);

  const renderFormattedText = (text: string) => {
    if (!text) return null;
    return text.split('\n\n').map((paragraph, pIdx) => {
      const parts = paragraph.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={pIdx} className="mb-3 leading-relaxed text-slate-400 text-xs font-mono">
          {parts.map((part, partIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIdx} className="font-bold text-luxury-gold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  // Adjust down payment ranges based on car price
  const maxDownPayment = Math.floor(car.price * 0.6);

  // Real-time financial calculations
  const calculatePayment = () => {
    const principal = car.price - downPayment;
    if (principal <= 0) return 0;

    if (calcMode === 'Finance') {
      const monthlyRate = (interestRate / 100) / 12;
      if (monthlyRate === 0) return principal / term;
      const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      return Math.round(payment);
    } else {
      // Lease Calculation
      const residualFactor = term === 24 ? 0.65 : term === 36 ? 0.58 : 0.52;
      const residualValue = car.price * residualFactor;
      const depreciation = (car.price - residualValue - downPayment) / term;
      // Money Factor conversion from interest rate (approx APR / 2400)
      const moneyFactor = interestRate / 2400;
      const financeFee = (car.price + residualValue) * moneyFactor;
      const payment = depreciation + financeFee;
      return Math.max(0, Math.round(payment));
    }
  };

  const monthlyPayment = calculatePayment();

  // Submit Inquiry handler
  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMsg('Full Name and Email Address are strictly required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: car.id,
          fullName,
          email,
          phone,
          inquiryType,
          message: message || `Bespoke configuration requested for ${car.brand} ${car.model}. Financing/Lease calculation: Down Payment of ₹${(downPayment * 83).toLocaleString('en-IN')}, ${term} months term at ${interestRate}% rate. Estimated payment: ₹${(monthlyPayment * 83).toLocaleString('en-IN')}/mo.`,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server error submitting inquiry.');
      }

      setIsSuccess(true);
      onInquirySubmitted();
    } catch (err: any) {
      setErrorMsg(err.message || 'The acquisition server is temporarily unresponsive. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 md:p-6 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-6xl rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl"
      >
        {/* Top Close Bar */}
        <div className="absolute top-4 right-4 z-30">
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/95 text-slate-400 hover:border-luxury-gold hover:text-white transition-all shadow-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Left Column: Visual Gallery & Specs (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-900 flex flex-col gap-6">
            
            {/* Master Photo Display */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-900 bg-slate-950">
              <img
                src={activeImage}
                alt={car.model}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 right-4 rounded bg-slate-950/80 px-2.5 py-1 text-[9px] font-mono tracking-widest text-slate-400 border border-slate-800">
                ACTIVE GALLERY RENDER
              </span>
            </div>

            {/* Thumbnails list */}
            <div className="grid grid-cols-3 gap-3">
              {car.gallery.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(url)}
                  className={`relative aspect-video overflow-hidden rounded-lg border transition ${
                    activeImage === url ? 'border-luxury-gold ring-1 ring-luxury-gold/50' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt={`${car.model} preview`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            {/* Exquisite Features Card */}
            <div className="rounded-xl border border-slate-900 bg-slate-900/10 p-5 mt-2">
              <h4 className="font-display text-xs font-semibold tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-luxury-gold" />
                Bespoke Engineering Technologies
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {car.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                    <CheckCircle2 className="h-4 w-4 text-luxury-gold shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Heritage Section (Grounded Search Summary) */}
            <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-5 mt-2 flex flex-col gap-4">
              <h4 className="font-display text-xs font-semibold tracking-widest text-slate-400 uppercase flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-luxury-gold" />
                Heritage & Racing Pedigree
              </h4>
              
              {isHeritageLoading ? (
                <div className="space-y-2 animate-pulse font-mono">
                  <div className="h-3 w-[90%] rounded bg-slate-900" />
                  <div className="h-3 w-[95%] rounded bg-slate-900" />
                  <div className="h-3 w-[85%] rounded bg-slate-900" />
                  <div className="h-3 w-[70%] rounded bg-slate-900" />
                </div>
              ) : heritageError ? (
                <p className="font-mono text-xs text-red-400/80 italic">{heritageError}</p>
              ) : heritageText ? (
                <div>
                  <div className="prose prose-invert max-w-none">
                    {renderFormattedText(heritageText)}
                  </div>
                  
                  {/* Grounded Search Sources list */}
                  {heritageSources.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-900 flex flex-col gap-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500">
                        Verified Sources via Google Search:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {heritageSources.map((source, index) => (
                          <a
                            key={index}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-luxury-gold/70 hover:text-luxury-gold transition border border-slate-900 bg-slate-950/80 px-2 py-1 rounded hover:border-luxury-gold/30"
                          >
                            <span className="truncate max-w-[180px]">{source.title}</span>
                            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="font-mono text-xs text-slate-500 italic">No historical records loaded.</p>
              )}
            </div>

            {/* Delivery Guarantees */}
            <div className="grid grid-cols-3 gap-3 text-center border-t border-slate-900 pt-6 mt-2">
              <div className="flex flex-col items-center">
                <ShieldCheck className="h-5 w-5 text-luxury-gold mb-1" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Certified Guard</span>
              </div>
              <div className="flex flex-col items-center">
                <Truck className="h-5 w-5 text-luxury-gold mb-1" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Enclosed Haul</span>
              </div>
              <div className="flex flex-col items-center">
                <KeySquare className="h-5 w-5 text-luxury-gold mb-1" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Immediate Title</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information, Financing Calculator & Intake (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
            
            {/* Header Identity */}
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-luxury-gold uppercase">
                {car.brand} Flagship Collection
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white mt-1">
                {car.model}
              </h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="font-mono text-xs text-slate-400">{car.year} Release</span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-800" />
                <span className="font-mono text-xs text-luxury-gold font-bold">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(car.price * 83)}
                </span>
              </div>
            </div>

            {/* Vehicle spec badge matrix */}
            <div className="grid grid-cols-3 gap-3 bg-slate-950 border border-slate-900 p-4 rounded-xl">
              <div className="text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Power Output</p>
                <p className="font-mono text-sm font-semibold text-white mt-0.5">{car.horsepower} HP</p>
              </div>
              <div className="text-center border-x border-slate-900">
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Acceleration</p>
                <p className="font-mono text-sm font-semibold text-white mt-0.5">{car.zeroToSixty}s (0-60)</p>
              </div>
              <div className="text-center">
                <p className="text-[9px] uppercase tracking-wider text-slate-500">Velocity</p>
                <p className="font-mono text-sm font-semibold text-white mt-0.5">{car.topSpeed} MPH</p>
              </div>
            </div>

            {/* Descriptive block */}
            <p className="text-xs text-slate-400 leading-relaxed">
              {car.description}
            </p>

            {/* Interactive Calculator Tab Block */}
            <div className="rounded-xl border border-slate-900 bg-slate-900/10 p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-luxury-gold" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">Financial Estimator</span>
                </div>
                <div className="flex rounded-md border border-slate-800 bg-slate-950 p-0.5">
                  <button
                    onClick={() => setCalcMode('Finance')}
                    className={`rounded px-3 py-1 text-[10px] font-bold uppercase transition ${
                      calcMode === 'Finance' ? 'bg-luxury-gold text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    Finance
                  </button>
                  <button
                    onClick={() => setCalcMode('Lease')}
                    className={`rounded px-3 py-1 text-[10px] font-bold uppercase transition ${
                      calcMode === 'Lease' ? 'bg-luxury-gold text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    Lease
                  </button>
                </div>
              </div>

              {/* Calculator sliders */}
              <div className="flex flex-col gap-3">
                {/* Down Payment */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                    <span className="text-slate-500 uppercase">Down Payment</span>
                    <span className="text-white font-semibold">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(downPayment * 83)}</span>
                  </div>
                  <input
                    type="range"
                    min="20000"
                    max={maxDownPayment}
                    step="5000"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer rounded-lg bg-slate-900 accent-luxury-gold"
                  />
                  <div className="flex items-center justify-between font-mono text-[8px] text-slate-600 mt-1">
                    <span>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(20000 * 83)}</span>
                    <span>Max: {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(maxDownPayment * 83)}</span>
                  </div>
                </div>

                {/* Terms and Rates Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Term Months */}
                  <div>
                    <label className="block font-mono text-[10px] text-slate-500 uppercase mb-1">Term Length</label>
                    <select
                      value={term}
                      onChange={(e) => setTerm(Number(e.target.value))}
                      className="w-full rounded-md border border-slate-800 bg-slate-950 p-2 font-mono text-xs text-white focus:border-luxury-gold focus:outline-none"
                    >
                      {calcMode === 'Finance' ? (
                        <>
                          <option value="36">36 Months</option>
                          <option value="48">48 Months</option>
                          <option value="60">60 Months</option>
                          <option value="72">72 Months</option>
                        </>
                      ) : (
                        <>
                          <option value="24">24 Months</option>
                          <option value="36">36 Months</option>
                          <option value="48">48 Months</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Interest Rate */}
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] mb-1">
                      <span className="text-slate-500 uppercase">Est. APR</span>
                      <span className="text-white font-semibold">{interestRate}%</span>
                    </div>
                    <select
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full rounded-md border border-slate-800 bg-slate-950 p-2 font-mono text-xs text-white focus:border-luxury-gold focus:outline-none"
                    >
                      <option value="2.9">2.9% Elite Tier</option>
                      <option value="4.9">4.9% Prime Tier</option>
                      <option value="5.9">5.9% Classic Tier</option>
                      <option value="7.9">7.9% Standard Tier</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Monthly payment display output */}
              <div className="flex items-center justify-between border-t border-slate-900 pt-3 mt-1 bg-slate-950/40 p-3 rounded-lg">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                  Estimated {calcMode} Payment
                </span>
                <span className="font-mono text-lg font-bold text-luxury-gold">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(monthlyPayment * 83)}<span className="text-xs text-slate-500 font-normal"> /mo</span>
                </span>
              </div>
            </div>

            {/* Custom Inquiry intake form */}
            <div className="border-t border-slate-900 pt-6">
              <h3 className="font-display text-base font-semibold text-white tracking-tight mb-4 uppercase">
                Submit Acquisition Intake
              </h3>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-green-500/20 bg-green-500/10 p-5 text-center flex flex-col items-center"
                >
                  <CheckCircle2 className="h-10 w-10 text-green-400 mb-2" />
                  <p className="font-display text-sm font-semibold text-green-400 uppercase">Request Transmitted Successfully</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    A dedicated DriveOne Private Portfolio Advisor will contact you within the next 2 hours at <strong className="text-white">{email}</strong> to finalize specifications, discuss custom paint-to-sample allocations, and schedule secure transport logistics.
                  </p>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      onClose();
                    }}
                    className="mt-4 rounded-md bg-green-500/20 hover:bg-green-500/30 text-green-300 px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="flex flex-col gap-4">
                  {errorMsg && (
                    <div className="rounded-md border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
                      {errorMsg}
                    </div>
                  )}

                  {/* Purpose Selector */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryType('Purchase');
                        setInquiryType('Purchase');
                      }}
                      className={`rounded-lg border px-3 py-2 text-left transition text-[11px] font-medium uppercase tracking-wider ${
                        inquiryType === 'Purchase' ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold' : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      Outright Purchase
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType('Test Drive')}
                      className={`rounded-lg border px-3 py-2 text-left transition text-[11px] font-medium uppercase tracking-wider ${
                        inquiryType === 'Test Drive' ? 'bg-luxury-gold/10 border-luxury-gold text-luxury-gold' : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      Track Demonstration
                    </button>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[9px] text-slate-500 uppercase mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Sterling Archer"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-md border border-slate-800 bg-slate-950 p-2.5 text-xs text-white placeholder-slate-600 focus:border-luxury-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] text-slate-500 uppercase mb-1">Direct Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g., client@exclusive.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-md border border-slate-800 bg-slate-950 p-2.5 text-xs text-white placeholder-slate-600 focus:border-luxury-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label className="block font-mono text-[9px] text-slate-500 uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="e.g., +1 (555) 019-2834"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-md border border-slate-800 bg-slate-950 p-2.5 text-xs text-white placeholder-slate-600 focus:border-luxury-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-500 uppercase mb-1">Bespoke Specifications / Special Notes</label>
                    <textarea
                      rows={2}
                      placeholder="Specify paint-to-sample allocations, leather color combos, or dynamic racing tires..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-md border border-slate-800 bg-slate-950 p-2.5 text-xs text-white placeholder-slate-600 focus:border-luxury-gold focus:outline-none"
                    />
                  </div>

                  {/* Submission */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-gradient-to-r from-luxury-gold to-luxury-bronze p-3.5 text-xs font-bold uppercase tracking-widest text-slate-950 shadow-md hover:from-yellow-400 transition"
                  >
                    {isSubmitting ? 'Transmitting Intake...' : `Transmit ${inquiryType} Request`}
                  </motion.button>
                </form>
              )}
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
