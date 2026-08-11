const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const gameOverScreen = document.getElementById("game-over");
const pauseScreen = document.getElementById("pause-screen");
const tutorialScreen = document.getElementById("tutorial");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");
const resumeBtn = document.getElementById("resume-btn");
const tutorialBtn = document.getElementById("tutorial-btn");
const shareBtn = document.getElementById("share-btn");
const pauseBtn = document.getElementById("pause-btn");
const muteBtn = document.getElementById("mute-btn");
const skinPicker = document.getElementById("skin-picker");
const leaderboardList = document.getElementById("leaderboard-list");
const achievementPopup = document.getElementById("achievement-popup");
const achievementsScreen = document.getElementById("achievements-screen");
const achievementsActive = document.getElementById("achievements-active");
const achievementsCompleted = document.getElementById("achievements-completed");
const achievementsProgress = document.getElementById("achievements-progress");
const achievementsBtn = document.getElementById("achievements-btn");
const achievementsBackBtn = document.getElementById("achievements-back-btn");
const completedToggle = document.getElementById("completed-toggle");
const completedCountEl = document.getElementById("completed-count");
const completedArrowEl = document.getElementById("completed-arrow");
const achievementFilters = document.getElementById("achievement-filters");
const gameoverShopBtn = document.getElementById("gameover-shop-btn");
const gameoverAchievementsBtn = document.getElementById("gameover-achievements-btn");
const finalScoreEl = document.getElementById("final-score");
const bestScoreEl = document.getElementById("best-score");
const statClearedEl = document.getElementById("stat-cleared");
const statCoinsEl = document.getElementById("stat-coins");
const statStreakEl = document.getElementById("stat-streak");
const statNearMissEl = document.getElementById("stat-nearmiss");
const newRecordEl = document.getElementById("new-record");
const toastEl = document.getElementById("toast");
const countdownEl = document.getElementById("countdown");
const modePicker = document.getElementById("mode-picker");
const dailyTargetEl = document.getElementById("daily-target");
const dailyBestEl = document.getElementById("daily-best");
const dailyDoneEl = document.getElementById("daily-done");
const missionsList = document.getElementById("missions-list");
const weeklyBestEl = document.getElementById("weekly-best");
const statsBtn = document.getElementById("stats-btn");
const settingsBtn = document.getElementById("settings-btn");
const statsScreen = document.getElementById("stats-screen");
const settingsScreen = document.getElementById("settings-screen");
const statsGrid = document.getElementById("stats-grid");
const statsBackBtn = document.getElementById("stats-back-btn");
const settingsBackBtn = document.getElementById("settings-back-btn");
const settingShake = document.getElementById("setting-shake");
const settingParticles = document.getElementById("setting-particles");
const settingColorblind = document.getElementById("setting-colorblind");
const settingReducedMotion = document.getElementById("setting-reduced-motion");
const settingNotifications = document.getElementById("setting-notifications");
const settingInitials = document.getElementById("setting-initials");
const tutorialReplayBtn = document.getElementById("tutorial-replay-btn");
const weeklyTargetEl = document.getElementById("weekly-target");
const weeklyChallengeBestEl = document.getElementById("weekly-challenge-best");
const weeklyRunBtn = document.getElementById("weekly-run-btn");
const weeklyBoardList = document.getElementById("weekly-board-list");
const prestigeCard = document.getElementById("prestige-card");
const prestigeLevelEl = document.getElementById("prestige-level");
const prestigeBtn = document.getElementById("prestige-btn");
const synergyList = document.getElementById("synergy-list");
const installBanner = document.getElementById("install-banner");
const installBtn = document.getElementById("install-btn");
const installDismiss = document.getElementById("install-dismiss");
const shareCanvas = document.getElementById("share-canvas");
const dailyBonusEl = document.getElementById("daily-bonus");
const dailyBonusAmtEl = document.getElementById("daily-bonus-amt");
const weeklyRecordEl = document.getElementById("weekly-record");
const statBossesEl = document.getElementById("stat-bosses");
const statFeverEl = document.getElementById("stat-fever");
const shopBtn = document.getElementById("shop-btn");
const shopScreen = document.getElementById("shop-screen");
const shopBackBtn = document.getElementById("shop-back-btn");
const shopScroll = document.getElementById("shop-scroll");
const shopTabs = document.getElementById("shop-tabs");
const shopLoadMoreBtn = document.getElementById("shop-load-more");
const shopWalletAmtEl = document.getElementById("shop-wallet-amt");
const shopCatalogLabelEl = document.getElementById("shop-catalog-label");
const walletBalanceEl = document.getElementById("wallet-balance");
const menuTitleEl = document.getElementById("menu-title");
const walletEarnedEl = document.getElementById("wallet-earned");
const walletEarnedAmtEl = document.getElementById("wallet-earned-amt");

const GAME_WIDTH = 360;
const GAME_HEIGHT = 640;
const GROUND_Y = 520;
const GRAVITY = 0.6;
const JUMP_FORCE = -13;
const SPEED_START = 3;
const SPEED_MAX = 10;
const HITBOX_INSET = 5;
const SPAWN_INTERVAL_START = 150;
const SPAWN_INTERVAL_MIN = 40;
const RAMP_DURATION_FRAMES = 4800;
const SHIELD_DURATION = 720;
const MAGNET_DURATION = 300;
const STREAK_MULTIPLIER_AT = 5;
const FEVER_DURATION = 360;
const FEVER_STREAK_AT = 10;
const SLOWMO_DURATION = 240;
const STAR_DURATION = 300;
const COIN_DOUBLER_DURATION = 600;
const MINI_SHIELD_DURATION = 480;
const GAP_SPAWN_CHANCE = 0.1;
const COLLECTIBLE_SPAWN_INTERVAL = 120;
const COLLECTIBLE_SPAWN_CHANCE = 0.55;
const MAGNET_RANGE = 160;
const TARGET_FRAME_MS = 1000 / 60;

const IS_MOBILE =
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 0 && window.innerWidth < 900);

const PERF = {
  shadows: !IS_MOBILE,
  heavyFx: !IS_MOBILE,
  maxParticles: IS_MOBILE ? 40 : 120,
  particleMul: IS_MOBILE ? 0.55 : 1,
  starCount: IS_MOBILE ? 22 : 50,
  speedLineCount: IS_MOBILE ? 5 : 12,
};

const SKINS = [
  { id: "green", color: "#4ade80", glow: "#4ade80", unlockAt: 0 },
  { id: "blue", color: "#60a5fa", glow: "#60a5fa", unlockAt: 25 },
  { id: "pink", color: "#f472b6", glow: "#f472b6", unlockAt: 50 },
  { id: "gold", color: "#fbbf24", glow: "#fbbf24", unlockAt: 100 },
  { id: "purple", color: "#a78bfa", glow: "#a78bfa", unlockAt: 150 },
  { id: "red", color: "#f87171", glow: "#f87171", unlockAt: 200 },
];

const OBSTACLE_COLORS = ["#f87171", "#fb923c", "#f472b6", "#a78bfa"];
const MILESTONES = [
  { score: 10, text: "Getting warmed up!" },
  { score: 25, text: "Nice reflexes!" },
  { score: 50, text: "You're on fire!" },
  { score: 100, text: "Unstoppable!" },
  { score: 200, text: "Legend status!" },
];

let achievementFilter = "all";
let completedSectionOpen = false;
let shopTab = "featured";
let shopListOffset = 0;
let shopState = loadShopState();

let state = "menu";
let player;
let obstacles;
let collectibles;
let score;
let bestScore;
let frameCount;
let simTime = 0;
let renderFrame = 0;
let lastLoopTime = 0;
let feverParticleAcc = 0;
let achievementCheckAcc = 0;
let spawnTimer;
let collectibleTimer;
let animationId;
let particles = [];
let floatingTexts = [];
let speedLines = [];
let stars = [];
let trail = [];
let groundOffset = 0;
let shakeAmount = 0;
let flashAlpha = 0;
let streak = 0;
let maxStreak = 0;
let cleared = 0;
let clearPoints = 0;
let coinsCollected = 0;
let coinPoints = 0;
let nearMisses = 0;
let nearMissPoints = 0;
let perfectLandings = 0;
let reachedMilestones = new Set();
let toastTimer = 0;
let audioCtx = null;
let soundEnabled = true;
let isNewRecord = false;
let selectedSkin = loadSkin();
let shieldActive = false;
let shieldTimer = 0;
let shieldMaxTimer = SHIELD_DURATION;
let magnetActive = false;
let magnetTimer = 0;
let magnetMaxTimer = MAGNET_DURATION;
let apexFrame = -1;
let airFrames = 0;
let countdownValue = 0;
let countdownTimer = 0;
let unlockedAchievements = loadAchievements();
let lifetime = loadLifetimeStats();
let pendingAchievement = null;
let runAchievements = new Set();
let jumpsThisRun = 0;
let maxSpeedPctThisRun = 0;
let hadShieldThisRun = false;
let hadMagnetThisRun = false;
let shieldSavesThisRun = 0;
let pausedThisRun = false;
let shieldsCollectedThisRun = 0;
let magnetsCollectedThisRun = 0;
let feverActive = false;
let feverTimer = 0;
let nextFeverStreak = FEVER_STREAK_AT;
let gameMode = loadGameMode();
let settings = loadSettings();
let dailyState = loadDailyState();
let slowMoActive = false;
let slowMoTimer = 0;
let starActive = false;
let starTimer = 0;
let feverTriggers = 0;
let bossesDefeated = 0;
let runBonusPoints = 0;
let bossPending = false;
let weeklyRunActive = false;
let runRng = Math.random;
let extraJumps = 0;
let ghostCharges = 0;
let coinDoublerTimer = 0;
let miniShieldActive = false;
let miniShieldTimer = 0;
let pointerStartY = 0;
let deferredInstallPrompt = null;
let currentBiomeIndex = 0;

function getMode() {
  return GAME_MODES[gameMode] || GAME_MODES.classic;
}

function getGravity() {
  return GRAVITY * (getMode().gravityMul || 1);
}

function getJumpForce() {
  return JUMP_FORCE * (getMode().jumpMul || 1) * getUpgradeJumpMultiplier(shopState);
}

function getDifficulty() {
  const ramp = RAMP_DURATION_FRAMES * getMode().rampMul;
  const t = Math.min(simTime / ramp, 1);
  return t * t;
}

function getObstacleSpeed() {
  let speed = SPEED_START + (SPEED_MAX - SPEED_START) * getDifficulty();
  speed *= getMode().speedMul;
  return speed;
}

function getSlowMoScale() {
  if (!slowMoActive) return 1;
  return getUpgradeSlowMoFactor(shopState);
}

function getSpawnInterval() {
  return (
    SPAWN_INTERVAL_START -
    (SPAWN_INTERVAL_START - SPAWN_INTERVAL_MIN) * getDifficulty()
  );
}

function getClearValue() {
  let val = 1;
  if (streak >= getUpgradeStreakThreshold(shopState)) val = 2;
  if (feverActive) val = 3;
  if (starActive) val *= 2;
  return Math.max(1, Math.round(val * getUpgradeClearMultiplier(shopState) * getSynergyClearMultiplier(shopState)));
}

function getObstaclePalette() {
  if (settings.colorblind) return getColorblindObstacleColors();
  return getObstacleColorsForScore(score);
}

function runRandom() {
  return runRng();
}

function getPlayerColor() {
  const shopSkin = getEquippedItem(shopState, "skin");
  if (shopSkin) return shopSkin.color;
  return SKINS.find((s) => s.id === selectedSkin)?.color || "#4ade80";
}

function getPlayerGlow() {
  const shopSkin = getEquippedItem(shopState, "skin");
  if (shopSkin) return shopSkin.color;
  return SKINS.find((s) => s.id === selectedSkin)?.glow || "#4ade80";
}

function getTrailStyle() {
  const trail = getEquippedItem(shopState, "trail");
  if (!trail) {
    return { color: getPlayerColor(), length: 20, alpha: 0.35 };
  }
  return { color: trail.color, length: trail.trailLength, alpha: trail.trailAlpha };
}

