import React, { useRef, useEffect, useState } from 'react';
import {
  Wand2,
  Music2,
  Sparkles,
  Crop,
  Smartphone,
  CircleDot,
  RotateCw,
  MoreHorizontal,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Radio,
  Eye,
  Heart,
  Share2,
} from 'lucide-react';
import {
  LiveGoalConfig,
  SourceItem,
  StreamPerformance,
  StreamStats,
  ViewportMode,
} from '../types/studio';
import { BattleState } from '../types/battle';
import { calculateGoalProgress, formatDuration, formatNumber } from '../utils/streamLogic';
import { LiveMatchBar } from './battle/LiveMatchBar';

interface FloatingHeart {
  id: number;
  x: number;
  color: string;
}

interface CenterStageProps {
  isLive: boolean;
  streamDurationSeconds: number;
  viewportMode: ViewportMode;
  sources: SourceItem[];
  streamStats: StreamStats;
  performance: StreamPerformance;
  liveGoal: LiveGoalConfig;
  recentGift: { name: string; icon: string; username: string } | null;
  battle: BattleState;
  onEndBattle: () => void;
  onOpenBattleSummary?: () => void;
  onGoLiveClick: () => void;
  onOpenAudioMixer: () => void;
  onOpenBeautyFilter: () => void;
  onOpenLiveGoal: () => void;
  onOpenScreenShare: () => void;
  onTriggerLike: (x?: number) => void;
}

