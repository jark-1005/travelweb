import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import DestinationCard from './components/DestinationCard';
import Destinations from './components/Destinations';
import About from './components/About';
import Contact from './components/Contact';
import { DESTINATIONS } from './data';

// ==========================================
// HOME PAGE COMPONENT
// ==========================================
function Home() {
  const safeDestinations = Array.isArray(DESTINATIONS) ? DESTINATIONS : [];

  return (
    <>
      <header className="relative min-h-[90vh] flex flex-col justify-end pt-32 pb-16 overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,_#161F38_0%,_#0A0F1C_60%)]">
        <div className="aurora"><span></span><span></span><span></span></div>
        <div className="grain"></div>
        
        <svg className="absolute inset-0 z-0 opacity-60 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <path d="M -50 620 C 200 500, 350 700, 560 520 S 900 300, 1250 380" fill="none" stroke="rgba(247,244,236,0.14)" strokeWidth="1" strokeDasharray="2 8" />
        </svg>

        <div className="relative z-10 max-w-[1240px] mx-auto px-6 lg:px-16 w-full">
          <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-5">
            <div className="w-[26px] h-px bg-[#2DD4C8]"></div>
            Small-group & private journeys since 2013
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-[96px] max-w-[14ch] text-[#F7F4EC] leading-[1.08] font-medium">
            Journeys worth <em className="text-[#F5A524] font-normal italic">rearranging</em> your year for.
          </h1>
          <p className="mt-6 max-w-[520px] text-[#97A1B8] text-[17px] leading-relaxed">
            We plan the 10% of a trip you'd never think to plan yourself — the guide who knows the tide tables, the table with no sign, the road that isn't on the map yet.
          </p>
        </div>
      </header>

      <section className="py-24 max-w-[1240px] mx-auto px-6 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-label text-[12.5px] tracking-[0.16em] uppercase text-[#2DD4C8] flex items-center gap-3 mb-4">
              <div className="w-[26px] h-px bg-[#2DD4C8]"></div>
              Featured routes
            </div>
            <h2 className="text-4xl md:text-5xl max-w-[16ch] leading-[1.08]">
              Ten places our travelers keep going <em className="text-[#F5A524] font-normal italic">back</em> to.
            </h2>
          </div>
          <p className="max-w-[360px] text-[#97A1B8] text-[15px] pb-2">
            A working shortlist — not everything we plan, just the routes we'd send a close friend on first.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safeDestinations.map((dest, index) => {
            if (!dest) return null;
            return <DestinationCard key={dest.id || index} dest={dest} index={index} />;
          })}
        </div>
      </section>
    </>
  );
}

// ==========================================
// NAVIGATION COMPONENT
// ==========================================
function Navbar() {
  const location = useLocation(); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navClass = (path) => 
    location.pathname === path 
      ? "text-[#F7F4EC]" 
      : "hover:text-[#F7F4EC] transition-colors";

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[60] px-6 lg:px-8 py-4 flex items-center justify-between transition-colors duration-300 ${isMobileMenuOpen ? 'bg-[#0A0F1C]' : 'bg-[#0A0F1C]/80 backdrop-blur-md border-b border-[#F7F4EC]/10'}`}>
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 font-label font-bold text-[19px] tracking-wide relative z-[60]">
          <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
            <circle cx="16" cy="16" r="14.5" stroke="#F7F4EC" strokeWidth="1.2"/>
            <path d="M8 20 L16 8 L20 15 L24 11" stroke="#F5A524" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="24" cy="11" r="1.6" fill="#F5A524"/>
          </svg>
          GT Holidays <span className="font-normal text-[11px] tracking-[0.14em] text-[#97A1B8] uppercase ml-1 hidden sm:inline-block">Travel Studio</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 font-label text-sm text-[#97A1B8]">
          <Link to="/" className={navClass("/")}>Home</Link>
          <Link to="/destinations" className={navClass("/destinations")}>Destinations</Link>
          <Link to="/about" className={navClass("/about")}>About</Link>
        </div>
        
        <Link to="/contact" className="btn-primary font-label text-sm font-semibold px-6 py-3 rounded-full hidden md:inline-flex items-center gap-2">
          Plan a trip
        </Link>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative z-[60] w-11 h-11 flex flex-col justify-center items-center rounded-full border border-[#F7F4EC]/10 bg-[#F7F4EC]/5"
          aria-label="Toggle Menu"
        >
          <span className={`block w-4 h-[1.5px] bg-[#F7F4EC] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 translate-y-[1.5px]' : '-translate-y-1'}`}></span>
          <span className={`block w-4 h-[1.5px] bg-[#F7F4EC] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-4 h-[1.5px] bg-[#F7F4EC] transition-all duration-300 ease-in-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-[1.5px]' : 'translate-y-1'}`}></span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0A0F1C] z-50 flex flex-col justify-center px-8 gap-7 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'
        }`}
      >
        <Link to="/" onClick={closeMenu} className="font-['Fraunces'] text-4xl sm:text-5xl font-medium text-[#F7F4EC]">Home</Link>
        <Link to="/destinations" onClick={closeMenu} className="font-['Fraunces'] text-4xl sm:text-5xl font-medium text-[#F7F4EC]">Destinations</Link>
        <Link to="/about" onClick={closeMenu} className="font-['Fraunces'] text-4xl sm:text-5xl font-medium text-[#F7F4EC]">About</Link>
        <Link to="/contact" onClick={closeMenu} className="font-['Fraunces'] text-4xl sm:text-5xl font-medium text-[#F7F4EC]">Contact</Link>
        
        <p className="mt-8 font-label text-xs text-[#97A1B8]">GT Holidays — Est. 2013 — Journeys, not itineraries.</p>
      </div>
    </>
  );
}

// ==========================================
// MAIN APP ROUTER
// ==========================================
function App() {
  return (
    <Router>
      <div className="min-h-screen relative bg-[#0A0F1C]">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;