function getCoinPickupValue() {
  const base = feverActive ? 10 : 5;
  let val = Math.max(
    1,
    Math.round(base * getCharmCoinMultiplier(shopState) * getUpgradeCoinMultiplier(shopState))
  );
  if (coinDoublerTimer > 0) val *= 2;
  return val;
}

function getShieldDuration() {
  return Math.round(SHIELD_DURATION * getUpgradeDurationMultiplier(shopState, "shield"));
}

function getMagnetDuration() {
  return Math.round(MAGNET_DURATION * getUpgradeDurationMultiplier(shopState, "magnet"));
}

function getSlowMoDuration() {
  return Math.round(SLOWMO_DURATION * getUpgradeDurationMultiplier(shopState, "slowmo"));
}

function getStarDuration() {
  return Math.round(STAR_DURATION * getUpgradeDurationMultiplier(shopState, "star"));
}

function getFeverDuration() {
  return Math.round(
    FEVER_DURATION * getUpgradeDurationMultiplier(shopState, "fever") * getSynergyFeverMultiplier(shopState)
  );
}

function getMagnetRange() {
  return Math.round(MAGNET_RANGE * getUpgradeMagnetRangeMultiplier(shopState));
}

function updateWalletDisplay() {
  walletBalanceEl.textContent = shopState.wallet.toLocaleString();
  shopWalletAmtEl.textContent = shopState.wallet.toLocaleString();
  const title = getEquippedItem(shopState, "title");
  if (title) {
    menuTitleEl.textContent = title.name;
    menuTitleEl.classList.remove("hidden");
  } else {
    menuTitleEl.classList.add("hidden");
  }
}

function isSkinUnlocked(skin) {
  return bestScore >= skin.unlockAt;
}

function loadBestScore() {
  return Number(localStorage.getItem("tapDodgeBest") || 0);
}

function saveBestScore(value) {
  localStorage.setItem("tapDodgeBest", String(value));
}

function loadSkin() {
  return localStorage.getItem("tapDodgeSkin") || "green";
}

function saveSkin(id) {
  localStorage.setItem("tapDodgeSkin", id);
}

function loadAchievements() {
  try {
    return new Set(JSON.parse(localStorage.getItem("tapDodgeAchievements") || "[]"));
  } catch {
    return new Set();
  }
}

function saveAchievements() {
  localStorage.setItem(
    "tapDodgeAchievements",
    JSON.stringify([...unlockedAchievements])
  );
}

function loadTopScores() {
  try {
    return JSON.parse(localStorage.getItem("tapDodgeTopScores") || "[]");
  } catch {
    return [];
  }
}

function saveTopScores(scores) {
  localStorage.setItem("tapDodgeTopScores", JSON.stringify(scores));
}

function loadLifetimeStats() {
  const defaults = {
    gamesPlayed: 0,
    totalCoins: 0,
    totalCleared: 0,
    totalNearMisses: 0,
    totalPerfectLandings: 0,
    totalShields: 0,
    totalMagnets: 0,
    totalShieldSaves: 0,
    totalJumps: 0,
    totalFrames: 0,
    totalDeaths: 0,
    bestStreakEver: 0,
    bestScoreEver: 0,
    totalMinutes: 0,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("tapDodgeLifetime") || "{}") };
  } catch {
    return defaults;
  }
}

function saveLifetimeStats() {
  localStorage.setItem("tapDodgeLifetime", JSON.stringify(lifetime));
}

function getAchievementContext(gameEnded = false) {
  return {
    score,
    bestScore,
    maxStreak,
    cleared,
    coinsCollected,
    nearMisses,
    perfectLandings,
    feverTriggers,
    bossesDefeated,
    survivalSeconds: Math.floor(simTime / 60),
    maxSpeedPct: maxSpeedPctThisRun,
    jumpsThisRun,
    shieldActive,
    diedWithShield: gameEnded && shieldActive,
    diedAtZero: gameEnded && score === 0,
    diedAtMaxSpeed: gameEnded && maxSpeedPctThisRun >= 100,
    diedOnFirstObstacle: gameEnded && cleared === 0,
    gameEnded,
    hadShieldAndMagnet: hadShieldThisRun && hadMagnetThisRun,
    beatBestScore: gameEnded && isNewRecord,
    allSkinsUnlocked: bestScore >= 200,
    pausedAndScored30: pausedThisRun && score >= 30 && gameEnded,
    lifetime,
    unlockedCount: unlockedAchievements.size,
    totalAchievements: ACHIEVEMENTS.length,
  };
}

function updateLifetimeOnDeath() {
  lifetime.gamesPlayed++;
  lifetime.totalCoins += coinsCollected;
  lifetime.totalCleared += cleared;
  lifetime.totalNearMisses += nearMisses;
  lifetime.totalPerfectLandings += perfectLandings;
  lifetime.totalJumps += jumpsThisRun;
  lifetime.totalFrames += Math.floor(simTime);
  lifetime.totalDeaths++;
  lifetime.totalShieldSaves += shieldSavesThisRun;
  lifetime.totalShields += shieldsCollectedThisRun;
  lifetime.totalMagnets += magnetsCollectedThisRun;
  lifetime.bestStreakEver = Math.max(lifetime.bestStreakEver, maxStreak);
  lifetime.bestScoreEver = Math.max(lifetime.bestScoreEver, score);
  lifetime.totalMinutes = Math.floor(lifetime.totalFrames / 3600);
  saveLifetimeStats();
}

function saveTopScore(runScore) {
  let scores = loadTopScores();
  scores.push({ score: runScore, date: Date.now(), initials: loadInitials() });
  scores.sort((a, b) => b.score - a.score);
  scores = scores.slice(0, 5);
  saveTopScores(scores);
  renderLeaderboard();
}

function getChainProgress(chain) {
  const completed = chain.tiers.filter((t) => unlockedAchievements.has(t.id));
  const next = chain.tiers.find((t) => !unlockedAchievements.has(t.id));
  return {
    completed,
    next,
    done: completed.length,
    total: chain.tiers.length,
  };
}

function createCompletedRow(achievement) {
  const li = document.createElement("li");
  li.className = "completed-row";

  const icon = document.createElement("span");
  icon.className = "achievement-icon";
  icon.textContent = achievement.icon;

  const body = document.createElement("div");
  body.className = "achievement-body";

  const title = document.createElement("strong");
  title.textContent = achievement.title;

  const desc = document.createElement("span");
  desc.className = "achievement-desc";
  desc.textContent = achievement.desc;

  body.appendChild(title);
  body.appendChild(desc);
  li.appendChild(icon);
  li.appendChild(body);
  return li;
}

function createStackCard(chain, progress) {
  const { completed, next, done, total } = progress;
  const li = document.createElement("li");
  li.className = "stack-card";

  const stack = document.createElement("div");
  stack.className = "stack-visual";

  const layers = Math.min(done, 3);
  for (let i = layers - 1; i >= 0; i--) {
    const layer = document.createElement("div");
    layer.className = "stack-layer";
    layer.style.setProperty("--layer", i);
    stack.appendChild(layer);
  }

  const front = document.createElement("div");
  front.className = "stack-front";

  const header = document.createElement("div");
  header.className = "stack-header";

  const chainLabel = document.createElement("span");
  chainLabel.className = "chain-label";
  chainLabel.textContent = chain.label;

  const chainProgress = document.createElement("span");
  chainProgress.className = "chain-progress";
  chainProgress.textContent = `${done}/${total}`;

  header.appendChild(chainLabel);
  header.appendChild(chainProgress);

  const icon = document.createElement("span");
  icon.className = "achievement-icon";
  icon.textContent = next.icon;

  const body = document.createElement("div");
  body.className = "achievement-body";

  const title = document.createElement("strong");
  title.textContent = next.title;

  const desc = document.createElement("span");
  desc.className = "achievement-desc";
  desc.textContent = next.desc;

  body.appendChild(title);
  body.appendChild(desc);

  const row = document.createElement("div");
  row.className = "stack-content";
  row.appendChild(icon);
  row.appendChild(body);

  front.appendChild(header);
  front.appendChild(row);

  if (completed.length > 0) {
    const lastDone = completed[completed.length - 1];
    const prev = document.createElement("div");
    prev.className = "stack-previous";
    prev.textContent = `✓ ${lastDone.title}`;
    front.appendChild(prev);
  }

  const bar = document.createElement("div");
  bar.className = "stack-bar";
  const fill = document.createElement("div");
  fill.className = "stack-bar-fill";
  fill.style.width = `${(done / total) * 100}%`;
  bar.appendChild(fill);
  front.appendChild(bar);

  stack.appendChild(front);
  li.appendChild(stack);
  return li;
}

function initAchievementFilters() {
  if (achievementFilters.childElementCount > 0) return;
  for (const cat of ACHIEVEMENT_CATEGORIES) {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (achievementFilter === cat.id ? " active" : "");
    btn.textContent = cat.label;
    btn.dataset.filter = cat.id;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      achievementFilter = cat.id;
      achievementFilters.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === achievementFilter);
      });
      renderAchievements();
    });
    achievementFilters.appendChild(btn);
  }
}

