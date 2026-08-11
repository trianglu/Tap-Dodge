// Procedural infinite shop — items are generated on demand from index + category.

const SHOP_CATEGORIES = [
  { id: "trail", label: "Trails", icon: "✨" },
  { id: "skin", label: "Skins", icon: "🎨" },
  { id: "title", label: "Titles", icon: "📛" },
  { id: "aura", label: "Auras", icon: "💫" },
  { id: "charm", label: "Charms", icon: "🔮" },
  { id: "relic", label: "Relics", icon: "🗿" },
];

const SHOP_ADJECTIVES = [
  "Neon", "Shadow", "Cosmic", "Phantom", "Solar", "Lunar", "Astral", "Crimson",
  "Azure", "Verdant", "Golden", "Obsidian", "Crystal", "Ethereal", "Rogue", "Turbo",
  "Hyper", "Ultra", "Primal", "Mythic", "Silent", "Blazing", "Frozen", "Electric",
  "Radiant", "Void", "Stellar", "Nova", "Quantum", "Spectral", "Wild", "Ancient",
];

const SHOP_NOUNS = [
  "Dash", "Spark", "Echo", "Pulse", "Drift", "Surge", "Flux", "Wisp",
  "Comet", "Bolt", "Shade", "Gleam", "Rush", "Wave", "Fang", "Crown",
  "Sigil", "Relic", "Charm", "Bloom", "Shard", "Veil", "Core", "Glyph",
  "Trail", "Mark", "Aura", "Prism", "Rune", "Halo", "Ember", "Tide",
];

const SHOP_SUFFIXES = [
  "", " Mk.II", " Prime", " EX", " Ultra", " ∞", " Pro", " Deluxe", " OG", " Neo",
];

const SHOP_RARITIES = [
  { id: "common", label: "Common", mul: 1, color: "#a0a0b8" },
  { id: "uncommon", label: "Uncommon", mul: 1.4, color: "#4ade80" },
  { id: "rare", label: "Rare", mul: 2.2, color: "#60a5fa" },
  { id: "epic", label: "Epic", mul: 3.5, color: "#c084fc" },
  { id: "legendary", label: "Legendary", mul: 5.5, color: "#fbbf24" },
  { id: "mythic", label: "Mythic", mul: 9, color: "#f472b6" },
];

const SHOP_CATALOG_SIZE = 999999;

function shopHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pickFrom(list, seed) {
  return list[seed % list.length];
}

function tierRoman(n) {
  if (n <= 10) {
    const romans = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
    return romans[n];
  }
  return String(n);
}

function hslColor(seed) {
  const hue = seed % 360;
  const sat = 55 + (seed % 30);
  const light = 48 + (seed % 18);
  return `hsl(${hue}, ${sat}%, ${light}%)`;
}

function getRarity(tier) {
  if (tier >= 500) return SHOP_RARITIES[5];
  if (tier >= 200) return SHOP_RARITIES[4];
  if (tier >= 80) return SHOP_RARITIES[3];
  if (tier >= 30) return SHOP_RARITIES[2];
  if (tier >= 10) return SHOP_RARITIES[1];
  return SHOP_RARITIES[0];
}

function getItemPrice(category, tier, rarity) {
  const base = { trail: 35, skin: 80, title: 25, aura: 55, charm: 70, relic: 120 }[category] || 50;
  return Math.floor(base * Math.pow(tier, 1.28) * rarity.mul);
}

