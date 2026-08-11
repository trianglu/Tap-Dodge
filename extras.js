// Prestige, weekly challenge, synergies, social, notifications, accessibility helpers.

const SYNERGY_BONUSES = [
  {
    id: "magnet_coin",
    label: "Magnet + Coin Siphon",
    upgrades: ["magnet_duration", "coin_bonus"],
    coinMul: 1.05,
    desc: "+5% coins when both maxed",
  },
  {
    id: "shield_slow",
    label: "Shield + Deep Slow",
    upgrades: ["shield_duration", "deep_slow"],
    clearMul: 1.05,
    desc: "+5% clears when both maxed",
  },
  {
    id: "fever_streak",
    label: "Fever Fuel + Streak Spark",
    upgrades: ["fever_fuel", "streak_starter"],
    feverMul: 1.08,
    desc: "+8% fever duration when both maxed",
  },
];

function loadPrestige() {
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgePrestige") || "{}");
    return { level: raw.level || 0, totalResets: raw.totalResets || 0 };
  } catch {
    return { level: 0, totalResets: 0 };
  }
}

function savePrestige(state) {
  localStorage.setItem("tapDodgePrestige", JSON.stringify(state));
}

function getPrestigeCoinBonus() {
  return 1 + loadPrestige().level * 0.01;
}

function canPrestige(shopState) {
  const totalLevels = SHOP_UPGRADES.reduce(
    (sum, u) => sum + getUpgradeLevel(shopState, u.id),
    0
  );
  return totalLevels >= 25;
}

function performPrestige(shopState) {
  if (!canPrestige(shopState)) return { ok: false, reason: "need_levels", shopState };
  const prestige = loadPrestige();
  prestige.level++;
  prestige.totalResets++;
  savePrestige(prestige);
  shopState.wallet = 0;
  shopState.owned = [];
  shopState.equipped = defaultShopState().equipped;
  shopState.upgrades = defaultUpgrades();
  shopState.itemsBought = 0;
  saveShopState(shopState);
  return { ok: true, shopState, prestige };
}

function isSynergyActive(shopState, synergy) {
  return synergy.upgrades.every((id) => {
    const def = getUpgradeDef(id);
    return def && getUpgradeLevel(shopState, id) >= def.maxLevel;
  });
}

function getSynergyCoinMultiplier(shopState) {
  let mul = 1;
  for (const s of SYNERGY_BONUSES) {
    if (s.coinMul && isSynergyActive(shopState, s)) mul *= s.coinMul;
  }
  return mul;
}

function getSynergyClearMultiplier(shopState) {
  let mul = 1;
  for (const s of SYNERGY_BONUSES) {
    if (s.clearMul && isSynergyActive(shopState, s)) mul *= s.clearMul;
  }
  return mul;
}

function getSynergyFeverMultiplier(shopState) {
  let mul = 1;
  for (const s of SYNERGY_BONUSES) {
    if (s.feverMul && isSynergyActive(shopState, s)) mul *= s.feverMul;
  }
  return mul;
}

function loadInitials() {
  const raw = (localStorage.getItem("tapDodgeInitials") || "YOU").toUpperCase();
  return raw.replace(/[^A-Z0-9]/g, "").slice(0, 3).padEnd(3, "X");
}

function saveInitials(val) {
  const clean = String(val || "YOU")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 3)
    .padEnd(3, "X");
  localStorage.setItem("tapDodgeInitials", clean);
  return clean;
}

function getWeekKey() {
  const now = new Date();
  return `${now.getFullYear()}-W${getWeekNumber(now)}`;
}

function getWeeklyChallengeTarget() {
  return 120 + (hashString(getWeekKey() + "weekly") % 180);
}

function getWeeklyRunSeed() {
  return hashString(getWeekKey() + "seed") + 1;
}

function loadWeeklyChallenge() {
  const week = getWeekKey();
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgeWeeklyChallenge") || "{}");
    if (raw.week !== week) {
      return { week, target: getWeeklyChallengeTarget(), best: 0, attempts: 0, seed: getWeeklyRunSeed() };
    }
    return {
      week,
      target: raw.target || getWeeklyChallengeTarget(),
      best: raw.best || 0,
      attempts: raw.attempts || 0,
      seed: raw.seed || getWeeklyRunSeed(),
    };
  } catch {
    return { week, target: getWeeklyChallengeTarget(), best: 0, attempts: 0, seed: getWeeklyRunSeed() };
  }
}

function saveWeeklyChallenge(state) {
  localStorage.setItem("tapDodgeWeeklyChallenge", JSON.stringify(state));
}

function loadWeeklyBoard() {
  const week = getWeekKey();
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgeWeeklyBoard") || "{}");
    if (raw.week !== week) return { week, scores: [] };
    return { week, scores: Array.isArray(raw.scores) ? raw.scores : [] };
  } catch {
    return { week, scores: [] };
  }
}

function saveWeeklyBoardScore(runScore) {
  const board = loadWeeklyBoard();
  const initials = loadInitials();
  board.scores.push({ score: runScore, initials, date: Date.now() });
  board.scores.sort((a, b) => b.score - a.score);
  board.scores = board.scores.slice(0, 10);
  localStorage.setItem("tapDodgeWeeklyBoard", JSON.stringify(board));
  return board;
}

function createSeededRng(seed) {
  let s = seed >>> 0;
  return function seededRandom() {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scheduleDailyReminder() {
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return;
  const last = Number(localStorage.getItem("tapDodgeNotifyAt") || 0);
  if (Date.now() - last < 3600000) return;
  Notification.requestPermission().then((perm) => {
    if (perm !== "granted") return;
    const msToMidnight = getMsUntilTomorrow();
    if (msToMidnight > 0 && msToMidnight < 3600000) {
      localStorage.setItem("tapDodgeNotifyAt", String(Date.now()));
      setTimeout(() => {
        new Notification("Tap Dodge", {
          body: "Daily challenge resets soon — one more run?",
          icon: "/icon.svg",
        });
      }, Math.max(1000, msToMidnight - 3000000));
    }
  });
}

function getMsUntilTomorrow() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return tomorrow - now;
}

function getColorblindObstacleColors() {
  return ["#0072B2", "#E69F00", "#009E73", "#CC79A7"];
}
