// Score-based biomes — background, obstacles, and music shift as you climb.

const BIOMES = [
  {
    id: "city",
    label: "City Night",
    minScore: 0,
    topColor: "#0f172a",
    midColor: "#1a1a2e",
    bottomColor: "#16213e",
    ground: "#2d3748",
    obstacleColors: ["#f87171", "#fb923c", "#f472b6", "#a78bfa"],
    starColor: "rgba(255,255,255,",
    musicBase: 110,
    musicMul: 1,
  },
  {
    id: "desert",
    label: "Desert Dusk",
    minScore: 500,
    topColor: "#451a03",
    midColor: "#78350f",
    bottomColor: "#92400e",
    ground: "#a16207",
    obstacleColors: ["#fbbf24", "#f97316", "#ea580c", "#dc2626"],
    starColor: "rgba(254,243,199,",
    musicBase: 98,
    musicMul: 1.08,
  },
  {
    id: "neon",
    label: "Neon Grid",
    minScore: 1000,
    topColor: "#1e1b4b",
    midColor: "#312e81",
    bottomColor: "#4c1d95",
    ground: "#581c87",
    obstacleColors: ["#22d3ee", "#e879f9", "#a78bfa", "#f472b6"],
    starColor: "rgba(167,139,250,",
    musicBase: 130,
    musicMul: 1.15,
  },
  {
    id: "space",
    label: "Deep Space",
    minScore: 1500,
    topColor: "#020617",
    midColor: "#0f172a",
    bottomColor: "#1e1b4b",
    ground: "#334155",
    obstacleColors: ["#38bdf8", "#818cf8", "#c084fc", "#f0abfc"],
    starColor: "rgba(191,219,254,",
    musicBase: 88,
    musicMul: 1.22,
  },
];

function getBiomeForScore(runScore) {
  let biome = BIOMES[0];
  for (const b of BIOMES) {
    if (runScore >= b.minScore) biome = b;
  }
  return biome;
}

function getBiomeIndex(runScore) {
  let idx = 0;
  for (let i = 0; i < BIOMES.length; i++) {
    if (runScore >= BIOMES[i].minScore) idx = i;
  }
  return idx;
}

function getObstacleColorsForScore(runScore) {
  return getBiomeForScore(runScore).obstacleColors;
}
