
import React, { useState } from 'react';
import { Tournament, MatchType, MapName } from '../types';
import { storageService } from '../services/storageService';

interface AdminDashboardProps {
  tournaments: Tournament[];
  onTournamentsUpdated: () => void;
}

interface ConfirmState {
  id: string;
  roomId: string;
  roomPass: string;
  status: Tournament['status'];
  map: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ tournaments, onTournamentsUpdated }) => {
  const [confirmData, setConfirmData] = useState<ConfirmState | null>(null);
  const [newT, setNewT] = useState<Partial<Tournament>>({
    type: MatchType.SQUAD,
    map: MapName.ERANGEL,
    prizePool: 1000,
    entryFee: 50,
    totalSlots: 25,
    status: 'UPCOMING',
    startTime: new Date().toISOString().slice(0, 16)
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    
    if ((newT.entryFee || 0) < 0) {
      alert('Entry fee cannot be negative!');
      return;
    }

    const tournament: Tournament = {
      ...(newT as Tournament),
      id: 't' + Date.now(),
      joinedCount: 0,
      startTime: newT.startTime || new Date().toISOString()
    };
    storageService.saveTournament(tournament);
    onTournamentsUpdated();
    alert('Battle Protocol Launched!');
  };

  const proceedWithUpdate = () => {
    if (!confirmData) return;
    const { id, roomId, roomPass, status } = confirmData;
    const t = tournaments.find(x => x.id === id);
    if (t) {
      const updated = { ...t, roomId, roomPass, status };
      storageService.saveTournament(updated);
      onTournamentsUpdated();
      setConfirmData(null);
    }
  };

  const triggerUpdateConfirm = (id: string, map: string) => {
    const rid = (document.getElementById(`rid-${id}`) as HTMLInputElement).value;
    const rp = (document.getElementById(`rp-${id}`) as HTMLInputElement).value;
    const status = (document.getElementById(`status-${id}`) as HTMLSelectElement).value as Tournament['status'];
    
    setConfirmData({ id, roomId: rid, roomPass: rp, status, map });
  };

  const handleDelete = (id: string, map: string) => {
    if (window.confirm(`ALERT: Permanent deletion of ${map} mission? All data will be purged.`)) {
      storageService.deleteTournament(id);
      onTournamentsUpdated();
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      {/* Personalized Welcome Header */}
      <div className="mb-8 p-4 bg-purple-600/10 border border-purple-500/30 rounded-lg animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="font-orbitron font-black text-2xl uppercase tracking-tighter text-white italic">
              Command Deck
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest text-purple-400">
              Authorized Personnel: <span className="text-white">Samrat Ashok</span> & <span className="text-white">Shubham Singh</span>
            </p>
          </div>
          <div className="text-right">
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block">System Hub</span>
             <span className="text-[10px] font-bold uppercase tracking-widest text-green-500 animate-pulse">Uplink: Synchronized</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-12">
        <h2 className="font-orbitron font-black text-4xl uppercase italic">
          Trishul <span className="text-blue-500">Logistics</span>
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="order-1 lg:order-2 lg:col-span-1">
          <div className="bg-[#0a0a0a] border border-purple-500/20 p-6 rounded-xl lg:sticky lg:top-24">
            <h3 className="font-orbitron font-bold text-lg mb-6 uppercase tracking-wider text-purple-500">
              Host New Battle
            </h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Squad Type</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    value={newT.type}
                    onChange={e => setNewT({...newT, type: e.target.value as MatchType})}
                  >
                    <option value={MatchType.SOLO}>Solo</option>
                    <option value={MatchType.DUO}>Duo</option>
                    <option value={MatchType.SQUAD}>Squad</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Terrain (Map)</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm"
                    value={newT.map}
                    onChange={e => setNewT({...newT, map: e.target.value as MapName})}
                  >
                    {Object.values(MapName).map(map => (
                      <option key={map} value={map}>{map}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Match Time</label>
                <input 
                  type="datetime-local"
                  required
                  value={newT.startTime}
                  onChange={e => setNewT({...newT, startTime: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Prize (₹)</label>
                  <input 
                    type="number" 
                    min="0"
                    value={newT.prizePool} 
                    onChange={e => setNewT({...newT, prizePool: Math.max(0, +e.target.value)})} 
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Entry (₹)</label>
                  <input 
                    type="number" 
                    min="0"
                    required
                    value={newT.entryFee} 
                    onChange={e => {
                      const val = +e.target.value;
                      setNewT({...newT, entryFee: val < 0 ? 0 : val});
                    }} 
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-purple-500 transition-colors" 
                  />
                </div>
              </div>
              <button className="w-full bg-purple-600 py-3 rounded font-orbitron font-bold uppercase tracking-widest text-sm hover:bg-purple-700 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                Launch Battle
              </button>
            </form>
          </div>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-2">
          <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6">
            <h3 className="font-orbitron font-bold text-lg mb-6 uppercase tracking-wider text-blue-500">Active Missions</h3>
            <div className="space-y-6">
              {tournaments.length === 0 ? (
                <div className="text-center py-10 text-gray-600 uppercase font-orbitron text-xs">No Active Battles Registered</div>
              ) : (
                tournaments.map(t => (
                  <div key={t.id} className="bg-white/5 border border-white/5 p-4 rounded-lg relative group transition-all hover:border-white/10">
                    <div className="flex flex-col sm:flex-row justify-between mb-4 gap-4">
                      <div>
                        <p className="font-orbitron font-black text-lg uppercase tracking-tight">
                          {t.map} ({t.type})
                        </p>
                        <p className="text-[10px] text-gray-500 uppercase font-bold">
                          {t.id} • {t.joinedCount}/{t.totalSlots} Slots • {new Date(t.startTime).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded border font-bold uppercase ${
                          t.status === 'ONGOING' ? 'bg-red-500/20 text-red-500 border-red-500/30 animate-pulse' :
                          t.status === 'COMPLETED' ? 'bg-gray-500/20 text-gray-400 border-gray-500/30' :
                          'bg-blue-500/20 text-blue-400 border-blue-500/20'
                        }`}>
                          {t.status}
                        </span>
                        <button 
                          onClick={() => handleDelete(t.id, t.map)}
                          className="text-red-900/40 hover:text-red-600 transition-colors p-1 ml-auto sm:ml-0"
                          title="Purge Match"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                      <div className="space-y-1">
                        <label className="block text-[10px] uppercase font-bold text-gray-500">Room ID</label>
                        <input 
                          placeholder="Room ID" 
                          defaultValue={t.roomId}
                          id={`rid-${t.id}`}
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-white" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] uppercase font-bold text-gray-500">Room Password</label>
                        <input 
                          placeholder="Room Password" 
                          defaultValue={t.roomPass}
                          id={`rp-${t.id}`}
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-white" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] uppercase font-bold text-gray-500">Status</label>
                        <select
                          defaultValue={t.status}
                          id={`status-${t.id}`}
                          className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-white"
                        >
                          <option value="UPCOMING">Upcoming</option>
                          <option value="ONGOING">Live</option>
                          <option value="COMPLETED">Completed</option>
                        </select>
                      </div>
                    </div>
                    <button 
                      onClick={() => triggerUpdateConfirm(t.id, t.map)}
                      className="w-full mt-4 py-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all text-xs font-bold uppercase rounded"
                    >
                      Apply Tactical Updates
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-[#0a0a0a] border-2 border-purple-500 w-full max-w-md rounded-lg overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.3)]">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/30">
                <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="font-orbitron font-black text-2xl uppercase tracking-tighter mb-2 italic">Confirm Update</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Applying updates to <span className="text-white font-bold">{confirmData.map}</span> terrain mission. 
                Phase: <span className="text-blue-400 font-bold uppercase tracking-widest">{confirmData.status}</span>.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setConfirmData(null)}
                  className="py-3 bg-white/5 hover:bg-white/10 text-gray-400 font-orbitron text-xs font-bold uppercase tracking-widest rounded transition-all"
                >
                  Abort
                </button>
                <button 
                  onClick={proceedWithUpdate}
                  className="py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-105 font-orbitron text-xs font-bold uppercase tracking-widest rounded transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                >
                  Execute
                </button>
              </div>
            </div>
            <div className="h-1 bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 animate-pulse" />
          </div>
        </div>
      )}
    </div>
  );
};
