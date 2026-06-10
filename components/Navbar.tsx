
import React, { useState } from 'react';
import { TrishulIcon } from '../constants';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isAdmin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const tabs = isAdmin ? ['home', 'leaderboard', 'admin'] : ['home', 'leaderboard'];

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => handleTabClick('home')}
        >
          <TrishulIcon className="w-8 h-8 text-purple-500" />
          <span className="font-orbitron font-black text-lg md:text-xl tracking-tighter uppercase italic">
            Trishul <span className="text-blue-500">Esports</span>
          </span>
        </div>
        
        {/* Desktop Tabs */}
        <div className="hidden md:flex items-center space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`font-orbitron text-sm font-semibold tracking-wider uppercase transition-colors ${
                activeTab === tab ? 'text-purple-500' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          {isAdmin && (
            <div className="hidden lg:flex items-center space-x-2 bg-red-500/10 px-3 py-1 rounded border border-red-500/20">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-orbitron font-bold text-red-500 uppercase tracking-widest">Admin Mode</span>
            </div>
          )}
          
          <button 
            onClick={() => handleTabClick('home')}
            className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 md:px-6 py-1.5 rounded-sm font-orbitron text-[10px] md:text-xs font-bold uppercase skew-x-[-15deg] hover:scale-105 transition-transform"
          >
            <span className="inline-block skew-x-[15deg]">Play Now</span>
          </button>

          {/* Hamburger Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#050505] border-b border-purple-500/20 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`font-orbitron text-left text-sm font-semibold tracking-wider uppercase py-2 border-b border-white/5 ${
                  activeTab === tab ? 'text-purple-500' : 'text-gray-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