function renderAchievements() {
  initAchievementFilters();

  const unlockedCount = ACHIEVEMENTS.filter((a) =>
    unlockedAchievements.has(a.id)
  ).length;
  const pct = Math.floor((unlockedCount / ACHIEVEMENTS.length) * 100);
  achievementsProgress.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} unlocked (${pct}%)`;
  achievementsBtn.textContent = `🏆 Achievements (${unlockedCount}/${ACHIEVEMENTS.length})`;

  const chains =
    achievementFilter === "all"
      ? ACHIEVEMENT_CHAINS
      : ACHIEVEMENT_CHAINS.filter((c) => c.category === achievementFilter);

  achievementsActive.innerHTML = "";
  let activeCount = 0;

  for (const chain of chains) {
    const progress = getChainProgress(chain);
    if (!progress.next) continue;
    activeCount++;
    achievementsActive.appendChild(createStackCard(chain, progress));
  }

  if (activeCount === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-active";
    empty.textContent =
      unlockedCount === ACHIEVEMENTS.length
        ? "🎉 All achievements complete!"
        : "No active chains in this category.";
    achievementsActive.appendChild(empty);
  }

  achievementsCompleted.innerHTML = "";
  const completedAchievements = ACHIEVEMENTS.filter(
    (a) =>
      unlockedAchievements.has(a.id) &&
      (achievementFilter === "all" || a.category === achievementFilter)
  );

  for (const achievement of completedAchievements) {
    achievementsCompleted.appendChild(createCompletedRow(achievement));
  }

  completedToggle.classList.toggle("hidden", completedAchievements.length === 0);
  achievementsCompleted.classList.toggle("hidden", !completedSectionOpen);
  completedCountEl.textContent = `(${completedAchievements.length})`;
  completedArrowEl.textContent = completedSectionOpen ? "▴" : "▾";
}

function showAchievements(fromGameOver = false) {
  unlockedAchievements = loadAchievements();
  lifetime = loadLifetimeStats();
  renderAchievements();
  achievementsScreen.dataset.from = fromGameOver ? "gameover" : "menu";
  overlay.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  statsScreen.classList.add("hidden");
  settingsScreen.classList.add("hidden");
  shopScreen.classList.add("hidden");
  achievementsScreen.classList.remove("hidden");
}

function hideAchievements() {
  achievementsScreen.classList.add("hidden");
  if (achievementsScreen.dataset.from === "gameover") {
    gameOverScreen.classList.remove("hidden");
  } else {
    overlay.classList.remove("hidden");
  }
}

function showStats() {
  lifetime = loadLifetimeStats();
  shopState = loadShopState();
  statsGrid.innerHTML = "";
  const rows = [
    ["Games played", lifetime.gamesPlayed],
    ["Total deaths", lifetime.totalDeaths],
    ["Best score", lifetime.bestScoreEver],
    ["Best streak", lifetime.bestStreakEver],
    ["Obstacles cleared", lifetime.totalCleared],
    ["Coins collected", lifetime.totalCoins],
    ["Shop wallet", shopState.wallet.toLocaleString()],
    ["Items bought", shopState.itemsBought],
    ["Total jumps", lifetime.totalJumps],
    ["Play time (min)", lifetime.totalMinutes],
    ["Shield saves", lifetime.totalShieldSaves],
    ["Achievements", `${unlockedAchievements.size}/${ACHIEVEMENTS.length}`],
  ];
  for (const [label, val] of rows) {
    const div = document.createElement("div");
    div.className = "stat-cell";
    div.innerHTML = `<span>${label}</span><strong>${val}</strong>`;
    statsGrid.appendChild(div);
  }
  shopState = loadShopState();
  overlay.classList.add("hidden");
  shopScreen.classList.add("hidden");
  statsScreen.classList.remove("hidden");
}

function hideStats() {
  statsScreen.classList.add("hidden");
  overlay.classList.remove("hidden");
}

function getShopDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getShopItemsForTab() {
  const dateKey = getShopDateKey();
  if (shopTab === "featured") {
    const featured = getFeaturedShopIndices(dateKey);
    const deals = getDailyDealIndices(dateKey);
    const items = [...featured, ...deals].map((idx) => itemAtGlobalIndex(idx));
    const seen = new Set();
    return items.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }
  if (shopTab === "all") {
    const items = [];
    for (let i = 0; i < shopListOffset + 24; i++) {
      items.push(itemAtGlobalIndex(i));
    }
    return items;
  }
  const catIdx = SHOP_CATEGORIES.findIndex((c) => c.id === shopTab);
  if (catIdx < 0) return [];
  const items = [];
  for (let i = 0; i < 24; i++) {
    const globalIndex = catIdx + (shopListOffset + i) * SHOP_CATEGORIES.length;
    items.push(itemAtGlobalIndex(globalIndex));
  }
  return items;
}

function createShopItemRow(item, options = {}) {
  const row = document.createElement("div");
  const owned = ownsItem(shopState, item.id);
  const equipped = shopState.equipped[item.category] === item.id;
  const dateKey = getShopDateKey();
  const dealPrice = options.isDeal ? getDealPrice(item, dateKey) : item.price;
  row.className =
    "shop-item" +
    (owned ? " owned" : "") +
    (equipped ? " equipped" : "") +
    (options.isDeal ? " deal" : "");

  const swatch = document.createElement("div");
  swatch.className = "shop-swatch";
  swatch.style.background = item.color;
  swatch.style.boxShadow = `0 0 12px ${item.color}55`;
  swatch.textContent = item.icon;

  const body = document.createElement("div");
  body.className = "shop-item-body";

  const title = document.createElement("strong");
  title.textContent = item.name;

  const rarity = document.createElement("span");
  rarity.className = "shop-rarity";
  rarity.style.color = item.rarityColor;
  rarity.textContent = item.rarityLabel;

  const desc = document.createElement("p");
  desc.className = "shop-item-desc";
  desc.textContent = item.desc;

  const actions = document.createElement("div");
  actions.className = "shop-item-actions";

  if (owned) {
    const tag = document.createElement("span");
    tag.className = "shop-owned-tag";
    tag.textContent = equipped ? "✓ Equipped" : "✓ Owned";
    actions.appendChild(tag);
    if (!equipped) {
      const equipBtn = document.createElement("button");
      equipBtn.className = "shop-equip-btn";
      equipBtn.textContent = "Equip";
      equipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const result = equipItem(shopState, item);
        if (result.ok) {
          shopState = result.shopState;
          showToast(`Equipped ${item.name}`, 100);
          renderShop();
          updateWalletDisplay();
          buildSkinPicker();
        }
      });
      actions.appendChild(equipBtn);
    }
  } else {
    if (options.isDeal) {
      const dealTag = document.createElement("span");
      dealTag.className = "shop-deal-tag";
      dealTag.textContent = "DAILY DEAL";
      actions.appendChild(dealTag);
    }
    const buyBtn = document.createElement("button");
    buyBtn.className = "shop-buy-btn";
    buyBtn.textContent = `Buy 🪙 ${dealPrice.toLocaleString()}`;
    buyBtn.disabled = shopState.wallet < dealPrice;
    buyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const priced = { ...item, price: dealPrice };
      const result = purchaseItem(shopState, priced);
      if (!result.ok) {
        showToast(result.reason === "funds" ? "Not enough coins!" : "Already owned", 90);
        return;
      }
      shopState = result.shopState;
      showToast(`Purchased ${item.name}!`, 120);
      playTone(660, 0.1, "triangle", 0.05);
      setTimeout(() => playTone(880, 0.12, "triangle", 0.05), 90);
      renderShop();
      updateWalletDisplay();
      buildSkinPicker();
    });
    actions.appendChild(buyBtn);
  }

  body.appendChild(title);
  body.appendChild(rarity);
  body.appendChild(desc);
  body.appendChild(actions);
  row.appendChild(swatch);
  row.appendChild(body);
  return row;
}

function createUpgradeRow(upgrade) {
  const level = getUpgradeLevel(shopState, upgrade.id);
  const maxed = level >= upgrade.maxLevel;
  const price = getUpgradePrice(upgrade, level);

  const row = document.createElement("div");
  row.className = "shop-item upgrade" + (maxed ? " maxed" : "") + (level > 0 ? " owned" : "");

  const swatch = document.createElement("div");
  swatch.className = "shop-swatch";
  swatch.style.background = upgrade.color;
  swatch.style.boxShadow = `0 0 12px ${upgrade.color}55`;
  swatch.textContent = upgrade.icon;

  const body = document.createElement("div");
  body.className = "shop-item-body";

  const title = document.createElement("strong");
  title.textContent = upgrade.name;

  const levelTag = document.createElement("span");
  levelTag.className = "shop-rarity";
  levelTag.style.color = maxed ? "#fbbf24" : "#4ade80";
  levelTag.textContent = maxed
    ? `MAX · Lv.${level}/${upgrade.maxLevel}`
    : `Lv.${level}/${upgrade.maxLevel}`;

  const desc = document.createElement("p");
  desc.className = "shop-item-desc";
  desc.textContent = upgrade.desc;

  const stat = document.createElement("p");
  stat.className = "shop-upgrade-stat";
  stat.textContent = getUpgradeStatLabel(upgrade, level);

  const next = document.createElement("p");
  next.className = "shop-upgrade-next";
  next.textContent = getUpgradeNextLabel(upgrade, level);

  const actions = document.createElement("div");
  actions.className = "shop-item-actions";

  if (maxed) {
    const tag = document.createElement("span");
    tag.className = "shop-owned-tag";
    tag.textContent = "✓ Maxed";
    actions.appendChild(tag);
  } else {
    const buyBtn = document.createElement("button");
    buyBtn.className = "shop-buy-btn";
    buyBtn.textContent = level === 0 ? `Unlock 🪙 ${price.toLocaleString()}` : `Upgrade 🪙 ${price.toLocaleString()}`;
    buyBtn.disabled = shopState.wallet < price;
    buyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const result = purchaseUpgrade(shopState, upgrade.id);
      if (!result.ok) {
        showToast(
          result.reason === "funds" ? "Not enough coins!" : "Already maxed",
          90
        );
        return;
      }
      shopState = result.shopState;
      showToast(`${upgrade.name} → Lv.${result.level}!`, 120);
      playTone(520, 0.1, "triangle", 0.05);
      setTimeout(() => playTone(780, 0.12, "triangle", 0.05), 90);
      renderShop();
      updateWalletDisplay();
    });
    actions.appendChild(buyBtn);
  }

  body.appendChild(title);
  body.appendChild(levelTag);
  body.appendChild(desc);
  body.appendChild(stat);
  body.appendChild(next);
  body.appendChild(actions);
  row.appendChild(swatch);
  row.appendChild(body);
  return row;
}

function buildShopTabs() {
  shopTabs.innerHTML = "";
  const tabs = [
    { id: "featured", label: "✨ Featured" },
    { id: "upgrades", label: "⚡ Upgrades" },
    ...SHOP_CATEGORIES.map((c) => ({ id: c.id, label: `${c.icon} ${c.label}` })),
    { id: "all", label: "∞ Browse" },
  ];
  for (const tab of tabs) {
    const btn = document.createElement("button");
    btn.className = "shop-tab" + (shopTab === tab.id ? " active" : "");
    btn.textContent = tab.label;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      shopTab = tab.id;
      shopListOffset = 0;
      buildShopTabs();
      renderShop();
    });
    shopTabs.appendChild(btn);
  }
}

function renderShop() {
  shopState = loadShopState();
  updateWalletDisplay();
  shopScroll.innerHTML = "";

  if (shopTab === "upgrades") {
    shopCatalogLabelEl.textContent = "Permanent bonuses — stack every run";
    const synHeader = document.createElement("h3");
    synHeader.className = "achievements-section-title";
    synHeader.textContent = "Active Synergies";
    shopScroll.appendChild(synHeader);
    for (const s of SYNERGY_BONUSES) {
      const p = document.createElement("p");
      p.className = "shop-synergy-line" + (isSynergyActive(shopState, s) ? " active" : "");
      p.textContent = `${isSynergyActive(shopState, s) ? "✓" : "○"} ${s.label} — ${s.desc}`;
      shopScroll.appendChild(p);
    }
    for (const section of SHOP_UPGRADE_SECTIONS) {
      const header = document.createElement("h3");
      header.className = "achievements-section-title";
      header.textContent = section.label;
      shopScroll.appendChild(header);
      for (const upgrade of SHOP_UPGRADES.filter((u) => u.section === section.id)) {
        shopScroll.appendChild(createUpgradeRow(upgrade));
      }
    }
    shopLoadMoreBtn.classList.add("hidden");
    return;
  }

  shopCatalogLabelEl.textContent = getCatalogLabel();

  const dateKey = getShopDateKey();
  const dealSet = new Set(getDailyDealIndices(dateKey));

  if (shopTab === "featured") {
    const dealHeader = document.createElement("h3");
    dealHeader.className = "achievements-section-title";
    dealHeader.textContent = "Today's Deals";
    shopScroll.appendChild(dealHeader);
    for (const idx of getDailyDealIndices(dateKey)) {
      const item = itemAtGlobalIndex(idx);
      shopScroll.appendChild(createShopItemRow(item, { isDeal: true }));
    }

    const featHeader = document.createElement("h3");
    featHeader.className = "achievements-section-title";
    featHeader.textContent = "Featured Picks";
    shopScroll.appendChild(featHeader);
    for (const idx of getFeaturedShopIndices(dateKey)) {
      const item = itemAtGlobalIndex(idx);
      shopScroll.appendChild(createShopItemRow(item, { isDeal: dealSet.has(idx) }));
    }
  } else {
    const items = getShopItemsForTab();
    for (const item of items) {
      shopScroll.appendChild(createShopItemRow(item, { isDeal: dealSet.has(item.globalIndex) }));
    }
  }

  shopLoadMoreBtn.classList.toggle("hidden", shopTab === "featured" || shopTab === "upgrades");
}

function showShop(fromGameOver = false) {
  shopState = loadShopState();
  shopTab = "featured";
  shopListOffset = 0;
  buildShopTabs();
  renderShop();
  shopScreen.dataset.from = fromGameOver ? "gameover" : "menu";
  overlay.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  shopScreen.classList.remove("hidden");
}

function hideShop() {
  shopScreen.classList.add("hidden");
  if (shopScreen.dataset.from === "gameover") {
    gameOverScreen.classList.remove("hidden");
  } else {
    overlay.classList.remove("hidden");
  }
  updateWalletDisplay();
}

function showSettings() {
  settingShake.checked = settings.shake;
  settingParticles.checked = settings.particles;
  settingColorblind.checked = settings.colorblind;
  settingReducedMotion.checked = settings.reducedMotion;
  settingNotifications.checked = settings.notifications;
  settingInitials.value = loadInitials();
  overlay.classList.add("hidden");
  shopScreen.classList.add("hidden");
  settingsScreen.classList.remove("hidden");
}

function hideSettings() {
  settingsScreen.classList.add("hidden");
  overlay.classList.remove("hidden");
}

function buildModePicker() {
  modePicker.innerHTML = "";
  for (const mode of Object.values(GAME_MODES)) {
    const btn = document.createElement("button");
    btn.className = "mode-btn" + (gameMode === mode.id ? " active" : "");
    btn.innerHTML = `<span>${mode.icon}</span><strong>${mode.label}</strong>`;
    btn.title = mode.desc;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      gameMode = mode.id;
      saveGameMode(gameMode);
      buildModePicker();
    });
    modePicker.appendChild(btn);
  }
}

function renderMenuMeta() {
  dailyState = loadDailyState();
  dailyTargetEl.textContent = dailyState.target;
  dailyBestEl.textContent = dailyState.bestToday;
  dailyDoneEl.classList.toggle("hidden", !dailyState.completed);
  weeklyBestEl.textContent = loadWeeklyBest().best;

  const weekly = loadWeeklyChallenge();
  weeklyTargetEl.textContent = weekly.target;
  weeklyChallengeBestEl.textContent = weekly.best;
  weeklyBoardList.innerHTML = "";
  const board = loadWeeklyBoard();
  if (board.scores.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No weekly runs yet";
    li.className = "empty";
    weeklyBoardList.appendChild(li);
  } else {
    for (const entry of board.scores.slice(0, 5)) {
      const li = document.createElement("li");
      li.innerHTML = `<span>${entry.initials || "YOU"} · ${entry.score}</span>`;
      weeklyBoardList.appendChild(li);
    }
  }

  const prestige = loadPrestige();
  prestigeLevelEl.textContent = prestige.level;
  prestigeCard.classList.toggle("hidden", !canPrestige(shopState));

  synergyList.innerHTML = "";
  shopState = loadShopState();
  for (const s of SYNERGY_BONUSES) {
    const li = document.createElement("li");
    const active = isSynergyActive(shopState, s);
    li.className = active ? "done" : "";
    li.textContent = `${active ? "✓" : "○"} ${s.label} — ${s.desc}`;
    synergyList.appendChild(li);
  }

  updateWalletDisplay();

  missionsList.innerHTML = "";
  for (const m of dailyState.missions) {
    const li = document.createElement("li");
    li.className = m.done ? "done" : "";
    const coins = m.coinReward || Math.floor(m.reward / 2);
    li.textContent = `${m.done ? "✓" : "○"} ${m.text} (+${m.reward} pts, 🪙${coins})`;
    missionsList.appendChild(li);
  }
  buildModePicker();
}

function renderLeaderboard() {
  const scores = loadTopScores();
  leaderboardList.innerHTML = "";
  if (scores.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No runs yet — be the first!";
    li.className = "empty";
    leaderboardList.appendChild(li);
    return;
  }
  for (const entry of scores) {
    const li = document.createElement("li");
    const date = new Date(entry.date);
    const tag = entry.initials ? `${entry.initials} · ` : "";
    li.innerHTML = `<span>${tag}${entry.score}</span><span class="date">${date.toLocaleDateString()}</span>`;
    leaderboardList.appendChild(li);
  }
}

function unlockAchievement(id, title, silent = false) {
  if (unlockedAchievements.has(id) || runAchievements.has(id)) return;
  runAchievements.add(id);
  unlockedAchievements.add(id);
  saveAchievements();
  if (!silent) {
    pendingAchievement = title;
    showToast(`🏆 ${title}`, 150);
    playTone(880, 0.1, "triangle", 0.05);
    setTimeout(() => playTone(1100, 0.12, "triangle", 0.05), 100);
  }
}

function checkAchievements(gameEnded = false) {
  const silent = gameEnded;
  const passes = gameEnded ? 2 : 1;
  for (let p = 0; p < passes; p++) {
    const ctx = getAchievementContext(gameEnded);
    for (const a of ACHIEVEMENTS) {
      if (!unlockedAchievements.has(a.id) && a.check(ctx)) {
        unlockAchievement(a.id, a.title, silent);
      }
    }
  }
}

function initStars() {
  stars = Array.from({ length: PERF.starCount }, () => ({
    x: Math.random() * GAME_WIDTH,
    y: Math.random() * (GROUND_Y - 40),
    size: 0.5 + Math.random() * 2,
    speed: 0.15 + Math.random() * 0.6,
    twinkle: Math.random() * Math.PI * 2,
  }));
}

function initSpeedLines() {
  speedLines = Array.from({ length: PERF.speedLineCount }, () => ({
    x: Math.random() * GAME_WIDTH,
    y: Math.random() * GROUND_Y,
    length: 20 + Math.random() * 40,
    speed: 8 + Math.random() * 12,
  }));
}

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playTone(freq, duration, type = "sine", volume = 0.08, slide = 0) {
  if (!soundEnabled || !audioCtx) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  if (slide) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freq + slide),
      audioCtx.currentTime + duration
    );
  }
  gain.gain.setValueAtTime(volume, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function playJumpSound() {
  playTone(320, 0.08, "square", 0.05, 180);
}

function playLandSound() {
  playTone(140, 0.06, "sine", 0.04, -40);
}

function playPassSound() {
  const note = 440 + Math.min(streak, 8) * 30;
  playTone(note, 0.07, "triangle", 0.05);
}

function playCoinSound() {
  playTone(880, 0.06, "sine", 0.05);
  setTimeout(() => playTone(1100, 0.08, "sine", 0.05), 60);
}

function playShieldSound() {
  [400, 500, 600].forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.1, "triangle", 0.05), i * 70);
  });
}

function playMagnetSound() {
  [300, 400, 500, 600].forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.08, "sawtooth", 0.04), i * 50);
  });
}

function playShieldBreakSound() {
  playTone(300, 0.15, "sawtooth", 0.06, -100);
}

function playDeathSound() {
  playTone(180, 0.25, "sawtooth", 0.07, -120);
  setTimeout(() => playTone(90, 0.3, "sine", 0.05, -30), 80);
}

function playNewRecordSound() {
  [523, 659, 784, 1047].forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.15, "triangle", 0.06), i * 90);
  });
}

function playFeverSound() {
  [392, 523, 659, 784, 1047].forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.08, "square", 0.04), i * 55);
  });
}

function vibrate(pattern) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

function showToast(text, duration = 120) {
  toastEl.textContent = text;
  toastEl.classList.add("visible");
  toastTimer = duration;
}

function spawnParticles(x, y, count, color, options = {}) {
  if (!settings.particles || settings.reducedMotion) return;
  count = Math.max(1, Math.round(count * PERF.particleMul));
  const { speed = 3, life = 30, size = 4, spread = Math.PI * 2 } = options;
  if (particles.length > PERF.maxParticles) {
    particles.splice(0, particles.length - PERF.maxParticles + count);
  }
  for (let i = 0; i < count; i++) {
    const angle = (spread / count) * i + Math.random() * 0.4;
    const velocity = speed * (0.5 + Math.random());
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - 1,
      life,
      maxLife: life,
      size: size * (0.6 + Math.random() * 0.8),
      color,
    });
  }
}

function addFloatingText(x, y, text, color = "#4ade80") {
  floatingTexts.push({ x, y, text, color, life: 45, vy: -1.2 });
}

function resizeCanvas() {
  const scale = Math.min(
    window.innerWidth / GAME_WIDTH,
    window.innerHeight / GAME_HEIGHT
  );
  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;
  canvas.style.width = `${GAME_WIDTH * scale}px`;
  canvas.style.height = `${GAME_HEIGHT * scale}px`;
}

function applyCanvasShadow(blur, color) {
  if (PERF.shadows && settings.particles) {
    ctx.shadowBlur = blur;
    ctx.shadowColor = color;
  }
}

function clearCanvasShadow() {
  ctx.shadowBlur = 0;
}

function resetGame() {
  player = {
    x: 80,
    y: GROUND_Y - 40,
    width: 36,
    height: 40,
    vy: 0,
    grounded: true,
    squash: 1,
    ducking: false,
    duckTimer: 0,
  };
  obstacles = [];
  collectibles = [];
  particles = [];
  floatingTexts = [];
  trail = [];
  score = 0;
  simTime = 0;
  frameCount = 0;
  renderFrame = 0;
  lastLoopTime = 0;
  feverParticleAcc = 0;
  achievementCheckAcc = 0;
  spawnTimer = 0;
  collectibleTimer = 0;
  groundOffset = 0;
  shakeAmount = 0;
  flashAlpha = 0;
  streak = 0;
  maxStreak = 0;
  cleared = 0;
  clearPoints = 0;
  coinsCollected = 0;
  coinPoints = 0;
  nearMisses = 0;
  nearMissPoints = 0;
  perfectLandings = 0;
  reachedMilestones = new Set();
  toastTimer = 0;
  isNewRecord = false;
  shieldActive = false;
  shieldTimer = 0;
  shieldMaxTimer = SHIELD_DURATION;
  magnetActive = false;
  magnetTimer = 0;
  magnetMaxTimer = MAGNET_DURATION;
  apexFrame = -1;
  airFrames = 0;
  countdownValue = 0;
  countdownTimer = 0;
  runAchievements = new Set();
  pendingAchievement = null;
  jumpsThisRun = 0;
  maxSpeedPctThisRun = 0;
  hadShieldThisRun = false;
  hadMagnetThisRun = false;
  shieldSavesThisRun = 0;
  pausedThisRun = false;
  shieldsCollectedThisRun = 0;
  magnetsCollectedThisRun = 0;
  feverActive = false;
  feverTimer = 0;
  nextFeverStreak = getUpgradeFeverThreshold(shopState);
  slowMoActive = false;
  slowMoTimer = 0;
  starActive = false;
  starTimer = 0;
  feverTriggers = 0;
  bossesDefeated = 0;
  runBonusPoints = 0;
  bossPending = false;
  extraJumps = 0;
  ghostCharges = 0;
  coinDoublerTimer = 0;
  miniShieldActive = false;
  miniShieldTimer = 0;
  if (!weeklyRunActive) runRng = Math.random;
  toastEl.classList.remove("visible");
  countdownEl.classList.add("hidden");
  achievementPopup.classList.add("hidden");
}

function recalcScore() {
  const timePts = Math.floor((simTime / 6) * getUpgradeTimeScoreMultiplier(shopState));
  score = timePts + clearPoints + coinPoints + nearMissPoints + runBonusPoints;
  frameCount = Math.floor(simTime);
}

function activateShield() {
  shieldMaxTimer = getShieldDuration();
  shieldActive = true;
  shieldTimer = shieldMaxTimer;
  showToast(`Shield! ${Math.ceil(shieldMaxTimer / 60)}s or 1 hit`, 100);
}

function deactivateShield(reason) {
  if (!shieldActive) return;
  shieldActive = false;
  shieldTimer = 0;
  if (reason === "expired") {
    showToast("Shield expired!", 90);
    playTone(200, 0.1, "sine", 0.04, -50);
  }
}

function activateMagnet() {
  magnetMaxTimer = getMagnetDuration();
  magnetActive = true;
  magnetTimer = magnetMaxTimer;
  showToast(`Magnet! ${Math.ceil(magnetMaxTimer / 60)}s of coin pull`, 100);
}

function activateSlowMo() {
  slowMoActive = true;
  slowMoTimer = getSlowMoDuration();
  showToast(`Slow-mo! ${Math.ceil(slowMoTimer / 60)}s easier dodging`, 90);
  playTone(220, 0.2, "sine", 0.05);
}

function activateStar() {
  starActive = true;
  starTimer = getStarDuration();
  showToast(`Star! 2x clears for ${Math.ceil(starTimer / 60)}s`, 90);
  playTone(660, 0.12, "triangle", 0.05);
}

function activateFever() {
  feverActive = true;
  feverTimer = getFeverDuration();
  feverTriggers++;
  if (settings.shake) shakeAmount = Math.max(shakeAmount, 4);
  flashAlpha = Math.max(flashAlpha, 0.18);
  showToast("FEVER MODE! 3x clears + 2x coins", 140);
  spawnParticles(GAME_WIDTH / 2, 160, 50, "#fbbf24", {
    speed: 7,
    life: 55,
    size: 6,
  });
  playFeverSound();
  hapticFever();
}

function jump() {
  if (state !== "playing") return;
  if (player.grounded) {
    jumpsThisRun++;
    player.vy = getJumpForce();
    player.grounded = false;
    player.ducking = false;
    player.squash = 0.75;
    airFrames = 0;
    apexFrame = -1;
    spawnParticles(
      player.x + player.width / 2,
      player.y + player.height,
      8,
      getPlayerColor(),
      { speed: 2.5, life: 20, size: 3, spread: Math.PI }
    );
    playJumpSound();
    hapticJump();
  } else if (extraJumps > 0) {
    extraJumps--;
    player.vy = getJumpForce() * 0.92;
    player.squash = 0.8;
    spawnParticles(player.x + player.width / 2, player.y + player.height / 2, 10, "#a78bfa", {
      speed: 3,
      life: 22,
      size: 4,
    });
    playPowerUpSound("doublejump");
    hapticPowerUp("doublejump");
    addFloatingText(player.x, player.y - 10, "DOUBLE!", "#a78bfa");
  }
}

function duck() {
  if (state !== "playing" || !player.grounded) return;
  player.ducking = true;
  player.duckTimer = 50;
  player.squash = 0.45;
  playPowerUpSound("duck");
  hapticPowerUp("duck");
}

function spawnObstacle() {
  const rand = runRandom;
  if (bossPending) {
    bossPending = false;
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: GROUND_Y - 75,
      width: 52,
      height: 75,
      color: "#ef4444",
      passed: false,
      wobble: 0,
      flying: false,
      type: "boss",
    });
    showToast("👹 BOSS INCOMING!", 100);
    return;
  }

  const diff = getDifficulty();
  const roll = rand();

  if (roll < 0.06 + diff * 0.04) {
    const h1 = 24 + rand() * 16;
    const h2 = 24 + rand() * 16;
    const gap = 52;
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: GROUND_Y - h1 - gap - h2,
      width: 30,
      height: h1,
      color: getObstaclePalette()[0],
      passed: false,
      wobble: 0,
      flying: false,
      type: "double",
      part: "top",
    });
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: GROUND_Y - h2,
      width: 30,
      height: h2,
      color: getObstaclePalette()[1],
      passed: false,
      wobble: 0,
      flying: false,
      type: "double",
      part: "bottom",
    });
    return;
  }

  if (roll < 0.14 + diff * 0.06) {
    const gapH = 44;
    const wallW = 32;
    const topH = 55 + rand() * 25;
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: GROUND_Y - topH - gapH,
      width: wallW,
      height: topH,
      color: "#94a3b8",
      passed: false,
      wobble: 0,
      flying: false,
      type: "gap",
    });
    return;
  }

  if (roll < 0.2 + diff * 0.05) {
    const baseY = GROUND_Y - 55 - rand() * 35;
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: baseY,
      width: 48,
      height: 18,
      color: getObstaclePalette()[2],
      passed: false,
      wobble: rand() * Math.PI * 2,
      flying: false,
      type: "moving",
      moveAmp: 18 + rand() * 20,
      moveSpeed: 0.04 + rand() * 0.03,
      baseY,
    });
    return;
  }

  if (roll < 0.24 + diff * 0.03) {
    obstacles.push({
      x: GAME_WIDTH + 20,
      y: GROUND_Y - 60,
      width: 36,
      height: 60,
      color: "#22d3ee",
      passed: false,
      wobble: 0,
      flying: false,
      type: "teleporter",
      portalPhase: 0,
    });
    return;
  }

  const isFlying = rand() < 0.15 + diff * 0.1;
  const height = isFlying ? 22 + rand() * 16 : 28 + rand() * 22;
  const palette = getObstaclePalette();
  const color = palette[Math.floor(rand() * palette.length)];

  obstacles.push({
    x: GAME_WIDTH + 20,
    y: isFlying ? GROUND_Y - 90 - rand() * 40 : GROUND_Y - height,
    width: 26 + rand() * 14,
    height,
    color,
    passed: false,
    wobble: rand() * Math.PI * 2,
    flying: isFlying,
    type: "normal",
  });
}

function maybeSpawnCollectible(dt) {
  collectibleTimer += dt;
  if (collectibleTimer < COLLECTIBLE_SPAWN_INTERVAL) return;
  const luck = getUpgradePowerupLuck(shopState);
  const coinBoost = getUpgradeCoinSpawnBonus(shopState);
  if (Math.random() > COLLECTIBLE_SPAWN_CHANCE + luck * 0.5 + coinBoost) return;

  collectibleTimer = 0;
  const roll = runRandom();
  const boost = luck * 0.25;
  let type = "coin";
  if (!shieldActive && !miniShieldActive && roll < 0.06 + boost) type = "shield";
  else if (!magnetActive && roll < 0.1 + boost) type = "magnet";
  else if (!slowMoActive && roll < 0.13 + boost) type = "slowmo";
  else if (!starActive && roll < 0.16 + boost) type = "star";
  else if (extraJumps <= 0 && roll < 0.19 + boost) type = "doublejump";
  else if (ghostCharges <= 0 && roll < 0.22 + boost) type = "ghost";
  else if (coinDoublerTimer <= 0 && roll < 0.25 + boost) type = "coindoubler";
  else if (!miniShieldActive && roll < 0.28 + boost) type = "minishield";

  collectibles.push({
    x: GAME_WIDTH + 20,
    y: GROUND_Y - 70 - Math.random() * 120,
    radius: 14,
    type,
    spin: 0,
    bob: Math.random() * Math.PI * 2,
  });
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function playerHitbox() {
  const h = player.ducking ? Math.round(player.height * 0.55) : player.height;
  const y = player.ducking ? player.y + player.height - h : player.y;
  return {
    x: player.x + HITBOX_INSET,
    y: y + HITBOX_INSET,
    width: player.width - HITBOX_INSET * 2,
    height: h - HITBOX_INSET,
  };
}

function circleRectOverlap(cx, cy, radius, rect) {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.height));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < radius * radius;
}

function checkMilestones() {
  for (const milestone of MILESTONES) {
    if (score >= milestone.score && !reachedMilestones.has(milestone.score)) {
      reachedMilestones.add(milestone.score);
      showToast(milestone.text, 150);
      spawnParticles(GAME_WIDTH / 2, 120, 20, "#fbbf24", {
        speed: 4,
        life: 40,
        size: 5,
      });
      playTone(600 + milestone.score, 0.12, "triangle", 0.05);
    }
  }
}

function handleCollision(obstacle) {
  if (obstacle.type === "gap" && player.ducking) return false;
  if (obstacle.type === "double" && player.ducking && obstacle.part === "top") return false;
  if (ghostCharges > 0) {
    ghostCharges--;
    obstacle.neutralized = true;
    spawnParticles(player.x + player.width / 2, player.y + player.height / 2, 18, "#c4b5fd", {
      speed: 4,
      life: 28,
      size: 4,
    });
    showToast("Ghost phase!", 80);
    playPowerUpSound("ghost");
    hapticPowerUp("ghost");
    return false;
  }
  if (miniShieldActive && obstacle.height < 34) {
    obstacle.neutralized = true;
    miniShieldActive = false;
    miniShieldTimer = 0;
    showToast("Mini-shield blocked!", 80);
    playPowerUpSound("minishield");
    hapticPowerUp("minishield");
    return false;
  }
  if (shieldActive) {
    obstacle.neutralized = true;
    shieldSavesThisRun++;
    deactivateShield("hit");
    playShieldBreakSound();
    spawnParticles(
      player.x + player.width / 2,
      player.y + player.height / 2,
      20,
      "#60a5fa",
      { speed: 4, life: 30, size: 4 }
    );
    showToast("Shield saved you!", 90);
    vibrate(20);
    return false;
  }
  endGame();
  return true;
}

function collectItem(item) {
  item.collected = true;
  if (item.type === "coin") {
    const value = getCoinPickupValue();
    coinsCollected++;
    coinPoints += value;
    recalcScore();
    addFloatingText(item.x, item.y, value > 5 ? `+${value}` : "+5", "#fbbf24");
    spawnParticles(item.x, item.y, 12, "#fbbf24", {
      speed: 3,
      life: 25,
      size: 4,
    });
    playCoinSound();
    hapticCoin();
  } else if (item.type === "shield") {
    shieldsCollectedThisRun++;
    hadShieldThisRun = true;
    activateShield();
    addFloatingText(item.x, item.y, "SHIELD!", "#60a5fa");
    spawnParticles(item.x, item.y, 15, "#60a5fa", {
      speed: 3,
      life: 30,
      size: 4,
    });
    playShieldSound();
  } else if (item.type === "magnet") {
    magnetsCollectedThisRun++;
    hadMagnetThisRun = true;
    activateMagnet();
    addFloatingText(item.x, item.y, "MAGNET!", "#c084fc");
    spawnParticles(item.x, item.y, 15, "#c084fc", {
      speed: 3,
      life: 30,
      size: 4,
    });
    playMagnetSound();
  } else if (item.type === "slowmo") {
    activateSlowMo();
    addFloatingText(item.x, item.y, "SLOW-MO!", "#38bdf8");
    spawnParticles(item.x, item.y, 12, "#38bdf8", { speed: 3, life: 25, size: 4 });
  } else if (item.type === "star") {
    activateStar();
    addFloatingText(item.x, item.y, "STAR!", "#fde047");
    spawnParticles(item.x, item.y, 15, "#fde047", { speed: 3, life: 30, size: 4 });
  } else if (item.type === "doublejump") {
    extraJumps++;
    addFloatingText(item.x, item.y, "DOUBLE JUMP!", "#a78bfa");
    spawnParticles(item.x, item.y, 12, "#a78bfa", { speed: 3, life: 25, size: 4 });
    playPowerUpSound("doublejump");
    hapticPowerUp("doublejump");
  } else if (item.type === "ghost") {
    ghostCharges++;
    addFloatingText(item.x, item.y, "GHOST!", "#c4b5fd");
    spawnParticles(item.x, item.y, 14, "#c4b5fd", { speed: 3, life: 28, size: 4 });
    playPowerUpSound("ghost");
    hapticPowerUp("ghost");
  } else if (item.type === "coindoubler") {
    coinDoublerTimer = COIN_DOUBLER_DURATION;
    addFloatingText(item.x, item.y, "2x COINS!", "#fbbf24");
    spawnParticles(item.x, item.y, 14, "#fbbf24", { speed: 3, life: 28, size: 4 });
    playPowerUpSound("coindoubler");
    hapticPowerUp("coindoubler");
    showToast("Coin doubler active!", 90);
  } else if (item.type === "minishield") {
    miniShieldActive = true;
    miniShieldTimer = MINI_SHIELD_DURATION;
    addFloatingText(item.x, item.y, "MINI!", "#93c5fd");
    spawnParticles(item.x, item.y, 12, "#93c5fd", { speed: 3, life: 25, size: 4 });
    playPowerUpSound("minishield");
    hapticPowerUp("minishield");
    showToast("Mini-shield — blocks small hits", 90);
  }
}

function update(dt = 1) {
  const gdt = dt * getSlowMoScale();
  simTime += gdt;
  renderFrame++;
  recalcScore();
  maxSpeedPctThisRun = Math.max(
    maxSpeedPctThisRun,
    Math.round(getDifficulty() * 100)
  );
  spawnTimer += gdt;
  groundOffset = (groundOffset + getObstacleSpeed() * gdt) % 40;

  if (shieldActive) {
    shieldTimer -= dt;
    if (shieldTimer <= 0) deactivateShield("expired");
  }

  if (magnetActive) {
    magnetTimer -= dt;
    if (magnetTimer <= 0) magnetActive = false;
  }

  if (feverActive) {
    feverTimer -= dt;
    feverParticleAcc += dt;
    if (feverParticleAcc >= 8) {
      feverParticleAcc = 0;
      spawnParticles(
        player.x + player.width / 2,
        player.y + player.height / 2,
        2,
        feverTimer < 120 ? "#f87171" : "#fbbf24",
        { speed: 2, life: 18, size: 3 }
      );
    }
    if (feverTimer <= 0) {
      feverActive = false;
      showToast("Fever ended", 70);
    }
  }

  if (slowMoActive) {
    slowMoTimer -= dt;
    if (slowMoTimer <= 0) slowMoActive = false;
  }

  if (starActive) {
    starTimer -= dt;
    if (starTimer <= 0) starActive = false;
  }

  if (miniShieldActive) {
    miniShieldTimer -= dt;
    if (miniShieldTimer <= 0) miniShieldActive = false;
  }

  if (coinDoublerTimer > 0) {
    coinDoublerTimer -= gdt;
  }

  if (spawnTimer >= getSpawnInterval()) {
    spawnObstacle();
    spawnTimer = 0;
  }

  maybeSpawnCollectible(gdt);

  const wasGrounded = player.grounded;
  const prevVy = player.vy;
  player.vy += getGravity() * gdt;
  player.y += player.vy * gdt;
  player.squash += (1 - player.squash) * 0.2 * gdt;

  if (player.duckTimer > 0) {
    player.duckTimer -= gdt;
    if (player.duckTimer <= 0) player.ducking = false;
  }

  if (!player.grounded) {
    airFrames += gdt;
    if (prevVy < 0 && player.vy >= 0) {
      apexFrame = simTime;
    }
  }

  if (player.y + player.height >= GROUND_Y) {
    const justLanded = !wasGrounded;
    player.y = GROUND_Y - player.height;
    player.vy = 0;
    player.grounded = true;
    if (justLanded) {
      player.squash = 1.2;
      playLandSound();
      if (apexFrame > 0 && simTime - apexFrame <= 4) {
        perfectLandings++;
        nearMissPoints += Math.round(2 * getUpgradeNearMissMultiplier(shopState));
        recalcScore();
        addFloatingText(player.x + 20, player.y - 8, "PERFECT +2", "#a78bfa");
        spawnParticles(player.x + 20, player.y, 6, "#a78bfa", {
          speed: 2,
          life: 18,
          size: 3,
        });
        playTone(520, 0.08, "triangle", 0.05);
      }
      apexFrame = -1;
      airFrames = 0;
    }
  }

  if (!player.grounded) {
    trail.push({
      x: player.x + player.width / 2,
      y: player.y + player.height / 2,
      life: 12,
    });
  }
  trail = trail
    .map((t) => ({ ...t, life: t.life - gdt }))
    .filter((t) => t.life > 0);
  const trailStyle = getTrailStyle();
  trail = trail.slice(-trailStyle.length);

  for (const star of stars) {
    star.x -= star.speed * (1 + getDifficulty() * 0.5) * gdt;
    star.twinkle += 0.05 * gdt;
    if (star.x < -5) {
      star.x = GAME_WIDTH + 5;
      star.y = Math.random() * (GROUND_Y - 40);
    }
  }

  if (getDifficulty() > 0.4) {
    for (const line of speedLines) {
      line.x -= line.speed * getDifficulty() * gdt;
      if (line.x < -line.length) {
        line.x = GAME_WIDTH + line.length;
        line.y = Math.random() * GROUND_Y;
      }
    }
  }

  for (const obstacle of obstacles) {
    obstacle.x -= getObstacleSpeed() * gdt;
    obstacle.wobble += 0.08 * gdt;
    if (obstacle.type === "moving") {
      obstacle.y = obstacle.baseY + Math.sin(obstacle.wobble * obstacle.moveSpeed * 20) * obstacle.moveAmp;
    }
    if (obstacle.type === "teleporter") {
      obstacle.portalPhase = (obstacle.portalPhase || 0) + 0.1 * gdt;
    }

    if (!obstacle.passed && obstacle.x + obstacle.width < player.x) {
      obstacle.passed = true;
      cleared++;
      streak++;
      maxStreak = Math.max(maxStreak, streak);
      if (streak >= nextFeverStreak) {
        activateFever();
        nextFeverStreak += getUpgradeFeverThreshold(shopState);
      }
      const pts = getClearValue();
      clearPoints += pts;

      if (obstacle.type === "boss") {
        bossesDefeated++;
        clearPoints += 5;
        addFloatingText(obstacle.x, obstacle.y, "BOSS +5", "#ef4444");
        spawnParticles(obstacle.x, obstacle.y, 20, "#ef4444", {
          speed: 5,
          life: 35,
          size: 5,
        });
        playTone(200, 0.15, "sawtooth", 0.06, 80);
        hapticBoss();
      }

      if (cleared > 0 && cleared % 25 === 0) bossPending = true;

      const playerBottom = player.y + player.height;
      const obstacleTop = obstacle.y;
      const gap = obstacleTop - playerBottom;
      if (!player.grounded && gap >= 0 && gap <= 14) {
        nearMisses++;
        nearMissPoints += Math.round(3 * getUpgradeNearMissMultiplier(shopState));
        addFloatingText(player.x + 20, player.y - 10, "CLOSE! +3", "#fbbf24");
        spawnParticles(player.x + 20, player.y, 8, "#fbbf24", {
          speed: 2,
          life: 20,
          size: 3,
        });
        playTone(700, 0.08, "triangle", 0.05);
        hapticNearMiss();
      }

      recalcScore();
      const bonus = streak >= getUpgradeStreakThreshold(shopState) ? " x2" : "";
      addFloatingText(
        obstacle.x + obstacle.width / 2,
        obstacle.y,
        feverActive ? `+${pts} FEVER` : `+${pts}${bonus}`,
        feverActive || streak >= getUpgradeStreakThreshold(shopState) ? "#fbbf24" : "#4ade80"
      );
      spawnParticles(
        obstacle.x + obstacle.width,
        obstacle.y + obstacle.height / 2,
        6,
        obstacle.color,
        { speed: 2, life: 18, size: 3 }
      );
      playPassSound();
      if (streak % 5 === 0) vibrate(12);
    }

    if (!obstacle.neutralized && obstacle.type === "teleporter" && !obstacle.used) {
      if (rectsOverlap(playerHitbox(), obstacle)) {
        obstacle.used = true;
        obstacle.neutralized = true;
        cleared++;
        streak++;
        clearPoints += 2;
        recalcScore();
        showToast("Warp tunnel! +2", 80);
        playTone(660, 0.1, "sine", 0.05);
        continue;
      }
    }

    if (!obstacle.neutralized && rectsOverlap(playerHitbox(), obstacle)) {
      if (handleCollision(obstacle)) return;
    }
  }

  obstacles = obstacles.filter((o) => o.x + o.width > -20);

  const hitbox = playerHitbox();
  const magnetCx = player.x + player.width / 2;
  const magnetCy = player.y + player.height / 2;

  for (const item of collectibles) {
    if (magnetActive && item.type === "coin" && !item.collected) {
      const dy = item.y - magnetCy;
      const dx = item.x - magnetCx;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < getMagnetRange()) {
        item.x -= (dx / dist) * 4 * getUpgradeMagnetPullMultiplier(shopState) * gdt;
        item.y -= (dy / dist) * 4 * getUpgradeMagnetPullMultiplier(shopState) * gdt;
      }
    } else {
      item.x -= getObstacleSpeed() * 0.9 * gdt;
    }
    item.spin += 0.08 * gdt;
    item.bob += 0.1 * gdt;

    const itemY = item.y + Math.sin(item.bob) * 4;
    if (circleRectOverlap(item.x, itemY, item.radius, hitbox)) {
      collectItem(item);
    }
  }

  collectibles = collectibles.filter(
    (c) => !c.collected && c.x + c.radius > -20
  );

  particles = particles
    .map((p) => ({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      vy: p.vy + 0.08 * dt,
      life: p.life - dt,
    }))
    .filter((p) => p.life > 0);

  floatingTexts = floatingTexts
    .map((t) => ({ ...t, y: t.y + t.vy * dt, life: t.life - dt }))
    .filter((t) => t.life > 0);

  shakeAmount *= Math.pow(0.85, dt);
  flashAlpha *= Math.pow(0.9, dt);

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) toastEl.classList.remove("visible");
  }

  checkMilestones();
  achievementCheckAcc += dt;
  if (achievementCheckAcc >= 15) {
    achievementCheckAcc = 0;
    checkAchievements();
  }
}

function drawBackground() {
  const diff = getDifficulty();
  const biome = getBiomeForScore(score);
  currentBiomeIndex = getBiomeIndex(score);
  const topColor = feverActive ? "#3b0764" : biome.topColor;
  const midColor = feverActive ? "#7c2d12" : biome.midColor;

  const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  gradient.addColorStop(0, topColor);
  gradient.addColorStop(0.5, midColor);
  gradient.addColorStop(1, biome.bottomColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  if (feverActive && PERF.heavyFx) {
    const pulse = 0.08 + Math.sin(renderFrame * 0.12) * 0.04;
    const feverGlow = ctx.createRadialGradient(
      GAME_WIDTH / 2,
      GAME_HEIGHT / 3,
      20,
      GAME_WIDTH / 2,
      GAME_HEIGHT / 3,
      GAME_HEIGHT * 0.75
    );
    feverGlow.addColorStop(0, `rgba(251, 191, 36, ${pulse})`);
    feverGlow.addColorStop(0.55, `rgba(244, 114, 182, ${pulse * 0.7})`);
    feverGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = feverGlow;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }

  if (diff > 0.5 && PERF.heavyFx) {
    const vignette = ctx.createRadialGradient(
      GAME_WIDTH / 2,
      GAME_HEIGHT / 2,
      GAME_HEIGHT * 0.3,
      GAME_WIDTH / 2,
      GAME_HEIGHT / 2,
      GAME_HEIGHT * 0.8
    );
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, `rgba(0,0,0,${0.15 + diff * 0.2})`);
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }

  for (const star of stars) {
    const alpha = 0.3 + Math.sin(star.twinkle) * 0.25;
    const biome = getBiomeForScore(score);
    ctx.fillStyle = `${biome.starColor}${alpha})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  }

  if (diff > 0.4) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 + diff * 0.08})`;
    ctx.lineWidth = 1;
    for (const line of speedLines) {
      ctx.beginPath();
      ctx.moveTo(line.x, line.y);
      ctx.lineTo(line.x + line.length, line.y);
      ctx.stroke();
    }
  }

  ctx.fillStyle = getBiomeForScore(score).ground;
  ctx.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);

  ctx.strokeStyle = `${getPlayerColor()}26`;
  ctx.lineWidth = 2;
  for (let x = -groundOffset; x < GAME_WIDTH + 40; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y + 20);
    ctx.lineTo(x + 20, GROUND_Y + 20);
    ctx.stroke();
  }

  const groundGlow = ctx.createLinearGradient(0, GROUND_Y - 8, 0, GROUND_Y + 8);
  groundGlow.addColorStop(0, "rgba(74, 222, 128, 0)");
  groundGlow.addColorStop(0.5, `${getPlayerColor()}cc`);
  groundGlow.addColorStop(1, "rgba(74, 222, 128, 0)");
  ctx.fillStyle = groundGlow;
  ctx.fillRect(0, GROUND_Y - 4, GAME_WIDTH, 12);
}

function drawTrail() {
  const style = getTrailStyle();
  for (const t of trail) {
    const alpha = t.life / 12;
    ctx.globalAlpha = alpha * style.alpha;
    ctx.fillStyle = style.color;
    ctx.beginPath();
    ctx.arc(t.x, t.y, 6 * alpha, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawShieldRing(cx, cy, w, h) {
  const pct = shieldTimer / shieldMaxTimer;
  const urgent = shieldTimer < 180;
  const pulse = 1 + Math.sin(renderFrame * (urgent ? 0.25 : 0.12)) * (urgent ? 0.12 : 0.06);
  const radius = w * 0.85 * pulse;

  ctx.strokeStyle = urgent
    ? `rgba(248, 113, 113, ${0.5 + Math.sin(renderFrame * 0.3) * 0.3})`
    : "rgba(96, 165, 250, 0.5)";
  ctx.lineWidth = urgent ? 3 : 2;
  ctx.beginPath();
  ctx.arc(cx, cy - h / 2, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = urgent ? "#f87171" : "#60a5fa";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(
    cx,
    cy - h / 2,
    radius + 4,
    -Math.PI / 2,
    -Math.PI / 2 + Math.PI * 2 * pct
  );
  ctx.stroke();
  ctx.lineCap = "butt";
}

function drawPlayer() {
  const cx = player.x + player.width / 2;
  const cy = player.y + player.height;
  const w = player.width * (2 - player.squash);
  const h = player.height * player.squash;
  const drawX = cx - w / 2;
  const drawY = cy - h;
  const color = getPlayerColor();

  if (shieldActive) drawShieldRing(cx, cy, w, h);

  if (magnetActive) {
    const magnetVisual = (50 + Math.sin(renderFrame * 0.1) * 5) * (getMagnetRange() / MAGNET_RANGE);
    ctx.strokeStyle = `rgba(192, 132, 252, ${0.3 + Math.sin(renderFrame * 0.15) * 0.2})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy - h / 2, magnetVisual, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const aura = getEquippedItem(shopState, "aura");
  if (aura) {
    const pulse = 1 + Math.sin(renderFrame * 0.14) * 0.08;
    ctx.strokeStyle = aura.color;
    ctx.globalAlpha = 0.35 + Math.sin(renderFrame * 0.1) * 0.15;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - h / 2, (w * 0.95 + 8) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  applyCanvasShadow(player.grounded ? 8 : 16, getPlayerGlow());
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(drawX, drawY, w, h, 8);
  ctx.fill();
  clearCanvasShadow();

  ctx.fillStyle = "#1a1a2e";
  ctx.fillRect(drawX + w - 14, drawY + 10, 6, 6);
}

