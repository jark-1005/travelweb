import React from 'react';

export default function About() {
  const stats = [
    { value: '120+', label: 'Routes designed' },
    { value: '15,400+', label: 'Travelers guided' },
    { value: '46', label: 'Countries covered' },
    { value: '12', label: 'Years in business' },
  ];

  const team = [
    { initials: 'RM', name: 'Rosa Marín', role: 'Southern Europe & North Africa', color: '#2DD4C8' },
    { initials: 'KT', name: 'Kenji Tanaka', role: 'East & Southeast Asia', color: '#8B7CF6' },
    { initials: 'SL', name: 'Sofía Leal', role: 'South America', color: '#F5A524' },
    { initials: 'JW', name: 'Jules Whitfield', role: 'Oceania & Southern Africa', color: '#F0654D' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-[#F7F4EC] pt-32 pb-24">
      <div className="aurora"><span /><span /><span /></div>
      <div className="grain" />

      <div className="max-w-[1240px] mx-auto px-6 lg:px-16 relative z-10">
        {/* Interior Page Header */}
        <header className="mb-20">
          <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-5">
            <div className="w-[26px] h-px bg-[#2DD4C8]" />
            Our studio
          </div>
          <h1 className="text-4xl md:text-6xl max-w-[22ch] leading-[1.08] font-medium">
            Twelve years of getting people <em className="text-[#F5A524] font-normal italic">lost</em>, on purpose.
          </h1>
          <p className="mt-6 max-w-[540px] text-[#97A1B8] text-base leading-relaxed">
            GT Holidays started as three friends splitting the cost of a shared spreadsheet. It's still run the same way — just with better spreadsheets.
          </p>
        </header>

        {/* Narrative & Ground Rules Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-7">
            <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-4">
              <div className="w-[26px] h-px bg-[#2DD4C8]" />
              The short version
            </div>
            <h2 className="text-3xl font-medium max-w-[20ch] leading-tight mb-6">
              We plan trips the way we'd want one <em className="text-[#F5A524] font-normal italic">planned</em> for us.
            </h2>
            <div className="text-[#97A1B8] space-y-4 text-base leading-relaxed">
              <p>In 2013, GT Holidays was three friends who kept getting asked for their travel notes. What started as a shared document of "places to actually go" turned into a studio: a small team of trip designers, each responsible for a handful of regions they know at street level, not from a brochure.</p>
              <p>We don't run tours. We design routes — the order of places, the pacing between them, the one dinner reservation that makes a whole week. Then we hand you a plan simple enough to follow and flexible enough to abandon.</p>
            </div>
          </div>

          <div className="lg:col-span-5 glass p-8">
            <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-6">
              <div className="w-[26px] h-px bg-[#2DD4C8]" />
              A few ground rules
            </div>
            <ul className="space-y-6">
              <li className="pb-5 border-b border-[#F7F4EC]/10">
                <strong className="font-label text-[14.5px] text-[#F7F4EC] block mb-1">01 · No commission steering.</strong>
                <span className="text-sm text-[#97A1B8]">We recommend hotels because we've stayed in them, not because of what they pay us.</span>
              </li>
              <li className="pb-5 border-b border-[#F7F4EC]/10">
                <strong className="font-label text-[14.5px] text-[#F7F4EC] block mb-1">02 · One designer per trip.</strong>
                <span className="text-sm text-[#97A1B8]">You talk to one person from first call to the last day of your trip.</span>
              </li>
              <li>
                <strong className="font-label text-[14.5px] text-[#F7F4EC] block mb-1">03 · Capped groups.</strong>
                <span className="text-sm text-[#97A1B8]">Eight travelers, maximum. Most trips run smaller.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Counter Summary Data Array Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24 border-y border-[#F7F4EC]/10 py-12 bg-[#F7F4EC]/2 backdrop-blur-sm rounded-xl px-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-left">
              <div className="text-4xl md:text-5xl font-medium text-[#F7F4EC] tracking-tight">{stat.value}</div>
              <div className="font-label text-[11px] tracking-wider uppercase text-[#97A1B8] mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Specialists Grid Blocks */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-4">
                <div className="w-[26px] h-px bg-[#2DD4C8]" />
                The team
              </div>
              <h2 className="text-3xl md:text-4xl leading-tight">Regional <em className="text-[#F5A524] font-normal italic">specialists</em>, not generalists.</h2>
            </div>
            <p className="max-w-[360px] text-[#97A1B8] text-[15px]">
              Every designer runs three regions at most — enough to keep the notes current, not so many that the notes go stale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="glass p-6 flex flex-col items-start hover:border-[#F7F4EC]/20 transition-all duration-300">
                <span 
                  className="font-label font-bold text-base text-[#0A0F1C] w-12 h-12 rounded-full flex items-center justify-center mb-5 shadow-inner"
                  style={{ backgroundColor: member.color }}
                >
                  {member.initials}
                </span>
                <h3 className="text-xl font-medium text-[#F7F4EC]">{member.name}</h3>
                <p className="text-sm text-[#97A1B8] mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}