function generateShopItem(categoryId, tier, globalIndex) {
  const seed = shopHash(`${categoryId}-${tier}-${globalIndex}`);
  const adj = pickFrom(SHOP_ADJECTIVES, seed);
  const noun = pickFrom(SHOP_NOUNS, seed >> 3);
  const suffix = pickFrom(SHOP_SUFFIXES, seed >> 5);
  const rarity = getRarity(tier);
  const id = `${categoryId}_${globalIndex}`;
  const color = hslColor(seed ^ tier * 17);

  const names = {
    trail: `${adj} ${noun} Trail ${tierRoman(tier % 100 || 1)}`,
    skin: `${adj} ${noun} Skin`,
    title: `The ${adj} ${noun}`,
    aura: `${adj} ${noun} Aura`,
    charm: `${adj} ${noun} Charm`,
    relic: `${adj} ${noun} Relic ${tierRoman(tier % 50 || 1)}`,
  };

  const descs = {
    trail: `Leaves a ${rarity.label.toLowerCase()} ${adj.toLowerCase()} wake while airborne`,
    skin: `Exclusive runner tint — ${rarity.label.toLowerCase()} grade pigment`,
    title: `Flex this ${rarity.label.toLowerCase()} title on menus and game over`,
    aura: `Pulsing ${adj.toLowerCase()} ring around your runner`,
    charm: `+${(tier % 5) + 1}% coin value from pickups (stacks visually)`,
    relic: `Ancient ${noun.toLowerCase()} — unlocks deeper catalog tiers`,
  };

  return {
    id,
    category: categoryId,
    tier,
    globalIndex,
    name: (names[categoryId] || `${adj} ${noun}`) + suffix,
    desc: descs[categoryId] || "A mysterious upgrade",
    price: getItemPrice(categoryId, tier, rarity),
    rarity: rarity.id,
    rarityLabel: rarity.label,
    rarityColor: rarity.color,
    color,
    icon: SHOP_CATEGORIES.find((c) => c.id === categoryId)?.icon || "🛍️",
    trailLength: 12 + Math.min(tier, 40),
    trailAlpha: 0.25 + Math.min(tier, 50) * 0.01,
    charmBonus: ((tier % 5) + 1) / 100,
  };
}

function itemAtGlobalIndex(globalIndex) {
  const cat = SHOP_CATEGORIES[globalIndex % SHOP_CATEGORIES.length];
  const tier = Math.floor(globalIndex / SHOP_CATEGORIES.length) + 1;
  return generateShopItem(cat.id, tier, globalIndex);
}

// Featured spans a range of price bands so there's always something affordable
// alongside aspirational high-tier items. Bands map to global-index ceilings.
function getFeaturedShopIndices(dateKey) {
  const bands = [18, 18, 42, 42, 90, 90, 240, 240, 900, 3000];
  const indices = [];
  for (let i = 0; i < bands.length; i++) {
    indices.push(shopHash(`${dateKey}-featured-${i}`) % bands[i]);
  }
  return [...new Set(indices)].sort((a, b) => a - b);
}

// Daily deals stay in cheap tiers so early players can always buy something.
function getDailyDealIndices(dateKey) {
  const indices = [];
  for (let i = 0; i < 6; i++) {
    indices.push(shopHash(`${dateKey}-deal-${i}`) % 30);
  }
  return [...new Set(indices)];
}

function defaultShopState() {
  return {
    wallet: 0,
    owned: [],
    equipped: { trail: null, skin: null, title: null, aura: null, charm: null, relic: null },
    upgrades: defaultUpgrades(),
    totalSpent: 0,
    itemsBought: 0,
    migrated: false,
  };
}

function loadShopState() {
  try {
    const raw = JSON.parse(localStorage.getItem("tapDodgeShop") || "{}");
    return {
      ...defaultShopState(),
      ...raw,
      owned: Array.isArray(raw.owned) ? raw.owned : [],
      equipped: { ...defaultShopState().equipped, ...(raw.equipped || {}) },
      upgrades: { ...defaultUpgrades(), ...(raw.upgrades || {}) },
    };
  } catch {
    return defaultShopState();
  }
}

function saveShopState(state) {
  localStorage.setItem("tapDodgeShop", JSON.stringify(state));
}

function migrateWalletFromLifetime(shopState, lifetimeTotalCoins) {
  if (shopState.migrated || shopState.wallet > 0) return shopState;
  if (lifetimeTotalCoins > 0) {
    shopState.wallet = lifetimeTotalCoins;
    shopState.migrated = true;
    saveShopState(shopState);
  }
  return shopState;
}

function creditWallet(shopState, amount) {
  if (amount <= 0) return shopState;
  shopState.wallet += amount;
  saveShopState(shopState);
  return shopState;
}

function ownsItem(shopState, itemId) {
  return shopState.owned.includes(itemId);
}

function canAfford(shopState, price) {
  return shopState.wallet >= price;
}

function purchaseItem(shopState, item) {
  if (ownsItem(shopState, item.id)) {
    return { ok: false, reason: "owned", shopState };
  }
  if (!canAfford(shopState, item.price)) {
    return { ok: false, reason: "funds", shopState };
  }
  shopState.wallet -= item.price;
  shopState.owned.push(item.id);
  shopState.totalSpent += item.price;
  shopState.itemsBought++;
  shopState.equipped[item.category] = item.id;
  saveShopState(shopState);
  return { ok: true, shopState };
}

