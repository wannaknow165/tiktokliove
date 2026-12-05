import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDuration,
  formatNumber,
  calculateGoalProgress,
  calculateStreamStats,
  applyPerformanceUpdate,
  TIKTOK_GIFTS,
} from './streamLogic';

test('formatDuration formats MM:SS and HH:MM:SS properly', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(45), '00:45');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(3661), '01:01:01');
});

test('formatNumber formats numbers with suffix', () => {
  assert.equal(formatNumber(150), '150');
  assert.equal(formatNumber(1500), '1.5k');
  assert.equal(formatNumber(2000), '2k');
  assert.equal(formatNumber(1250000), '1.3M');
});

test('calculateGoalProgress caps between 0 and 100', () => {
  assert.equal(calculateGoalProgress(0, 100), 0);
  assert.equal(calculateGoalProgress(50, 100), 50);
  assert.equal(calculateGoalProgress(120, 100), 100);
  assert.equal(calculateGoalProgress(50, 0), 0);
});

test('calculateStreamStats returns idle stats when offline and active stats when live', () => {
  const offlineStats = calculateStreamStats(false, 0);
  assert.equal(offlineStats.fps, 0);
  assert.equal(offlineStats.uploadSpeedKbps, 0);
  assert.equal(offlineStats.cpu, 0.7);

  const liveStats = calculateStreamStats(true, 10);
  assert.equal(liveStats.fps, 60);
  assert.ok(liveStats.uploadSpeedKbps > 4000);
  assert.ok(liveStats.cpu > 10);
});

test('applyPerformanceUpdate properly adjusts diamonds, viewers and likes', () => {
  const initial = {
    diamonds: 0,
    viewers: 10,
    newFollowers: 2,
    likes: 5,
    giftsCount: 0,
  };

  const updated = applyPerformanceUpdate(initial, { type: 'gift', amount: 1, diamonds: 1000 });
  assert.equal(updated.giftsCount, 1);
  assert.equal(updated.diamonds, 1000);

  const withLikes = applyPerformanceUpdate(updated, { type: 'like', amount: 15 });
  assert.equal(withLikes.likes, 20);

  const withViewers = applyPerformanceUpdate(withLikes, { type: 'viewerChange', amount: 50 });
  assert.equal(withViewers.viewers, 60);
});

test('TIKTOK_GIFTS contains iconic items', () => {
  assert.ok(TIKTOK_GIFTS.length >= 8);
  assert.ok(TIKTOK_GIFTS.some((g) => g.name === 'Rose' && g.diamonds === 1));
  assert.ok(TIKTOK_GIFTS.some((g) => g.name === 'Lion' && g.diamonds === 29999));
});
