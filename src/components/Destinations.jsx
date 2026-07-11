import React, { useState } from 'react';
import DestinationCard from './DestinationCard';
import { DESTINATIONS } from '../data';

export default function Destinations() {
  const [activeRegion, setActiveRegion] = useState('All');
  const regions = ['All', 'Asia', 'Europe', 'Africa', 'Americas', 'Oceania'];

  // Filter logic based on selection
  const filteredDestinations = activeRegion === 'All'
    ? DESTINATIONS
    : DESTINATIONS.filter(dest => dest.region === activeRegion);

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-[#F7F4EC] pt-32 pb-24">
      {/* Background Effect Elements */}
      <div className="aurora"><span /><span /><span /></div>
      <div className="grain" />

      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 relative z-10">
        {/* Page Header */}
        <header className="mb-16">
          <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-5">
            <div className="w-[26px] h-px bg-[#2DD4C8]" />
            All routes
          </div>
          <h1 className="text-4xl md:text-6xl max-w-[20ch] leading-[1.08] font-medium">
            Ten routes, five continents, one <em className="text-[#F5A524] font-normal italic">standard</em>.
          </h1>
          <p className="mt-6 max-w-[520px] text-[#97A1B8] text-base leading-relaxed">
            Every trip on this list has been walked by someone on our team first. Filter by region, or open a route to see the shape of it.
          </p>
        </header>

        {/* Filters Controls and Counters */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 pb-6 border-b border-[#F7F4EC]/10">
          <div className="flex flex-wrap gap-2.5">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`font-label text-xs tracking-wider px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  activeRegion === region
                    ? 'bg-[#F7F4EC] text-[#0A0F1C] border-[#F7F4EC]'
                    : 'bg-[#F7F4EC]/4 border-[#F7F4EC]/15 text-[#97A1B8] hover:text-[#F7F4EC] hover:border-[#F7F4EC]/30'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
          <p className="font-label text-sm text-[#97A1B8]">
            {filteredDestinations.length} {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
          </p>
        </div>

        {/* Dynamic Cards Layout Array */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDestinations.map((dest, index) => (
              <DestinationCard key={dest.id} dest={dest} index={index} />
            ))}
          </div>
        ) : (
          <div className="glass text-center py-20">
            <p className="text-[#97A1B8] text-base font-label">No routes currently active for this region.</p>
          </div>
        )}
      </div>
    </div>
  );
}