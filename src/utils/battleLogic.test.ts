import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBattleBarPercentage,
  determineBattleWinner,
  calculateBattlePoints,
  calculateBattleSummaryStats,
  SAMPLE_OPPONENTS,
} from './battleLogic';

test('calculateBattleBarPercentage returns 50 when scores are 0-0', () => {
  assert.equal(calculateBattleBarPercentage(0, 0), 50);
});

test('calculateBattleBarPercentage splits correctly on unequal scores', () => {
  assert.equal(calculateBattleBarPercentage(100, 100), 50);
  assert.equal(calculateBattleBarPercentage(300, 100), 75);
  assert.equal(calculateBattleBarPercentage(100, 300), 25);
});

test('calculateBattleBarPercentage clamps between 12% and 88%', () => {
  assert.equal(calculateBattleBarPercentage(100000, 1), 88);
  assert.equal(calculateBattleBarPercentage(1, 100000), 12);
});

test('determineBattleWinner evaluates host, opponent and draw', () => {
  assert.equal(determineBattleWinner(500, 200), 'host');
  assert.equal(determineBattleWinner(150, 400), 'opponent');
  assert.equal(determineBattleWinner(300, 300), 'draw');
});

test('calculateBattlePoints applies 2x multiplier during speed challenge', () => {
  assert.equal(calculateBattlePoints(100, 50, false), 150);
  assert.equal(calculateBattlePoints(100, 50, true), 200);
});

test('SAMPLE_OPPONENTS provides realistic test creators', () => {
  assert.ok(SAMPLE_OPPONENTS.length >= 3);
  assert.ok(SAMPLE_OPPONENTS.some((o) => o.name === 'GamerX_Pro'));
});

test('calculateBattleSummaryStats computes correct totals, win rate and differential', () => {
  const dummyHistory = [
    { hostScore: 200, opponentScore: 100, winner: 'host' as const },
    { hostScore: 50, opponentScore: 150, winner: 'opponent' as const },
    { hostScore: 300, opponentScore: 200, winner: 'host' as const },
    { hostScore: 100, opponentScore: 100, winner: 'draw' as const },
  ];

  const stats = calculateBattleSummaryStats(dummyHistory);
  assert.equal(stats.totalBattles, 4);
  assert.equal(stats.wins, 2);
  assert.equal(stats.losses, 1);
  assert.equal(stats.draws, 1);
  assert.equal(stats.winRatePct, 50);
  assert.equal(stats.totalHostPoints, 650);
  assert.equal(stats.totalOpponentPoints, 550);
  assert.equal(stats.pointDifferential, 100);
});

test('calculateBattleSummaryStats handles empty history', () => {
  const stats = calculateBattleSummaryStats([]);
  assert.equal(stats.totalBattles, 0);
  assert.equal(stats.winRatePct, 0);
  assert.equal(stats.pointDifferential, 0);
});
