import React, { useState, useEffect, useRef } from 'react';
import { TitleBar } from './components/TitleBar';
import { LeftPanel } from './components/LeftPanel';
import { CenterStage } from './components/CenterStage';
import { RightPanel } from './components/RightPanel';
import { GoLiveModal } from './components/modals/GoLiveModal';
import { AddSourceModal } from './components/modals/AddSourceModal';
import { AudioMixerModal } from './components/modals/AudioMixerModal';
import { LiveGoalModal } from './components/modals/LiveGoalModal';
import { ToolsModal } from './components/modals/ToolsModal';
import {
  ChatMessage,
  LiveGoalConfig,
  SourceItem,
  StreamPerformance,
  ViewportMode,
} from './types/studio';
import { BattleRecord, BattleState, OpponentCreator } from './types/battle';
import { CoHostModal } from './components/battle/CoHostModal';
import { BattleSummaryModal } from './components/battle/BattleSummaryModal';
import {
  applyPerformanceUpdate,
  calculateStreamStats,
  TIKTOK_GIFTS,
} from './utils/streamLogic';
import {
  calculateBattlePoints,
  determineBattleWinner,
  INITIAL_BATTLE_HISTORY,
} from './utils/battleLogic';

export default function App() {
  // 1. Core Studio State
  const [isLive, setIsLive] = useState(false);
  const [streamDurationSeconds, setStreamDurationSeconds] = useState(0);
  const [viewportMode, setViewportMode] = useState<ViewportMode>('portrait');

  // 2. Sources state (matching the screenshot)
  const [sources, setSources] = useState<SourceItem[]>([
    {
      id: 'src-camera-1',
      name: 'Camera',
      type: 'camera',
      visible: true,
      locked: false,
    },
  ]);

  // 3. Performance Metrics
  const [performance, setPerformance] = useState<StreamPerformance>({
    diamonds: 0,
    viewers: 0,
    newFollowers: 0,
    likes: 0,
    giftsCount: 0,
  });

  // 4. Stream Hardware / Network Stats
  const [streamStats, setStreamStats] = useState(calculateStreamStats(false, 0));

  // 5. LIVE Goal configuration
  const [liveGoal, setLiveGoal] = useState<LiveGoalConfig>({
    active: true,
    title: 'Dance Challenge at 100 Likes! ✨',
    target: 100,
    current: 14,
    type: 'likes',
  });

  // 6. Recent Gift banner alert
  const [recentGift, setRecentGift] = useState<{
    name: string;
    icon: string;
    username: string;
  } | null>(null);

  // 7. Real-time Chat Feed
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // 8. Modals
  const [isGoLiveOpen, setIsGoLiveOpen] = useState(false);
  const [isAddSourceOpen, setIsAddSourceOpen] = useState(false);
  const [isAudioMixerOpen, setIsAudioMixerOpen] = useState(false);
  const [isLiveGoalOpen, setIsLiveGoalOpen] = useState(false);
  const [activeToolModal, setActiveToolModal] = useState<string | null>(null);

  // 9. LIVE Match & Battle State
  const [battle, setBattle] = useState<BattleState>({
    status: 'idle',
    opponent: null,
    hostScore: 0,
    opponentScore: 0,
    timeRemainingSeconds: 300,
    isSpeedChallenge: false,
    winner: null,
  });
  const [isCoHostModalOpen, setIsCoHostModalOpen] = useState(false);
  const [battleHistory, setBattleHistory] = useState<BattleRecord[]>(INITIAL_BATTLE_HISTORY);
  const [isBattleSummaryModalOpen, setIsBattleSummaryModalOpen] = useState(false);

  // Reference for duration timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Clock & stream simulation loop
  useEffect(() => {
    if (isLive) {
      timerRef.current = setInterval(() => {
        setStreamDurationSeconds((prev) => {
          const nextSec = prev + 1;
          setStreamStats(calculateStreamStats(true, nextSec));
          return nextSec;
        });

        // Simulate organic live audience behavior
        if (Math.random() > 0.45) {
          simulateAudienceAction();
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setStreamStats(calculateStreamStats(false, 0));
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isLive]);

  // Battle Countdown & Opponent Traffic Loop
  useEffect(() => {
    let battleInterval: NodeJS.Timeout | null = null;

    if (battle.status === 'battle_active' || battle.status === 'speed_challenge') {
      battleInterval = setInterval(() => {
        setBattle((prev) => {
          if (prev.timeRemainingSeconds <= 1) {
            const finalWinner = determineBattleWinner(prev.hostScore, prev.opponentScore);
            const finishedRecord: BattleRecord = {
              id: `battle-hist-${Date.now()}`,
              opponentName: prev.opponent?.name || 'Rival Creator',
              opponentAvatar: prev.opponent?.avatar || '🥊',
              opponentCountry: prev.opponent?.country || '🌐',
              opponentRank: prev.opponent?.rankBadge,
              hostScore: prev.hostScore,
              opponentScore: prev.opponentScore,
              winner: finalWinner,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              durationSeconds: 300,
              topGift: '🪐 TikTok Universe',
            };
            setBattleHistory((hist) => [finishedRecord, ...hist]);
            return {
              ...prev,
              timeRemainingSeconds: 0,
              status: 'ended',
              winner: finalWinner,
            };
          }

          const nextSec = prev.timeRemainingSeconds - 1;
          const isSpeed = nextSec <= 60;

          // Opponent simulated audience gifts / likes
          const opponentBoost = Math.random() > 0.45 ? Math.floor(Math.random() * 35) + 5 : 0;

          return {
            ...prev,
            timeRemainingSeconds: nextSec,
            isSpeedChallenge: isSpeed,
            opponentScore: prev.opponentScore + opponentBoost,
          };
        });
      }, 1000);
    }

    return () => {
      if (battleInterval) clearInterval(battleInterval);
    };
  }, [battle.status]);

  const handleStartBattle = (opponent: OpponentCreator) => {
    setIsCoHostModalOpen(false);
    // If not live yet, automatically start live stream!
    if (!isLive) {
      setIsLive(true);
      setStreamDurationSeconds(0);
    }
    setBattle({
      status: 'battle_active',
      opponent,
      hostScore: 120,
      opponentScore: 90,
      timeRemainingSeconds: 300, // 5 minutes
      isSpeedChallenge: false,
      winner: null,
    });

    setChatMessages((prev) => [
      ...prev,
      {
        id: `battle-${Date.now()}`,
        type: 'system',
        username: 'LIVE Battle',
        text: `⚔️ LIVE Match started against ${opponent.name} ${opponent.country}! Send gifts to win the match!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleEndBattle = () => {
    if (battle.opponent && (battle.hostScore > 0 || battle.opponentScore > 0) && battle.status !== 'ended') {
      const finalWinner = determineBattleWinner(battle.hostScore, battle.opponentScore);
      const newRec: BattleRecord = {
        id: `battle-hist-${Date.now()}`,
        opponentName: battle.opponent.name,
        opponentAvatar: battle.opponent.avatar,
        opponentCountry: battle.opponent.country,
        opponentRank: battle.opponent.rankBadge,
        hostScore: battle.hostScore,
        opponentScore: battle.opponentScore,
        winner: finalWinner,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        durationSeconds: 300 - battle.timeRemainingSeconds,
        topGift: '🌹 Rose / 💎 Diamonds',
      };
      setBattleHistory((prev) => [newRec, ...prev]);
    }

    setBattle({
      status: 'idle',
      opponent: null,
      hostScore: 0,
      opponentScore: 0,
      timeRemainingSeconds: 300,
      isSpeedChallenge: false,
      winner: null,
    });
  };

  // Audience Simulation Generator
  const simulateAudienceAction = () => {
    const sampleNames = [
      'sarah_dance',
      'neon_alex',
      'lucas_val',
      'emma_vibes',
      'kai_tok',
      'pixel_queen',
      'gamer_pro_99',
      'hannah_b',
    ];
    const comments = [
      'Hello from Japan! 🇯🇵',
      'Your setup looks so clean! 🔥',
      'Tap tap tap the screen everyone! ❤️',
      'What music is playing in background?',
      'Let’s get that goal unlocked! 🚀',
      'Loving the vibe today ✨',
      'Hi from California! 🌴',
      'Best streamer on TikTok LIVE rn 🙌',
    ];

    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const roll = Math.random();

    if (roll < 0.45) {
      // 1. Viewer Like flurry
      const addedLikes = Math.floor(Math.random() * 4) + 1;
      setPerformance((prev) => {
        const next = applyPerformanceUpdate(prev, { type: 'like', amount: addedLikes });
        // update goal if type is likes
        if (liveGoal.active && liveGoal.type === 'likes') {
          setLiveGoal((g) => ({ ...g, current: Math.min(g.target, g.current + addedLikes) }));
        }
        return next;
      });
    } else if (roll < 0.75) {
      // 2. Chat comment
      const randomComment = comments[Math.floor(Math.random() * comments.length)];
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}-${Math.random()}`,
        type: 'comment',
        username: randomName,
        text: randomComment,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        badgeLevel: Math.floor(Math.random() * 15) + 1,
        isSubscriber: Math.random() > 0.7,
      };
      setChatMessages((prev) => [...prev.slice(-40), newMsg]);
    } else if (roll < 0.9) {
      // 3. New Follower
      setPerformance((prev) => {
        const withFollow = applyPerformanceUpdate(prev, {
          type: 'follow',
          amount: 1,
        });
        return applyPerformanceUpdate(withFollow, {
          type: 'viewerChange',
          amount: 2,
        });
      });
      setChatMessages((prev) => [
        ...prev.slice(-40),
        {
          id: `follow-${Date.now()}`,
          type: 'follow',
          username: randomName,
          text: 'followed the creator',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } else {
      // 4. Gift Alert
      const chosenGift = TIKTOK_GIFTS[Math.floor(Math.random() * Math.min(5, TIKTOK_GIFTS.length))];
      triggerGiftAlert(chosenGift, randomName);
    }
  };

  const triggerGiftAlert = (
    gift: { name: string; icon: string; diamonds: number },
    username = 'TikTokFan'
  ) => {
    setPerformance((prev) =>
      applyPerformanceUpdate(prev, {
        type: 'gift',
        amount: 1,
        diamonds: gift.diamonds,
      })
    );

    // Apply points to battle if active
    if (battle.status === 'battle_active' || battle.status === 'speed_challenge') {
      setBattle((b) => ({
        ...b,
        hostScore: calculateBattlePoints(b.hostScore, gift.diamonds, b.isSpeedChallenge),
      }));
    }

    if (liveGoal.active && liveGoal.type === 'gifts') {
      setLiveGoal((g) => ({ ...g, current: Math.min(g.target, g.current + 1) }));
    }

    setRecentGift({
      name: gift.name,
      icon: gift.icon,
      username,
    });

    setTimeout(() => {
      setRecentGift((current) => (current?.username === username ? null : current));
    }, 3800);

    setChatMessages((prev) => [
      ...prev.slice(-40),
      {
        id: `gift-${Date.now()}`,
        type: 'gift',
        username,
        text: `sent ${gift.name}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        giftInfo: {
          name: gift.name,
          icon: gift.icon,
          diamonds: gift.diamonds,
          count: 1,
        },
      },
    ]);
  };

  // User taps like
  const handleUserTriggerLike = () => {
    setPerformance((prev) => {
      const next = applyPerformanceUpdate(prev, { type: 'like', amount: 1 });
      if (liveGoal.active && liveGoal.type === 'likes') {
        setLiveGoal((g) => ({ ...g, current: Math.min(g.target, g.current + 1) }));
      }
      return next;
    });

    if (battle.status === 'battle_active' || battle.status === 'speed_challenge') {
      setBattle((b) => ({
        ...b,
        hostScore: calculateBattlePoints(b.hostScore, 3, b.isSpeedChallenge),
      }));
    }
  };

  // User sends chat comment
  const handleUserSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-msg-${Date.now()}`,
      type: 'comment',
      username: 'You (Creator)',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMod: true,
    };
    setChatMessages((prev) => [...prev, userMsg]);
  };

  // Go LIVE Click
  const handleGoLiveClick = () => {
    if (isLive) {
      if (confirm('End the current TikTok LIVE stream?')) {
        setIsLive(false);
      }
    } else {
      setIsGoLiveOpen(true);
    }
  };

  const handleStartBroadcast = (config: {
    title: string;
    category: string;
    resolution: string;
    isAgeRestricted: boolean;
  }) => {
    setIsGoLiveOpen(false);
    setIsLive(true);
    setStreamDurationSeconds(0);
    setPerformance({
      diamonds: 0,
      viewers: 28,
      newFollowers: 1,
      likes: 12,
      giftsCount: 0,
    });
    setChatMessages([
      {
        id: `start-${Date.now()}`,
        type: 'system',
        username: 'System',
        text: `Started LIVE: "${config.title}" in [${config.category}]. Enjoy your broadcast!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Screen share trigger
  const handleOpenScreenShare = async () => {
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      // Add or enable screen share source
      const existing = sources.find((s) => s.type === 'screen');
      if (existing) {
        setSources((prev) =>
          prev.map((s) => (s.id === existing.id ? { ...s, visible: true } : s))
        );
      } else {
        const newSrc: SourceItem = {
          id: `screen-${Date.now()}`,
          name: 'Screen Share',
          type: 'screen',
          visible: true,
          locked: false,
        };
        setSources((prev) => [...prev, newSrc]);
      }
      displayStream.getVideoTracks()[0].onended = () => {
        setSources((prev) => prev.filter((s) => s.type !== 'screen'));
      };
    } catch {
      // Permission denied or canceled - gracefully handled
    }
  };

  // Source manipulation
  const handleToggleSourceVisibility = (id: string) => {
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s))
    );
  };

  const handleDeleteSource = (id: string) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
  };

  const handleAddSource = (source: SourceItem) => {
    setSources((prev) => [...prev, source]);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#101012] text-zinc-100 font-sans">
      {/* 1. Header Title Bar */}
      <TitleBar
        isLive={isLive}
        onOpenSettings={() => setActiveToolModal('creatorCamp')}
        onOpenCenter={() => setActiveToolModal('creatorCamp')}
        onGoLiveClick={() => setIsCoHostModalOpen(true)}
      />

      {/* 2. Main Studio Work Area: 3 Columns */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Studio View & Engage Tools */}
        <LeftPanel
          viewportMode={viewportMode}
          onSetViewportMode={setViewportMode}
          sources={sources}
          onToggleVisibility={handleToggleSourceVisibility}
          onDeleteSource={handleDeleteSource}
          onOpenAddSource={() => setIsAddSourceOpen(true)}
          onOpenTool={(tool) => {
            if (tool === 'coHost') {
              setIsCoHostModalOpen(true);
            } else if (tool === 'liveGoal') {
              setIsLiveGoalOpen(true);
            } else {
              setActiveToolModal(tool);
            }
          }}
        />

        {/* Center Stage: Viewport Canvas & Dock Controls */}
        <CenterStage
          isLive={isLive}
          streamDurationSeconds={streamDurationSeconds}
          viewportMode={viewportMode}
          sources={sources}
          streamStats={streamStats}
          performance={performance}
          liveGoal={liveGoal}
          recentGift={recentGift}
          battle={battle}
          onEndBattle={handleEndBattle}
          onOpenBattleSummary={() => setIsBattleSummaryModalOpen(true)}
          onGoLiveClick={handleGoLiveClick}
          onOpenAudioMixer={() => setIsAudioMixerOpen(true)}
          onOpenBeautyFilter={() => setActiveToolModal('giftGallery')}
          onOpenLiveGoal={() => setIsLiveGoalOpen(true)}
          onOpenScreenShare={handleOpenScreenShare}
          onTriggerLike={handleUserTriggerLike}
        />

        {/* Right Panel: LIVE Performance & Interactive Chat */}
        <RightPanel
          performance={performance}
          chatMessages={chatMessages}
          battleHistory={battleHistory}
          onSendMessage={handleUserSendMessage}
          onOpenCreatorCamp={() => setActiveToolModal('creatorCamp')}
          onTriggerLike={handleUserTriggerLike}
          onOpenBattleSummaryModal={() => setIsBattleSummaryModalOpen(true)}
          isLive={isLive}
          streamDurationSeconds={streamDurationSeconds}
        />
      </div>

      {/* 3. Interactive Modals */}
      <BattleSummaryModal
        isOpen={isBattleSummaryModalOpen}
        onClose={() => setIsBattleSummaryModalOpen(false)}
        history={battleHistory}
        onStartNewBattle={() => setIsCoHostModalOpen(true)}
      />

      <CoHostModal
        isOpen={isCoHostModalOpen}
        onClose={() => setIsCoHostModalOpen(false)}
        onStartBattle={handleStartBattle}
      />

      <GoLiveModal
        isOpen={isGoLiveOpen}
        onClose={() => setIsGoLiveOpen(false)}
        onStartLive={handleStartBroadcast}
      />

      <AddSourceModal
        isOpen={isAddSourceOpen}
        onClose={() => setIsAddSourceOpen(false)}
        onAddSource={handleAddSource}
      />

      <AudioMixerModal
        isOpen={isAudioMixerOpen}
        onClose={() => setIsAudioMixerOpen(false)}
      />

      <LiveGoalModal
        isOpen={isLiveGoalOpen}
        onClose={() => setIsLiveGoalOpen(false)}
        currentGoal={liveGoal}
        onSaveGoal={setLiveGoal}
      />

      <ToolsModal
        toolType={activeToolModal}
        onClose={() => setActiveToolModal(null)}
        onSendSimulatedGift={(gift) => triggerGiftAlert(gift, 'LiveViewer')}
      />
    </div>
  );
}
