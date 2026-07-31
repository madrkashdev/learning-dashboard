import React, { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'virtuoso-quest-data-v2';

// Quests mapped directly to her schedule & real life
const QUESTS = [
  // Daily Quests
  { id: 'solo-music', name: 'Solo Music Practice (30 min)', category: '🎵 Music', xp: 30, gold: 15, type: 'daily' },
  { id: 'homework', name: 'Homework & School Review', category: '🧠 Mind', xp: 25, gold: 10, type: 'daily' },
  { id: 'sister-time', name: 'Big Sister Bonding Time (Play/Read with 2yo)', category: '💖 Family', xp: 20, gold: 10, type: 'daily' },
  { id: 'kitchen-reset', name: 'Kitchen Shield Duty (Clear Table & Load Dishwasher)', category: '🏡 Realm', xp: 25, gold: 15, type: 'daily' },
  { id: 'house-blitz', name: '15-Minute Family House Reset', category: '🏡 Realm', xp: 15, gold: 10, type: 'daily' },
  
  // Weekly Special Classes / Boss Raids
  { id: 'mon-class', name: 'Monday Boss: Reading Rockstars & Maths Legends', category: '⚔️ Raid', xp: 50, gold: 35, type: 'weekly', day: 'Mon' },
  { id: 'sannidhi-pooja', name: 'Sannidhi Pooja Participation', category: '🕉️ Sacred', xp: 30, gold: 15, type: 'weekly', day: 'Mon' },
  { id: 'tue-dance', name: 'Tuesday Boss: Bharatanatyam Dance Class', category: '⚔️ Raid', xp: 60, gold: 40, type: 'weekly', day: 'Tue' },
  { id: 'sun-cultural', name: 'Sunday Quest: Chinmaya Mission Class', category: '🧠 Mind', xp: 40, gold: 25, type: 'weekly', day: 'Sun' },
  { id: 'sun-swim', name: 'Sunday Challenge: Swimming Lesson', category: '🏊 Motion', xp: 40, gold: 25, type: 'weekly', day: 'Sun' }
];

const SHOP_ITEMS = [
  { id: 'dj-pass', name: 'Car DJ Playlist Control (1 Trip)', cost: 40, icon: '🎵' },
  { id: 'bedtime-pass', name: '30-Min Late Bedtime Reading Pass (Weekend)', cost: 80, icon: '📖' },
  { id: 'choose-dinner', name: 'Pick Family Friday Dinner Menu', cost: 120, icon: '🍕' },
  { id: 'ice-cream-date', name: 'Solo Ice Cream Date with Mom or Dad', cost: 200, icon: '🍦' }
];

const BADGES = [
  { title: 'Novice Musician', threshold: 100, icon: '🎻' },
  { title: 'Rhythm Master', threshold: 300, icon: '💃' },
  { title: 'Household Hero', threshold: 600, icon: '🛡️' },
  { title: 'Virtuoso Legend', threshold: 1000, icon: '👑' }
];

export default function LearningTrackerApp() {
  const [completed, setCompleted] = useState({});
  const [xp, setXp] = useState(0);
  const [gold, setGold] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastActiveDate, setLastActiveDate] = useState('');
  const [redeemedRewards, setRedeemedRewards] = useState([]);
  const [celebration, setCelebration] = useState('');

  // Load saved state & handle auto daily reset
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toISOString().split('T')[0];

    if (saved) {
      const parsed = JSON.parse(saved);
      setXp(parsed.xp || 0);
      setGold(parsed.gold || 0);
      setRedeemedRewards(parsed.redeemedRewards || []);
      
      // Auto-reset daily quests if it's a new day
      if (parsed.lastActiveDate !== today) {
        setCompleted({});
        setLastActiveDate(today);

        // Calculate real streak
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        if (parsed.lastActiveDate === yesterday) {
          setStreak(parsed.streak || 1);
        } else if (parsed.lastActiveDate) {
          setStreak(0); // Broken streak
        }
      } else {
        setCompleted(parsed.completed || {});
        setStreak(parsed.streak || 0);
        setLastActiveDate(parsed.lastActiveDate || today);
      }
    } else {
      setLastActiveDate(today);
    }
  }, []);

  // Sync state to local storage
  useEffect(() => {
    if (lastActiveDate) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ completed, xp, gold, streak, lastActiveDate, redeemedRewards })
      );
    }
  }, [completed, xp, gold, streak, lastActiveDate, redeemedRewards]);

  // Level curve: Level 1 = 0-149 XP, Level 2 = 150-299 XP, etc.
  const level = useMemo(() => Math.floor(xp / 150) + 1, [xp]);
  const unlockedBadges = BADGES.filter((b) => xp >= b.threshold);

  const completeQuest = (quest) => {
    if (completed[quest.id]) return;

    const today = new Date().toISOString().split('T')[0];
    const isFirstTaskOfDay = Object.keys(completed).length === 0;

    setCompleted((prev) => ({ ...prev, [quest.id]: true }));
    setXp((prev) => prev + quest.xp);
    setGold((prev) => prev + quest.gold);

    if (isFirstTaskOfDay) {
      setStreak((prev) => prev + 1);
    }

    setCelebration(`Quest Complete! +${quest.xp} XP | +${quest.gold} Gold 🪙`);
    setTimeout(() => setCelebration(''), 2500);
  };

  const buyReward = (item) => {
    if (gold < item.cost) return;

    setGold((prev) => prev - item.cost);
    setRedeemedRewards((prev) => [...prev, { ...item, redeemedAt: new Date().toLocaleTimeString() }]);
    setCelebration(`Reward Redeemed: ${item.name}! 🎉`);
    setTimeout(() => setCelebration(''), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-purple-800 via-indigo-800 to-blue-800 rounded-3xl p-6 shadow-2xl border border-purple-500/30">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                The Virtuoso's Quest Board
              </h1>
              <p className="text-purple-200 text-sm md:text-base mt-1">
                Conquer daily tasks, master music & dance, and earn rewards!
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-purple-300 uppercase tracking-wider block">Rank</span>
              <span className="text-xl md:text-2xl font-bold text-yellow-400">Level {level}</span>
            </div>
          </div>
        </div>

        {/* Floating Celebration Alert */}
        {celebration && (
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-center py-3 px-6 rounded-2xl shadow-lg animate-bounce">
            {celebration}
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center">
            <span className="text-xs text-slate-400 uppercase">Experience Points</span>
            <div className="text-3xl font-black text-indigo-400 mt-1">{xp} XP</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center">
            <span className="text-xs text-slate-400 uppercase">Gold Balance</span>
            <div className="text-3xl font-black text-yellow-400 mt-1">🪙 {gold}</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center">
            <span className="text-xs text-slate-400 uppercase">Daily Streak</span>
            <div className="text-3xl font-black text-orange-400 mt-1">🔥 {streak} Days</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 text-center">
            <span className="text-xs text-slate-400 uppercase">Badges Unlocked</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">🏆 {unlockedBadges.length}</div>
          </div>
        </div>

        {/* Quests & Reward Shop Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Active Quests (2 Columns) */}
          <div className="md:col-span-2 bg-slate-800/60 border border-slate-700/60 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2">
              <span>⚔️</span> Today's Quest Log
            </h2>

            <div className="grid gap-3">
              {QUESTS.map((quest) => {
                const isDone = completed[quest.id];
                return (
                  <div
                    key={quest.id}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      isDone
                        ? 'bg-emerald-950/40 border-emerald-500/40 opacity-75'
                        : 'bg-slate-800 border-slate-700 hover:border-purple-500/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">
                          {quest.category}
                        </span>
                        {quest.type === 'weekly' && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300">
                            {quest.day} Event
                          </span>
                        )}
                      </div>
                      <div className={`font-bold mt-1 ${isDone ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                        {quest.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        +{quest.xp} XP | +{quest.gold} Gold 🪙
                      </div>
                    </div>

                    <button
                      onClick={() => completeQuest(quest)}
                      disabled={isDone}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-800/50 text-emerald-300 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg'
                      }`}
                    >
                      {isDone ? '✓ Done' : 'Complete'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reward Shop & Badges (1 Column) */}
          <div className="space-y-6">
            
            {/* Reward Shop */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2">
                <span>🛍️</span> Reward Shop
              </h2>

              <div className="space-y-3">
                {SHOP_ITEMS.map((item) => {
                  const canAfford = gold >= item.cost;
                  return (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-200">{item.name}</div>
                          <div className="text-xs text-yellow-400 font-semibold">🪙 {item.cost} Gold</div>
                        </div>
                      </div>

                      <button
                        onClick={() => buyReward(item)}
                        disabled={!canAfford}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                          canAfford
                            ? 'bg-yellow-500 hover:bg-yellow-400 text-slate-950 shadow-md'
                            : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        Claim
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Unlocked Badges */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-6">
              <h2 className="text-xl font-bold text-slate-200 mb-3 flex items-center gap-2">
                <span>🏆</span> Hall of Badges
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {BADGES.map((b) => {
                  const isUnlocked = xp >= b.threshold;
                  return (
                    <div
                      key={b.title}
                      className={`p-3 rounded-2xl border text-center ${
                        isUnlocked
                          ? 'bg-yellow-950/20 border-yellow-500/40 text-yellow-300'
                          : 'bg-slate-800/40 border-slate-700/40 text-slate-600 opacity-50'
                      }`}
                    >
                      <div className="text-2xl">{b.icon}</div>
                      <div className="text-xs font-bold mt-1">{b.title}</div>
                      <div className="text-[10px] text-slate-400">{b.threshold} XP</div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
