import React from 'react';
import { Swords, Zap, Trophy, Skull } from 'lucide-react';
import { BattleState } from '../../types/battle';
import { calculateBattleBarPercentage } from '../../utils/battleLogic';
import { formatDuration, formatNumber } from '../../utils/streamLogic';

interface LiveMatchBarProps {
  battle: BattleState;
  onEndBattle?: () => void;
  onOpenSummary?: () => void;
}

export const LiveMatchBar: React.FC<LiveMatchBarProps> = ({
  battle,
  onEndBattle,
  onOpenSummary,
}) => {
  const bluePercent = calculateBattleBarPercentage(battle.hostScore, battle.opponentScore);
  const redPercent = 100 - bluePercent;

  return (
    <div className="w-full px-2 py-1 select-none z-20">
      {/* Top Banner with VS and Timer */}
      <div className="flex items-center justify-between mb-1">
        {/* Host Info (Left / Blue) */}
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-full bg-blue-600 border border-blue-400 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
            YOU
          </div>
          <div>
            <div className="text-[11px] font-bold text-white leading-tight">Creator</div>
            <div className="text-[12px] font-black text-blue-400 font-mono">
              {formatNumber(battle.hostScore)}
            </div>
          </div>
        </div>

        {/* Center: PK Badge, Timer & Speed Challenge */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
            <Swords className="w-3 h-3 text-amber-400" />
            <span className="text-[11px] font-mono font-bold text-white">
              {formatDuration(battle.timeRemainingSeconds)}
            </span>
          </div>

          {battle.isSpeedChallenge && (
            <div className="mt-0.5 inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-[9px] font-black text-white shadow-[0_0_8px_rgba(245,158,11,0.6)] animate-pulse">
              <Zap className="w-2.5 h-2.5 fill-white" />
              <span>SPEED CHALLENGE x2</span>
            </div>
          )}
        </div>

        {/* Opponent Info (Right / Pink) */}
        <div className="flex items-center gap-1.5 text-right flex-row-reverse">
          <div className="w-6 h-6 rounded-full bg-[#fe2c55] border border-rose-300 flex items-center justify-center text-[11px] font-bold text-white shadow-sm">
            {battle.opponent?.avatar || '🥊'}
          </div>
          <div>
            <div className="text-[11px] font-bold text-white leading-tight">
              {battle.opponent?.name || 'Rival'}
            </div>
            <div className="text-[12px] font-black text-[#fe2c55] font-mono">
              {formatNumber(battle.opponentScore)}
            </div>
          </div>
        </div>
      </div>

      {/* The Tug-Of-War Battle Bar */}
      <div className="relative w-full h-3.5 bg-zinc-900 rounded-full overflow-hidden flex border border-white/20 shadow-lg">
        {/* Blue Team Side (Host) */}
        <div
          className="h-full bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 transition-all duration-300 relative flex items-center justify-start pl-2"
          style={{ width: `${bluePercent}%` }}
        >
          <span className="text-[9px] font-black text-white/90 drop-shadow">
            {Math.round(bluePercent)}%
          </span>
        </div>

        {/* Glowing Center Dividing Flame */}
        <div className="w-1.5 h-full bg-white shadow-[0_0_8px_#ffffff] z-10 shrink-0" />

        {/* Pink/Red Team Side (Opponent) */}
        <div
          className="h-full bg-gradient-to-l from-rose-700 via-[#fe2c55] to-amber-500 transition-all duration-300 relative flex items-center justify-end pr-2"
          style={{ width: `${redPercent}%` }}
        >
          <span className="text-[9px] font-black text-white/90 drop-shadow">
            {Math.round(redPercent)}%
          </span>
        </div>
      </div>

      {/* Match Result Banner (When Ended) */}
      {battle.status === 'ended' && (
        <div className="mt-2 p-2 rounded-xl bg-black/90 border border-amber-400/50 text-center animate-in zoom-in-95">
          {battle.winner === 'host' ? (
            <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black text-sm">
              <Trophy className="w-5 h-5 text-amber-400 animate-bounce" />
              <span>VICTORY! YOU WON THE LIVE BATTLE! 🏆</span>
            </div>
          ) : battle.winner === 'opponent' ? (
            <div className="flex items-center justify-center gap-1.5 text-rose-400 font-black text-sm">
              <Skull className="w-5 h-5 text-rose-500" />
              <span>DEFEAT! Rival Won The Match 💀</span>
            </div>
          ) : (
            <div className="text-zinc-200 font-bold text-xs">DRAW! It was a tie! 🤝</div>
          )}
          <div className="flex items-center justify-center gap-2 mt-2">
            {onOpenSummary && (
              <button
                onClick={onOpenSummary}
                className="px-3 py-1 bg-[#fe2c55] hover:bg-[#e0264b] text-white rounded-lg text-[10px] font-bold cursor-pointer transition-colors shadow-sm"
              >
                📊 View Summary & Points
              </button>
            )}
            {onEndBattle && (
              <button
                onClick={onEndBattle}
                className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
              >
                Close Battle
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
