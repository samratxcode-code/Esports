
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { TournamentCard } from './components/TournamentCard';
import { RegistrationModal } from './components/RegistrationModal';
import { RoomLocker } from './components/RoomLocker';
import { Leaderboard } from './components/Leaderboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Tournament, Registration, PaymentStatus, MatchType } from './types';
import { storageService } from './services/storageService';
import { TrishulIcon } from './constants';

const DISCORD_LINK = "https://discord.gg/NWuHFDKvPr";
const INSTAGRAM_LINK = "https://www.instagram.com/trishulesports_/";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter States
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const refreshData = () => {
    setTournaments(storageService.getTournaments());
    setRegistrations(storageService.getRegistrations());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleRegister = (reg: Registration) => {
    storageService.saveRegistration(reg);
    refreshData();
  };

  const handleSimulatePayment = (regId: string) => {
    storageService.updateRegistrationStatus(regId, PaymentStatus.CONFIRMED);
    refreshData();
  };

  const handleAdminLogin = (key: string) => {
    // Authorized: Samrat Ashok (980173) & Shubham Singh (837480)
    if (key === '980173' || key === '837480') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const filteredTournaments = tournaments.filter(t => {
    const matchTypeCondition = filterType === 'ALL' || t.type === filterType;
    const statusCondition = filterStatus === 'ALL' || t.status === filterStatus;
    return matchTypeCondition && statusCondition;
  });

  const renderHome = () => (
    <main className="pt-24 pb-20 px-4">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto mb-20 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full -z-10" />
        <h1 className="font-orbitron font-black text-4xl sm:text-6xl md:text-8xl italic uppercase tracking-tighter leading-none mb-6">
          Dominate the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Battleground</span>
        </h1>
        <p className="font-rajdhani text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Compete in high-stakes BGMI tournaments. Join the elite community of Trishul Esports and prove your worth on the field of valor.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
          <button 
            onClick={() => {
              const el = document.getElementById('arena-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full md:w-auto bg-white text-black px-10 py-4 rounded-sm font-orbitron text-sm font-black uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          >
            Enter Arena
          </button>
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 md:w-auto bg-[#5865F2]/10 border border-[#5865F2]/30 text-[#5865F2] px-6 py-4 rounded-sm font-orbitron text-sm font-black uppercase tracking-widest hover:bg-[#5865F2] hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.23 10.23 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z"/>
              </svg>
              Discord
            </a>
            <a 
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 md:w-auto bg-pink-600/10 border border-pink-600/30 text-pink-500 px-6 py-4 rounded-sm font-orbitron text-sm font-black uppercase tracking-widest hover:bg-pink-600 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </a>
          </div>
        </div>

        <div className="flex justify-center space-x-6">
          <div className="flex items-center space-x-2 text-xs font-orbitron uppercase tracking-widest text-purple-400 border border-purple-500/20 bg-purple-500/5 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span>2.4K Active Players</span>
          </div>
          <div className="flex items-center space-x-2 text-xs font-orbitron uppercase tracking-widest text-blue-400 border border-blue-500/20 bg-blue-500/5 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span>₹50K Prize Pool Today</span>
          </div>
        </div>
      </section>

      {/* Room Locker for User */}
      {registrations.length > 0 && (
        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="font-orbitron font-bold text-2xl uppercase italic mb-6">
            Your <span className="text-purple-500">Active Slots</span>
          </h2>
          <div className="space-y-4">
            {registrations.map(reg => (
              <RoomLocker 
                key={reg.id} 
                registration={reg} 
                tournament={tournaments.find(t => t.id === reg.tournamentId)}
                onSimulatePayment={handleSimulatePayment}
              />
            ))}
          </div>
        </section>
      )}

      {/* Tournament Rules Section */}
      <section className="max-w-7xl mx-auto mb-16 relative">
        <div className="absolute -left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 via-blue-500 to-transparent opacity-50 hidden md:block" />
        <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrishulIcon className="w-32 h-32 text-purple-500" />
          </div>
          
          <h2 className="font-orbitron font-black text-2xl uppercase italic mb-8 flex items-center gap-3">
            <span className="text-purple-500">Tournament</span> Rules & Codex
            <div className="h-px flex-1 bg-gradient-to-r from-purple-500/50 to-transparent" />
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rotate-45" />
                <h3 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-400">Fair Play</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                Every warrior must compete with absolute integrity. Use of third-party tools, GFX, or emulators is strictly forbidden.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rotate-45" />
                <h3 className="font-orbitron font-bold text-xs uppercase tracking-widest text-purple-400">Zero Cheating</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                Hacks, scripts, or teaming will result in an <span className="text-red-500">Instant Ban</span>. Prize pool eligibility is forfeited immediately upon detection.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rotate-45" />
                <h3 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-400">Sportsmanship</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                Respect the battle. Toxic behavior, verbal abuse, or harassment in lobbies will lead to team disqualification.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rotate-45" />
                <h3 className="font-orbitron font-bold text-xs uppercase tracking-widest text-purple-400">Verification</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                In-game ID must match registration. Smurf accounts or ringers are not allowed. Staff decisions are final.
              </p>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold italic">
              *By joining any tournament, you agree to follow the Trishul Codex or face the consequences.
            </p>
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-1 h-1 bg-purple-500/50 rounded-full" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tournaments Grid */}
      <section id="arena-section" className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-white/5 pb-6 gap-6">
          <div>
            <h2 className="font-orbitron font-bold text-2xl uppercase italic">
              Active <span className="text-blue-500">Arena</span>
            </h2>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-1">Available Missions for Battle</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">Battle Type</label>
              <div className="flex bg-white/5 p-1 rounded-sm border border-white/10">
                {['ALL', 'SOLO', 'DUO', 'SQUAD'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-3 py-1.5 text-[10px] font-orbitron font-bold uppercase tracking-widest transition-all rounded-sm ${
                      filterType === type ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-wider">Mission Status</label>
              <div className="flex bg-white/5 p-1 rounded-sm border border-white/10">
                {['ALL', 'UPCOMING', 'ONGOING', 'COMPLETED'].map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-1.5 text-[10px] font-orbitron font-bold uppercase tracking-widest transition-all rounded-sm ${
                      filterStatus === status ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {status === 'ONGOING' ? 'LIVE' : status === 'UPCOMING' ? 'PLAN' : status === 'COMPLETED' ? 'DONE' : status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {filteredTournaments.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {filteredTournaments.map(t => (
              <TournamentCard 
                key={t.id} 
                tournament={t} 
                onJoin={(tournament) => {
                  setSelectedTournament(tournament);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-white/10 rounded-xl">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
              <svg className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-orbitron font-black text-xl uppercase italic text-gray-500">No Operations Found</h3>
            <p className="text-xs text-gray-600 mt-2 uppercase tracking-widest font-bold">Try adjusting your intel filters</p>
            <button 
              onClick={() => { setFilterType('ALL'); setFilterStatus('ALL'); }}
              className="mt-6 text-[10px] uppercase font-bold text-purple-500 hover:text-purple-400 transition-colors border-b border-purple-500/30"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} isAdmin={isAdmin} />
      
      {activeTab === 'home' && renderHome()}
      {activeTab === 'leaderboard' && <Leaderboard />}
      {activeTab === 'admin' && isAdmin && (
        <AdminDashboard 
          tournaments={tournaments} 
          onTournamentsUpdated={refreshData} 
        />
      )}

      <footer className="border-t border-white/5 py-12 px-4 bg-[#080808]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <TrishulIcon className="w-6 h-6 text-purple-500" />
            <span className="font-orbitron font-black text-lg uppercase tracking-tighter text-white">
              Trishul <span className="text-blue-500">Esports</span>
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 text-xs font-orbitron uppercase text-gray-500 font-bold tracking-widest">
            <a href="#" className="hover:text-purple-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-purple-500 transition-colors">Terms</a>
            <div className="flex gap-4">
              <a 
                href={DISCORD_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-purple-500 transition-colors flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.23 10.23 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
                Discord
              </a>
              <a 
                href={INSTAGRAM_LINK} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-pink-500 transition-colors flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>
            </div>
            {!isAdmin && (
              <button 
                onClick={() => setShowAdminLogin(true)}
                className="text-red-900/40 hover:text-red-600 transition-colors flex items-center gap-1"
              >
                <span className="w-1 h-1 bg-current rounded-full" />
                Staff Access
              </button>
            )}
            {isAdmin && (
               <button 
               onClick={() => { setIsAdmin(false); setActiveTab('home'); }}
               className="text-red-500 hover:text-red-400 transition-colors flex items-center gap-1"
             >
               Logout
             </button>
            )}
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">
            © 2024 Trishul Esports. All Rights Reserved.
          </p>
        </div>
      </footer>

      {selectedTournament && (
        <RegistrationModal 
          tournament={selectedTournament}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onRegister={handleRegister}
          onSimulatePayment={handleSimulatePayment}
        />
      )}

      <AdminLoginModal 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)}
        onLogin={handleAdminLogin}
      />
    </div>
  );
};

export default App;
