import React, { useState } from 'react';
import {
  X,
  Link2,
  Users,
  Vote,
  Gamepad2,
  Sparkles,
  Award,
  Play,
  Check,
  Send,
  BarChart3,
} from 'lucide-react';
import { TIKTOK_GIFTS } from '../../utils/streamLogic';

interface ToolsModalProps {
  toolType: string | null;
  onClose: () => void;
  onSendSimulatedGift?: (gift: { name: string; icon: string; diamonds: number }) => void;
}

export const ToolsModal: React.FC<ToolsModalProps> = ({
  toolType,
  onClose,
  onSendSimulatedGift,
}) => {
  const [pollQuestion, setPollQuestion] = useState('Which game should we play next?');
  const [pollOptions, setPollOptions] = useState(['Valorant', 'Minecraft', 'Roblox']);
  const [pollVotes, setPollVotes] = useState<number[]>([14, 28, 9]);
  const [hasVoted, setHasVoted] = useState(false);

  if (!toolType) return null;

  const handleVote = (index: number) => {
    if (hasVoted) return;
    setPollVotes((prev) => {
      const copy = [...prev];
      copy[index] += 1;
      return copy;
    });
    setHasVoted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#171720] border border-[#2b2b3a] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            {toolType === 'coHost' && <Link2 className="w-5 h-5 text-[#fe2c55]" />}
            {toolType === 'multiGuest' && <Users className="w-5 h-5 text-[#25f4ee]" />}
            {toolType === 'poll' && <Vote className="w-5 h-5 text-cyan-400" />}
            {toolType === 'games' && <Gamepad2 className="w-5 h-5 text-violet-400" />}
            {toolType === 'giftGallery' && <Sparkles className="w-5 h-5 text-amber-400" />}
            {toolType === 'fanClub' && <Award className="w-5 h-5 text-[#fe2c55]" />}
            {toolType === 'creatorCamp' && <Award className="w-5 h-5 text-amber-400" />}
            <h2 className="text-base font-bold capitalize">
              {toolType === 'coHost' && 'LIVE Match & Co-host'}
              {toolType === 'multiGuest' && 'Multi-Guest Panel (Up to 8 Seats)'}
              {toolType === 'poll' && 'Live Poll & Gift Vote'}
              {toolType === 'games' && 'TikTok Interactive Chat Games'}
              {toolType === 'giftGallery' && 'TikTok Gift Gallery & Sound FX'}
              {toolType === 'fanClub' && 'Fan Club & Super Fans'}
              {toolType === 'creatorCamp' && 'Creator Camp Academy'}
              {toolType === 'wishes' && 'Viewer Wishes & Rewards'}
              {toolType === 'playTogether' && 'Play Together with Viewers'}
              {toolType === 'rewards' && 'Game Rewards Hub'}
              {toolType === 'playbook' && 'Creator Playbook & Streaming Tips'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Body based on toolType */}
        <div className="p-5 max-h-[420px] overflow-y-auto">
          {/* 1. Co-host & Live Match */}
          {toolType === 'coHost' && (
            <div className="space-y-4">
              <p className="text-xs text-zinc-300">
                Invite fellow creators to a 5-minute LIVE Match battle! Viewers send gifts and likes to support their team.
              </p>
              <div className="space-y-2">
                {[
                  { name: 'Alex_Gamer', avatar: '🎮', rank: '#4 Gaming', status: 'Online' },
                  { name: 'Maya_Vocalist', avatar: '🎤', rank: '#12 Music', status: 'Online' },
                  { name: 'Chef_Luca', avatar: '🍳', rank: '#8 Food', status: 'Online' },
                ].map((creator) => (
                  <div
                    key={creator.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#121217] border border-[#23232f]"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-lg">
                        {creator.avatar}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{creator.name}</div>
                        <div className="text-[10px] text-zinc-400">{creator.rank}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        alert(`Invitation sent to ${creator.name}!`);
                        onClose();
                      }}
                      className="px-3.5 py-1.5 bg-[#fe2c55] hover:bg-[#e0264b] text-white text-xs font-bold rounded-xl transition-all"
                    >
                      Invite to Match
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Gift Gallery */}
          {toolType === 'giftGallery' && (
            <div className="space-y-3">
              <p className="text-xs text-zinc-400">
                Browse iconic gifts available during TikTok LIVE. Click any gift to preview its live animation on your stream!
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TIKTOK_GIFTS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      if (onSendSimulatedGift) {
                        onSendSimulatedGift({
                          name: g.name,
                          icon: g.icon,
                          diamonds: g.diamonds,
                        });
                      }
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 bg-[#121217] hover:bg-[#1e1e2b] border border-[#23232f] hover:border-amber-500/50 rounded-xl transition-all text-left group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl group-hover:scale-125 transition-transform">
                        {g.icon}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">{g.name}</div>
                        <div className="text-[10px] text-amber-400 font-semibold">
                          💎 {g.diamonds.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-[#22222e] text-zinc-300 px-2 py-0.5 rounded-full font-medium">
                      Test Alert
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Poll & Gift Vote */}
          {toolType === 'poll' && (
            <div className="space-y-4">
              <div className="bg-[#121217] p-3.5 rounded-xl border border-[#23232f]">
                <h4 className="text-xs font-bold text-white mb-2">{pollQuestion}</h4>
                <div className="space-y-2">
                  {pollOptions.map((opt, i) => {
                    const total = pollVotes.reduce((a, b) => a + b, 0);
                    const pct = total > 0 ? Math.round((pollVotes[i] / total) * 100) : 0;
                    return (
                      <div
                        key={opt}
                        onClick={() => handleVote(i)}
                        className={`p-2.5 rounded-xl border relative overflow-hidden cursor-pointer transition-all ${
                          hasVoted
                            ? 'border-zinc-700 bg-[#16161f]'
                            : 'border-zinc-700 hover:border-cyan-400 bg-[#16161f]'
                        }`}
                      >
                        {/* Fill percentage */}
                        <div
                          className="absolute inset-y-0 left-0 bg-cyan-500/15 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                        <div className="relative flex items-center justify-between text-xs">
                          <span className="font-semibold text-zinc-100">{opt}</span>
                          <span className="font-mono text-zinc-400">{pct}% ({pollVotes[i]} votes)</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {hasVoted && (
                  <p className="text-[11px] text-emerald-400 font-medium mt-2 text-center">
                    ✓ Vote recorded! Viewers are voting live in chat.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 4. Creator Camp / Playbook */}
          {(toolType === 'creatorCamp' || toolType === 'playbook') && (
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-amber-500/20 to-[#fe2c55]/20 p-3.5 rounded-xl border border-amber-500/30">
                <h3 className="text-xs font-bold text-amber-300 mb-1">
                  Welcome to Creator Camp Level 1
                </h3>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Learn key habits to maximize your TikTok LIVE recommendations: stream consistently, engage with commenters by name, and trigger interactive gifts.
                </p>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-[#121217] rounded-xl border border-[#23232f] flex items-center justify-between">
                  <span>Stream at least 3 times a week</span>
                  <span className="text-amber-400 font-bold">+50 EXP</span>
                </div>
                <div className="p-2.5 bg-[#121217] rounded-xl border border-[#23232f] flex items-center justify-between">
                  <span>Reach 100 Likes in a single stream</span>
                  <span className="text-emerald-400 font-bold">Completed ✓</span>
                </div>
              </div>
            </div>
          )}

          {/* 5. Fallback for other tools */}
          {['multiGuest', 'games', 'fanClub', 'wishes', 'playTogether', 'rewards'].includes(
            toolType
          ) && (
            <div className="space-y-3 text-center py-4">
              <div className="w-12 h-12 rounded-full bg-[#20202c] mx-auto flex items-center justify-center text-xl text-zinc-200 mb-2">
                ✨
              </div>
              <h4 className="text-xs font-bold text-white">Interactive Feature Ready</h4>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                This feature connects with your LIVE audience to boost stream watch time and gift interactions.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-2 bg-[#fe2c55] hover:bg-[#e0264b] text-white text-xs font-bold rounded-xl transition-all"
              >
                Enable for this Stream
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
