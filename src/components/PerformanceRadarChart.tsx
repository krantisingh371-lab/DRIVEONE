/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Car } from '../types';
import { CARS } from '../data/cars';

interface RadarChartProps {
  car: Car;
  size?: number;
  showLabels?: boolean;
}

export default function PerformanceRadarChart({ car, size = 180, showLabels = true }: RadarChartProps) {
  const center = size / 2;
  const radius = (size / 2) * 0.7;

  // Calculate acceleration score dynamically relative to the fleet-best zeroToSixty time
  const minZeroToSixty = Math.min(...CARS.map(c => c.zeroToSixty));
  const accelerationScore = (5.0 - minZeroToSixty) > 0
    ? Math.min(100, Math.max(0, Math.round(((5.0 - car.zeroToSixty) / (5.0 - minZeroToSixty)) * 100)))
    : 100;
  
  // 5 dimensions: Handling, Acceleration, Braking, Aerodynamics, Rarity
  const metrics = [
    { label: 'Handling', value: car.handlingRating || 90 },
    { label: 'Acceleration', value: accelerationScore },
    { label: 'Braking', value: car.brakingRating || 92 },
    { label: 'Aerodynamics', value: car.aeroRating || 88 },
    { label: 'Rarity / Prestige', value: car.rarityScore || 95 },
  ];

  // Radar math: compute coordinates for each axis
  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 / 5) * index - Math.PI / 2; // Offset by -90 deg to start top-center
    const factor = value / 100;
    const x = center + radius * factor * Math.cos(angle);
    const y = center + radius * factor * Math.sin(angle);
    return { x, y };
  };

  // Outer web polygon coordinates (grid levels: 25%, 50%, 75%, 100%)
  const gridLevels = [0.25, 0.5, 0.75, 1.0];

  // Path for the car's filled performance zone
  const points = metrics.map((m, i) => {
    const { x, y } = getCoordinates(i, m.value);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-[#0d0d0d]/40 rounded-lg border border-white/5">
      <svg width={size} height={size} className="overflow-visible">
        {/* Grid Web lines */}
        {gridLevels.map((level, levelIdx) => {
          const gridPoints = metrics.map((_, i) => {
            const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
            const x = center + radius * level * Math.cos(angle);
            const y = center + radius * level * Math.sin(angle);
            return `${x},${y}`;
          }).join(' ');

          return (
            <polygon
              key={levelIdx}
              points={gridPoints}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis Lines from Center to Vertices */}
        {metrics.map((_, i) => {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="1.5"
            />
          );
        })}

        {/* Filled Data Polygon Zone */}
        <polygon
          points={points}
          fill="rgba(242, 125, 38, 0.15)"
          stroke="#F27D26"
          strokeWidth="2"
          className="transition-all duration-700 ease-out"
        />

        {/* Target Dots on vertices */}
        {metrics.map((m, i) => {
          const { x, y } = getCoordinates(i, m.value);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3.5"
              fill="#F27D26"
              stroke="#000000"
              strokeWidth="1.5"
              className="hover:scale-125 transition-transform cursor-pointer"
            >
              <title>{m.label}: {m.value}%</title>
            </circle>
          );
        })}

        {/* Text Labels at the tips */}
        {showLabels && metrics.map((m, i) => {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
          // Offset text slightly further out than maximum radius
          const offset = 16;
          const labelX = center + (radius + offset) * Math.cos(angle);
          const labelY = center + (radius + offset) * Math.sin(angle);
          
          // Align text anchor depending on position
          let textAnchor = 'middle';
          if (Math.cos(angle) > 0.1) textAnchor = 'start';
          if (Math.cos(angle) < -0.1) textAnchor = 'end';

          return (
            <text
              key={i}
              x={labelX}
              y={labelY + 3}
              fill="#A0A0A0"
              fontSize="8px"
              fontWeight="bold"
              fontFamily="var(--font-mono)"
              textAnchor={textAnchor}
              className="uppercase tracking-tighter"
            >
              {m.label}
            </text>
          );
        })}
      </svg>
      
      {/* Dynamic Spec Pill Overlay */}
      <div className="mt-3 flex flex-wrap gap-2 justify-center">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col items-center bg-black/60 border border-white/5 rounded px-2 py-0.5 min-w-[45px]">
            <span className="text-[7px] text-white/40 uppercase font-mono tracking-tight leading-none">{m.label.split(' ')[0]}</span>
            <span className="text-[10px] text-[#F27D26] font-bold font-mono mt-0.5">{m.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
