import React, { useState, useRef, useEffect } from 'react';
import {
  Users,
  UserPlus,
  Heart,
  Gift,
  Settings,
  ExternalLink,
  Award,
  Smile,
  ArrowUp,
  Swords,
  Trophy,
  Skull,
  TrendingUp,
  Clock,
  Maximize2,
  Filter,
} from 'lucide-react';
import { ChatMessage, StreamPerformance } from '../types/studio';
import { BattleRecord } from '../types/battle';
import { calculateBattleSummaryStats } from '../utils/battleLogic';
import { formatNumber } from '../utils/streamLogic';

interface RightPanelProps {
  performance: StreamPerformance;
  chatMessages: ChatMessage[];
  battleHistory: BattleRecord[];
  onSendMessage: (text: string) => void;
  onOpenCreatorCamp: () => void;
  onTriggerLike: () => void;
  onOpenBattleSummaryModal?: () => void;
  isLive: boolean;
  streamDurationSeconds: number;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  performance,
  chatMessages,
  battleHistory,
  onSendMessage,
  onOpenCreatorCamp,
  onTriggerLike,
  onOpenBattleSummaryModal,
  isLive,
  streamDurationSeconds,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'battles'>('chat');
  const [battleFilter, setBattleFilter] = useState<'all' | 'wins' | 'losses'>('all');
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to latest
  useEffect(() => {
    if (activeTab === 'chat') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, activeTab]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const quickEmojis = ['❤️', '🔥', '👏', '😂', '✨', '🌹', '🎉', '💯'];

  const addEmoji = (emoji: string) => {
    setInputText((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Calculate mission progress: 30 minutes = 1800 seconds
  const liveMinutes = Math.min(30, Math.floor(streamDurationSeconds / 60));

  // Compute battle summary stats
  const battleStats = calculateBattleSummaryStats(battleHistory);

  const filteredBattles = battleHistory.filter((item) => {
    if (battleFilter === 'wins') return item.winner === 'host';
    if (battleFilter === 'losses') return item.winner === 'opponent';
    return true;
  });

  return (
    <aside className="w-80 bg-[#141417] border-l border-[#202026] flex flex-col h-full overflow-hidden select-none shrink-0">
      {/* 1. LIVE performance */}
      <div className="p-3 border-b border-[#202026]">
        <h3 className="text-xs font-bold text-zinc-200 mb-2.5">LIVE performance</h3>

        {/* Real-time metrics counters strip */}
        <div className="flex items-center justify-between text-xs py-1 px-1 bg-[#1a1a21] rounded-lg border border-[#242430] mb-2.5">
          <div className="flex items-center gap-1 px-1.5" title="Diamonds earned">
            <span className="text-amber-400 font-bold text-[13px]">💎</span>
            <span className="font-semibold text-zinc-100">{formatNumber(performance.diamonds)}</span>
          </div>

          <div className="flex items-center gap-1 px-1.5" title="Current viewers">
            <Users className="w-3.5 h-3.5 text-zinc-400" />
            <span className="font-semibold text-zinc-100">{formatNumber(performance.viewers)}</span>
          </div>

          <div className="flex items-center gap-1 px-1.5" title="New followers">
            <UserPlus className="w-3.5 h-3.5 text-zinc-400" />
            <span className="font-semibold text-zinc-100">{formatNumber(performance.newFollowers)}</span>
          </div>

          <button
            onClick={onTriggerLike}
            className="flex items-center gap-1 px-1.5 hover:text-rose-400 cursor-pointer group"
            title="Total likes (Click to like!)"
          >
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 group-hover:scale-125 transition-transform" />
            <span className="font-semibold text-zinc-100">{formatNumber(performance.likes)}</span>
          </button>

          <div className="flex items-center gap-1 px-1.5" title="Gifts received">
            <Gift className="w-3.5 h-3.5 text-[#25f4ee]" />
            <span className="font-semibold text-zinc-100">{formatNumber(performance.giftsCount)}</span>
          </div>
        </div>

        {/* Creator Camp Mission Card */}
        <div className="bg-[#1a1a22] border border-[#262633] rounded-xl p-2.5 text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <button
              onClick={onOpenCreatorCamp}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#272736] text-[11px] font-semibold text-zinc-200 hover:text-white hover:bg-[#323245] transition-colors"
            >
              <Award className="w-3 h-3 text-amber-400" />
              <span>Creator Camp</span>
            </button>
            <span className="text-[10px] text-zinc-500 font-medium">Daily Goals</span>
          </div>

          <p className="text-[11px] font-medium text-zinc-300 mb-2 leading-relaxed">
            Every LIVE is a new adventure. Let's get started!
          </p>

          {/* Mission 1: Go LIVE for 30 mins */}
          <div className="space-y-1 mb-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">Go LIVE for 30 mins</span>
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-300 font-medium">
                  {liveMinutes}/30
                </span>
                <span className="text-[10px] bg-zinc-800 text-amber-300 px-1 py-0.2 rounded font-semibold flex items-center gap-0.5">
                  Today 💎 x20
                </span>
              </div>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-[#121217] h-1.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#fe2c55] to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(5, (liveMinutes / 30) * 100)}%` }}
              />
            </div>
          </div>

          {/* Mission 2: Receive 1 like */}
          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#23232f]">
            <span className="text-zinc-400">Receive 1 like</span>
            <div className="flex items-center gap-1.5">
              {performance.likes >= 1 ? (
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-semibold">
                  Completed ✓
                </span>
              ) : (
                <span className="text-[10px] bg-[#272733] text-zinc-400 px-1.5 py-0.2 rounded font-semibold">
                  Today
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. RightPanel Tab Navigation: LIVE Chat vs Battle History */}
      <div className="flex items-center border-b border-[#202026] bg-[#121217] px-2">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'chat'
              ? 'border-[#fe2c55] text-white'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <span>LIVE chat</span>
        </button>

        <button
          onClick={() => setActiveTab('battles')}
          className={`flex-1 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'battles'
              ? 'border-[#fe2c55] text-white'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Swords className="w-3.5 h-3.5 text-[#fe2c55]" />
          <span>Battle History</span>
          <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.2 rounded-full font-bold">
            {battleStats.wins}W-{battleStats.losses}L
          </span>
        </button>
      </div>

      {/* TAB A: BATTLE HISTORY VIEW */}
      {activeTab === 'battles' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Summary Stats Header Strip */}
          <div className="p-2.5 bg-[#171720] border-b border-[#202028] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="text-zinc-400 text-[10px] block">Record & Win Rate</span>
                <span className="font-bold text-white">
                  <span className="text-emerald-400">{battleStats.wins}W</span> -{' '}
                  <span className="text-rose-400">{battleStats.losses}L</span>
                  {battleStats.draws > 0 && <span className="text-zinc-400 text-[10px]"> ({battleStats.draws}D)</span>}
                  <span className="text-emerald-400 text-[11px] ml-1.5">({battleStats.winRatePct}%)</span>
                </span>
              </div>

              <div className="text-right">
                <span className="text-zinc-400 text-[10px] block">Points (You vs Rivals)</span>
                <span className="font-bold font-mono text-[11px]">
                  <span className="text-blue-400">{formatNumber(battleStats.totalHostPoints)}</span> vs{' '}
                  <span className="text-[#fe2c55]">{formatNumber(battleStats.totalOpponentPoints)}</span>
                </span>
              </div>

              {onOpenBattleSummaryModal && (
                <button
                  onClick={onOpenBattleSummaryModal}
                  className="p-1.5 text-zinc-400 hover:text-white rounded hover:bg-zinc-800 transition-colors"
                  title="Expand Full Analytics Modal"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Filter Chips */}
            <div className="flex items-center gap-1 pt-1">
              <button
                onClick={() => setBattleFilter('all')}
                className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                  battleFilter === 'all'
                    ? 'bg-[#fe2c55] text-white'
                    : 'bg-[#1e1e28] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                All ({battleStats.totalBattles})
              </button>
              <button
                onClick={() => setBattleFilter('wins')}
                className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                  battleFilter === 'wins'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#1e1e28] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Wins ({battleStats.wins})
              </button>
              <button
                onClick={() => setBattleFilter('losses')}
                className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                  battleFilter === 'losses'
                    ? 'bg-rose-600 text-white'
                    : 'bg-[#1e1e28] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Losses ({battleStats.losses})
              </button>
            </div>
          </div>

          {/* Battles List */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {filteredBattles.length === 0 ? (
              <div className="text-center py-8 text-zinc-500 text-xs">
                No past battles match this filter.
              </div>
            ) : (
              filteredBattles.map((match) => {
                const isWin = match.winner === 'host';
                const isLoss = match.winner === 'opponent';
                const total = match.hostScore + match.opponentScore;
                const hostShare = total > 0 ? Math.round((match.hostScore / total) * 100) : 50;

                return (
                  <div
                    key={match.id}
                    className="p-2.5 rounded-xl bg-[#171720] border border-[#232330] hover:border-zinc-700 transition-all text-xs"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{match.opponentAvatar}</span>
                        <div>
                          <div className="font-bold text-white text-[11px] flex items-center gap-1">
                            <span>vs. {match.opponentName}</span>
                            <span>{match.opponentCountry}</span>
                          </div>
                          <span className="text-[9px] text-zinc-500 font-mono">
                            {match.timestamp}
                          </span>
                        </div>
                      </div>

                      {/* Win/Loss Status */}
                      <div>
                        {isWin ? (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            <Trophy className="w-2.5 h-2.5" />
                            WIN
                          </span>
                        ) : isLoss ? (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                            <Skull className="w-2.5 h-2.5" />
                            LOSS
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-500/20 text-zinc-400">
                            DRAW
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Points Comparison */}
                    <div className="bg-[#101015] p-2 rounded-lg border border-[#1e1e28] space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <div className="text-blue-400 font-bold">
                          <span className="text-[9px] text-zinc-400 font-sans mr-1">YOU:</span>
                          {match.hostScore.toLocaleString()}
                        </div>
                        <div className="text-[#fe2c55] font-bold">
                          <span className="text-[9px] text-zinc-400 font-sans mr-1">RIVAL:</span>
                          {match.opponentScore.toLocaleString()}
                        </div>
                      </div>

                      {/* Progress Tug-of-war */}
                      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden flex">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full"
                          style={{ width: `${hostShare}%` }}
                        />
                        <div
                          className="bg-gradient-to-l from-rose-600 to-amber-400 h-full"
                          style={{ width: `${100 - hostShare}%` }}
                        />
                      </div>
                    </div>

                    {match.topGift && (
                      <div className="mt-1.5 text-[10px] text-zinc-400 flex items-center justify-between">
                        <span>Top Gift:</span>
                        <span className="text-amber-300 font-medium">{match.topGift}</span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom Action */}
          {onOpenBattleSummaryModal && (
            <div className="p-2.5 border-t border-[#202026] bg-[#121217]">
              <button
                onClick={onOpenBattleSummaryModal}
                className="w-full py-1.5 bg-[#1f1f2a] hover:bg-[#282838] border border-[#2b2b3a] text-zinc-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Maximize2 className="w-3.5 h-3.5 text-zinc-400" />
                <span>Open Full Analytics Modal</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB B: LIVE CHAT VIEW */}
      {activeTab === 'chat' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Gifts & Super Fan Subscriptions banner placeholder */}
          <div className="mx-3 my-2 p-2.5 rounded-xl bg-[#17171e] border border-[#22222d] flex flex-col items-center text-center">
            <div className="w-8 h-8 rounded-lg bg-[#22222e] flex items-center justify-center text-zinc-400 mb-1">
              <Gift className="w-4 h-4 text-zinc-400" />
            </div>
            <p className="text-[11px] text-zinc-400 leading-tight">
              Gifts and Super Fan subscriptions will appear here
            </p>
          </div>

          {/* Chat Messages Feed */}
          <div className="flex-1 overflow-y-auto px-3 py-1 space-y-2 text-xs">
            {/* TikTok Official Guidelines System Message */}
            <div className="p-2.5 rounded-xl bg-[#1a1a24] border border-[#28283a] text-zinc-300">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-[#121215] border border-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.05.86.13V9.41a6.33 6.33 0 0 0-.86-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.2 8.2 0 0 0 4.77 1.52v-3.4a4.84 4.84 0 0 1-1-.14z" />
                  </svg>
                </div>
                <p className="text-[11px] leading-relaxed text-zinc-300">
                  Welcome to TikTok LIVE! Have fun interacting with your viewers in real time. Creators must be 18 or older to go LIVE. Viewers must be 18 or older to recharge and send Gifts. Remember to create a safe viewing experience by following our Community Guidelines.
                </p>
              </div>
            </div>

            {/* Dynamic chat message stream */}
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-lg p-1.5 transition-all leading-snug ${
                  msg.type === 'gift'
                    ? 'bg-gradient-to-r from-[#fe2c55]/15 to-amber-500/10 border border-[#fe2c55]/30'
                    : msg.type === 'follow'
                    ? 'bg-[#25f4ee]/10 border border-[#25f4ee]/20 text-zinc-200'
                    : 'hover:bg-[#1a1a22]'
                }`}
              >
                {msg.type === 'gift' ? (
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{msg.giftInfo?.icon || '🎁'}</span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#fe2c55]">{msg.username}</span>
                        <span className="text-[10px] text-zinc-400">sent a gift!</span>
                      </div>
                      <div className="text-[11px] text-amber-300 font-semibold flex items-center gap-1">
                        <span>{msg.giftInfo?.name}</span>
                        <span>x{msg.giftInfo?.count || 1}</span>
                        <span className="text-[10px] text-zinc-400 font-normal">
                          (+{msg.giftInfo?.diamonds} 💎)
                        </span>
                      </div>
                    </div>
                  </div>
                ) : msg.type === 'follow' ? (
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <UserPlus className="w-3 h-3 text-[#25f4ee]" />
                    <span className="font-bold text-[#25f4ee]">{msg.username}</span>
                    <span className="text-zinc-400">followed the creator</span>
                  </div>
                ) : (
                  <div className="flex items-start gap-1.5 text-[11px]">
                    {msg.isSubscriber && (
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1 py-0.2 rounded font-bold">
                        SUB
                      </span>
                    )}
                    {msg.isMod && (
                      <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1 py-0.2 rounded font-bold">
                        MOD
                      </span>
                    )}
                    {msg.badgeLevel && (
                      <span className="text-[9px] bg-zinc-800 text-zinc-400 px-1 py-0.2 rounded font-bold">
                        L{msg.badgeLevel}
                      </span>
                    )}
                    <span className="font-bold text-zinc-400 hover:underline cursor-pointer">
                      {msg.username}:
                    </span>
                    <span className="text-zinc-200 break-words flex-1">{msg.text}</span>
                  </div>
                )}
              </div>
            ))}

            <div ref={chatBottomRef} />
          </div>

          {/* Emoji Picker Popup */}
          {showEmojiPicker && (
            <div className="mx-3 p-2 bg-[#1e1e28] border border-[#2d2d3d] rounded-xl flex items-center justify-around gap-1 shadow-lg z-20">
              {quickEmojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => addEmoji(emoji)}
                  className="text-base p-1 hover:bg-zinc-700/50 rounded transition-transform hover:scale-125"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          {/* Chat Input Bar */}
          <form onSubmit={handleSend} className="p-3 border-t border-[#202026] relative">
            <div className="relative flex items-center bg-[#1c1c24] border border-[#272736] rounded-xl focus-within:border-zinc-500 transition-colors">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Add comments during LIVE"
                className="w-full bg-transparent px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 outline-none pr-16"
              />

              <div className="absolute right-1.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker((prev) => !prev)}
                  className="p-1 text-zinc-400 hover:text-amber-400 transition-colors"
                  title="Add Emoji"
                >
                  <Smile className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className={`p-1.5 rounded-full transition-all ${
                    inputText.trim()
                      ? 'bg-[#fe2c55] text-white hover:bg-[#e0264b] cursor-pointer'
                      : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                  }`}
                  title="Send comment"
                  aria-label="Send comment"
                >
                  <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </aside>
  );
};
