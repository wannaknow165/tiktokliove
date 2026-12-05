import React, { useState } from 'react';
import { X, Radio, Camera, ShieldCheck, Sparkles, Image as ImageIcon } from 'lucide-react';

interface GoLiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartLive: (config: {
    title: string;
    category: string;
    resolution: string;
    isAgeRestricted: boolean;
  }) => void;
}

export const GoLiveModal: React.FC<GoLiveModalProps> = ({ isOpen, onClose, onStartLive }) => {
  const [title, setTitle] = useState('Gaming & chill with viewers ✨');
  const [category, setCategory] = useState('Gaming');
  const [resolution, setResolution] = useState('1080p60');
  const [isAgeRestricted, setIsAgeRestricted] = useState(false);

  if (!isOpen) return null;

  const categories = [
    { id: 'Gaming', icon: '🎮', label: 'Gaming' },
    { id: 'Chatting', icon: '💬', label: 'Just Chatting' },
    { id: 'Music', icon: '🎵', label: 'Music & Dance' },
    { id: 'Creative', icon: '🎨', label: 'Creative & Art' },
    { id: 'Beauty', icon: '💄', label: 'Beauty & Fashion' },
    { id: 'Food', icon: '🍜', label: 'Food & Cooking' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartLive({
      title: title.trim() || 'My TikTok LIVE Stream',
      category,
      resolution,
      isAgeRestricted,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#181820] border border-[#2b2b3a] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-[#fe2c55]" />
            <h2 className="text-base font-bold">Go LIVE Settings</h2>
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
          {/* Stream Title */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              LIVE Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What are you streaming today?"
              maxLength={60}
              className="w-full bg-[#121216] border border-[#2b2b38] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#fe2c55] transition-colors"
              required
            />
            <span className="text-[10px] text-zinc-500 float-right mt-1">
              {title.length}/60
            </span>
          </div>

          {/* Category Selector */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Topic & Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border text-xs transition-all ${
                    category === cat.id
                      ? 'bg-[#fe2c55]/15 border-[#fe2c55] text-white shadow-sm font-semibold'
                      : 'bg-[#131317] border-[#252533] text-zinc-400 hover:bg-[#1f1f2a] hover:text-zinc-200'
                  }`}
                >
                  <span className="text-base mb-0.5">{cat.icon}</span>
                  <span className="text-[11px] truncate w-full text-center">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quality & Resolution */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Resolution
              </label>
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="w-full bg-[#121216] border border-[#2b2b38] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#fe2c55]"
              >
                <option value="1080p60">1080p 60 FPS (FHD)</option>
                <option value="720p60">720p 60 FPS (HD)</option>
                <option value="720p30">720p 30 FPS (Balanced)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Cover Photo
              </label>
              <div className="flex items-center gap-2 p-1.5 bg-[#121216] border border-[#2b2b38] rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400">
                  <ImageIcon className="w-4 h-4 text-[#fe2c55]" />
                </div>
                <span className="text-[11px] text-zinc-400 truncate">Default Cover</span>
              </div>
            </div>
          </div>

          {/* Age Restriction Toggle */}
          <div className="flex items-center justify-between p-3 bg-[#131318] border border-[#242432] rounded-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <div>
                <div className="text-xs font-semibold text-zinc-200">Age Restriction (18+)</div>
                <div className="text-[10px] text-zinc-500">Only adult viewers can watch</div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isAgeRestricted}
                onChange={(e) => setIsAgeRestricted(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#fe2c55]"></div>
            </label>
          </div>

          {/* Footer Action Buttons */}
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
              className="px-6 py-2 bg-[#fe2c55] hover:bg-[#e0264b] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#fe2c55]/30 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>Start LIVE</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