function equipItem(shopState, item) {
  if (!ownsItem(shopState, item.id)) {
    return { ok: false, shopState };
  }
  shopState.equipped[item.category] = item.id;
  saveShopState(shopState);
  return { ok: true, shopState };
}

function getEquippedItem(shopState, category) {
  const id = shopState.equipped[category];
  if (!id) return null;
  const match = id.match(/^(\w+)_(\d+)$/);
  if (!match) return null;
  const globalIndex = Number(match[2]);
  return itemAtGlobalIndex(globalIndex);
}

function getOwnedItemsForCategory(shopState, categoryId) {
  return shopState.owned
    .filter((id) => id.startsWith(`${categoryId}_`))
    .map((id) => itemAtGlobalIndex(Number(id.split("_")[1])))
    .sort((a, b) => a.tier - b.tier);
}

function getCharmCoinMultiplier(shopState) {
  const charm = getEquippedItem(shopState, "charm");
  if (!charm) return 1;
  const ownedCharms = shopState.owned.filter((id) => id.startsWith("charm_")).length;
  return 1 + charm.charmBonus + ownedCharms * 0.005;
}

function getCatalogLabel() {
  return `${SHOP_CATALOG_SIZE.toLocaleString()}+ items`;
}

function getDealPrice(item, dateKey) {
  const discount = 0.72 + (shopHash(`${dateKey}-${item.id}-deal`) % 18) / 100;
  return Math.max(5, Math.floor(item.price * discount));
}

