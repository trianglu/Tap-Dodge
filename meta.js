// Daily challenges, missions, modes, settings, and stats persistence.

const GAME_MODES = {
  classic: { id: "classic", label: "Classic", icon: "🎮", speedMul: 1, rampMul: 1, gravityMul: 1, jumpMul: 1, desc: "Balanced arcade run" },
  zen: { id: "zen", label: "Zen", icon: "🧘", speedMul: 0.72, rampMul: 1.5, gravityMul: 0.7, jumpMul: 0.88, desc: "Slower, calmer pacing" },
  blitz: { id: "blitz", label: "Blitz", icon: "⚡", speedMul: 1.25, rampMul: 0.55, gravityMul: 1, jumpMul: 1, desc: "Fast from the start" },
};

const MISSION_POOL = [
  { id: "score_30", text: "Score 30+", check: (r) => r.score >= 30, reward: 15, coinReward: 8 },
  { id: "score_60", text: "Score 60+", check: (r) => r.score >= 60, reward: 25, coinReward: 15 },
  { id: "coins_3", text: "Collect 3 coins", check: (r) => r.coinsCollected >= 3, reward: 12, coinReward: 10 },
  { id: "coins_8", text: "Collect 8 coins", check: (r) => r.coinsCollected >= 8, reward: 20, coinReward: 18 },
  { id: "streak_8", text: "Reach an 8 streak", check: (r) => r.maxStreak >= 8, reward: 18, coinReward: 12 },
  { id: "streak_15", text: "Reach a 15 streak", check: (r) => r.maxStreak >= 15, reward: 30, coinReward: 22 },
  { id: "clear_20", text: "Clear 20 obstacles", check: (r) => r.cleared >= 20, reward: 15, coinReward: 10 },
  { id: "near_2", text: "Get 2 close calls", check: (r) => r.nearMisses >= 2, reward: 10, coinReward: 8 },
  { id: "perfect_2", text: "Land 2 perfect jumps", check: (r) => r.perfectLandings >= 2, reward: 12, coinReward: 10 },
  { id: "fever_1", text: "Trigger Fever once", check: (r) => r.feverTriggers >= 1, reward: 20, coinReward: 15 },
  { id: "boss_1", text: "Defeat a boss", check: (r) => r.bossesDefeated >= 1, reward: 25, coinReward: 20 },
  { id: "survive_45", text: "Survive 45 seconds", check: (r) => r.survivalSeconds >= 45, reward: 18, coinReward: 14 },
];

function getDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getDailyTarget() {
  const key = getDateKey();
  return 35 + (hashString(key) % 110);
}

function getDailyMissions() {
  const key = getDateKey();
  const start = hashString(key + "missions") % MISSION_POOL.length;
  const missions = [];
  for (let i = 0; i < 3; i++) {
    const template = MISSION_POOL[(start + i * 3) % MISSION_POOL.length];
    missions.push({ ...template, done: false, claimed: false });
  }
  return missions;
}

// Missions serialized to localStorage lose their check() functions, so we
// rebuild them from the pool by id while preserving saved progress.
function rehydrateMissions(saved) {
  const fresh = getDailyMissions();
  if (!Array.isArray(saved) || saved.length !== 3) return fresh;
  return fresh.map((mission) => {
    const prior = saved.find((m) => m && m.id === mission.id);
    if (!prior) return mission;
    return { ...mission, done: !!prior.done, claimed: !!prior.claimed };
  });
}

function loadDailyState() {
  const key = getDateKey();
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgeDaily") || "{}");
    if (raw.date !== key) {
      return {
        date: key,
        target: getDailyTarget(),
        bestToday: 0,
        completed: false,
        missions: getDailyMissions(),
        missionBonus: 0,
      };
    }
    return {
      date: key,
      target: raw.target || getDailyTarget(),
      bestToday: raw.bestToday || 0,
      completed: !!raw.completed,
      missions: rehydrateMissions(raw.missions),
      missionBonus: raw.missionBonus || 0,
    };
  } catch {
    return {
      date: key,
      target: getDailyTarget(),
      bestToday: 0,
      completed: false,
      missions: getDailyMissions(),
      missionBonus: 0,
    };
  }
}

function saveDailyState(state) {
  localStorage.setItem("tapDodgeDaily", JSON.stringify(state));
}

function loadGameMode() {
  return localStorage.getItem("tapDodgeMode") || "classic";
}

function saveGameMode(mode) {
  localStorage.setItem("tapDodgeMode", mode);
}

function loadSettings() {
  const defaults = {
    shake: true,
    particles: true,
    colorblind: false,
    reducedMotion: false,
    notifications: false,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("tapDodgeSettings") || "{}") };
  } catch {
    return defaults;
  }
}

function saveSettings(settings) {
  localStorage.setItem("tapDodgeSettings", JSON.stringify(settings));
}

function loadWeeklyBest() {
  const now = new Date();
  const weekKey = `${now.getFullYear()}-W${getWeekNumber(now)}`;
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgeWeekly") || "{}");
    if (raw.week !== weekKey) return { week: weekKey, best: 0 };
    return raw;
  } catch {
    return { week: weekKey, best: 0 };
  }
}

function saveWeeklyBest(score) {
  const weekly = loadWeeklyBest();
  if (score > weekly.best) {
    weekly.best = score;
    localStorage.setItem("tapDodgeWeekly", JSON.stringify(weekly));
  }
}

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

function buildRunSummary(run) {
  return {
    score: run.score,
    coinsCollected: run.coinsCollected,
    maxStreak: run.maxStreak,
    cleared: run.cleared,
    nearMisses: run.nearMisses,
    perfectLandings: run.perfectLandings,
    feverTriggers: run.feverTriggers,
    bossesDefeated: run.bossesDefeated,
    survivalSeconds: run.survivalSeconds,
  };
}

function updateDailyAfterRun(run, dailyState) {
  const summary = buildRunSummary(run);
  let bonus = 0;
  let coinBonus = 0;
  let changed = false;

  if (run.score > dailyState.bestToday) {
    dailyState.bestToday = run.score;
    changed = true;
  }

  if (!dailyState.completed && run.score >= dailyState.target) {
    dailyState.completed = true;
    bonus += 30;
    coinBonus += 20;
    changed = true;
  }

  for (const mission of dailyState.missions) {
    if (!mission.done && typeof mission.check === "function" && mission.check(summary)) {
      mission.done = true;
      changed = true;
    }
    if (mission.done && !mission.claimed) {
      mission.claimed = true;
      bonus += mission.reward;
      coinBonus += mission.coinReward || Math.floor(mission.reward / 2);
      changed = true;
    }
  }

  if (bonus > 0) {
    dailyState.missionBonus = (dailyState.missionBonus || 0) + bonus;
    changed = true;
  }

  if (changed) saveDailyState(dailyState);
  return { dailyState, bonus, coinBonus };
}