export const CenterStage: React.FC<CenterStageProps> = ({
  isLive,
  streamDurationSeconds,
  viewportMode,
  sources,
  streamStats,
  performance,
  liveGoal,
  recentGift,
  battle,
  onEndBattle,
  onOpenBattleSummary,
  onGoLiveClick,
  onOpenAudioMixer,
  onOpenBeautyFilter,
  onOpenLiveGoal,
  onOpenScreenShare,
  onTriggerLike,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [beautyFilterActive, setBeautyFilterActive] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [webcamActive, setWebcamActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heartCounterRef = useRef(0);

  // Check if camera source is visible
  const cameraSource = sources.find((s) => s.type === 'camera' && s.visible);
  const screenSource = sources.find((s) => s.type === 'screen' && s.visible);

  // Attempt real webcam if user toggles or camera is active
  useEffect(() => {
    let stream: MediaStream | null = null;
    let isCancelled = false;

    if (cameraSource && !screenSource) {
      navigator.mediaDevices
        ?.getUserMedia({ video: true, audio: false })
        .then((s) => {
          if (!isCancelled) {
            stream = s;
            if (videoRef.current) {
              videoRef.current.srcObject = s;
              videoRef.current.play().catch(() => {});
            }
            setWebcamActive(true);
          } else {
            s.getTracks().forEach((t) => t.stop());
          }
        })
        .catch(() => {
          // Camera denied or unavailable in iframe - fallback smoothly to virtual streamer mode
          setWebcamActive(false);
        });
    } else {
      setWebcamActive(false);
    }

    return () => {
      isCancelled = true;
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [cameraSource, screenSource]);

  // Handle stage click to spawn floating heart & increment likes
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    spawnHeart(clickX);
    onTriggerLike();
  };

  const spawnHeart = (xPercent = 85) => {
    const colors = ['#fe2c55', '#25f4ee', '#ff007f', '#ffd700', '#ff6b81', '#a855f7'];
    const chosenColor = colors[Math.floor(Math.random() * colors.length)];
    const heartId = ++heartCounterRef.current;

    setFloatingHearts((prev) => [
      ...prev.slice(-15),
      { id: heartId, x: Math.max(15, Math.min(85, xPercent + (Math.random() * 10 - 5))), color: chosenColor },
    ]);

    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== heartId));
    }, 2200);
  };

  // When performance likes increase from simulated traffic, spawn occasional hearts
  useEffect(() => {
    if (isLive && performance.likes > 0 && Math.random() > 0.4) {
      spawnHeart(75 + Math.random() * 15);
    }
  }, [performance.likes, isLive]);

  const isBattleActive =
    battle.status === 'battle_active' ||
    battle.status === 'speed_challenge' ||
    battle.status === 'ended';

  return (
    <main className="flex-1 flex flex-col h-full bg-[#0c0c0f] relative overflow-hidden select-none">
      {/* Stage Preview Canvas Area */}
      <div className="flex-1 flex items-center justify-center p-3 relative overflow-hidden">
        {/* Stage Container dependent on viewportMode or Battle */}
        <div
          onClick={handleStageClick}
          className={`relative transition-all duration-300 cursor-pointer overflow-hidden shadow-2xl border border-[#23232c] flex flex-col items-center justify-center ${
            isBattleActive
              ? 'w-[94%] max-w-[880px] h-[86vh] max-h-[640px] rounded-2xl bg-[#09090c] p-2'
              : viewportMode === 'portrait'
              ? 'h-[86vh] max-h-[640px] aspect-[9/16] rounded-2xl bg-black'
              : viewportMode === 'landscape'
              ? 'w-[92%] max-w-[840px] aspect-[16/9] rounded-2xl bg-black'
              : 'w-[94%] h-[82%] grid grid-cols-2 gap-3 bg-transparent border-0 shadow-none'
          }`}
        >
          {/* If Battle is active, render the LiveMatchBar at the top */}
          {isBattleActive && (
            <LiveMatchBar
              battle={battle}
              onEndBattle={onEndBattle}
              onOpenSummary={onOpenBattleSummary}
            />
          )}

          {/* If Battle is active, render side-by-side battle views */}
          {isBattleActive ? (
            <div className="w-full flex-1 grid grid-cols-2 gap-2 mt-1 relative overflow-hidden rounded-xl">
              {/* Host Stream (Left / Blue) */}
              <div className="w-full h-full relative overflow-hidden rounded-xl border-2 border-blue-500/60 bg-black flex items-center justify-center shadow-lg">
                {/* Live Camera Feed */}
                {cameraSource && (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`w-full h-full object-cover absolute inset-0 z-0 ${
                      isFlipped ? 'scale-x-[-1]' : ''
                    } ${beautyFilterActive ? 'contrast-105 brightness-105 saturate-110' : ''} ${
                      webcamActive ? 'block' : 'hidden'
                    }`}
                  />
                )}
                {(!webcamActive || !cameraSource) && (
                  <div className="w-full h-full absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#0d1424] to-[#040810]">
                    <div className="w-20 h-20 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-pulse mb-2">
                      🎙️
                    </div>
                    <span className="text-xs font-bold text-blue-300">Your Stream</span>
                    <span className="text-[10px] text-zinc-400">Team Blue 🟦</span>
                  </div>
                )}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-blue-600/80 backdrop-blur-sm text-white font-black text-[10px] flex items-center gap-1">
                  <span>HOST</span>
                </div>
              </div>

              {/* Opponent Stream (Right / Pink-Red) */}
              <div className="w-full h-full relative overflow-hidden rounded-xl border-2 border-rose-500/60 bg-black flex items-center justify-center shadow-lg">
                <div className="w-full h-full absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#240d18] to-[#100408]">
                  <div className="w-20 h-20 rounded-full bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(244,63,94,0.5)] animate-bounce mb-2">
                    {battle.opponent?.avatar || '🥊'}
                  </div>
                  <span className="text-xs font-bold text-rose-300">
                    {battle.opponent?.name} {battle.opponent?.country}
                  </span>
                  <span className="text-[10px] text-zinc-400">{battle.opponent?.rankBadge}</span>

                  {/* Opponent live sound wave */}
                  <div className="flex items-center gap-1 mt-4">
                    {[16, 28, 12, 34, 20, 30].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 bg-gradient-to-t from-rose-500 to-amber-400 rounded-full animate-pulse"
                        style={{ height: `${h}px`, animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>

                  <div className="mt-3 px-2.5 py-1 bg-black/60 rounded-full text-[10px] text-zinc-300 border border-white/10">
                    "Tap the screen! Let's win this match! 🔥"
                  </div>
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-rose-600/80 backdrop-blur-sm text-white font-black text-[10px] flex items-center gap-1">
                  <span>RIVAL</span>
                </div>
              </div>
            </div>
          ) : (
            <>
            <div
              className={`w-full h-full relative overflow-hidden flex items-center justify-center bg-black ${
                viewportMode === 'split' ? 'rounded-2xl border border-[#23232c]' : ''
              }`}
            >
            {/* Live Camera Feed */}
            {cameraSource && (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover absolute inset-0 z-0 ${
                  isFlipped ? 'scale-x-[-1]' : ''
                } ${beautyFilterActive ? 'contrast-105 brightness-105 saturate-110' : ''} ${
                  webcamActive ? 'block' : 'hidden'
                }`}
              />
            )}

            {/* Virtual Streamer Backdrop / MAOV typography (shown if webcam is off or denied) */}
            {(!webcamActive || !cameraSource) && (
              <div className="w-full h-full absolute inset-0 flex flex-col items-center justify-center z-0 bg-gradient-to-b from-[#111116] via-[#09090c] to-[#040405]">
                {/* Subtle studio grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, #52525b 1px, transparent 0)',
                    backgroundSize: '24px 24px',
                  }}
                />

                {/* Animated studio neon ring */}
                <div className="relative flex items-center justify-center">
                  <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-[#fe2c55]/20 via-[#25f4ee]/20 to-transparent blur-2xl animate-pulse" />

                  {/* Centered MAOV text exactly matching the screenshot attachment */}
                  <div className="relative text-center select-none">
                    <span className="text-2xl font-black tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-[#25f4ee] via-[#fe2c55] to-[#25f4ee] drop-shadow-[0_0_12px_rgba(37,244,238,0.5)]">
                      MAOV
                    </span>
                    <p className="text-[10px] text-zinc-500 font-medium tracking-widest mt-1">
                      TIKTOK LIVE STUDIO
                    </p>
                  </div>
                </div>

                {/* Live sound wave bars */}
                {isLive && (
                  <div className="flex items-center gap-1 mt-6">
                    {[12, 24, 16, 32, 20, 28, 14, 36, 18, 22].map((height, i) => (
                      <span
                        key={i}
                        className="w-1 bg-gradient-to-t from-[#fe2c55] to-[#25f4ee] rounded-full animate-pulse"
                        style={{
                          height: `${height}px`,
                          animationDelay: `${i * 120}ms`,
                          animationDuration: '800ms',
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Top HUD: TikTok LIVE Badge & Viewers Count */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
              {/* Creator pill */}
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 pointer-events-auto">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#fe2c55] to-amber-400 flex items-center justify-center text-white text-[10px] font-bold">
                  LIVE
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white leading-tight flex items-center gap-1">
                    <span>Creator Stream</span>
                    {isLive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fe2c55] animate-ping" />
                    )}
                  </div>
                  <div className="text-[9px] text-zinc-400">
                    {isLive ? `Live ${formatDuration(streamDurationSeconds)}` : 'Ready to stream'}
                  </div>
                </div>
              </div>

              {/* Viewers & Diamonds counter badge */}
              <div className="flex items-center gap-1.5 pointer-events-auto">
                <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-white/10 text-white text-[11px] font-semibold flex items-center gap-1">
                  <Eye className="w-3 h-3 text-[#25f4ee]" />
                  <span>{formatNumber(performance.viewers)}</span>
                </div>
                <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-white/10 text-amber-300 text-[11px] font-semibold flex items-center gap-1">
                  <span>💎</span>
                  <span>{formatNumber(performance.diamonds)}</span>
                </div>
              </div>
            </div>

            {/* LIVE Goal Widget Overlay */}
            {liveGoal.active && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLiveGoal();
                }}
                className="absolute top-16 left-3 right-3 bg-black/70 backdrop-blur-md border border-amber-500/30 rounded-xl p-2 z-10 transition-transform hover:scale-[1.01] cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11px] text-white font-bold mb-1">
                  <span className="flex items-center gap-1 text-amber-300">
                    <span>🎯</span> {liveGoal.title}
                  </span>
                  <span className="text-zinc-300">
                    {liveGoal.current} / {liveGoal.target}
                  </span>
                </div>
                <div className="w-full bg-zinc-800/80 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-[#fe2c55] rounded-full transition-all duration-300"
                    style={{
                      width: `${calculateGoalProgress(liveGoal.current, liveGoal.target)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Animated Gift Banner Overlay */}
            {recentGift && (
              <div className="absolute bottom-16 left-3 right-3 z-20 pointer-events-none animate-gift-banner">
                <div className="bg-gradient-to-r from-[#fe2c55] via-amber-500 to-[#25f4ee] p-0.5 rounded-2xl shadow-xl">
                  <div className="bg-[#121218]/90 backdrop-blur-lg px-3 py-2 rounded-2xl flex items-center gap-3">
                    <span className="text-3xl animate-bounce">{recentGift.icon}</span>
                    <div>
                      <div className="text-[12px] font-bold text-white flex items-center gap-1">
                        <span className="text-[#25f4ee]">{recentGift.username}</span>
                        <span>sent</span>
                        <span className="text-amber-300">{recentGift.name}</span>
                      </div>
                      <div className="text-[10px] text-zinc-400">Thank you for the awesome support! ✨</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Floating Hearts Layer */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
              {floatingHearts.map((heart) => (
                <div
                  key={heart.id}
                  className="absolute bottom-6 animate-float-heart"
                  style={{ left: `${heart.x}%` }}
                >
                  <Heart
                    className="w-7 h-7 filter drop-shadow-[0_0_8px_rgba(254,44,85,0.8)]"
                    style={{ fill: heart.color, color: heart.color }}
                  />
                </div>
              ))}
            </div>

            {/* Stage bottom info watermark */}
            <div className="absolute bottom-3 left-3 text-[10px] text-zinc-400/80 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full z-10 pointer-events-none">
              Tap screen to send likes ❤️
            </div>
          </div>

          {/* If Split mode: second guest viewport */}
          {viewportMode === 'split' && (
            <div className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center bg-[#111116] rounded-2xl border border-[#23232c]">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white text-xl font-bold mb-2 shadow-lg">
                👥
              </div>
              <h4 className="text-xs font-bold text-white">Co-host Guest Window</h4>
              <p className="text-[10px] text-zinc-400 mt-0.5">Waiting for co-host to connect...</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenScreenShare();
                }}
                className="mt-3 px-3 py-1 bg-[#1e1e28] hover:bg-[#272738] border border-zinc-700 text-zinc-200 text-xs rounded-full font-medium transition-colors"
              >
                + Connect Guest
              </button>
            </div>
          )}
          </>
          )}
        </div>
      </div>

      {/* Floating Bottom Control Bar matching screenshot */}
      <div className="px-4 py-2 flex flex-col items-center justify-center shrink-0">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#17171e] border border-[#262633] rounded-full shadow-2xl backdrop-blur-xl z-20">
          {/* Beauty filter wand */}
          <button
            onClick={() => {
              setBeautyFilterActive((prev) => !prev);
              onOpenBeautyFilter();
            }}
            className={`p-2 rounded-full transition-all ${
              beautyFilterActive
                ? 'bg-[#fe2c55] text-white shadow-[0_0_10px_rgba(254,44,85,0.5)]'
                : 'text-zinc-400 hover:text-white hover:bg-[#22222d]'
            }`}
            title="Beauty & Video Filters"
            aria-label="Beauty & Video Filters"
          >
            <Wand2 className="w-4 h-4" />
          </button>

          {/* Music / Audio Effects */}
          <button
            onClick={onOpenAudioMixer}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors"
            title="Music & Sound FX"
            aria-label="Music & Sound FX"
          >
            <Music2 className="w-4 h-4" />
          </button>

          {/* AI Effects */}
          <button
            onClick={onOpenBeautyFilter}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors relative"
            title="AI Camera & Virtual Background"
            aria-label="AI Camera & Virtual Background"
          >
            <Sparkles className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 text-[8px] font-bold bg-[#25f4ee] text-black px-1 rounded-full">
              AI
            </span>
          </button>

          {/* Crop */}
          <button
            onClick={onOpenBeautyFilter}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors"
            title="Aspect Crop"
            aria-label="Aspect Crop"
          >
            <Crop className="w-4 h-4" />
          </button>

          {/* Phone casting */}
          <button
            onClick={onOpenScreenShare}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors"
            title="Phone Mirroring / Screen Share"
            aria-label="Phone Mirroring / Screen Share"
          >
            <Smartphone className="w-4 h-4" />
          </button>

          {/* Local Record Stream */}
          <button
            onClick={() => setIsRecording((prev) => !prev)}
            className={`p-2 rounded-full transition-all ${
              isRecording
                ? 'bg-rose-600 text-white animate-pulse'
                : 'text-zinc-400 hover:text-white hover:bg-[#22222d]'
            }`}
            title={isRecording ? 'Stop Recording' : 'Record Stream to Disk'}
            aria-label="Record Stream"
          >
            <CircleDot className="w-4 h-4" />
          </button>

          {/* Flip / Rotate */}
          <button
            onClick={() => setIsFlipped((prev) => !prev)}
            className={`p-2 rounded-full transition-colors ${
              isFlipped ? 'text-[#25f4ee] bg-[#22222d]' : 'text-zinc-400 hover:text-white hover:bg-[#22222d]'
            }`}
            title="Flip Horizontal (Mirror)"
            aria-label="Flip Camera"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          {/* More (...) */}
          <button
            onClick={onOpenBeautyFilter}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors"
            title="More Video Settings"
            aria-label="More Video Settings"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {/* Vertical divider */}
          <div className="h-4 w-px bg-zinc-700/60 mx-1" />

          {/* Audio mixer slider button */}
          <button
            onClick={onOpenAudioMixer}
            className="p-2 text-zinc-400 hover:text-white hover:bg-[#22222d] rounded-full transition-colors"
            title="Audio Mixer"
            aria-label="Audio Mixer"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {/* Speaker mute */}
          <button
            onClick={() => setIsMuted((prev) => !prev)}
            className={`p-2 rounded-full transition-colors ${
              isMuted ? 'text-rose-400 bg-rose-500/10' : 'text-zinc-400 hover:text-white hover:bg-[#22222d]'
            }`}
            title={isMuted ? 'Unmute Speaker' : 'Mute Speaker'}
            aria-label="Mute Speaker"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Mic mute */}
          <button
            onClick={() => setIsMicMuted((prev) => !prev)}
            className={`p-2 rounded-full transition-colors ${
              isMicMuted ? 'text-rose-400 bg-rose-500/10' : 'text-zinc-400 hover:text-white hover:bg-[#22222d]'
            }`}
            title={isMicMuted ? 'Unmute Microphone' : 'Mute Microphone'}
            aria-label="Mute Microphone"
          >
            {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* VIBRANT PINK "Go LIVE" / "End LIVE" button */}
          <button
            onClick={onGoLiveClick}
            className={`ml-2 px-5 py-2 rounded-full text-xs font-bold text-white transition-all cursor-pointer shadow-lg flex items-center gap-1.5 ${
              isLive
                ? 'bg-zinc-800 hover:bg-rose-600 border border-zinc-700 hover:border-rose-500'
                : 'bg-[#fe2c55] hover:bg-[#e0264b] shadow-[0_0_20px_rgba(254,44,85,0.4)] active:scale-95'
            }`}
            aria-label={isLive ? 'End LIVE' : 'Go LIVE'}
          >
            <Radio className={`w-3.5 h-3.5 ${isLive ? 'text-rose-400 animate-pulse' : 'text-white'}`} />
            <span>{isLive ? 'End LIVE' : 'Go LIVE'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Status Bar matching screenshot */}
      <footer className="h-7 bg-[#0e0e11] border-t border-[#1c1c24] px-4 flex items-center justify-center text-[11px] font-mono text-zinc-400 gap-6 select-none shrink-0">
        <div>
          CPU: <span className="text-zinc-200">{streamStats.cpu}%</span>
        </div>
        <div>
          Memory: <span className="text-zinc-200">{streamStats.memory}%</span>
        </div>
        <div>
          Upload: <span className="text-zinc-200">{streamStats.uploadSpeedKbps} kbps</span>
        </div>
        <div>
          Frame drops: <span className="text-zinc-200">{streamStats.frameDrops}({streamStats.frameDropPct.toFixed(1)}%)</span>
        </div>
        <div>
          FPS: <span className="text-zinc-200">{streamStats.fps}/{streamStats.targetFps}</span>
        </div>
      </footer>
    </main>
  );
};
