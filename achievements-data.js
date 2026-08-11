// Procedurally generates achievement chains. Each chain stacks — only the
// next uncompleted tier is shown in "Up Next"; finished tiers move to Completed.

const ACHIEVEMENT_ICONS = {
  score: "🎯",
  streak: "🔥",
  coins: "🪙",
  cleared: "✅",
  survival: "⏱️",
  skill: "⚡",
  lifetime: "📊",
  powerup: "🛡️",
  chaos: "🌀",
};

function tier(category, chain, chainLabel, id, icon, title, desc, check) {
  return { id, chain, chainLabel, icon, title, desc, category, check };
}

function buildAchievements() {
  const list = [];

  const scoreTiers = [
    [10, "Warm Up"], [15, "Getting Started"], [20, "Rising Star"], [25, "Quarter Century"],
    [30, "Thirty Club"], [35, "Momentum"], [40, "Forty Force"], [45, "Midfielder"],
    [50, "Half Century"], [60, "Sixty Seconds"], [70, "Lucky Seventy"], [80, "Eighty Eight"],
    [90, "Ninety Nine"], [100, "Centurion"], [125, "One Twenty Five"], [150, "Sesquicentennial"],
    [175, "One Seventy Five"], [200, "Double Century"], [250, "Quarter Millennium"],
    [300, "Triple Century"], [350, "Three Fifty"], [400, "Four Hundred Hero"],
    [500, "Five Hundred"], [750, "Seven Fifty"], [1000, "Millennium"],
  ];
  for (const [n, name] of scoreTiers) {
    const target = n;
    list.push(tier("score", "score_run", "Score Run", `score_${n}`, ACHIEVEMENT_ICONS.score, name,
      `Score ${n} in a single run`, (c) => c.score >= target));
  }

  for (const n of [25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000]) {
    list.push(tier("score", "score_best", "Personal Best", `best_${n}`, "🏆", `Personal Best ${n}`,
      `Reach a best score of ${n}`, (c) => c.bestScore >= n));
  }

  for (let n = 3; n <= 50; n++) {
    const label = n >= 40 ? "Godlike" : n >= 25 ? "Unstoppable" : n >= 15 ? "On Fire" : n >= 10 ? "Heating Up" : "Combo";
    list.push(tier("streak", "streak_run", "Streak", `streak_${n}`, ACHIEVEMENT_ICONS.streak, `${label} x${n}`,
      `Hit a ${n} obstacle streak`, (c) => c.maxStreak >= n));
  }

  for (const n of [10, 15, 20, 25, 30, 40, 50]) {
    list.push(tier("streak", "streak_best", "Career Streak", `best_streak_${n}`, "🔥", `Career Streak ${n}`,
      `Achieve a ${n} streak across any run`, (c) => c.lifetime.bestStreakEver >= n));
  }

  for (const n of [1, 2, 3, 5, 7, 10, 12, 15, 20, 25, 30, 40, 50]) {
    list.push(tier("coins", "coins_run", "Coin Rush", `coins_run_${n}`, ACHIEVEMENT_ICONS.coins, `Coin Rush ${n}`,
      `Collect ${n} coins in one run`, (c) => c.coinsCollected >= n));
  }

  for (const n of [5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000]) {
    list.push(tier("coins", "coins_total", "Coin Hoarder", `coins_total_${n}`, "💰", `Hoarder ${n}`,
      `Collect ${n} coins total`, (c) => c.lifetime.totalCoins >= n));
  }

  for (const n of [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300]) {
    list.push(tier("cleared", "cleared_run", "Dodger", `cleared_run_${n}`, ACHIEVEMENT_ICONS.cleared, `Dodger ${n}`,
      `Clear ${n} obstacles in one run`, (c) => c.cleared >= n));
  }

  for (const n of [25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000]) {
    list.push(tier("cleared", "cleared_total", "Clear Master", `cleared_total_${n}`, "♾️", `Clear Master ${n}`,
      `Clear ${n} obstacles total`, (c) => c.lifetime.totalCleared >= n));
  }

  for (const n of [1, 2, 3, 5, 7, 10, 12, 15, 20, 25, 30]) {
    list.push(tier("skill", "near_miss", "Daredevil", `near_${n}`, ACHIEVEMENT_ICONS.skill, `Daredevil ${n}`,
      `${n} close call${n > 1 ? "s" : ""} in one run`, (c) => c.nearMisses >= n));
  }

  for (const n of [1, 2, 3, 5, 7, 10, 15, 20, 25, 30]) {
    list.push(tier("skill", "perfect", "Soft Landing", `perfect_${n}`, "✨", `Soft Landing ${n}`,
      `${n} perfect landing${n > 1 ? "s" : ""} in one run`, (c) => c.perfectLandings >= n));
  }

  for (const n of [10, 15, 20, 30, 45, 60, 90, 120, 150, 180, 240, 300, 420, 600]) {
    const mins = n >= 60 ? ` (${Math.floor(n / 60)}m)` : "";
    list.push(tier("survival", "survival", "Survivor", `survive_${n}`, ACHIEVEMENT_ICONS.survival, `Survivor ${n}s`,
      `Survive ${n} seconds${mins}`, (c) => c.survivalSeconds >= n));
  }

  for (const n of [10, 25, 50, 75, 90, 100]) {
    list.push(tier("survival", "speed", "Speed Demon", `speed_${n}`, "💨", `Speed Demon ${n}%`,
      `Reach ${n}% max speed in a run`, (c) => c.maxSpeedPct >= n));
  }

  for (const n of [5, 10, 25, 50, 75, 100, 150, 200, 300, 500]) {
    list.push(tier("skill", "jumps_run", "Jumper", `jumps_${n}`, "🦘", `Jumper ${n}`,
      `Jump ${n} times in one run`, (c) => c.jumpsThisRun >= n));
  }

  for (const n of [50, 100, 500, 1000, 5000, 10000, 50000]) {
    list.push(tier("lifetime", "jumps_total", "Career Jumper", `jumps_total_${n}`, "🦘", `Career Jumper ${n}`,
      `Jump ${n} times total`, (c) => c.lifetime.totalJumps >= n));
  }

  for (const n of [1, 2, 3, 5, 10, 15, 20, 25, 50, 75, 100, 150, 200, 300, 500, 750, 1000]) {
    list.push(tier("lifetime", "games", "Veteran", `games_${n}`, "🎮", n === 1 ? "First Steps" : `Veteran ${n}`,
      `Play ${n} game${n > 1 ? "s" : ""}`, (c) => c.lifetime.gamesPlayed >= n));
  }

  for (const n of [1, 3, 5, 10, 25, 50, 100, 250, 500]) {
    const title = n === 1 ? "Iron Defense" : `Shield Collector ${n}`;
    const desc = n === 1 ? "Activate your first shield" : `Collect ${n} shields total`;
    list.push(tier("powerup", "shields", "Shield Collector", n === 1 ? "shield_first" : `shields_${n}`, "🛡️", title, desc,
      (c) => c.lifetime.totalShields >= n));
  }

  for (const n of [1, 3, 5, 10, 25, 50]) {
    list.push(tier("powerup", "shield_saves", "Shield Saves", `shield_save_${n}`, "💙", `Saved ${n} Times`,
      `Shield saves you ${n} time${n > 1 ? "s" : ""} total`, (c) => c.lifetime.totalShieldSaves >= n));
  }

  for (const n of [1, 3, 5, 10, 25, 50, 100, 250]) {
    const title = n === 1 ? "Magnetic" : `Magnet Fan ${n}`;
    const desc = n === 1 ? "Grab your first magnet" : `Collect ${n} magnets total`;
    list.push(tier("powerup", "magnets", "Magnet Fan", n === 1 ? "magnet_first" : `magnets_${n}`, "🧲", title, desc,
      (c) => c.lifetime.totalMagnets >= n));
  }

  for (const n of [5, 15, 30, 60, 120, 300, 600, 1000]) {
    list.push(tier("lifetime", "playtime", "Play Time", `playtime_${n}`, "⌛", `${n} Min Player`,
      `Play for ${n} total minutes`, (c) => c.lifetime.totalMinutes >= n));
  }

  for (const n of [5, 10, 25, 50, 100, 250, 500, 1000, 5000]) {
    list.push(tier("lifetime", "deaths", "Death Toll", `deaths_${n}`, "💀", `Death ${n}`,
      `Die ${n} times total`, (c) => c.lifetime.totalDeaths >= n));
  }

  const chaos = [
    ["chaos_zero", "🫠", "Oops", "Die with a score of 0", (c) => c.diedAtZero],
    ["chaos_shield_waste", "😬", "Wasted Shield", "Die while shield is active", (c) => c.diedWithShield],
    ["chaos_no_coins", "🙅", "Purist", "Finish a run with 0 coins", (c) => c.coinsCollected === 0 && c.gameEnded],
    ["chaos_coin_greedy", "🤑", "Greedy", "Collect 10+ coins then die", (c) => c.coinsCollected >= 10 && c.gameEnded],
    ["chaos_streak_break", "😭", "So Close", "Reach streak 9+ then die", (c) => c.maxStreak >= 9 && c.gameEnded],
    ["chaos_speed_death", "🏎️", "Too Fast To Live", "Die at 100% speed", (c) => c.diedAtMaxSpeed],
    ["chaos_jump_spam", "🐸", "Button Masher", "Jump 50+ times in one run", (c) => c.jumpsThisRun >= 50],
    ["chaos_perfect_run", "🩰", "Ballerina", "5 perfect landings in one run", (c) => c.perfectLandings >= 5],
    ["chaos_near_5", "😰", "Living Dangerously", "5 close calls in one run", (c) => c.nearMisses >= 5],
    ["chaos_marathon", "🏃", "Marathon", "Survive 5 minutes in one run", (c) => c.survivalSeconds >= 300],
    ["chaos_grinder", "⚙️", "Grinder", "Play 100 games", (c) => c.lifetime.gamesPlayed >= 100],
    ["chaos_coin_1000", "🐉", "Dragon Hoard", "1000 total coins", (c) => c.lifetime.totalCoins >= 1000],
    ["chaos_night_owl", "🦉", "Night Owl", "Play 50 games", (c) => c.lifetime.gamesPlayed >= 50],
    ["chaos_pacifist", "☮️", "Pacifist Run", "0 clears but survive 20s", (c) => c.cleared === 0 && c.survivalSeconds >= 20],
    ["chaos_all_powerups", "🌈", "Full Loadout", "Get shield and magnet same run", (c) => c.hadShieldAndMagnet],
    ["chaos_score_69", "😏", "Nice.", "Score exactly 69", (c) => c.score === 69],
    ["chaos_score_420", "🌿", "Blaze It", "Score exactly 420", (c) => c.score === 420],
    ["chaos_score_777", "🎰", "Jackpot", "Score exactly 777", (c) => c.score === 777],
    ["chaos_one_life", "💥", "One Hit Wonder", "Die on first obstacle", (c) => c.diedOnFirstObstacle],
    ["chaos_comeback", "🔄", "Comeback Kid", "Beat your best score", (c) => c.beatBestScore],
    ["chaos_skin_gold", "🥇", "Golden Boy", "Unlock the gold skin", (c) => c.bestScore >= 100],
    ["chaos_skin_all", "🎨", "Fashionista", "Unlock all skins", (c) => c.allSkinsUnlocked],
    ["chaos_zen", "🧘", "Zen Master", "Pause then resume and score 30+", (c) => c.pausedAndScored30],
    ["chaos_fever", "🔥", "Fever Pitch", "Trigger Fever Mode in a run", (c) => c.feverTriggers >= 1],
    ["chaos_fever_3", "🌋", "Fever Dream", "Trigger Fever 3 times in one run", (c) => c.feverTriggers >= 3],
    ["chaos_boss", "👹", "Boss Slayer", "Defeat a boss obstacle", (c) => c.bossesDefeated >= 1],
    ["chaos_boss_3", "💀", "Boss Hunter", "Defeat 3 bosses in one run", (c) => c.bossesDefeated >= 3],
    ["chaos_survive_90", "⏳", "Iron Will", "Survive 90 seconds in one run", (c) => c.survivalSeconds >= 90],
    ["chaos_lucky_13", "🍀", "Lucky 13", "Score exactly 13", (c) => c.score === 13],
    ["chaos_unlucky", "🪦", "Unlucky", "Score exactly 4", (c) => c.score === 4],
  ];
  for (const [id, icon, title, desc, check] of chaos) {
    list.push(tier("chaos", id, "Secrets", id, icon, title, desc, check));
  }

  for (const n of [10, 50, 100, 200]) {
    const titles = { 10: "Trophy Hunter", 50: "Achievement Addict", 100: "Completionist", 200: "Obsessed" };
    list.push(tier("chaos", "achieve_meta", "Trophy Hunter", `chaos_achieve_${n}`, "🏅", titles[n],
      `Unlock ${n} achievements`, (c) => c.unlockedCount >= n));
  }
  list.push(tier("chaos", "achieve_meta", "Trophy Hunter", "chaos_achieve_half", "📜", "Halfway There",
    "Unlock half of all achievements", (c) => c.unlockedCount >= Math.floor(c.totalAchievements / 2)));

  return list;
}

function buildChains(achievements) {
  const map = new Map();
  for (const a of achievements) {
    if (!map.has(a.chain)) {
      map.set(a.chain, {
        id: a.chain,
        label: a.chainLabel,
        category: a.category,
        tiers: [],
      });
    }
    map.get(a.chain).tiers.push(a);
  }
  return [...map.values()];
}

const ACHIEVEMENTS = buildAchievements();
const ACHIEVEMENT_CHAINS = buildChains(ACHIEVEMENTS);
const ACHIEVEMENT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "score", label: "Score" },
  { id: "streak", label: "Streak" },
  { id: "coins", label: "Coins" },
  { id: "cleared", label: "Cleared" },
  { id: "skill", label: "Skill" },
  { id: "survival", label: "Survival" },
  { id: "powerup", label: "Power-ups" },
  { id: "lifetime", label: "Lifetime" },
  { id: "chaos", label: "Chaos" },
];
