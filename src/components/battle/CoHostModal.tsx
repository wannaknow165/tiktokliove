import React, { useState } from 'react';
import { X, Swords, Search, Users, Zap, Check, Radio } from 'lucide-react';
import { OpponentCreator } from '../../types/battle';
import { SAMPLE_OPPONENTS } from '../../utils/battleLogic';

interface CoHostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartBattle: (opponent: OpponentCreator) => void;
}

export const CoHostModal: React.FC<CoHostModalProps> = ({
  isOpen,
  onClose,
  onStartBattle,
}) => {
  const [activeTab, setActiveTab] = useState<'quickMatch' | 'invite'>('quickMatch');
  const [isSearching, setIsSearching] = useState(false);
  const [searchTimer, setSearchTimer] = useState(0);

  if (!isOpen) return null;

  const handleStartQuickMatch = () => {
    setIsSearching(true);
    setSearchTimer(0);

    // Simulate fast realistic matchmaking (finding a live creator in ~2 seconds)
    const interval = setInterval(() => {
      setSearchTimer((prev) => prev + 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(interval);
      setIsSearching(false);
      const chosen = SAMPLE_OPPONENTS[Math.floor(Math.random() * SAMPLE_OPPONENTS.length)];
      onStartBattle(chosen);
      onClose();
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#171720] border border-[#2b2b3a] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            <Swords className="w-5 h-5 text-[#fe2c55]" />
            <h2 className="text-base font-bold">TikTok LIVE Match (Co-host Battle)</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex border-b border-[#252533] px-5 bg-[#121217]">
          <button
            onClick={() => setActiveTab('quickMatch')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quickMatch'
                ? 'border-[#fe2c55] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Quick Match (אקראי)</span>
          </button>

          <button
            onClick={() => setActiveTab('invite')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'invite'
                ? 'border-[#fe2c55] text-white'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-[#25f4ee]" />
            <span>Friends & Creators</span>
          </button>
        </div>

        {/* Tab 1: Quick Match Radar */}
        {activeTab === 'quickMatch' && (
          <div className="p-6 text-center">
            {isSearching ? (
              <div className="py-8 flex flex-col items-center">
                <div className="relative flex items-center justify-center w-24 h-24 mb-4">
                  <div className="absolute inset-0 rounded-full border-2 border-[#fe2c55]/40 animate-ping" />
                  <div className="absolute inset-2 rounded-full border border-[#25f4ee]/50 animate-pulse" />
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#fe2c55] to-amber-400 flex items-center justify-center text-2xl shadow-lg">
                    🥊
                  </div>
                </div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Searching for a rival creator...
                </h3>
                <p className="text-xs text-zinc-400 font-mono">00:0{searchTimer}</p>
                <p className="text-[11px] text-zinc-500 mt-2">
                  Matching with live TikTok streamers of similar viewer level
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 mx-auto flex items-center justify-center text-3xl shadow-xl shadow-rose-500/20">
                  ⚔️
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">
                    Ready for a 5-Minute LIVE Match?
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                    Viewers will send gifts and likes to support you against an opponent creator. The creator with the highest score wins the battle!
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-left bg-[#121217] p-3 rounded-xl border border-[#23232f] text-xs">
                  <div>
                    <span className="text-zinc-400 block text-[10px]">Battle Duration:</span>
                    <span className="font-semibold text-white">5:00 Minutes</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block text-[10px]">Speed Challenge:</span>
                    <span className="font-semibold text-amber-300">2x Multiplier in final 60s</span>
                  </div>
                </div>

                <button
                  onClick={handleStartQuickMatch}
                  className="w-full py-3 bg-gradient-to-r from-[#fe2c55] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-[#fe2c55]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Start Random LIVE Match (מצא יריב עכשיו)</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Invite specific creators */}
        {activeTab === 'invite' && (
          <div className="p-5 space-y-3 max-h-[360px] overflow-y-auto">
            <p className="text-xs text-zinc-400 mb-2">
              Select an active live creator to send an instant battle invitation:
            </p>
            {SAMPLE_OPPONENTS.map((opp) => (
              <div
                key={opp.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#121217] border border-[#23232f] hover:border-zinc-600 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-xl shadow">
                    {opp.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white">{opp.name}</span>
                      <span className="text-xs">{opp.country}</span>
                    </div>
                    <div className="text-[10px] text-amber-400 font-medium">{opp.rankBadge}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onStartBattle(opp);
                    onClose();
                  }}
                  className="px-4 py-1.5 bg-[#fe2c55] hover:bg-[#e0264b] text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1"
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>Challenge</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
