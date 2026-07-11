import React from 'react';
import { ICONS, PALETTES } from '../data';

export default function DestinationCard({ dest, index }) {
  // 🛑 SAFETY CHECK: Prevents the app from crashing if data is missing
  if (!dest || dest.palette === undefined) return null; 

  const colors = PALETTES[dest.palette] || ["#2DD4C8", "#0A0F1C"];
  const svgContent = ICONS[dest.icon] || ICONS.peaks;
  const gradientId = `grad-${dest.id || index}`;

  return (
    <div className="relative rounded-[20px] overflow-hidden aspect-[4/5] cursor-pointer border border-[#F7F4EC]/10 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F7F4EC]/20 group">
      
      {/* SVG Art Background */}
      <div className="absolute inset-0 z-0">
        <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colors[0]} stopOpacity="0.55" />
              <stop offset="100%" stopColor={colors[1]} stopOpacity="1" />
            </linearGradient>
          </defs>
          <rect width="400" height="500" fill={`url(#${gradientId})`} />
          <g color="#F7F4EC" dangerouslySetInnerHTML={{ __html: svgContent }} />
        </svg>
      </div>

      {/* Shadow Scrim */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#0A0F1C]/90"></div>

      {/* Content */}
      <div className="absolute left-0 right-0 bottom-0 z-20 p-6">
        <span className="font-label text-[11px] tracking-[0.14em] uppercase text-[#2DD4C8] block mb-2">
          {dest.region || 'Region'}
        </span>
        <h3 className="text-3xl font-medium text-[#F7F4EC] leading-none mb-1">
          {dest.name || 'Destination'}
        </h3>
        <p className="text-[13px] text-[#97A1B8]">
          {dest.country || 'Country'}
        </p>
        <div className="font-label text-xs text-[#F7F4EC]/80 mt-3 pt-3 border-t border-[#F7F4EC]/10 flex justify-between">
          <span>{dest.duration || 'TBD'}</span>
          <span>{dest.price || 'TBD'}</span>
        </div>
      </div>

      {/* Number Badge */}
      <div className="absolute top-4 right-5 z-20 font-label text-xs text-[#F7F4EC]/50">
        {String((index || 0) + 1).padStart(2, '0')}
      </div>
    </div>
  );
}