function drawObstacles() {
  for (const obstacle of obstacles) {
    const wobbleY = Math.sin(obstacle.wobble) * 2;
    ctx.globalAlpha = obstacle.neutralized ? 0.3 : 1;
    applyCanvasShadow(10, obstacle.color);
    ctx.fillStyle = obstacle.color;
    ctx.beginPath();
    ctx.roundRect(
      obstacle.x,
      obstacle.y + wobbleY,
      obstacle.width,
      obstacle.height,
      obstacle.flying ? 10 : 6
    );
    ctx.fill();
    clearCanvasShadow();

    if (obstacle.flying) {
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.fillRect(obstacle.x + 6, obstacle.y + wobbleY + 8, obstacle.width - 12, 4);
    }

    if (obstacle.type === "boss") {
      ctx.fillStyle = "#fff";
      ctx.fillRect(obstacle.x + 12, obstacle.y + wobbleY + 18, 8, 8);
      ctx.fillRect(obstacle.x + 32, obstacle.y + wobbleY + 18, 8, 8);
    }

    if (obstacle.type === "gap") {
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.fillRect(obstacle.x, GROUND_Y - 44, obstacle.width, 44);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "600 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("DUCK", obstacle.x + obstacle.width / 2, GROUND_Y - 18);
    }

    if (obstacle.type === "moving") {
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(obstacle.x + 2, obstacle.y + wobbleY + 2, obstacle.width - 4, obstacle.height - 4);
    }

    if (obstacle.type === "teleporter") {
      const pulse = 0.5 + Math.sin(obstacle.portalPhase || 0) * 0.3;
      ctx.strokeStyle = `rgba(34, 211, 238, ${pulse})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(
        obstacle.x + obstacle.width / 2,
        obstacle.y + obstacle.height / 2 + wobbleY,
        obstacle.width / 2,
        obstacle.height / 2,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function drawCollectibles() {
  for (const item of collectibles) {
    const y = item.y + Math.sin(item.bob) * 4;
    if (item.type === "coin") {
      applyCanvasShadow(12, "#fbbf24");
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius * 0.55, 0, Math.PI * 2);
      ctx.fill();
      clearCanvasShadow();
    } else if (item.type === "shield") {
      ctx.strokeStyle = "rgba(96, 165, 250, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(96, 165, 250, 0.4)";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === "magnet") {
      applyCanvasShadow(12, "#c084fc");
      ctx.fillStyle = "#c084fc";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1a2e";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("M", item.x, y + 1);
      clearCanvasShadow();
    } else if (item.type === "slowmo") {
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1a2e";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("⏱", item.x, y + 1);
    } else if (item.type === "star") {
      applyCanvasShadow(14, "#fde047");
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1a2e";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("★", item.x, y + 1);
      clearCanvasShadow();
    } else if (item.type === "doublejump") {
      ctx.fillStyle = "#a78bfa";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("2↑", item.x, y + 1);
    } else if (item.type === "ghost") {
      ctx.fillStyle = "rgba(196,181,253,0.85)";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1a2e";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("👻", item.x, y + 1);
    } else if (item.type === "coindoubler") {
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1a1a2e";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("2x", item.x, y + 1);
    } else if (item.type === "minishield") {
      ctx.strokeStyle = "#93c5fd";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius + 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(147,197,253,0.5)";
      ctx.beginPath();
      ctx.arc(item.x, y, item.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawParticles() {
  for (const p of particles) {
    const alpha = p.life / p.maxLife;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawFloatingTexts() {
  ctx.textAlign = "center";
  ctx.font = "bold 16px -apple-system, sans-serif";
  for (const t of floatingTexts) {
    const alpha = t.life / 45;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, t.x, t.y);
  }
  ctx.globalAlpha = 1;
}

function drawHUD() {
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.font = "bold 48px -apple-system, sans-serif";
  ctx.fillText(String(score), GAME_WIDTH / 2, 58);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 28px -apple-system, sans-serif";
  ctx.fillText(String(score), GAME_WIDTH / 2, 56);

  if (streak >= 3) {
    ctx.fillStyle = feverActive ? "#ffffff" : streak >= getUpgradeStreakThreshold(shopState) ? "#fbbf24" : "#a0a0b8";
    ctx.font = "600 14px -apple-system, sans-serif";
    const label =
      feverActive ? `${streak} streak · FEVER 3x` : streak >= getUpgradeStreakThreshold(shopState) ? `${streak} streak · 2x` : `${streak} streak`;
    ctx.fillText(label, GAME_WIDTH / 2, 80);
  }

  if (streak >= 1) {
    const meterW = 120;
    const meterX = (GAME_WIDTH - meterW) / 2;
    const meterY = 92;
    const feverTh = getUpgradeFeverThreshold(shopState);
    const streakTh = getUpgradeStreakThreshold(shopState);
    const fillW = Math.min(streak / feverTh, 1) * meterW;
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fillRect(meterX, meterY, meterW, 6);
    ctx.fillStyle = feverActive ? "#fbbf24" : "#4ade80";
    ctx.fillRect(meterX, meterY, fillW, 6);
    const streakMark = Math.min(streakTh / feverTh, 1) * meterW;
    ctx.fillStyle = "rgba(251,191,36,0.85)";
    ctx.fillRect(meterX + streakMark - 1, meterY - 2, 2, 10);
  }

  ctx.textAlign = "left";
  let hudY = 24;
  ctx.fillStyle = "rgba(160,160,184,0.7)";
  ctx.font = "11px -apple-system, sans-serif";
  ctx.fillText(`${getMode().icon} ${getMode().label}`, 16, hudY);
  hudY += 18;

  if (coinsCollected > 0) {
    ctx.fillStyle = "#fbbf24";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`🪙 ${coinsCollected}`, 16, hudY);
    hudY += 18;
  }

  if (shieldActive) {
    const secs = Math.ceil(shieldTimer / 60);
    ctx.fillStyle = shieldTimer < 180 ? "#f87171" : "#60a5fa";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`🛡️ ${secs}s`, 16, hudY);
    hudY += 18;
  }

  if (magnetActive) {
    const secs = Math.ceil(magnetTimer / 60);
    ctx.fillStyle = "#c084fc";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`🧲 ${secs}s`, 16, hudY);
    hudY += 18;
  }

  if (feverActive) {
    const secs = Math.ceil(feverTimer / 60);
    ctx.fillStyle = feverTimer < 120 ? "#f87171" : "#fbbf24";
    ctx.font = "700 13px -apple-system, sans-serif";
    ctx.fillText(`🔥 FEVER ${secs}s`, 16, hudY);
    hudY += 18;
  }

  if (slowMoActive) {
    const secs = Math.ceil(slowMoTimer / 60);
    const maxSecs = Math.ceil(getSlowMoDuration() / 60);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`⏱ ${secs}s`, 16, hudY);
    const ringX = GAME_WIDTH - 28;
    const ringY = 28;
    const pct = slowMoTimer / getSlowMoDuration();
    ctx.strokeStyle = "rgba(56,189,248,0.25)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ringX, ringY, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(ringX, ringY, 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
    ctx.stroke();
    hudY += 18;
  }

  if (extraJumps > 0 || ghostCharges > 0 || coinDoublerTimer > 0 || miniShieldActive) {
    const chips = [];
    if (extraJumps > 0) chips.push(`2↑${extraJumps}`);
    if (ghostCharges > 0) chips.push(`👻${ghostCharges}`);
    if (coinDoublerTimer > 0) chips.push(`2x🪙`);
    if (miniShieldActive) chips.push("mini🛡");
    ctx.fillStyle = "#c4b5fd";
    ctx.font = "600 11px -apple-system, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(chips.join(" "), GAME_WIDTH - 16, GAME_HEIGHT - 16);
    ctx.textAlign = "left";
  }

  const biome = getBiomeForScore(score);
  ctx.fillStyle = "rgba(160,160,184,0.55)";
  ctx.font = "10px -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(biome.label, GAME_WIDTH / 2, 108);
  ctx.textAlign = "left";

  if (weeklyRunActive) {
    ctx.fillStyle = "#fbbf24";
    ctx.font = "600 11px -apple-system, sans-serif";
    ctx.fillText("📆 Weekly Run", 16, GAME_HEIGHT - 12);
  }

  if (miniShieldActive) {
    ctx.fillStyle = "#93c5fd";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`🛡️ mini ${Math.ceil(miniShieldTimer / 60)}s`, 16, hudY);
    hudY += 18;
  }

  if (coinDoublerTimer > 0) {
    ctx.fillStyle = "#f59e0b";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`2x🪙 ${Math.ceil(coinDoublerTimer / 60)}s`, 16, hudY);
    hudY += 18;
  }

  if (starActive) {
    ctx.fillStyle = "#fde047";
    ctx.font = "600 13px -apple-system, sans-serif";
    ctx.fillText(`★ 2x ${Math.ceil(starTimer / 60)}s`, 16, hudY);
    hudY += 18;
  }

  const speedPct = Math.round(getDifficulty() * 100);
  if (speedPct > 5) {
    ctx.fillStyle = "rgba(160, 160, 184, 0.6)";
    ctx.font = "12px -apple-system, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`speed ${speedPct}%`, GAME_WIDTH - 16, 24);
    ctx.textAlign = "center";
  }
}

function drawFlash() {
  if (flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(248, 113, 113, ${flashAlpha})`;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }
}

function draw() {
  const shakeMul = settings.shake && !settings.reducedMotion ? 1 : 0;
  const shakeX = shakeAmount ? (Math.random() - 0.5) * shakeAmount * 2 * shakeMul : 0;
  const shakeY = shakeAmount ? (Math.random() - 0.5) * shakeAmount * 2 * shakeMul : 0;

  ctx.save();
  ctx.translate(shakeX, shakeY);

  drawBackground();
  drawCollectibles();
  drawTrail();
  drawObstacles();
  drawPlayer();
  drawParticles();
  drawFloatingTexts();
  drawHUD();
  drawFlash();

  ctx.restore();

  if (state === "playing") {
    updateBackgroundMusic(audioCtx, soundEnabled, currentBiomeIndex, getDifficulty());
  }
}

function beginCountdown() {
  state = "countdown";
  countdownValue = 3;
  countdownEl.textContent = "3";
  countdownEl.classList.remove("hidden");
  countdownTimer = 0;
}

function updateCountdown(dt = 1) {
  countdownTimer += dt;
  if (countdownTimer >= 45) {
    countdownTimer = 0;
    countdownValue--;
    if (countdownValue > 0) {
      countdownEl.textContent = String(countdownValue);
      playTone(400 + countdownValue * 100, 0.08, "square", 0.04);
    } else if (countdownValue === 0) {
      countdownEl.textContent = "GO!";
      playTone(600, 0.12, "triangle", 0.06);
    } else {
      countdownEl.classList.add("hidden");
      state = "playing";
    }
  }
}

function startGame() {
  initAudio();
  shopState = loadShopState();
  resetGame();
  if (weeklyRunActive) {
    runRng = createSeededRng(loadWeeklyChallenge().seed);
  } else {
    runRng = Math.random;
  }
  overlay.classList.add("hidden");
  tutorialScreen.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  pauseScreen.classList.add("hidden");
  newRecordEl.classList.add("hidden");
  walletEarnedEl.classList.add("hidden");
  pauseBtn.classList.remove("hidden");
  beginCountdown();
  lastLoopTime = 0;
  cancelAnimationFrame(animationId);
  animationId = requestAnimationFrame(function countdownLoop(now) {
    const dt = lastLoopTime
      ? Math.min((now - lastLoopTime) / TARGET_FRAME_MS, 2.5)
      : 1;
    lastLoopTime = now;

    if (state === "countdown") {
      draw();
      updateCountdown(dt);
    } else if (state === "playing") {
      update(dt);
      draw();
    } else if (state === "paused") {
      draw();
    }
    if (state !== "gameover" && state !== "menu") {
      animationId = requestAnimationFrame(countdownLoop);
    }
  });
}

function pauseGame() {
  if (state !== "playing") return;
  pausedThisRun = true;
  state = "paused";
  pauseScreen.classList.remove("hidden");
}

function resumeGame() {
  if (state !== "paused") return;
  state = "playing";
  pauseScreen.classList.add("hidden");
}

function endGame() {
  state = "gameover";
  pauseBtn.classList.add("hidden");
  streak = 0;

  if (settings.shake && !settings.reducedMotion) shakeAmount = 14;
  flashAlpha = 0.45;
  spawnParticles(
    player.x + player.width / 2,
    player.y + player.height / 2,
    25,
    "#f87171",
    { speed: 5, life: 35, size: 5 }
  );
  playDeathSound();
  vibrate([30, 40, 60]);

  saveTopScore(score);

  const unlocksBefore = unlockedAchievements.size;
  updateLifetimeOnDeath();
  isNewRecord = score > bestScore;
  if (isNewRecord) {
    bestScore = score;
    saveBestScore(bestScore);
    playNewRecordSound();
    spawnParticles(GAME_WIDTH / 2, GAME_HEIGHT / 2, 40, "#fbbf24", {
      speed: 6,
      life: 50,
      size: 6,
    });
    buildSkinPicker();
  }
  checkAchievements(true);
  const newUnlocks = unlockedAchievements.size - unlocksBefore;

  const run = {
    score,
    coinsCollected,
    maxStreak,
    cleared,
    nearMisses,
    perfectLandings,
    feverTriggers,
    bossesDefeated,
    survivalSeconds: Math.floor(simTime / 60),
  };
  const weeklyBefore = loadWeeklyBest().best;
  saveWeeklyBest(score);
  const dailyResult = updateDailyAfterRun(run, dailyState);
  dailyState = dailyResult.dailyState;
  const displayScore = score + dailyResult.bonus;

  shopState = creditWallet(shopState, coinsCollected + (dailyResult.coinBonus || 0));
  updateWalletDisplay();
  const totalWalletGain = coinsCollected + (dailyResult.coinBonus || 0);
  walletEarnedEl.classList.toggle("hidden", totalWalletGain <= 0);
  walletEarnedAmtEl.textContent = totalWalletGain;

  if (weeklyRunActive) {
    const wc = loadWeeklyChallenge();
    wc.attempts++;
    if (score > wc.best) wc.best = score;
    saveWeeklyChallenge(wc);
    saveWeeklyBoardScore(score);
    weeklyRunActive = false;
    runRng = Math.random;
  }
  stopMusic();
  finalScoreEl.textContent = displayScore;
  bestScoreEl.textContent = bestScore;
  statClearedEl.textContent = cleared;
  statCoinsEl.textContent = coinsCollected;
  statStreakEl.textContent = maxStreak;
  statNearMissEl.textContent = nearMisses;
  statBossesEl.textContent = bossesDefeated;
  statFeverEl.textContent = feverTriggers;
  newRecordEl.classList.toggle("hidden", !isNewRecord);
  dailyBonusEl.classList.toggle("hidden", dailyResult.bonus <= 0);
  dailyBonusAmtEl.textContent = dailyResult.bonus;
  weeklyRecordEl.classList.toggle("hidden", score <= weeklyBefore);
  shareBtn.classList.remove("hidden");

  toastEl.classList.remove("visible");
  toastTimer = 0;

  if (newUnlocks > 0) {
    achievementPopup.textContent =
      newUnlocks === 1
        ? `🏆 Unlocked: ${pendingAchievement || "Achievement"}`
        : `🏆 Unlocked ${newUnlocks} achievements!`;
    achievementPopup.classList.remove("hidden");
  } else {
    achievementPopup.classList.add("hidden");
  }

  gameOverScreen.classList.remove("hidden");
  draw();
}

function showMenu() {
  state = "menu";
  weeklyRunActive = false;
  runRng = Math.random;
  stopMusic();
  cancelAnimationFrame(animationId);
  resetGame();
  drawBackground();
  drawPlayer();
  overlay.classList.remove("hidden");
  gameOverScreen.classList.add("hidden");
  achievementsScreen.classList.add("hidden");
  statsScreen.classList.add("hidden");
  settingsScreen.classList.add("hidden");
  shopScreen.classList.add("hidden");
  pauseScreen.classList.add("hidden");
  pauseBtn.classList.add("hidden");
  renderMenuMeta();
  renderLeaderboard();
  renderAchievements();
  buildSkinPicker();
}

function buildSkinPicker() {
  skinPicker.innerHTML = "";
  for (const skin of SKINS) {
    const unlocked = isSkinUnlocked(skin);
    const btn = document.createElement("button");
    btn.className =
      "skin-btn" +
      (skin.id === selectedSkin ? " active" : "") +
      (unlocked ? "" : " locked");
    btn.style.background = unlocked ? skin.color : "#333";
    btn.setAttribute("aria-label", `${skin.id} skin`);
    btn.title = unlocked ? skin.id : `Unlock at ${skin.unlockAt} pts`;
    btn.textContent = unlocked ? "" : "🔒";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!unlocked) {
        showToast(`Unlock at ${skin.unlockAt} points`, 90);
        return;
      }
      selectedSkin = skin.id;
      saveSkin(skin.id);
      shopState.equipped.skin = null;
      saveShopState(shopState);
      buildSkinPicker();
    });
    skinPicker.appendChild(btn);
  }
}

