
import React from 'react';
import { Registration, Tournament, PaymentStatus } from '../types';

interface RoomLockerProps {
  registration: Registration;
  tournament: Tournament | undefined;
  onSimulatePayment: (id: string) => void;
}

export const RoomLocker: React.FC<RoomLockerProps> = ({ 
  registration, 
  tournament, 
  onSimulatePayment 
}) => {
  if (!tournament) return null;

  const isConfirmed = registration.paymentStatus === PaymentStatus.CONFIRMED;

  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden mb-6">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3 p-6 bg-white/5 border-r border-white/5">
          <div className="flex items-center space-x-2 mb-4">
            <div className={`w-3 h-3 rounded-full animate-pulse ${isConfirmed ? 'bg-green-500' : 'bg-yellow-500'}`} />
            <h4 className="font-orbitron font-bold uppercase text-xs tracking-widest">
              Registration Status
            </h4>
          </div>
          
          <div className="mb-6">
            <p className={`text-2xl font-black font-orbitron uppercase italic ${isConfirmed ? 'text-green-500' : 'text-yellow-500'}`}>
              {registration.paymentStatus}
            </p>
            <p className="text-xs text-gray-500 mt-1 uppercase">Tournament ID: {tournament.id}</p>
          </div>

          {!isConfirmed && (
            <button 
              onClick={() => onSimulatePayment(registration.id)}
              className="w-full py-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 font-bold uppercase text-xs rounded hover:bg-blue-600/30 transition-all"
            >
              Simulate Payment
            </button>
          )}
        </div>

        <div className="md:w-2/3 p-6 flex flex-col justify-center relative">
          {!isConfirmed ? (
            <div className="text-center py-8">
              <svg className="w-12 h-12 text-gray-700 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <h4 className="font-orbitron font-bold text-gray-500 uppercase">Room Details Locked</h4>
              <p className="text-xs text-gray-600 mt-1">Complete payment to reveal Room ID and Password</p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
              <h4 className="text-green-500 font-orbitron font-black text-xl mb-4 uppercase tracking-tighter">
                Access <span className="text-white">Granted</span>
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded text-center">
                  <p className="text-[10px] uppercase font-bold text-green-500/70 mb-1">Room ID</p>
                  <p className="text-2xl font-orbitron font-black text-white">{tournament.roomId || 'PENDING'}</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded text-center">
                  <p className="text-[10px] uppercase font-bold text-green-500/70 mb-1">Password</p>
                  <p className="text-2xl font-orbitron font-black text-white">{tournament.roomPass || 'PENDING'}</p>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mt-4 italic uppercase text-center">
                *Do not share these details. Sharing will result in a permanent ban.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
