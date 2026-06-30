/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X, Cpu, KeyRound, Terminal, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

interface ClientVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: (name: string) => void;
}

export default function ClientVerificationModal({
  isOpen,
  onClose,
  onVerified,
}: ClientVerificationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'encrypting' | 'verified'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [tokenCode, setTokenCode] = useState('');

  // Auto-generate code
  useEffect(() => {
    if (isOpen) {
      const chars = '0123456789ABCDEF';
      let result = 'D1-';
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setTokenCode(result);
    } else {
      // reset states
      setStatus('idle');
      setLogs([]);
    }
  }, [isOpen]);

  const runEncryptionSimulation = () => {
    if (!fullName.trim() || !email.trim()) return;
    setStatus('encrypting');

    const sequence = [
      `[SYS] ESTABLISHING ENCRYPTED HANDSHAKE ON PORT 443...`,
      `[SYS] PROTOCOL SECURED VIA SECURE RESILIENT TUNNEL (TLS_AES_256_GCM)`,
      `[SYS] GENERATING CLIENT KEY-PAIR SPEC FOR '${fullName.toUpperCase()}'...`,
      `[SYS] CREATING CRYPTOGRAPHIC CREDENTIALS RECORD...`,
      `[SYS] HASH: SHA-256 (0x${Math.random().toString(16).slice(2, 10).toUpperCase()}f72b683a...)`,
      `[SYS] ASSIGNING SECURE TOKEN BLOCK ${tokenCode}...`,
      `[SYS] DRIVEONE VIP ALLOCATION VERIFIED.`
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < sequence.length) {
        setLogs((prev) => [...prev, sequence[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setStatus('verified');
          onVerified(fullName);
        }, 800);
      }
    }, 450);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden shadow-[0_20px_50px_rgba(242,125,38,0.15)] font-mono"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#050505] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-luxury-gold animate-pulse" />
            <span className="text-[10px] font-black tracking-widest text-white uppercase">DRIVEONE PRIVATE ENCRYPTION PROTOCOL</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal content state engine */}
        <div className="p-6 md:p-8">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="idle-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded bg-[#151515] text-luxury-gold border border-luxury-gold/30 shadow-[0_0_15px_rgba(242,125,38,0.15)] mb-2">
                    <KeyRound className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight italic">Request Private Reserve Pass</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Verify your credentials to register your private luxury client account and view secure allocation slots.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">FULL NAME (PRIMARY OWNER)</label>
                    <input
                      type="text"
                      required
                      placeholder="JONATHAN DE VALOUR"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded border border-white/10 bg-[#050505] px-4 py-3 text-xs text-white placeholder-slate-700 uppercase focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">SECURE CLIENT EMAIL</label>
                    <input
                      type="email"
                      required
                      placeholder="CLIENT@VAULT-CAPITAL.COM"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded border border-white/10 bg-[#050505] px-4 py-3 text-xs text-white placeholder-slate-700 uppercase focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={runEncryptionSimulation}
                    disabled={!fullName.trim() || !email.trim()}
                    className="w-full flex items-center justify-center gap-2 rounded bg-luxury-gold hover:bg-white text-black font-black text-xs uppercase tracking-widest py-3.5 transition italic disabled:opacity-30"
                  >
                    <span>Transmit Verification Code</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {status === 'encrypting' && (
              <motion.div
                key="encrypting-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 bg-[#050505] border border-white/10 rounded px-4 py-3">
                  <div className="h-2 w-2 rounded-full bg-[#F27D26] animate-ping" />
                  <span className="text-[10px] text-[#F27D26] font-bold uppercase tracking-widest">TRANSMITTING LEDGER DATA & WRITING ACCREDITATION CARD</span>
                </div>

                {/* Animated Console logs */}
                <div className="bg-[#050505] border border-white/5 rounded-lg p-4 h-48 overflow-y-auto text-[9px] text-green-400 font-mono space-y-1.5 leading-normal">
                  {logs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 animate-fadeIn">
                      <span className="text-green-600 shrink-0 select-none">{`>`}</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  <span className="inline-block w-2 h-3 bg-green-400 animate-pulse">▊</span>
                </div>

                <div className="text-center font-mono text-[9px] text-slate-600 uppercase tracking-widest animate-pulse">
                  DO NOT SECURELY DISCONNECT FROM THE PRIVATE PORTAL
                </div>
              </motion.div>
            )}

            {status === 'verified' && (
              <motion.div
                key="verified-view"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-center"
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-10 w-10 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight italic">VERIFICATION SECURED</h3>
                  <p className="text-xs text-slate-400 mt-1">Holographic Access Card successfully configured for DriveOne.</p>
                </div>

                {/* The Golden Holographic Digital Certificate Card */}
                <div className="relative mx-auto w-full max-w-sm rounded-xl overflow-hidden border border-luxury-gold/50 bg-[#0E0D0C] p-6 shadow-[0_10px_35px_rgba(242,125,38,0.25)] flex flex-col justify-between text-left h-48 select-none">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(242,125,38,0.15),transparent)] z-0" />
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <h4 className="font-display text-base font-black tracking-tighter italic text-white leading-none">
                        DRIVE<span className="text-luxury-gold">ONE</span>
                      </h4>
                      <p className="text-[7px] text-luxury-gold/60 uppercase tracking-[0.25em] mt-1 font-bold">PRIVATE RESERVE ACCREDITATION</p>
                    </div>
                    <Cpu className="h-5 w-5 text-luxury-gold opacity-80" />
                  </div>

                  <div className="relative z-10">
                    <p className="text-[8px] uppercase tracking-widest text-slate-500 font-bold">AUTHORIZED CLIENT</p>
                    <p className="text-sm font-black text-white tracking-wide uppercase mt-1 italic">{fullName}</p>
                  </div>

                  <div className="flex items-end justify-between border-t border-white/5 pt-3 relative z-10 font-mono">
                    <div>
                      <p className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">SECURE TOKEN KEY</p>
                      <p className="text-xs font-black text-[#F27D26] mt-0.5">{tokenCode}</p>
                    </div>
                    <div>
                      <p className="text-[7px] text-slate-500 font-bold uppercase tracking-wider text-right">STATUS</p>
                      <p className="text-[10px] font-black text-green-400 mt-0.5 flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-ping" />
                        ACTIVE_SECURE
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="w-full rounded bg-white text-black font-black text-xs uppercase tracking-widest py-3.5 transition hover:bg-luxury-gold italic"
                  >
                    Enter Private Reserve Marketplace
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