function maybeShowTutorial() {
  if (!localStorage.getItem("tapDodgeTutorialSeen")) {
    tutorialScreen.classList.remove("hidden");
    overlay.classList.add("hidden");
  }
}

async function shareScore() {
  const displayScore = finalScoreEl.textContent || String(score);
  const title = getEquippedItem(shopState, "title");
  const titleText = title ? title.name : "Tap Dodge Runner";
  const c = shareCanvas.getContext("2d");
  c.fillStyle = "#0f0f1a";
  c.fillRect(0, 0, 600, 400);
  c.fillStyle = "#4ade80";
  c.font = "bold 42px sans-serif";
  c.fillText("Tap Dodge", 40, 70);
  c.fillStyle = "#fff";
  c.font = "bold 72px sans-serif";
  c.fillText(displayScore, 40, 170);
  c.fillStyle = "#fbbf24";
  c.font = "24px sans-serif";
  c.fillText(titleText, 40, 220);
  c.fillStyle = "#a0a0b8";
  c.font = "20px sans-serif";
  c.fillText(`${loadInitials()} · Best ${bestScore}`, 40, 260);

  const blob = await new Promise((res) => shareCanvas.toBlob(res, "image/png"));
  const text = `I scored ${displayScore} in Tap Dodge! 🎮 Can you beat me?`;
  const file = blob ? new File([blob], "tap-dodge-score.png", { type: "image/png" }) : null;
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Tap Dodge",
        text,
        files: file ? [file] : undefined,
      });
      return;
    } catch {
      /* fall through */
    }
  }
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    showToast("Score copied to clipboard!", 100);
  }
}