// Permanent gameplay upgrades — leveled, bought with wallet coins.
const SHOP_UPGRADES = [
  {
    id: "magnet_duration",
    icon: "🧲",
    name: "Magnet Coil",
    desc: "Magnet power-ups pull coins longer",
    effect: "duration",
    target: "magnet",
    perLevel: 0.05,
    maxLevel: 15,
    basePrice: 70,
    priceGrowth: 1.55,
    color: "#c084fc",
    baseSeconds: 5,
    section: "powerups",
  },
  {
    id: "shield_duration",
    icon: "🛡️",
    name: "Shield Plating",
    desc: "Shield power-ups absorb hits longer",
    effect: "duration",
    target: "shield",
    perLevel: 0.04,
    maxLevel: 15,
    basePrice: 90,
    priceGrowth: 1.58,
    color: "#60a5fa",
    baseSeconds: 12,
    section: "powerups",
  },
  {
    id: "slowmo_duration",
    icon: "🐌",
    name: "Time Dilator",
    desc: "Slow-mo power-ups last longer",
    effect: "duration",
    target: "slowmo",
    perLevel: 0.045,
    maxLevel: 12,
    basePrice: 65,
    priceGrowth: 1.52,
    color: "#38bdf8",
    baseSeconds: 4,
    section: "powerups",
  },
  {
    id: "star_duration",
    icon: "⭐",
    name: "Star Core",
    desc: "Star power-ups boost clear points longer",
    effect: "duration",
    target: "star",
    perLevel: 0.05,
    maxLevel: 12,
    basePrice: 80,
    priceGrowth: 1.55,
    color: "#fde047",
    baseSeconds: 5,
    section: "powerups",
  },
  {
    id: "magnet_pull",
    icon: "🌀",
    name: "Gravity Lens",
    desc: "Magnet reaches coins from farther away",
    effect: "magnet_range",
    perLevel: 0.05,
    maxLevel: 12,
    basePrice: 85,
    priceGrowth: 1.58,
    color: "#a78bfa",
    baseRange: 160,
    section: "economy",
  },
  {
    id: "coin_bonus",
    icon: "🪙",
    name: "Coin Siphon",
    desc: "Each coin pickup is worth more",
    effect: "coin_mult",
    perLevel: 0.025,
    maxLevel: 20,
    basePrice: 60,
    priceGrowth: 1.48,
    color: "#fbbf24",
    baseValue: 5,
    section: "economy",
  },
  {
    id: "powerup_luck",
    icon: "🍀",
    name: "Lucky Drops",
    desc: "Power-ups spawn more often",
    effect: "powerup_luck",
    perLevel: 0.02,
    maxLevel: 12,
    basePrice: 100,
    priceGrowth: 1.55,
    color: "#4ade80",
    section: "powerups",
  },
  {
    id: "fever_duration",
    icon: "🔥",
    name: "Fever Furnace",
    desc: "Fever mode lasts longer",
    effect: "duration",
    target: "fever",
    perLevel: 0.045,
    maxLevel: 12,
    basePrice: 110,
    priceGrowth: 1.58,
    color: "#fb923c",
    baseSeconds: 6,
    section: "powerups",
  },
  {
    id: "coin_flood",
    icon: "💰",
    name: "Coin Flood",
    desc: "Coins spawn more frequently",
    effect: "coin_spawn",
    perLevel: 0.02,
    maxLevel: 15,
    basePrice: 55,
    priceGrowth: 1.45,
    color: "#fcd34d",
    section: "economy",
  },
  {
    id: "magnet_turbo",
    icon: "⚡",
    name: "Magnet Turbo",
    desc: "Magnet pulls coins faster",
    effect: "magnet_strength",
    perLevel: 0.05,
    maxLevel: 12,
    basePrice: 75,
    priceGrowth: 1.55,
    color: "#e879f9",
    basePull: 4,
    section: "economy",
  },
  {
    id: "jump_boost",
    icon: "🦘",
    name: "Spring Legs",
    desc: "Jump higher on every tap",
    effect: "jump_mult",
    perLevel: 0.025,
    maxLevel: 12,
    basePrice: 50,
    priceGrowth: 1.48,
    color: "#34d399",
    section: "movement",
  },
  {
    id: "deep_slow",
    icon: "🧊",
    name: "Deep Slow",
    desc: "Slow-mo slows obstacles more",
    effect: "slowmo_strength",
    perLevel: 0.014,
    maxLevel: 10,
    basePrice: 70,
    priceGrowth: 1.55,
    color: "#7dd3fc",
    baseSlow: 42,
    section: "movement",
  },
  {
    id: "clear_bonus",
    icon: "🎯",
    name: "Clear Bonus",
    desc: "Earn more points per obstacle cleared",
    effect: "clear_mult",
    perLevel: 0.025,
    maxLevel: 20,
    basePrice: 65,
    priceGrowth: 1.48,
    color: "#f472b6",
    section: "scoring",
  },
  {
    id: "survival_pay",
    icon: "⏳",
    name: "Survival Pay",
    desc: "Passive score from staying alive",
    effect: "time_score",
    perLevel: 0.035,
    maxLevel: 15,
    basePrice: 60,
    priceGrowth: 1.5,
    color: "#a3e635",
    section: "scoring",
  },
  {
    id: "streak_starter",
    icon: "🔥",
    name: "Streak Spark",
    desc: "Hit 2x clear bonus with fewer streaks",
    effect: "streak_threshold",
    perLevel: 1,
    maxLevel: 3,
    basePrice: 95,
    priceGrowth: 2.1,
    color: "#fbbf24",
    baseStreak: 5,
    minStreak: 2,
    section: "scoring",
  },
  {
    id: "fever_fuel",
    icon: "🌋",
    name: "Fever Fuel",
    desc: "Trigger fever mode sooner",
    effect: "fever_threshold",
    perLevel: 1,
    maxLevel: 5,
    basePrice: 105,
    priceGrowth: 2.0,
    color: "#f97316",
    baseStreak: 10,
    minStreak: 5,
    section: "scoring",
  },
  {
    id: "near_miss_boost",
    icon: "💨",
    name: "Close Shave",
    desc: "Bonus points for near misses",
    effect: "near_miss_mult",
    perLevel: 0.08,
    maxLevel: 12,
    basePrice: 80,
    priceGrowth: 1.52,
    color: "#c4b5fd",
    section: "scoring",
  },
];

const SHOP_UPGRADE_SECTIONS = [
  { id: "powerups", label: "Power-Up Upgrades" },
  { id: "economy", label: "Coins & Magnet" },
  { id: "movement", label: "Movement" },
  { id: "scoring", label: "Scoring & Streaks" },
];

function defaultUpgrades() {
  return Object.fromEntries(SHOP_UPGRADES.map((u) => [u.id, 0]));
}

function getUpgradeDef(upgradeId) {
  return SHOP_UPGRADES.find((u) => u.id === upgradeId) || null;
}

