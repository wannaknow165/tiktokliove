import React from 'react';
import {
  Share2,
  Compass,
  Bell,
  HelpCircle,
  Settings,
  Minus,
  Square,
  X,
  Radio,
} from 'lucide-react';

interface TitleBarProps {
  isLive: boolean;
  onOpenSettings: () => void;
  onOpenCenter: () => void;
  onGoLiveClick: () => void;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  isLive,
  onOpenSettings,
  onOpenCenter,
  onGoLiveClick,
}) => {
  return (
    <header className="h-10 bg-[#121215] border-b border-[#202026] flex items-center justify-between px-3 select-none z-30 shrink-0">
      {/* Left: TikTok LIVE Studio brand */}
      <div className="flex items-center gap-2">
        <div className="relative flex items-center justify-center w-6 h-6">
          {/* TikTok music note icon with authentic cyan & magenta glow */}
          <svg
            className="w-5 h-5 filter drop-shadow-[0_0_2px_rgba(254,44,85,0.7)]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .59.05.86.13V9.41a6.33 6.33 0 0 0-.86-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.2 8.2 0 0 0 4.77 1.52v-3.4a4.84 4.84 0 0 1-1-.14z"
              fill="#ffffff"
            />
          </svg>
        </div>
        <span className="text-[13px] font-semibold text-white tracking-tight flex items-center gap-1.5">
          TikTok LIVE Studio
          {isLive && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.2 text-[10px] font-bold text-white bg-[#fe2c55] rounded-full animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              LIVE
            </span>
          )}
        </span>
      </div>

      {/* Center: "Lets Go LIVE! · LIVE Match" pill */}
      <div className="flex items-center">
        <button
          onClick={onGoLiveClick}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#1c1c22] hover:bg-[#25252e] border border-[#2d2d38] text-white rounded-full text-xs font-medium transition-colors cursor-pointer group"
        >
          <Radio className="w-3.5 h-3.5 text-[#fe2c55] group-hover:scale-110 transition-transform" />
          <span>Lets Go LIVE! <span className="text-zinc-500 font-normal">· LIVE Match</span></span>
          <Share2 className="w-3 h-3 text-zinc-400 ml-0.5" />
        </button>
      </div>

      {/* Right: Live center, alerts, settings, window controls */}
      <div className="flex items-center gap-1">
        {/* LIVE Center link */}
        <button
          onClick={onOpenCenter}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-300 hover:text-white hover:bg-[#1f1f26] rounded transition-colors"
          title="Open LIVE Center"
        >
          <Compass className="w-3.5 h-3.5 text-zinc-300" />
          <span className="font-medium">LIVE Center</span>
        </button>

        <div className="h-3.5 w-px bg-zinc-800 mx-1" />

        {/* Notifications */}
        <button
          className="relative p-1.5 text-zinc-400 hover:text-white hover:bg-[#1f1f26] rounded transition-colors"
          title="Notifications (8)"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute 0 top-0.5 right-0.5 min-w-[14px] h-[14px] px-0.5 text-[9px] font-bold text-white bg-[#fe2c55] rounded-full flex items-center justify-center">
            8
          </span>
        </button>

        {/* Help */}
        <button
          className="p-1.5 text-zinc-400 hover:text-white hover:bg-[#1f1f26] rounded transition-colors"
          title="Help & Feedback"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="p-1.5 text-zinc-400 hover:text-white hover:bg-[#1f1f26] rounded transition-colors"
          title="Studio Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Profile Avatar */}
        <div className="ml-1.5 mr-2">
          <div
            className="w-6 h-6 rounded-full bg-gradient-to-tr from-zinc-200 to-white flex items-center justify-center text-[#121215] font-bold text-[11px] shadow-sm cursor-pointer hover:ring-2 hover:ring-[#fe2c55]/50 transition-all"
            title="Account: Creator Studio"
          >
            T
          </div>
        </div>

        {/* Window controls */}
        <div className="flex items-center pl-1 border-l border-zinc-800 text-zinc-400">
          <button
            className="p-1.5 hover:bg-[#22222b] hover:text-zinc-200 transition-colors"
            title="Minimize"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1.5 hover:bg-[#22222b] hover:text-zinc-200 transition-colors"
            title="Maximize"
          >
            <Square className="w-3 h-3" />
          </button>
          <button
            className="p-1.5 hover:bg-rose-600 hover:text-white transition-colors"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