bestScore = loadBestScore();
bestScoreEl.textContent = bestScore;
lifetime = loadLifetimeStats();
shopState = migrateWalletFromLifetime(loadShopState(), lifetime.totalCoins);
updateWalletDisplay();
initStars();
initSpeedLines();
resizeCanvas();
showMenu();
maybeShowTutorial();
if (settings.notifications) scheduleDailyReminder();

window.addEventListener("resize", resizeCanvas);

tutorialBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  localStorage.setItem("tapDodgeTutorialSeen", "1");
  tutorialScreen.classList.add("hidden");
  overlay.classList.remove("hidden");
});

achievementsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showAchievements(false);
});

achievementsBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hideAchievements();
});

completedToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  completedSectionOpen = !completedSectionOpen;
  renderAchievements();
});

gameoverShopBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showShop(true);
});

gameoverAchievementsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showAchievements(true);
});

statsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showStats();
});

shopBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showShop();
});

settingsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showSettings();
});

statsBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hideStats();
});

settingsBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hideSettings();
});

shopBackBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  hideShop();
});

shopLoadMoreBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  shopListOffset += 24;
  renderShop();
});

settingShake.addEventListener("change", () => {
  settings.shake = settingShake.checked;
  saveSettings(settings);
});

settingParticles.addEventListener("change", () => {
  settings.particles = settingParticles.checked;
  saveSettings(settings);
});

