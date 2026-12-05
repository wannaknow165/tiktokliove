import React, { useState } from 'react';
import {
  X,
  Swords,
  Trophy,
  Skull,
  TrendingUp,
  Award,
  Zap,
  Clock,
  Filter,
  Flame,
  ArrowUpRight,
  Plus,
} from 'lucide-react';
import { BattleRecord } from '../../types/battle';
import { calculateBattleSummaryStats } from '../../utils/battleLogic';
import { formatNumber } from '../../utils/streamLogic';

interface BattleSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: BattleRecord[];
  onStartNewBattle?: () => void;
}

export const BattleSummaryModal: React.FC<BattleSummaryModalProps> = ({
  isOpen,
  onClose,
  history,
  onStartNewBattle,
}) => {
  const [filter, setFilter] = useState<'all' | 'wins' | 'losses'>('all');

  if (!isOpen) return null;

  const stats = calculateBattleSummaryStats(history);

  const filteredHistory = history.filter((record) => {
    if (filter === 'wins') return record.winner === 'host';
    if (filter === 'losses') return record.winner === 'opponent';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#16161f] border border-[#2b2b3a] rounded-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#242433] bg-[#121217]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#fe2c55] to-amber-500 flex items-center justify-center text-white shadow-lg shadow-[#fe2c55]/20">
              <Swords className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>LIVE Battle History & Analytics</span>
                <span className="text-xs bg-[#fe2c55]/20 text-[#fe2c55] font-semibold px-2 py-0.5 rounded-full border border-[#fe2c55]/30">
                  {stats.totalBattles} Matches
                </span>
              </h2>
              <p className="text-[11px] text-zinc-400">
                Summary of head-to-head match results, win rates, and points scored
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Top Performance Cards */}
          <div className="grid grid-cols-4 gap-3">
            {/* 1. Record & Win Rate */}
            <div className="p-3.5 rounded-xl bg-[#121217] border border-[#23232f]">
              <div className="text-[11px] font-semibold text-zinc-400 flex items-center justify-between mb-1">
                <span>Record</span>
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="text-base font-black text-white">
                <span className="text-emerald-400">{stats.wins}W</span> -{' '}
                <span className="text-rose-400">{stats.losses}L</span>
                {stats.draws > 0 && <span className="text-zinc-400 font-normal text-xs"> ({stats.draws}D)</span>}
              </div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-1">
                {stats.winRatePct}% Win Rate
              </div>
            </div>

            {/* 2. Total Host Points */}
            <div className="p-3.5 rounded-xl bg-[#121217] border border-[#23232f]">
              <div className="text-[11px] font-semibold text-zinc-400 flex items-center justify-between mb-1">
                <span>Your Points</span>
                <Zap className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="text-base font-black text-blue-400 font-mono">
                {formatNumber(stats.totalHostPoints)}
              </div>
              <div className="text-[10px] text-zinc-500 mt-1">Total points scored</div>
            </div>

            {/* 3. Opponent Points */}
            <div className="p-3.5 rounded-xl bg-[#121217] border border-[#23232f]">
              <div className="text-[11px] font-semibold text-zinc-400 flex items-center justify-between mb-1">
                <span>Opponents</span>
                <Flame className="w-3.5 h-3.5 text-rose-500" />
              </div>
              <div className="text-base font-black text-[#fe2c55] font-mono">
                {formatNumber(stats.totalOpponentPoints)}
              </div>
              <div className="text-[10px] text-zinc-500 mt-1">Total rival points</div>
            </div>

            {/* 4. Net Point Differential */}
            <div className="p-3.5 rounded-xl bg-[#121217] border border-[#23232f]">
              <div className="text-[11px] font-semibold text-zinc-400 flex items-center justify-between mb-1">
                <span>Differential</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div
                className={`text-base font-black font-mono ${
                  stats.pointDifferential >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {stats.pointDifferential >= 0 ? '+' : ''}
                {formatNumber(stats.pointDifferential)}
              </div>
              <div className="text-[10px] text-zinc-500 mt-1">
                {stats.pointDifferential >= 0 ? 'Net advantage' : 'Net deficit'}
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-zinc-300 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-zinc-400" />
                Filter:
              </span>
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  filter === 'all'
                    ? 'bg-[#fe2c55] text-white'
                    : 'bg-[#1a1a24] text-zinc-400 hover:text-white'
                }`}
              >
                All ({stats.totalBattles})
              </button>
              <button
                onClick={() => setFilter('wins')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  filter === 'wins'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#1a1a24] text-zinc-400 hover:text-white'
                }`}
              >
                Victories ({stats.wins})
              </button>
              <button
                onClick={() => setFilter('losses')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  filter === 'losses'
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#1a1a24] text-zinc-400 hover:text-white'
                }`}
              >
                Defeats ({stats.losses})
              </button>
            </div>

            {onStartNewBattle && (
              <button
                onClick={() => {
                  onClose();
                  onStartNewBattle();
                }}
                className="px-3.5 py-1.5 bg-gradient-to-r from-[#fe2c55] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-[#fe2c55]/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Start New Match</span>
              </button>
            )}
          </div>

          {/* Match Log Cards */}
          <div className="space-y-2.5">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-8 text-zinc-500 text-xs">
                No battles match this filter.
              </div>
            ) : (
              filteredHistory.map((item) => {
                const isWin = item.winner === 'host';
                const isLoss = item.winner === 'opponent';
                const totalPts = item.hostScore + item.opponentScore;
                const hostShare = totalPts > 0 ? Math.round((item.hostScore / totalPts) * 100) : 50;

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[#121217] border border-[#23232f] hover:border-zinc-700 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      {/* Opponent & Timestamp */}
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-lg shadow-sm">
                          {item.opponentAvatar}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white flex items-center gap-1.5">
                            <span>vs. {item.opponentName}</span>
                            <span>{item.opponentCountry}</span>
                            {item.opponentRank && (
                              <span className="text-[10px] text-amber-400 bg-amber-400/10 px-1.5 py-0.2 rounded font-medium">
                                {item.opponentRank}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                            <span>{item.timestamp}</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5">
                              <Clock className="w-3 h-3" />
                              {Math.floor(item.durationSeconds / 60)}:
                              {(item.durationSeconds % 60).toString().padStart(2, '0')}
                            </span>
                            {item.topGift && (
                              <>
                                <span>•</span>
                                <span className="text-zinc-400">{item.topGift}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Result Badge */}
                      <div>
                        {isWin ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            <Trophy className="w-3 h-3" />
                            VICTORY
                          </span>
                        ) : isLoss ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                            <Skull className="w-3 h-3" />
                            DEFEAT
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-zinc-500/15 text-zinc-300 border border-zinc-500/30">
                            DRAW
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Scores & Tug-of-war Bar */}
                    <div className="space-y-1 mt-2.5 bg-[#171720] p-2.5 rounded-lg border border-[#20202c]">
                      <div className="flex items-center justify-between text-xs font-mono font-bold">
                        <div className="flex items-center gap-1 text-blue-400">
                          <span className="text-[11px] text-zinc-400 font-sans font-medium">YOU:</span>
                          <span>{item.hostScore.toLocaleString()} pts</span>
                        </div>
                        <div className="flex items-center gap-1 text-[#fe2c55]">
                          <span className="text-[11px] text-zinc-400 font-sans font-medium">RIVAL:</span>
                          <span>{item.opponentScore.toLocaleString()} pts</span>
                        </div>
                      </div>

                      {/* Mini tug of war bar */}
                      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden flex">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full transition-all"
                          style={{ width: `${hostShare}%` }}
                        />
                        <div
                          className="bg-gradient-to-l from-rose-600 to-amber-400 h-full transition-all"
                          style={{ width: `${100 - hostShare}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#242433] bg-[#121217] flex items-center justify-between">
          <div className="text-[11px] text-zinc-400">
            Stats auto-update after every LIVE battle concludes.
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#232330] hover:bg-[#2c2c3d] text-zinc-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Close Summary
          </button>
        </div>
      </div>
    </div>
  );
};
