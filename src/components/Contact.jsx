import React from 'react';

export default function Contact() {
  const submitHandler = (e) => {
    e.preventDefault();
    // Logic for form submission goes here
    alert("Enquiry received! A trip designer will reply within one business day.");
  };

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-[#F7F4EC] pt-32 pb-24">
      {/* Background Effect Elements */}
      <div className="aurora"><span /><span /><span /></div>
      <div className="grain" />

      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 relative z-10">
        {/* Page Header */}
        <header className="mb-16 pb-8">
          <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-5">
            <div className="w-[26px] h-px bg-[#2DD4C8]" />
            Start here
          </div>
          <h1 className="text-4xl md:text-6xl max-w-[20ch] leading-[1.08] font-medium">
            Where, when, and <em className="text-[#F5A524] font-normal italic">who's</em> coming.
          </h1>
          <p className="mt-6 max-w-[520px] text-[#97A1B8] text-base leading-relaxed">
            That's genuinely all we need for a first sketch. A trip designer replies within two working days with a route, not a questionnaire.
          </p>
        </header>

        {/* Form and Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 glass p-8 md:p-12">
            <form onSubmit={submitHandler} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-label text-xs tracking-[0.06em] uppercase text-[#97A1B8]">Full name</label>
                <input 
                  id="name" 
                  type="text" 
                  placeholder="Alex Rivera" 
                  required 
                  className="bg-[#F7F4EC]/[0.04] border border-[#F7F4EC]/10 rounded-xl px-4 py-3.5 text-[#F7F4EC] placeholder-[#97A1B8]/50 focus:border-[#2DD4C8] focus:bg-[#F7F4EC]/[0.06] outline-none transition-colors" 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-label text-xs tracking-[0.06em] uppercase text-[#97A1B8]">Email</label>
                <input 
                  id="email" 
                  type="email" 
                  placeholder="alex@email.com" 
                  required 
                  className="bg-[#F7F4EC]/[0.04] border border-[#F7F4EC]/10 rounded-xl px-4 py-3.5 text-[#F7F4EC] placeholder-[#97A1B8]/50 focus:border-[#2DD4C8] focus:bg-[#F7F4EC]/[0.06] outline-none transition-colors" 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="destination" className="font-label text-xs tracking-[0.06em] uppercase text-[#97A1B8]">Destination (optional)</label>
                <select 
                  id="destination" 
                  className="bg-[#F7F4EC]/[0.04] border border-[#F7F4EC]/10 rounded-xl px-4 py-3.5 text-[#F7F4EC] focus:border-[#2DD4C8] focus:bg-[#F7F4EC]/[0.06] outline-none transition-colors appearance-none cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2397A1B8' stroke-width='1.4' fill='none'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                >
                  <option className="bg-[#10182B] text-[#F7F4EC]" value="">Not sure yet</option>
                  <option className="bg-[#10182B] text-[#F7F4EC]">Kyoto, Japan</option>
                  <option className="bg-[#10182B] text-[#F7F4EC]">Santorini, Greece</option>
                  <option className="bg-[#10182B] text-[#F7F4EC]">Patagonia, Argentina</option>
                  <option className="bg-[#10182B] text-[#F7F4EC]">Something off this list</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-label text-xs tracking-[0.06em] uppercase text-[#97A1B8]">Tell us about the trip</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  placeholder="Who's travelling, roughly when, and what a great week looks like to you." 
                  required 
                  className="bg-[#F7F4EC]/[0.04] border border-[#F7F4EC]/10 rounded-xl px-4 py-3.5 text-[#F7F4EC] placeholder-[#97A1B8]/50 focus:border-[#2DD4C8] focus:bg-[#F7F4EC]/[0.06] outline-none transition-colors resize-none" 
                />
              </div>

              <button type="submit" className="btn-primary font-label text-sm font-semibold px-6 py-4 rounded-full w-full mt-2 flex justify-center items-center gap-2">
                Send enquiry
                <svg className="btn-arrow w-3.5 h-3.5" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </form>
          </div>

          {/* Right Column: Studio Info & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass p-8">
              <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-4">
                <div className="w-[26px] h-px bg-[#2DD4C8]" />
                Studio
              </div>
              <p className="font-['Fraunces'] text-2xl mt-4">San Francisco, CA</p>
              <p className="text-[#97A1B8] text-sm mt-2">548 Harbor Row, Suite 4B</p>
              
              <div className="mt-6 pt-6 border-t border-[#F7F4EC]/10 flex flex-col gap-2">
                <span className="text-sm">hello@gtholidays.travel</span>
                <span className="text-sm text-[#97A1B8]">+1 (415) 555-0148</span>
                <span className="text-xs text-[#97A1B8] mt-1">Mon – Fri, 9am – 6pm PT</span>
              </div>
            </div>

            {/* Custom SVG Map Card */}
            <div className="glass p-0 overflow-hidden aspect-[4/3] relative">
              <svg viewBox="0 0 400 300" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="map-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B7CF6" stopOpacity="0.35"/>
                    <stop offset="100%" stopColor="#0A0F1C" stopOpacity="1"/>
                  </linearGradient>
                </defs>
                <rect width="400" height="300" fill="url(#map-grad)"/>
                <g stroke="#F7F4EC" strokeWidth="0.6" opacity="0.25">
                  <line x1="0" y1="50" x2="400" y2="50"/><line x1="0" y1="100" x2="400" y2="100"/>
                  <line x1="0" y1="150" x2="400" y2="150"/><line x1="0" y1="200" x2="400" y2="200"/>
                  <line x1="0" y1="250" x2="400" y2="250"/>
                  <line x1="50" y1="0" x2="50" y2="300"/><line x1="100" y1="0" x2="100" y2="300"/>
                  <line x1="150" y1="0" x2="150" y2="300"/><line x1="200" y1="0" x2="200" y2="300"/>
                  <line x1="250" y1="0" x2="250" y2="300"/><line x1="300" y1="0" x2="300" y2="300"/>
                  <line x1="350" y1="0" x2="350" y2="300"/>
                </g>
                <path d="M40 220 Q120 180 180 200 Q260 224 340 160" stroke="#2DD4C8" strokeWidth="1.4" fill="none" strokeDasharray="3 7" opacity="0.7"/>
                <g transform="translate(200,140)">
                  <circle r="7" fill="#F5A524"/>
                  <circle r="14" fill="none" stroke="#F5A524" strokeWidth="1" opacity="0.5"/>
                  <circle r="22" fill="none" stroke="#F5A524" strokeWidth="0.6" opacity="0.3"/>
                </g>
                <text x="200" y="118" textAnchor="middle" fill="#F7F4EC" fontFamily="Space Grotesk, sans-serif" fontSize="11" letterSpacing="1" opacity="0.85">SAN FRANCISCO</text>
              </svg>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="pt-8">
          <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-4">
            <div className="w-[26px] h-px bg-[#2DD4C8]" />
            Before you write in
          </div>
          <h2 className="text-3xl md:text-4xl mb-12">Quick <em className="text-[#F5A524] font-normal italic">answers</em>.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8">
              <h3 className="text-lg font-medium mb-3">How far ahead should we plan?</h3>
              <p className="text-sm text-[#97A1B8] leading-relaxed">3–6 months for most routes, 9+ for peak-season Patagonia or Bora Bora.</p>
            </div>
            <div className="glass p-8">
              <h3 className="text-lg font-medium mb-3">Can you build a custom route?</h3>
              <p className="text-sm text-[#97A1B8] leading-relaxed">Yes — the destinations page is a shortlist, not the whole map. Tell us where.</p>
            </div>
            <div className="glass p-8">
              <h3 className="text-lg font-medium mb-3">Do you handle flights?</h3>
              <p className="text-sm text-[#97A1B8] leading-relaxed">We advise on routing and timing; ground logistics and stays are fully handled by us.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}