function getUpgradeLevel(shopState, upgradeId) {
  return shopState.upgrades?.[upgradeId] || 0;
}

function getUpgradePrice(upgrade, level) {
  return Math.floor(upgrade.basePrice * Math.pow(upgrade.priceGrowth, level));
}

function getUpgradeEffectValue(upgrade, level) {
  if (upgrade.effect === "duration") {
    return upgrade.baseSeconds * (1 + level * upgrade.perLevel);
  }
  if (upgrade.effect === "magnet_range") {
    return Math.round(upgrade.baseRange * (1 + level * upgrade.perLevel));
  }
  if (upgrade.effect === "coin_mult" || upgrade.effect === "coin_spawn") {
    return Math.round(level * upgrade.perLevel * 100);
  }
  if (upgrade.effect === "powerup_luck") {
    return Math.round(level * upgrade.perLevel * 100);
  }
  if (upgrade.effect === "jump_mult" || upgrade.effect === "clear_mult" || upgrade.effect === "time_score") {
    return Math.round(level * upgrade.perLevel * 100);
  }
  if (upgrade.effect === "magnet_strength") {
    return Math.round(upgrade.basePull * (1 + level * upgrade.perLevel) * 10) / 10;
  }
  if (upgrade.effect === "slowmo_strength") {
    return Math.max(28, upgrade.baseSlow - Math.round(level * upgrade.perLevel * 100));
  }
  if (upgrade.effect === "streak_threshold" || upgrade.effect === "fever_threshold") {
    return Math.max(upgrade.minStreak, upgrade.baseStreak - level);
  }
  if (upgrade.effect === "near_miss_mult") {
    return Math.round((1 + level * upgrade.perLevel) * 100);
  }
  return level;
}

function getUpgradeStatLabel(upgrade, level) {
  if (level <= 0) return "Not purchased";
  if (upgrade.effect === "duration") {
    return `Lv.${level} · ${getUpgradeEffectValue(upgrade, level).toFixed(1)}s`;
  }
  if (upgrade.effect === "magnet_range") {
    return `Lv.${level} · ${getUpgradeEffectValue(upgrade, level)}px range`;
  }
  if (upgrade.effect === "coin_mult") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% coin value`;
  }
  if (upgrade.effect === "coin_spawn") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% coin spawns`;
  }
  if (upgrade.effect === "powerup_luck") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% drops`;
  }
  if (upgrade.effect === "jump_mult") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% jump height`;
  }
  if (upgrade.effect === "magnet_strength") {
    return `Lv.${level} · ${getUpgradeEffectValue(upgrade, level)} pull speed`;
  }
  if (upgrade.effect === "slowmo_strength") {
    return `Lv.${level} · ${getUpgradeEffectValue(upgrade, level)}% obstacle speed`;
  }
  if (upgrade.effect === "clear_mult") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% clear pts`;
  }
  if (upgrade.effect === "time_score") {
    return `Lv.${level} · +${getUpgradeEffectValue(upgrade, level)}% time score`;
  }
  if (upgrade.effect === "streak_threshold") {
    return `Lv.${level} · 2x clears at ${getUpgradeEffectValue(upgrade, level)} streak`;
  }
  if (upgrade.effect === "fever_threshold") {
    return `Lv.${level} · fever at ${getUpgradeEffectValue(upgrade, level)} streak`;
  }
  if (upgrade.effect === "near_miss_mult") {
    return `Lv.${level} · ${getUpgradeEffectValue(upgrade, level)}% near-miss pts`;
  }
  return `Lv.${level}`;
}

function getUpgradeNextLabel(upgrade, level) {
  if (level >= upgrade.maxLevel) return "Max level reached";
  const next = level + 1;
  if (upgrade.effect === "duration") {
    return `Next: ${getUpgradeEffectValue(upgrade, next).toFixed(1)}s (Lv.${next})`;
  }
  if (upgrade.effect === "magnet_range") {
    return `Next: ${getUpgradeEffectValue(upgrade, next)}px range (Lv.${next})`;
  }
  if (upgrade.effect === "coin_mult") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% coin value (Lv.${next})`;
  }
  if (upgrade.effect === "coin_spawn") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% coin spawns (Lv.${next})`;
  }
  if (upgrade.effect === "powerup_luck") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% drops (Lv.${next})`;
  }
  if (upgrade.effect === "jump_mult") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% jump height (Lv.${next})`;
  }
  if (upgrade.effect === "magnet_strength") {
    return `Next: ${getUpgradeEffectValue(upgrade, next)} pull speed (Lv.${next})`;
  }
  if (upgrade.effect === "slowmo_strength") {
    return `Next: ${getUpgradeEffectValue(upgrade, next)}% obstacle speed (Lv.${next})`;
  }
  if (upgrade.effect === "clear_mult") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% clear pts (Lv.${next})`;
  }
  if (upgrade.effect === "time_score") {
    return `Next: +${getUpgradeEffectValue(upgrade, next)}% time score (Lv.${next})`;
  }
  if (upgrade.effect === "streak_threshold") {
    return `Next: 2x at ${getUpgradeEffectValue(upgrade, next)} streak (Lv.${next})`;
  }
  if (upgrade.effect === "fever_threshold") {
    return `Next: fever at ${getUpgradeEffectValue(upgrade, next)} streak (Lv.${next})`;
  }
  if (upgrade.effect === "near_miss_mult") {
    return `Next: ${getUpgradeEffectValue(upgrade, next)}% near-miss pts (Lv.${next})`;
  }
  return `Upgrade to Lv.${next}`;
}

