
import React, { useState } from 'react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (key: string) => boolean;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Authorized: Samrat Ashok (980173) & Shubham Singh (837480)
    const isValid = onLogin(key);

    if (isValid) {
      setKey('');
      setError(false);
      onClose();
    } else {
      setError(true);
      setShake(true);
      setKey('');
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
      <div className={`bg-[#0a0a0a] border-2 ${error ? 'border-red-600' : 'border-red-500/30'} w-full max-w-sm rounded-lg overflow-hidden transition-all duration-300 shadow-[0_0_50px_rgba(239,68,68,0.2)] ${shake ? 'animate-shake' : ''}`}>
        <div className={`p-4 border-b text-center transition-colors duration-300 ${error ? 'bg-red-600/20 border-red-600' : 'bg-red-500/10 border-red-500/20'}`}>
          <h2 className={`font-orbitron font-black uppercase tracking-widest italic ${error ? 'text-red-600' : 'text-red-500'}`}>
            {error ? 'SECURITY BREACH' : 'Restricted Access'}
          </h2>
          <p className="text-[10px] text-red-400/60 uppercase font-bold mt-1 tracking-tighter">Sentinel Authorization Required</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="block text-[10px] uppercase font-bold text-gray-500 tracking-widest text-center">Enter Command Key</label>
            <input 
              autoFocus
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className={`w-full bg-white/5 border ${error ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-white/10'} rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-purple-500 transition-all text-center tracking-[0.5em]`}
              placeholder="••••••"
            />
            <div className="h-10 flex items-center justify-center">
              {error && (
                <div className="flex flex-col items-center justify-center space-y-1">
                  <p className="text-[9px] text-red-500 font-bold uppercase text-center animate-pulse">
                    UNAUTHORIZED COMMAND KEY DETECTED
                  </p>
                  <p className="text-[8px] text-red-600/60 font-black uppercase tracking-tighter">
                    COORDINATES LOGGED - INTRUDER ALERT
                  </p>
                </div>
              )}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-purple-600 py-3 rounded font-orbitron font-bold uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]"
          >
            Authenticate Cmd
          </button>
          
          <button 
            type="button"
            onClick={onClose}
            className="w-full text-[10px] text-gray-600 uppercase font-bold tracking-widest hover:text-white transition-colors"
          >
            Abort Connection
          </button>
        </form>
        <div className={`h-1 bg-gradient-to-r transition-all duration-300 ${error ? 'from-red-600 via-white to-red-600' : 'from-red-600 via-purple-600 to-red-600'} animate-pulse`} />
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-5px); }
          40%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};
