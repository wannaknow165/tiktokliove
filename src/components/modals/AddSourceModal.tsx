import React, { useState } from 'react';
import { X, Camera, Monitor, Image as ImageIcon, Type, Target, Gamepad2, Plus } from 'lucide-react';
import { SourceItem } from '../../types/studio';

interface AddSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSource: (source: SourceItem) => void;
}

export const AddSourceModal: React.FC<AddSourceModalProps> = ({
  isOpen,
  onClose,
  onAddSource,
}) => {
  const [selectedType, setSelectedType] = useState<SourceItem['type']>('camera');
  const [sourceName, setSourceName] = useState('Camera 2');

  if (!isOpen) return null;

  const sourceTypes = [
    {
      type: 'camera' as const,
      name: 'Camera / Webcam',
      desc: 'Capture internal or USB webcam device',
      icon: Camera,
      badge: 'Video',
    },
    {
      type: 'screen' as const,
      name: 'Screen Share',
      desc: 'Capture full desktop, window, or Chrome tab',
      icon: Monitor,
      badge: 'Display',
    },
    {
      type: 'game' as const,
      name: 'Game Capture',
      desc: 'High-performance capture for gaming apps',
      icon: Gamepad2,
      badge: 'DirectX / Vulkan',
    },
    {
      type: 'image' as const,
      name: 'Image & Overlay',
      desc: 'Display logos, sponsor banners, and artwork',
      icon: ImageIcon,
      badge: 'Media',
    },
    {
      type: 'text' as const,
      name: 'Text & Ticker',
      desc: 'Add custom announcement or social handle',
      icon: Type,
      badge: 'HUD',
    },
    {
      type: 'goal' as const,
      name: 'LIVE Goal Widget',
      desc: 'Show real-time progress bar for likes or gifts',
      icon: Target,
      badge: 'Interactive',
    },
  ];

  const handleSelectType = (type: SourceItem['type'], defaultName: string) => {
    setSelectedType(type);
    setSourceName(defaultName);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSource: SourceItem = {
      id: `source-${Date.now()}`,
      name: sourceName.trim() || 'New Source',
      type: selectedType,
      visible: true,
      locked: false,
    };
    onAddSource(newSource);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#171720] border border-[#2b2b3a] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#25f4ee]" />
            <h2 className="text-base font-bold">Add Source</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Source selector grid */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
            {sourceTypes.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedType === item.type;
              return (
                <div
                  key={item.type}
                  onClick={() => handleSelectType(item.type, item.name)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#1f1f2e] border-[#25f4ee] shadow-sm shadow-[#25f4ee]/20 ring-1 ring-[#25f4ee]'
                      : 'bg-[#121217] border-[#252533] hover:border-zinc-600 hover:bg-[#191922]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`p-2 rounded-lg ${
                        isSelected ? 'bg-[#25f4ee]/20 text-[#25f4ee]' : 'bg-[#1b1b24] text-zinc-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-zinc-500 bg-zinc-800/80 px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-zinc-100">{item.name}</h3>
                    <p className="text-[11px] text-zinc-400 leading-tight mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Name Input */}
          <div className="pt-2 border-t border-[#252533]">
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Source Name
            </label>
            <input
              type="text"
              value={sourceName}
              onChange={(e) => setSourceName(e.target.value)}
              className="w-full bg-[#121216] border border-[#2b2b38] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#25f4ee]"
              required
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#1f1f29] hover:bg-[#282836] text-zinc-300 text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#25f4ee] hover:bg-[#1ed3cd] text-[#0d0d12] text-xs font-bold rounded-xl shadow-lg shadow-[#25f4ee]/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Scene</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