function purchaseUpgrade(shopState, upgradeId) {
  const upgrade = getUpgradeDef(upgradeId);
  if (!upgrade) return { ok: false, reason: "invalid", shopState };
  const level = getUpgradeLevel(shopState, upgradeId);
  if (level >= upgrade.maxLevel) return { ok: false, reason: "maxed", shopState };
  const price = getUpgradePrice(upgrade, level);
  if (!canAfford(shopState, price)) return { ok: false, reason: "funds", shopState };
  shopState.wallet -= price;
  shopState.upgrades[upgradeId] = level + 1;
  shopState.totalSpent += price;
  saveShopState(shopState);
  return { ok: true, shopState, level: level + 1 };
}

function getUpgradeDurationMultiplier(shopState, target) {
  const upgrade = SHOP_UPGRADES.find((u) => u.effect === "duration" && u.target === target);
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeMagnetRangeMultiplier(shopState) {
  const upgrade = getUpgradeDef("magnet_pull");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeCoinMultiplier(shopState) {
  const upgrade = getUpgradeDef("coin_bonus");
  if (!upgrade) return 1;
  let mul = 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
  mul *= getSynergyCoinMultiplier(shopState);
  mul *= getPrestigeCoinBonus();
  return mul;
}

function getUpgradePowerupLuck(shopState) {
  const upgrade = getUpgradeDef("powerup_luck");
  if (!upgrade) return 0;
  return getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeCoinSpawnBonus(shopState) {
  const upgrade = getUpgradeDef("coin_flood");
  if (!upgrade) return 0;
  return getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeMagnetPullMultiplier(shopState) {
  const upgrade = getUpgradeDef("magnet_turbo");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeJumpMultiplier(shopState) {
  const upgrade = getUpgradeDef("jump_boost");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeSlowMoFactor(shopState) {
  const upgrade = getUpgradeDef("deep_slow");
  if (!upgrade) return 0.42;
  const level = getUpgradeLevel(shopState, upgrade.id);
  return Math.max(0.28, 0.42 - level * upgrade.perLevel);
}

function getUpgradeClearMultiplier(shopState) {
  const upgrade = getUpgradeDef("clear_bonus");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeTimeScoreMultiplier(shopState) {
  const upgrade = getUpgradeDef("survival_pay");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}

function getUpgradeStreakThreshold(shopState) {
  const upgrade = getUpgradeDef("streak_starter");
  if (!upgrade) return 5;
  const level = getUpgradeLevel(shopState, upgrade.id);
  return Math.max(upgrade.minStreak, upgrade.baseStreak - level);
}

function getUpgradeFeverThreshold(shopState) {
  const upgrade = getUpgradeDef("fever_fuel");
  if (!upgrade) return 10;
  const level = getUpgradeLevel(shopState, upgrade.id);
  return Math.max(upgrade.minStreak, upgrade.baseStreak - level);
}

function getUpgradeNearMissMultiplier(shopState) {
  const upgrade = getUpgradeDef("near_miss_boost");
  if (!upgrade) return 1;
  return 1 + getUpgradeLevel(shopState, upgrade.id) * upgrade.perLevel;
}
