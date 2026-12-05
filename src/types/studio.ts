export type StreamStatus = 'offline' | 'preview' | 'live';

export type ViewportMode = 'portrait' | 'landscape' | 'split';

export interface SourceItem {
  id: string;
  name: string;
  type: 'camera' | 'screen' | 'image' | 'text' | 'goal' | 'game';
  visible: boolean;
  locked: boolean;
  details?: string;
  color?: string;
  aspectRatio?: string;
}

export interface StreamStats {
  cpu: number;
  memory: number;
  uploadSpeedKbps: number;
  frameDrops: number;
  frameDropPct: number;
  fps: number;
  targetFps: number;
}

export interface StreamPerformance {
  diamonds: number;
  viewers: number;
  newFollowers: number;
  likes: number;
  giftsCount: number;
}

export interface ChatMessage {
  id: string;
  type: 'system' | 'comment' | 'gift' | 'follow' | 'share';
  username: string;
  userAvatar?: string;
  badgeLevel?: number;
  isMod?: boolean;
  isSubscriber?: boolean;
  text: string;
  timestamp: string;
  giftInfo?: {
    name: string;
    icon: string;
    diamonds: number;
    count: number;
  };
}

export interface LiveGoalConfig {
  active: boolean;
  title: string;
  target: number;
  current: number;
  type: 'likes' | 'gifts' | 'followers';
}

export interface ActiveToolModal {
  type: 'addSource' | 'goLive' | 'audioMixer' | 'liveGoal' | 'poll' | 'effects' | 'settings' | 'coHost' | 'multiGuest' | 'creatorCamp' | 'giftGallery' | null;
}
