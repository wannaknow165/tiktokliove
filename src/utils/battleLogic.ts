import { BattleState, OpponentCreator } from '../types/battle';

export const SAMPLE_OPPONENTS: OpponentCreator[] = [
  {
    id: 'opp-1',
    name: 'GamerX_Pro',
    avatar: '🎮',
    category: 'Gaming',
    rankBadge: 'Top 10 Daily',
    country: '🇺🇸',
    simulatedVideoType: 'gamer',
  },
  {
    id: 'opp-2',
    name: 'Sofia_Singer',
    avatar: '🎤',
    category: 'Music',
    rankBadge: 'Rising Star',
    country: '🇧🇷',
    simulatedVideoType: 'musician',
  },
  {
    id: 'opp-3',
    name: 'Leo_Vibes',
    avatar: '🔥',
    category: 'Just Chatting',
    rankBadge: 'Diamond Host',
    country: '🇬🇧',
    simulatedVideoType: 'chatting',
  },
];

/**
 * Calculate the width percentage of the host (blue) bar in a TikTok LIVE match
 * Range: 10% to 90% (never completely collapses during match)
 */
export function calculateBattleBarPercentage(hostScore: number, opponentScore: number): number {
  const total = hostScore + opponentScore;
  if (total === 0) return 50; // Equal center

  const rawPercent = (hostScore / total) * 100;
  // Keep bar visible with clamp
  return Math.min(88, Math.max(12, Math.round(rawPercent)));
}

/**
 * Determine the outcome of a finished match
 */
export function determineBattleWinner(hostScore: number, opponentScore: number): 'host' | 'opponent' | 'draw' {
  if (hostScore > opponentScore) return 'host';
  if (opponentScore > hostScore) return 'opponent';
  return 'draw';
}

/**
 * Apply gift or like points to battle score
 * In TikTok battle:
 * 1 Like = 1-3 points
 * 1 Diamond = 1 point (or 2x during Speed Challenge)
 */
export function calculateBattlePoints(
  currentScore: number,
  points: number,
  isSpeedChallenge: boolean
): number {
  const multiplier = isSpeedChallenge ? 2 : 1;
  return currentScore + points * multiplier;
}

export const INITIAL_BATTLE_HISTORY = [
  {
    id: 'battle-hist-1',
    opponentName: 'GamerX_Pro',
    opponentAvatar: '🎮',
    opponentCountry: '🇺🇸',
    opponentRank: 'Top 10 Daily',
    hostScore: 28450,
    opponentScore: 19300,
    winner: 'host' as const,
    timestamp: '14:20',
    durationSeconds: 300,
    topGift: '🪐 TikTok Universe',
  },
  {
    id: 'battle-hist-2',
    opponentName: 'Sofia_Singer',
    opponentAvatar: '🎤',
    opponentCountry: '🇧🇷',
    opponentRank: 'Rising Star',
    hostScore: 14200,
    opponentScore: 18950,
    winner: 'opponent' as const,
    timestamp: '13:45',
    durationSeconds: 300,
    topGift: '🦁 Lion',
  },
  {
    id: 'battle-hist-3',
    opponentName: 'Leo_Vibes',
    opponentAvatar: '🔥',
    opponentCountry: '🇬🇧',
    opponentRank: 'Diamond Host',
    hostScore: 35600,
    opponentScore: 24100,
    winner: 'host' as const,
    timestamp: '12:10',
    durationSeconds: 300,
    topGift: '🌌 Galaxy',
  },
  {
    id: 'battle-hist-4',
    opponentName: 'Alex_Gamer',
    opponentAvatar: '🕹️',
    opponentCountry: '🇨🇦',
    opponentRank: '#4 Gaming',
    hostScore: 16500,
    opponentScore: 16500,
    winner: 'draw' as const,
    timestamp: '11:05',
    durationSeconds: 180,
    topGift: '🍩 Doughnut',
  },
];

/**
 * Aggregates all battle records to compute summary statistics
 */
export function calculateBattleSummaryStats(history: Array<{
  hostScore: number;
  opponentScore: number;
  winner: 'host' | 'opponent' | 'draw';
}>) {
  const totalBattles = history.length;
  if (totalBattles === 0) {
    return {
      totalBattles: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      winRatePct: 0,
      totalHostPoints: 0,
      totalOpponentPoints: 0,
      pointDifferential: 0,
    };
  }

  let wins = 0;
  let losses = 0;
  let draws = 0;
  let totalHostPoints = 0;
  let totalOpponentPoints = 0;

  for (const match of history) {
    totalHostPoints += match.hostScore;
    totalOpponentPoints += match.opponentScore;

    if (match.winner === 'host') {
      wins++;
    } else if (match.winner === 'opponent') {
      losses++;
    } else {
      draws++;
    }
  }

  const winRatePct = Math.round((wins / totalBattles) * 100);
  const pointDifferential = totalHostPoints - totalOpponentPoints;

  return {
    totalBattles,
    wins,
    losses,
    draws,
    winRatePct,
    totalHostPoints,
    totalOpponentPoints,
    pointDifferential,
  };
}
