/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Car } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, GitCompare, Sparkles, Check, CheckCircle2 } from 'lucide-react';
import PerformanceRadarChart from './PerformanceRadarChart';

interface ComparePanelProps {
  isOpen: boolean;
  onClose: () => void;
  comparedCars: Car[];
  onRemoveCar: (car: Car) => void;
  onViewDetails: (car: Car) => void;
}

export default function ComparePanel({
  isOpen,
  onClose,
  comparedCars,
  onRemoveCar,
  onViewDetails,
}: ComparePanelProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price * 83);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-md">
      <div className="min-h-screen px-6 py-12 md:px-12 flex flex-col justify-between">
        
        {/* Header Block */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-8 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <GitCompare className="h-6 w-6 text-luxury-gold" />
            <h2 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
              Automotive <span className="text-luxury-gold">Comparing Engine</span>
            </h2>
            <span className="font-mono text-xs text-slate-500 bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
              {comparedCars.length} / 3 Vehicles Selected
            </span>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-400 hover:border-luxury-gold hover:text-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Panel Content */}
        <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full">
          {comparedCars.length === 0 ? (
            <div className="text-center py-24 flex flex-col items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-slate-900 border border-dashed border-slate-700 flex items-center justify-center text-slate-500 mb-6">
                <GitCompare className="h-8 w-8" />
              </div>
              <p className="font-display text-lg font-semibold text-slate-300">No Vehicles Selected</p>
              <p className="text-xs text-slate-500 max-w-md mt-2">
                Click the "Compare" button on any boutique luxury car in our inventory to perform an in-depth side-by-side analysis of mechanical specifications.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-lg bg-luxury-gold text-slate-950 font-semibold px-5 py-2.5 text-xs uppercase tracking-wider hover:bg-yellow-400 transition"
              >
                Browse Fleet
              </button>
            </div>
          ) : comparedCars.length === 1 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center bg-slate-900/20 border border-slate-900 rounded-2xl p-8">
              <p className="font-display text-lg font-semibold text-slate-300">Add Another Vehicle</p>
              <p className="text-xs text-slate-500 max-w-md mt-2">
                You have selected the <strong className="text-white">{comparedCars[0].brand} {comparedCars[0].model}</strong>. Select at least one more vehicle from our fleet to run an in-depth performance analysis.
              </p>
              <div className="mt-8 grid grid-cols-1 max-w-xs w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-4">
                <img
                  src={comparedCars[0].image}
                  alt={comparedCars[0].model}
                  className="h-32 w-full object-cover rounded-lg mb-3"
                />
                <div className="text-left">
                  <p className="font-mono text-[10px] text-luxury-gold uppercase tracking-wider">{comparedCars[0].brand}</p>
                  <p className="font-bold text-sm text-white">{comparedCars[0].model}</p>
                  <p className="font-mono text-xs text-slate-400 mt-1">{formatPrice(comparedCars[0].price)}</p>
                </div>
                <button
                  onClick={() => onRemoveCar(comparedCars[0])}
                  className="mt-4 text-center text-xs text-red-400 hover:text-red-300 uppercase tracking-widest font-mono"
                >
                  Remove Select
                </button>
              </div>
              <button
                onClick={onClose}
                className="mt-8 rounded-lg bg-slate-800 border border-slate-700 hover:border-luxury-gold text-white font-semibold px-6 py-3 text-xs uppercase tracking-wider transition"
              >
                + Add Competitor Vehicle
              </button>
            </div>
          ) : (
            /* Multi-car spec comparison table */
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/20">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/40">
                    <th className="p-6 text-xs uppercase tracking-wider font-semibold text-slate-500 w-1/4">Mechanical Spec</th>
                    {comparedCars.map((car) => (
                      <th key={car.id} className="p-6 w-1/4 relative">
                        <div className="flex flex-col gap-2">
                          <img
                            src={car.image}
                            alt={car.model}
                            className="h-28 w-full object-cover rounded-lg border border-slate-800"
                          />
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-wider text-luxury-gold">{car.brand}</p>
                              <h4 className="font-display text-base font-bold text-white">{car.model}</h4>
                            </div>
                            <button
                              onClick={() => onRemoveCar(car)}
                              className="text-slate-500 hover:text-red-400 transition"
                              title="Remove"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </th>
                    ))}
                    {comparedCars.length < 3 && (
                      <th className="p-6 w-1/4 bg-slate-950/20 border-l border-slate-900 text-center vertical-middle">
                        <div className="flex flex-col items-center justify-center py-8">
                          <p className="text-xs text-slate-500">Slot Available</p>
                          <button
                            onClick={onClose}
                            className="mt-3 rounded bg-slate-900 border border-slate-800 hover:border-luxury-gold text-[10px] uppercase font-bold text-slate-300 hover:text-white px-3 py-1.5 transition"
                          >
                            + Add Car
                          </button>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {/* Performance Radar Chart */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">
                      Performance Dynamics
                      <p className="text-[10px] text-slate-500 font-normal mt-1 leading-normal">
                        Spider-map tracking handling, acceleration, aero efficiency, braking response, and rarity profile.
                      </p>
                    </td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6">
                        <PerformanceRadarChart car={car} size={150} />
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Price */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Luxury Price</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 font-mono text-base font-bold text-luxury-gold">
                        {formatPrice(car.price)}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Horsepower */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Power output</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6">
                        <span className="font-mono text-sm font-semibold text-white">{car.horsepower} HP</span>
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* 0-60 Time */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">0 - 60 MPH Time</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 font-mono text-sm font-semibold text-white">
                        {car.zeroToSixty} Seconds
                        {/* Highlight fastest */}
                        {car.zeroToSixty === Math.min(...comparedCars.map(c => c.zeroToSixty)) && (
                          <span className="ml-2 inline-block rounded bg-green-500/10 border border-green-500/20 px-1.5 py-0.5 text-[8px] font-bold text-green-400 uppercase tracking-wide">
                            Fastest
                          </span>
                        )}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Top Speed */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Top Speed</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 font-mono text-sm font-semibold text-white">
                        {car.topSpeed} MPH
                        {car.topSpeed === Math.max(...comparedCars.map(c => c.topSpeed)) && (
                          <span className="ml-2 inline-block rounded bg-red-500/10 border border-red-500/20 px-1.5 py-0.5 text-[8px] font-bold text-red-400 uppercase tracking-wide">
                            Top Speed
                          </span>
                        )}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Engine */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Engine Block / Motor</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 text-xs text-slate-300 font-medium">
                        {car.engine}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Drivetrain */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Drivetrain Layout</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 text-xs text-slate-300">
                        {car.drivetrain}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Transmission */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Transmission</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 text-xs text-slate-300">
                        {car.transmission}
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Fuel Type */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Propulsion Fuel</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 text-xs text-slate-300">
                        <span className={`inline-block rounded px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          car.fuelType === 'Electric' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                          car.fuelType === 'Hybrid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {car.fuelType}
                        </span>
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Core Highlight Features */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Bespoke Technologies</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6 text-xs text-slate-400">
                        <ul className="space-y-1.5 list-none pl-0">
                          {car.features.slice(0, 3).map((f, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5 text-luxury-gold shrink-0 mt-0.5" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                  {/* Custom configuration redirects */}
                  <tr className="hover:bg-slate-900/10">
                    <td className="p-6 font-medium text-xs uppercase tracking-wider text-slate-400">Direct Actions</td>
                    {comparedCars.map((car) => (
                      <td key={car.id} className="p-6">
                        <button
                          onClick={() => {
                            onClose();
                            onViewDetails(car);
                          }}
                          className="w-full text-center rounded bg-luxury-gold/10 hover:bg-luxury-gold hover:text-slate-950 border border-luxury-gold/30 hover:border-luxury-gold text-[10px] uppercase font-bold text-luxury-gold px-3 py-2 transition duration-300"
                        >
                          Acquire & Configure
                        </button>
                      </td>
                    ))}
                    {comparedCars.length < 3 && <td className="p-6 bg-slate-950/20" />}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer Disclaimer */}
        <div className="text-center font-mono text-[10px] text-slate-600 max-w-7xl mx-auto w-full pt-12 border-t border-slate-900">
          *Performance specifications provided directly by manufacturer databases. Individual bespoke track configurations may yield variation in track aerodynamics, 0-60mph timing, and chassis behavior.
        </div>
      </div>
    </div>
  );
}
