
import React from 'react';
import { LeaderboardEntry } from '../types';

export const Leaderboard: React.FC = () => {
  const mockLeaderboard: LeaderboardEntry[] = [
    { rank: 1, teamName: 'GodLike Esports', finishes: 42, totalPoints: 120 },
    { rank: 2, teamName: 'Trishul Titans', finishes: 38, totalPoints: 112 },
    { rank: 3, teamName: 'Soul Strikers', finishes: 35, totalPoints: 105 },
    { rank: 4, teamName: 'Mortal Gamers', finishes: 28, totalPoints: 88 },
    { rank: 5, teamName: 'Global Esports', finishes: 22, totalPoints: 74 },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="font-orbitron font-black text-5xl italic uppercase tracking-tighter mb-4">
          Hall of <span className="text-purple-500">Valor</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto" />
      </div>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 font-orbitron text-xs uppercase tracking-widest text-gray-500">
              <th className="px-6 py-4 font-black">Rank</th>
              <th className="px-6 py-4 font-black">Team / Player</th>
              <th className="px-6 py-4 font-black text-center">Finishes</th>
              <th className="px-6 py-4 font-black text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {mockLeaderboard.map((entry) => (
              <tr key={entry.rank} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold font-orbitron ${
                    entry.rank === 1 ? 'bg-yellow-500 text-black' : 
                    entry.rank === 2 ? 'bg-gray-300 text-black' : 
                    entry.rank === 3 ? 'bg-orange-600 text-white' : 'text-gray-400'
                  }`}>
                    #{entry.rank}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-orbitron font-bold group-hover:text-purple-400 transition-colors">
                    {entry.teamName}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-blue-400 font-bold">{entry.finishes}</td>
                <td className="px-6 py-4 text-right">
                  <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full font-bold">
                    {entry.totalPoints}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
