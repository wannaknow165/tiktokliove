import React, { useState } from 'react';
import { X, Mic, Volume2, Music, Sliders, Play, Pause, Sparkles } from 'lucide-react';

interface AudioMixerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AudioMixerModal: React.FC<AudioMixerModalProps> = ({ isOpen, onClose }) => {
  const [micVolume, setMicVolume] = useState(85);
  const [desktopVolume, setDesktopVolume] = useState(70);
  const [bgmVolume, setBgmVolume] = useState(50);
  const [selectedTrack, setSelectedTrack] = useState('TikTok Lofi Beats');
  const [isPlayingBgm, setIsPlayingBgm] = useState(false);
  const [noiseSuppression, setNoiseSuppression] = useState(true);

  if (!isOpen) return null;

  const tracks = [
    { title: 'TikTok Lofi Chill', duration: '2:45', mood: 'Relaxed' },
    { title: 'Gaming Cyber Anthem', duration: '3:12', mood: 'Hype' },
    { title: 'Acoustic Stream Sunset', duration: '2:15', mood: 'Cozy' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#171720] border border-[#2b2b3a] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#252533]">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold">Audio Mixer & Sound FX</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">
          {/* Microphone Channel */}
          <div className="bg-[#121217] p-3.5 rounded-xl border border-[#242432]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-[#fe2c55]" />
                <span className="text-xs font-bold text-zinc-200">Microphone (Default)</span>
              </div>
              <span className="text-xs font-mono text-zinc-400">{micVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={micVolume}
              onChange={(e) => setMicVolume(Number(e.target.value))}
              className="w-full accent-[#fe2c55] bg-zinc-800 h-1.5 rounded-full cursor-pointer"
            />
            {/* Visual audio VU meter */}
            <div className="flex items-center gap-0.5 mt-2 h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 h-full rounded-full transition-all duration-100"
                style={{ width: `${Math.min(100, micVolume * 0.9)}%` }}
              />
            </div>

            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-zinc-800/80 text-[11px] text-zinc-400">
              <span>AI Noise Cancellation</span>
              <button
                type="button"
                onClick={() => setNoiseSuppression((prev) => !prev)}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                  noiseSuppression
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-zinc-800 text-zinc-500'
                }`}
              >
                {noiseSuppression ? 'Enabled' : 'Disabled'}
              </button>
            </div>
          </div>

          {/* Desktop Audio Channel */}
          <div className="bg-[#121217] p-3.5 rounded-xl border border-[#242432]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#25f4ee]" />
                <span className="text-xs font-bold text-zinc-200">Desktop / System Audio</span>
              </div>
              <span className="text-xs font-mono text-zinc-400">{desktopVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={desktopVolume}
              onChange={(e) => setDesktopVolume(Number(e.target.value))}
              className="w-full accent-[#25f4ee] bg-zinc-800 h-1.5 rounded-full cursor-pointer"
            />
          </div>

          {/* Background Music (BGM) */}
          <div className="bg-[#121217] p-3.5 rounded-xl border border-[#242432]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-zinc-200">Royalty-Free BGM</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingBgm((prev) => !prev)}
                className="px-2.5 py-1 bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                {isPlayingBgm ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlayingBgm ? 'Playing' : 'Play Music'}</span>
              </button>
            </div>

            <div className="space-y-1.5 mt-2">
              {tracks.map((track) => (
                <div
                  key={track.title}
                  onClick={() => setSelectedTrack(track.title)}
                  className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition-all ${
                    selectedTrack === track.title
                      ? 'bg-amber-400/10 border border-amber-400/40 text-amber-300'
                      : 'hover:bg-zinc-800/60 text-zinc-400'
                  }`}
                >
                  <span className="font-medium truncate">{track.title}</span>
                  <span className="text-[10px] text-zinc-500 font-mono">{track.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#252533] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-[#fe2c55] hover:bg-[#e0264b] text-white text-xs font-bold rounded-xl transition-all"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
