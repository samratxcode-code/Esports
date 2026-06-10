
import React, { useState } from 'react';
import { Tournament, MatchType, PaymentStatus, Registration } from '../types';

interface RegistrationModalProps {
  tournament: Tournament;
  isOpen: boolean;
  onClose: () => void;
  onRegister: (reg: Registration) => void;
  onSimulatePayment: (regId: string) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ 
  tournament, 
  isOpen, 
  onClose, 
  onRegister,
  onSimulatePayment
}) => {
  const [step, setStep] = useState<'form' | 'confirmation'>('form');
  const [currentReg, setCurrentReg] = useState<Registration | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const playerCount = tournament.type === MatchType.SOLO ? 1 : tournament.type === MatchType.DUO ? 2 : 4;
  const [teamName, setTeamName] = useState('');
  const [players, setPlayers] = useState(
    Array.from({ length: playerCount }, () => ({ ign: '', charId: '' }))
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tournament.type !== MatchType.SOLO && !teamName) return alert('Team Name is required');
    
    const newReg: Registration = {
      id: Math.random().toString(36).substr(2, 9),
      tournamentId: tournament.id,
      teamName: tournament.type === MatchType.SOLO ? players[0].ign : teamName,
      players,
      paymentStatus: PaymentStatus.PENDING,
      registeredAt: new Date().toISOString()
    };

    onRegister(newReg);
    setCurrentReg(newReg);
    setStep('confirmation');
  };

  const handleSimulatePaymentLocal = () => {
    if (!currentReg) return;
    setIsProcessing(true);
    
    // Brief delay for "Simulating" feel
    setTimeout(() => {
      onSimulatePayment(currentReg.id);
      setCurrentReg({
        ...currentReg,
        paymentStatus: PaymentStatus.CONFIRMED
      });
      setIsProcessing(false);
    }, 800);
  };

  const handlePlayerChange = (index: number, field: 'ign' | 'charId', value: string) => {
    const newPlayers = [...players];
    newPlayers[index] = { ...newPlayers[index], [field]: value };
    setPlayers(newPlayers);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0a0a0a] border border-purple-500/30 w-full max-w-lg rounded-xl overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.2)]">
        
        {step === 'form' ? (
          <>
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h2 className="font-orbitron font-black text-xl uppercase italic">
                Registration <span className="text-purple-500">Form</span>
              </h2>
              <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {tournament.type !== MatchType.SOLO && (
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">Team Name</label>
                  <input 
                    required
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-blue-500 transition-colors text-white"
                    placeholder="Ex: Team Trishul"
                  />
                </div>
              )}

              {players.map((player, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded border border-white/5">
                  <p className="text-[10px] uppercase font-bold text-purple-400 mb-3">Player {idx + 1}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase text-gray-500 mb-1">In-Game Name</label>
                      <input 
                        required
                        type="text"
                        value={player.ign}
                        onChange={(e) => handlePlayerChange(idx, 'ign', e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-white"
                        placeholder="TRISHUL_GAMER"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase text-gray-500 mb-1">Character ID</label>
                      <input 
                        required
                        type="text"
                        value={player.charId}
                        onChange={(e) => handlePlayerChange(idx, 'charId', e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-white"
                        placeholder="5123456789"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-4 sticky bottom-0 bg-[#0a0a0a] border-t border-white/5 mt-6">
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 py-3 rounded font-orbitron font-bold uppercase tracking-widest text-sm hover:scale-[1.02] transition-transform text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="p-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
              <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h2 className="font-orbitron font-black text-3xl uppercase tracking-tighter italic mb-2">
              Slot <span className="text-purple-500">Reserved</span>
            </h2>
            <p className="text-gray-400 text-sm mb-8 uppercase tracking-widest font-bold">
              Team: <span className="text-white">{currentReg?.teamName}</span>
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 text-left">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Payment Status</span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                  currentReg?.paymentStatus === PaymentStatus.CONFIRMED 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                }`}>
                  {currentReg?.paymentStatus}
                </span>
              </div>

              {currentReg?.paymentStatus !== PaymentStatus.CONFIRMED ? (
                <button 
                  onClick={handleSimulatePaymentLocal}
                  disabled={isProcessing}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-orbitron font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center space-x-2 text-white"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>Simulate Payment Now</span>
                  )}
                </button>
              ) : (
                <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-500">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-green-500/10 border border-green-500/30 p-3 rounded text-center">
                      <p className="text-[9px] uppercase font-bold text-green-500/70 mb-1">Room ID</p>
                      <p className="text-xl font-orbitron font-black text-white">{tournament.roomId || 'READY'}</p>
                    </div>
                    <div className="bg-green-500/10 border border-green-500/30 p-3 rounded text-center">
                      <p className="text-[9px] uppercase font-bold text-green-500/70 mb-1">Pass</p>
                      <p className="text-xl font-orbitron font-black text-white">{tournament.roomPass || 'READY'}</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 italic uppercase text-center">
                    *Take a screenshot. Do not share.
                  </p>
                </div>
              )}
            </div>

            <button 
              onClick={onClose}
              className="text-xs font-orbitron font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
            >
              Close and go back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
