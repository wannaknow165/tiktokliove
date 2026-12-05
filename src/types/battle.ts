export type BattleStatus = 'idle' | 'searching' | 'connected' | 'battle_active' | 'speed_challenge' | 'ended';

export interface OpponentCreator {
  id: string;
  name: string;
  avatar: string;
  category: string;
  rankBadge: string;
  country: string;
  simulatedVideoType: 'gamer' | 'musician' | 'chatting';
}

export interface BattleState {
  status: BattleStatus;
  opponent: OpponentCreator | null;
  hostScore: number;
  opponentScore: number;
  timeRemainingSeconds: number; // 300 = 5 minutes
  isSpeedChallenge: boolean; // Last 60s or triggered
  winner: 'host' | 'opponent' | 'draw' | null;
}

export interface BattleRecord {
  id: string;
  opponentName: string;
  opponentAvatar: string;
  opponentCountry: string;
  opponentRank?: string;
  hostScore: number;
  opponentScore: number;
  winner: 'host' | 'opponent' | 'draw';
  timestamp: string;
  durationSeconds: number;
  topGift?: string;
}

export interface BattleSummaryStats {
  totalBattles: number;
  wins: number;
  losses: number;
  draws: number;
  winRatePct: number;
  totalHostPoints: number;
  totalOpponentPoints: number;
  pointDifferential: number;
}
