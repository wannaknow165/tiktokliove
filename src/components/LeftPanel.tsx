import React from 'react';
import {
  Smartphone,
  Monitor,
  Columns,
  ChevronDown,
  MoreHorizontal,
  Camera,
  Plus,
  Link2,
  Users,
  Target,
  Gamepad2,
  Gift,
  MapPin,
  Vote,
  Award,
  Heart,
  BookOpen,
  Sparkles,
  Eye,
  EyeOff,
  Trash2,
} from 'lucide-react';
import { SourceItem, ViewportMode } from '../types/studio';

interface LeftPanelProps {
  viewportMode: ViewportMode;
  onSetViewportMode: (mode: ViewportMode) => void;
  sources: SourceItem[];
  onToggleVisibility: (id: string) => void;
  onDeleteSource: (id: string) => void;
  onOpenAddSource: () => void;
  onOpenTool: (tool: string) => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({
  viewportMode,
  onSetViewportMode,
  sources,
  onToggleVisibility,
  onDeleteSource,
  onOpenAddSource,
  onOpenTool,
}) => {
  return (
    <aside className="w-64 bg-[#141417] border-r border-[#202026] flex flex-col h-full overflow-hidden select-none shrink-0">
      {/* Studio View Header */}
      <div className="p-3 pb-2">
        <button className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 hover:text-white transition-colors">
          <span>Studio view</span>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
        </button>

        {/* Viewport switchers: Portrait, Landscape, Split */}
        <div className="grid grid-cols-3 gap-1 bg-[#1a1a20] p-1 rounded-lg mt-2 border border-[#262630]">
          <button
            onClick={() => onSetViewportMode('portrait')}
            className={`flex items-center justify-center py-1.5 rounded text-xs transition-all ${
              viewportMode === 'portrait'
                ? 'bg-[#272733] text-white shadow-sm ring-1 ring-zinc-600'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#202028]'
            }`}
            title="Portrait View (9:16 Mobile)"
            aria-label="Portrait View"
          >
            <Smartphone className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSetViewportMode('landscape')}
            className={`flex items-center justify-center py-1.5 rounded text-xs transition-all ${
              viewportMode === 'landscape'
                ? 'bg-[#272733] text-white shadow-sm ring-1 ring-zinc-600'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#202028]'
            }`}
            title="Landscape View (16:9 PC)"
            aria-label="Landscape View"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSetViewportMode('split')}
            className={`flex items-center justify-center py-1.5 rounded text-xs transition-all ${
              viewportMode === 'split'
                ? 'bg-[#272733] text-white shadow-sm ring-1 ring-zinc-600'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#202028]'
            }`}
            title="Dual / Split View"
            aria-label="Split View"
          >
            <Columns className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sources Section */}
      <div className="px-3 py-2 border-b border-[#202026]">
        <div className="flex items-center justify-between text-xs text-zinc-300 font-medium mb-1.5">
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <span>Full-screen camera</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          </div>
          <button className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Source List */}
        <div className="space-y-1 my-2 max-h-36 overflow-y-auto pr-0.5">
          {sources.map((src) => (
            <div
              key={src.id}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all group ${
                src.visible
                  ? 'bg-[#1e1e26] text-white border border-[#2b2b38]'
                  : 'bg-[#17171d] text-zinc-500 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Camera className={`w-3.5 h-3.5 ${src.visible ? 'text-[#25f4ee]' : 'text-zinc-500'}`} />
                <span className="truncate font-medium">{src.name}</span>
              </div>
              <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                <button
                  onClick={() => onToggleVisibility(src.id)}
                  className="p-1 hover:text-white rounded hover:bg-zinc-700/50"
                  title={src.visible ? 'Hide source' : 'Show source'}
                  aria-label={src.visible ? `Hide ${src.name}` : `Show ${src.name}`}
                >
                  {src.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                {sources.length > 1 && (
                  <button
                    onClick={() => onDeleteSource(src.id)}
                    className="p-1 hover:text-rose-400 rounded hover:bg-zinc-700/50"
                    title="Remove source"
                    aria-label={`Remove ${src.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add Source button matching screenshot */}
        <button
          onClick={onOpenAddSource}
          className="w-full mt-1.5 py-2 px-3 bg-[#202028] hover:bg-[#282833] text-zinc-200 hover:text-white border border-[#2b2b38] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 text-zinc-400" />
          <span>Add source</span>
        </button>
      </div>

      {/* Tools Section */}
      <div className="flex-1 px-3 py-2.5 overflow-y-auto">
        <h3 className="text-xs font-bold text-zinc-300 tracking-wide mb-1.5">Tools</h3>

        {/* Engage Category */}
        <div className="mb-4">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block mb-2">
            Engage
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => onOpenTool('coHost')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Link2 className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-[#fe2c55] transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Co-host</span>
            </button>

            <button
              onClick={() => onOpenTool('multiGuest')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Users className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-[#25f4ee] transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Multi-guest</span>
            </button>

            <button
              onClick={() => onOpenTool('liveGoal')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Target className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-amber-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">LIVE Goal</span>
            </button>

            <button
              onClick={() => onOpenTool('games')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Gamepad2 className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-violet-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Interactive Games</span>
            </button>

            <button
              onClick={() => onOpenTool('wishes')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Gift className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-pink-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Viewer Wishes</span>
            </button>

            <button
              onClick={() => onOpenTool('playTogether')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <MapPin className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Play Together</span>
            </button>

            <button
              onClick={() => onOpenTool('poll')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Vote className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Poll & Gift vote</span>
            </button>

            <button
              onClick={() => onOpenTool('rewards')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Award className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-amber-300 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Game Rewards</span>
            </button>
          </div>
        </div>

        {/* Growth Hub Category */}
        <div>
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block mb-2">
            Growth hub
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => onOpenTool('fanClub')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Heart className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-[#fe2c55] transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Fan Club</span>
            </button>

            <button
              onClick={() => onOpenTool('playbook')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <BookOpen className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-blue-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Playbook</span>
            </button>

            <button
              onClick={() => onOpenTool('giftGallery')}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#1a1a21] hover:bg-[#23232e] border border-[#262633] text-zinc-300 hover:text-white transition-all text-center group"
            >
              <Sparkles className="w-4 h-4 mb-1 text-zinc-400 group-hover:text-yellow-400 transition-colors" />
              <span className="text-[10px] font-medium leading-tight">Gift Gallery</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
