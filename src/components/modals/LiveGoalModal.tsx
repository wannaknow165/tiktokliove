import React, { useState } from 'react';
import { X, Target, Heart, Gift, Users, Check } from 'lucide-react';
import { LiveGoalConfig } from '../../types/studio';

interface LiveGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentGoal: LiveGoalConfig;
  onSaveGoal: (goal: LiveGoalConfig) => void;
}

export const LiveGoalModal: React.FC<LiveGoalModalProps> = ({
  isOpen,
  onClose,
  currentGoal,
  onSaveGoal,
}) => {
  const [active, setActive] = useState(currentGoal.active);
  const [title, setTitle] = useState(currentGoal.title);
  const [target, setTarget] = useState(currentGoal.target);
  const [goalType, setGoalType] = useState<LiveGoalConfig['type']>(currentGoal.type);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGoal({
      active,
      title: title.trim() || 'Stream Goal',
      target: Math.max(1, target),
      current: currentGoal.current,
      type: goalType,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#171720] border border-[#2b2b3a] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold">LIVE Goal Widget</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Active Switch */}
          <div className="flex items-center justify-between p-3 bg-[#121217] border border-[#252533] rounded-xl">
            <div>
              <div className="text-xs font-bold text-zinc-200">Show Goal on Stream</div>
              <div className="text-[10px] text-zinc-400">Display progress bar overlay on preview</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-400"></div>
            </label>
          </div>

          {/* Type Picker */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Goal Type</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setGoalType('likes')}
                className={`p-2.5 rounded-xl border text-xs flex flex-col items-center gap-1 transition-all ${
                  goalType === 'likes'
                    ? 'bg-rose-500/15 border-rose-500 text-rose-300 font-bold'
                    : 'bg-[#121217] border-[#252533] text-zinc-400 hover:bg-[#1a1a24]'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Likes</span>
              </button>

              <button
                type="button"
                onClick={() => setGoalType('gifts')}
                className={`p-2.5 rounded-xl border text-xs flex flex-col items-center gap-1 transition-all ${
                  goalType === 'gifts'
                    ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold'
                    : 'bg-[#121217] border-[#252533] text-zinc-400 hover:bg-[#1a1a24]'
                }`}
              >
                <Gift className="w-4 h-4 text-amber-400" />
                <span>Gifts</span>
              </button>

              <button
                type="button"
                onClick={() => setGoalType('followers')}
                className={`p-2.5 rounded-xl border text-xs flex flex-col items-center gap-1 transition-all ${
                  goalType === 'followers'
                    ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300 font-bold'
                    : 'bg-[#121217] border-[#252533] text-zinc-400 hover:bg-[#1a1a24]'
                }`}
              >
                <Users className="w-4 h-4 text-cyan-400" />
                <span>Followers</span>
              </button>
            </div>
          </div>

          {/* Goal Title */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Goal Description
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cosplay dance at 500 likes!"
              className="w-full bg-[#121216] border border-[#2b2b38] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              required
            />
          </div>

          {/* Goal Target Number */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Target Count
            </label>
            <input
              type="number"
              min="10"
              max="100000"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full bg-[#121216] border border-[#2b2b38] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#252533]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#1f1f29] hover:bg-[#282836] text-zinc-300 text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold rounded-xl shadow-lg shadow-amber-400/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Goal</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
