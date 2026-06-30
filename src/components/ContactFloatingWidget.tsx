/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MessageSquare, Send, Check, X, ShieldAlert, Sparkles, User, Briefcase, ExternalLink } from 'lucide-react';

interface ContactFloatingWidgetProps {
  onSwitchTab: (tab: 'fleet' | 'inquiries' | 'chat') => void;
  onOpenVerification: () => void;
  isClientVerified: boolean;
  verifiedClientName: string;
}

export default function ContactFloatingWidget({
  onSwitchTab,
  onOpenVerification,
  isClientVerified,
  verifiedClientName,
}: ContactFloatingWidgetProps) {
  const [rotation, setRotation] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(verifiedClientName || '');
  const [phone, setPhone] = useState('');
  const [requestType, setRequestType] = useState<'Call' | 'WhatsApp' | 'Booking Help'>('Call');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Rotate logo based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setRotation(scrolled * 0.15); // Adjust speed of rotation
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync client name if verified
  useEffect(() => {
    if (isClientVerified && verifiedClientName) {
      setName(verifiedClientName);
    }
  }, [isClientVerified, verifiedClientName]);

  // Click outside listener to close widget
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    try {
      // Proxy to the backend inquiry route or just simulate a prestige client registration
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: 'general-concierge',
          carModel: `VIP Hotline Request (${requestType})`,
          clientName: name,
          clientEmail: 'vip.client@driveone.reserve',
          clientPhone: phone,
          message: `URGENT REQUEST: Prospective client ${name} requested an immediate ${requestType} callback.`,
          financeMode: 'Cash Purchase',
          downPayment: 0,
          loanTerm: 0
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setIsOpen(false);
          setPhone('');
        }, 3000);
      } else {
        throw new Error('Prestige uplink issue');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={widgetRef} className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Contact Options Slide-out Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="mb-4 w-80 sm:w-96 rounded-xl border border-slate-900 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e3001b] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e3001b]"></span>
                </span>
                <h4 className="font-display text-xs font-bold tracking-[0.2em] text-white uppercase italic">
                  QUICK ASSISTANCE & CALLBACK
                </h4>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => {
                  onSwitchTab('chat');
                  setIsOpen(false);
                }}
                className="flex flex-col items-start gap-1 rounded border border-slate-900 bg-slate-900/30 p-3 text-left hover:border-luxury-gold/40 transition group"
              >
                <Sparkles className="h-4 w-4 text-luxury-gold group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">AI Assistant</span>
                <span className="text-[8px] text-slate-500 font-mono">Instant smart support</span>
              </button>
              <button
                onClick={() => {
                  onSwitchTab('inquiries');
                  setIsOpen(false);
                }}
                className="flex flex-col items-start gap-1 rounded border border-slate-900 bg-slate-900/30 p-3 text-left hover:border-luxury-gold/40 transition group"
              >
                <Briefcase className="h-4 w-4 text-[#0066b2] group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">My Enquiries</span>
                <span className="text-[8px] text-slate-500 font-mono">View your booking status</span>
              </button>
            </div>

            {/* Callback Request Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center gap-2 text-[9px] font-mono tracking-widest text-slate-500 uppercase mb-1">
                <span>REQUEST A FREE CALLBACK</span>
              </div>

              <div>
                <label className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1">Request Type</label>
                <div className="grid grid-cols-3 gap-1">
                  {(['Call', 'WhatsApp', 'Booking Help'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRequestType(type)}
                      className={`py-1.5 text-[8px] font-mono uppercase tracking-wider rounded border transition ${
                        requestType === type
                          ? 'border-luxury-gold bg-luxury-gold/10 text-luxury-gold font-bold'
                          : 'border-slate-900 bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1">Client Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isClientVerified}
                    className="w-full bg-slate-950 border border-slate-900 rounded py-2 pl-9 pr-4 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-luxury-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-900 rounded py-2 pl-9 pr-4 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-luxury-gold"
                  />
                </div>
              </div>

              {isSubmitted ? (
                <div className="flex items-center gap-2 justify-center rounded border border-emerald-900/50 bg-emerald-950/20 py-2.5 text-emerald-400 text-[10px] font-mono uppercase tracking-widest">
                  <Check className="h-4 w-4 shrink-0 animate-bounce" />
                  We received your request! Calling you soon.
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-10 flex items-center justify-center gap-2 rounded bg-luxury-gold hover:bg-white text-black font-black uppercase text-[10px] tracking-widest transition-all italic disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  <span>{isSubmitting ? 'Sending...' : 'Request Callback'}</span>
                </button>
              )}
            </form>

            {/* Direct Line Info */}
            <div className="mt-4 pt-3 border-t border-slate-900 flex flex-col gap-1.5 text-center">
              <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-slate-500">
                Call us directly anytime:
              </span>
              <div className="flex justify-between text-[9px] font-mono text-slate-400">
                <span>IN: +91 99999 88888</span>
                <span>GLOBAL: +44 207 123 4567</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Rotating Contact Logo Badge */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-20 w-20 flex items-center justify-center rounded-full bg-black border border-slate-900 shadow-2xl overflow-hidden group focus:outline-none"
        style={{ scrollBehavior: 'smooth' }}
      >
        {/* Dynamic M-signature Tricolor border overlay that is highly responsive */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0066b2] via-[#1c39bb] to-[#e3001b] opacity-20 group-hover:opacity-40 transition-opacity" />

        {/* Rotating SVG circular text path based on scroll position */}
        <motion.div
          style={{ rotate: rotation }}
          className="absolute inset-0 w-full h-full p-1"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-slate-400 font-mono text-[6.5px] tracking-[1.5px] font-bold group-hover:fill-luxury-gold transition-colors duration-300">
            <path
              id="circlePath"
              d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              fill="transparent"
            />
            <text>
              <textPath href="#circlePath" startOffset="0%">
                • QUICK CALLBACK • CONTACT US • DRIVEONE •
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* Inner static solid black sphere with pristine core logo */}
        <div className="absolute h-[46px] w-[46px] rounded-full bg-slate-950 border border-slate-900 flex items-center justify-center shadow-inner group-hover:border-luxury-gold/30 transition-colors duration-300">
          <div className="relative">
            {/* Pulsing signal notification light */}
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-luxury-gold"></span>
            </span>
            {/* Phone/Message dynamic hybrid luxury icon */}
            <MessageSquare className="h-4 w-4 text-white group-hover:text-luxury-gold transition-colors duration-300 group-hover:scale-110" />
          </div>
        </div>
      </motion.button>
    </div>
  );
}
