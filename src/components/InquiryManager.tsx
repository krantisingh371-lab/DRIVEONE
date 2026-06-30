/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { motion } from 'motion/react';
import { Briefcase, Calendar, RefreshCw, ChevronRight, FileText, BadgeDollarSign, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function InquiryManager() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/inquiries');
      if (!response.ok) {
        throw new Error('Failed to retrieve active portfolio acquisitions.');
      }
      const data = await response.json();
      setInquiries(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Intake service is currently unresponsive.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price * 83);
  };

  const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Portfolio Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-900 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-luxury-gold" />
            <span className="font-mono text-xs font-semibold tracking-wider text-luxury-gold uppercase">DriveOne Portfolio Ledger</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white tracking-tight mt-1">
            Active Acquisitions & Bookings
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review status logs, custom allocations, and track demonstration bookings compiled for your profile.
          </p>
        </div>

        <button
          onClick={fetchInquiries}
          disabled={loading}
          className="flex h-9 items-center gap-2 rounded-lg border border-slate-800 hover:border-luxury-gold bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin text-luxury-gold' : ''}`} />
          <span>Sync Status</span>
        </button>
      </div>

      {/* Main Body Grid */}
      {loading ? (
        <div className="py-20 text-center flex flex-col items-center justify-center">
          <div className="h-10 w-10 border-2 border-slate-800 border-t-luxury-gold rounded-full animate-spin mb-4" />
          <p className="font-mono text-xs text-slate-500">Retrieving secure acquisition records...</p>
        </div>
      ) : errorMsg ? (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display text-sm font-semibold text-red-400 uppercase">Intake Sync offline</h4>
            <p className="text-xs text-slate-400 mt-1">{errorMsg}</p>
          </div>
        </div>
      ) : inquiries.length === 0 ? (
        <div className="rounded-xl border border-slate-900 bg-slate-900/10 p-12 text-center flex flex-col items-center">
          <FileText className="h-10 w-10 text-slate-600 mb-4" />
          <p className="font-display text-base font-semibold text-slate-400">No Active Intakes Logged</p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            Configure a luxury supercar and submit a private acquisition form to populate your portfolio ledger.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq, index) => (
            <motion.div
              key={inq.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group rounded-xl border border-slate-800 bg-slate-900/10 hover:border-luxury-gold/30 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 transition"
            >
              <div className="flex-1 space-y-3">
                
                {/* Meta details header line */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`rounded-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    inq.inquiryType === 'Purchase' ? 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20' :
                    inq.inquiryType === 'Test Drive' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}>
                    {inq.inquiryType === 'Test Drive' ? 'Track Demonstration' : `${inq.inquiryType} Alloc`}
                  </span>

                  <span className="font-mono text-[10px] text-slate-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(inq.createdAt)}
                  </span>

                  <span className="font-mono text-[9px] text-slate-600">ID: {inq.id}</span>
                </div>

                {/* Car and Price display */}
                <div className="flex items-baseline gap-2.5">
                  <h4 className="font-display text-lg font-bold text-white leading-none">
                    {inq.carName}
                  </h4>
                  <span className="font-mono text-sm font-semibold text-luxury-gold">
                    {formatPrice(inq.price)}
                  </span>
                </div>

                {/* Custom spec message */}
                <p className="text-xs text-slate-400 italic bg-slate-950/40 p-3 rounded-lg border border-slate-950 max-w-3xl leading-relaxed">
                  "{inq.message || 'Standard bespoke client transport configuration.'}"
                </p>

                {/* Client contacts */}
                <div className="grid grid-cols-2 gap-4 max-w-xl text-[11px] text-slate-500">
                  <div>
                    <span className="font-mono uppercase text-slate-600">Client:</span>{' '}
                    <span className="font-semibold text-slate-300">{inq.fullName}</span>
                  </div>
                  <div>
                    <span className="font-mono uppercase text-slate-600">Secure Email:</span>{' '}
                    <span className="font-semibold text-slate-300">{inq.email}</span>
                  </div>
                </div>

              </div>

              {/* Status Section */}
              <div className="flex flex-col items-start md:items-end justify-center shrink-0 border-t md:border-t-0 border-slate-900 pt-4 md:pt-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`h-2 w-2 rounded-full ${
                    inq.status === 'Approved' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]' :
                    inq.status === 'Contacted' ? 'bg-blue-400' :
                    'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.4)]'
                  }`} />
                  <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                    inq.status === 'Approved' ? 'text-emerald-400' :
                    inq.status === 'Contacted' ? 'text-blue-400' :
                    'text-amber-400'
                  }`}>
                    {inq.status === 'Approved' ? 'Allocation Secured' : inq.status}
                  </span>
                </div>
                
                <p className="text-[10px] text-slate-500 mt-1 hidden md:block">
                  {inq.status === 'Approved' ? 'Logistics team assigned' : 'Awaiting portfolio agent review'}
                </p>
              </div>

            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