settingColorblind.addEventListener("change", () => {
  settings.colorblind = settingColorblind.checked;
  saveSettings(settings);
});

settingReducedMotion.addEventListener("change", () => {
  settings.reducedMotion = settingReducedMotion.checked;
  saveSettings(settings);
});

settingNotifications.addEventListener("change", () => {
  settings.notifications = settingNotifications.checked;
  saveSettings(settings);
  if (settings.notifications) scheduleDailyReminder();
});

settingInitials.addEventListener("change", () => {
  saveInitials(settingInitials.value);
});

tutorialReplayBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsScreen.classList.add("hidden");
  tutorialScreen.classList.remove("hidden");
});

weeklyRunBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  weeklyRunActive = true;
  startGame();
});

prestigeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const result = performPrestige(shopState);
  if (!result.ok) {
    showToast("Need more upgrade levels first", 100);
    return;
  }
  shopState = result.shopState;
  showToast(`Prestige ${result.prestige.level}! +${result.prestige.level}% coins forever`, 140);
  renderMenuMeta();
  updateWalletDisplay();
});

installBtn.addEventListener("click", async (e) => {
  e.stopPropagation();
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBanner.classList.add("hidden");
});

installDismiss.addEventListener("click", (e) => {
  e.stopPropagation();
  installBanner.classList.add("hidden");
  localStorage.setItem("tapDodgeInstallDismissed", "1");
});

startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  weeklyRunActive = false;
  startGame();
});

restartBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  startGame();
});

homeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  showMenu();
});

resumeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  resumeGame();
});

shareBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  shareScore();
});

pauseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (state === "playing") pauseGame();
});

muteBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  soundEnabled = !soundEnabled;
  muteBtn.textContent = soundEnabled ? "🔊" : "🔇";
  muteBtn.classList.toggle("muted", !soundEnabled);
  if (!soundEnabled) stopMusic();
});

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (!localStorage.getItem("tapDodgeInstallDismissed")) {
    installBanner.classList.remove("hidden");
  }
});

canvas.addEventListener("pointerdown", (e) => {
  pointerStartY = e.clientY;
  e.preventDefault();
  initAudio();
  if (state === "menu") {
    startGame();
  } else if (state === "gameover") {
    startGame();
  } else if (state === "paused") {
    resumeGame();
  } else if (state === "playing") {
    jump();
  }
});

canvas.addEventListener("pointerup", (e) => {
  if (state === "playing" && e.clientY - pointerStartY > 35) {
    duck();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    initAudio();
    if (state === "menu" || state === "gameover") {
      startGame();
    } else if (state === "paused") {
      resumeGame();
    } else if (state === "playing") {
      jump();
    }
  }
  if (e.code === "ArrowDown") {
    e.preventDefault();
    if (state === "playing") duck();
  }
  if (e.code === "KeyP" || e.code === "Escape") {
    if (state === "playing") pauseGame();
    else if (state === "paused") resumeGame();
  }
});
