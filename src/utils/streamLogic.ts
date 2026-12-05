import { StreamPerformance, StreamStats } from '../types/studio';

export interface GiftDefinition {
  id: string;
  name: string;
  icon: string;
  diamonds: number;
}

export const TIKTOK_GIFTS: GiftDefinition[] = [
  { id: 'rose', name: 'Rose', icon: '🌹', diamonds: 1 },
  { id: 'heart', name: 'Heart Me', icon: '🧡', diamonds: 1 },
  { id: 'panda', name: 'Panda', icon: '🐼', diamonds: 5 },
  { id: 'doughnut', name: 'Doughnut', icon: '🍩', diamonds: 30 },
  { id: 'sunglasses', name: 'Sunglasses', icon: '🕶️', diamonds: 199 },
  { id: 'corgi', name: 'Corgi', icon: '🐕', diamonds: 299 },
  { id: 'moneygun', name: 'Money Gun', icon: '🔫', diamonds: 500 },
  { id: 'galaxy', name: 'Galaxy', icon: '🌌', diamonds: 1000 },
  { id: 'lion', name: 'Lion', icon: '🦁', diamonds: 29999 },
  { id: 'universe', name: 'TikTok Universe', icon: '🪐', diamonds: 50000 },
];

/**
 * Format duration in seconds to HH:MM:SS or MM:SS
 */
export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Format large numbers to human readable strings (e.g. 1.5k, 2.3M)
 */
export function formatNumber(value: number): string {
  if (value >= 1_000_000) {
    return (value / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (value >= 1_000) {
    return (value / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return value.toString();
}

/**
 * Calculate goal percentage capped at 100%
 */
export function calculateGoalProgress(current: number, target: number): number {
  if (target <= 0) return 0;
  const pct = Math.round((current / target) * 100);
  return Math.min(100, Math.max(0, pct));
}

/**
 * Calculate realistic hardware & network statistics based on whether streaming is active
 */
export function calculateStreamStats(isLive: boolean, elapsedSec: number): StreamStats {
  if (!isLive) {
    return {
      cpu: 0.7,
      memory: 0.7,
      uploadSpeedKbps: 0,
      frameDrops: 0,
      frameDropPct: 0.0,
      fps: 0,
      targetFps: 60,
    };
  }

  // Slight natural fluctuations when broadcasting live
  const jitter = Math.sin(elapsedSec * 0.5);
  const cpu = Math.round((14.5 + jitter * 2.2) * 10) / 10;
  const memory = Math.round((2.4 + Math.cos(elapsedSec * 0.3) * 0.4) * 10) / 10;
  const uploadSpeedKbps = Math.round(4800 + jitter * 350);
  const frameDrops = elapsedSec > 120 ? Math.floor(elapsedSec / 80) : 0;
  const frameDropPct = frameDrops > 0 ? 0.1 : 0.0;
  const fps = 60;

  return {
    cpu,
    memory,
    uploadSpeedKbps,
    frameDrops,
    frameDropPct,
    fps,
    targetFps: 60,
  };
}

/**
 * Calculate updated performance after receiving an event
 */
export function applyPerformanceUpdate(
  current: StreamPerformance,
  event: {
    type: 'like' | 'gift' | 'viewerChange' | 'follow';
    amount?: number;
    diamonds?: number;
  }
): StreamPerformance {
  const next = { ...current };

  switch (event.type) {
    case 'like':
      next.likes += event.amount ?? 1;
      break;
    case 'gift':
      next.giftsCount += event.amount ?? 1;
      next.diamonds += event.diamonds ?? 1;
      break;
    case 'follow':
      next.newFollowers += event.amount ?? 1;
      break;
    case 'viewerChange':
      next.viewers = Math.max(0, (next.viewers || 0) + (event.amount ?? 0));
      break;
  }

  return next;
}
