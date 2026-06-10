
import React from 'react';
import { Tournament, MatchType } from '../types';

interface TournamentCardProps {
  tournament: Tournament;
  onJoin: (t: Tournament) => void;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onJoin }) => {
  const isFull = tournament.joinedCount >= tournament.totalSlots;
  const progress = (tournament.joinedCount / tournament.totalSlots) * 100;
  
  const isJoinable = tournament.status === 'UPCOMING' && !isFull;
  
  const statusLabel = 
    tournament.status === 'COMPLETED' ? 'Finished' : 
    tournament.status === 'ONGOING' ? 'LIVE' : 
    tournament.status;

  return (
    <div className={`relative group overflow-hidden bg-[#0a0a0a] border p-4 rounded-lg transition-all duration-300 ${
      tournament.status === 'ONGOING' ? 'border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-white/5 hover:border-purple-500/50'
    }`}>
      {/* Background Trident Accent */}
      <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11 21V11.4C10.1 11.2 9.2 11 8.3 10.7C7.4 10.4 6.5 10 5.6 9.5C5.3 9.3 5 9.1 4.7 8.9C4.4 8.7 4.1 8.5 3.8 8.2L5.2 6.8C5.5 7.1 5.8 7.3 6.1 7.5C6.4 7.7 6.7 7.9 7 8.1C7.8 8.6 8.7 8.9 9.5 9.2C10.4 9.5 11.2 9.6 12 9.6C12.8 9.6 13.6 9.5 14.5 9.2C15.3 8.9 16.2 8.6 17 8.1C17.3 7.9 17.6 7.7 17.9 7.5C18.2 7.3 18.5 7.1 18.8 6.8L20.2 8.2C19.9 8.5 19.6 8.7 19.3 8.9C19 9.1 18.7 9.3 18.4 9.5C17.5 10 16.6 10.4 15.7 10.7C14.8 11 13.9 11.2 13 11.4V21H11ZM12 7.6C11.5 7.6 11 7.4 10.6 7C10.2 6.6 10 6.1 10 5.6V3H14V5.6C14 6.1 13.8 6.6 13.4 7C13 7.4 12.5 7.6 12 7.6Z" />
        </svg>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex gap-2">
            <span className="bg-purple-600/20 text-purple-400 text-[10px] font-orbitron font-bold px-2 py-0.5 rounded border border-purple-500/30 uppercase tracking-widest">
              {tournament.type}
            </span>
            <span className={`text-[10px] font-orbitron font-bold px-2 py-0.5 rounded border uppercase tracking-widest transition-all ${
              tournament.status === 'ONGOING' ? 'bg-red-600/20 text-red-500 border-red-500/30 animate-pulse' :
              tournament.status === 'COMPLETED' ? 'bg-gray-600/20 text-gray-400 border-gray-500/30' :
              'bg-blue-600/20 text-blue-400 border-blue-500/30'
            }`}>
              {statusLabel}
            </span>
          </div>
          <h3 className="text-xl font-orbitron font-black mt-2 tracking-tight uppercase">
            {tournament.map} <span className="text-blue-500 font-light opacity-60 italic">War</span>
          </h3>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase font-bold text-gray-400">Prize Pool</p>
          <p className="text-xl font-orbitron font-bold text-green-400">₹{tournament.prizePool}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
        <div className="bg-white/5 p-2 rounded">
          <p className="text-[10px] uppercase text-gray-500">Entry Fee</p>
          <p className="font-bold text-blue-400">₹{tournament.entryFee}</p>
        </div>
        <div className="bg-white/5 p-2 rounded">
          <p className="text-[10px] uppercase text-gray-500">Date & Time</p>
          <p className="font-bold text-white/80">{new Date(tournament.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
          <span className="text-gray-400">Slots Joined</span>
          <span className={isFull ? 'text-red-500' : 'text-blue-400'}>
            {tournament.joinedCount} / {tournament.totalSlots}
          </span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              tournament.status === 'COMPLETED' ? 'bg-gray-600' : 
              isFull ? 'bg-red-500' : 'bg-gradient-to-r from-purple-600 to-blue-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button
        disabled={!isJoinable}
        onClick={() => onJoin(tournament)}
        className={`w-full py-2.5 font-orbitron font-black uppercase text-sm tracking-widest rounded transition-all transform active:scale-95 ${
          !isJoinable 
            ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5' 
            : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] text-white'
        }`}
      >
        {tournament.status === 'COMPLETED' ? 'Tournament Finished' : 
         tournament.status === 'ONGOING' ? 'Match Live' : 
         isFull ? 'Tournament Full' : 'Join Battle'}
      </button>
    </div>
  );
};
