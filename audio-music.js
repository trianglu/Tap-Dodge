// Background music + distinct haptic patterns.

let musicGain = null;
let musicOscs = [];
let musicInterval = null;
let currentMusicBiome = -1;

function initMusic(audioContext) {
  if (!audioContext || musicGain) return;
  musicGain = audioContext.createGain();
  musicGain.gain.value = 0;
  musicGain.connect(audioContext.destination);
}

function stopMusic() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  for (const o of musicOscs) {
    try {
      o.stop();
      o.disconnect();
    } catch {
      /* already stopped */
    }
  }
  musicOscs = [];
  if (musicGain) musicGain.gain.value = 0;
  currentMusicBiome = -1;
}

function updateBackgroundMusic(audioContext, soundOn, biomeIndex, difficulty) {
  if (!soundOn || !audioContext) {
    stopMusic();
    return;
  }
  initMusic(audioContext);
  if (biomeIndex === currentMusicBiome && musicOscs.length) {
    const vol = 0.012 + difficulty * 0.018;
    musicGain.gain.setTargetAtTime(vol, audioContext.currentTime, 0.2);
    return;
  }
  stopMusic();
  currentMusicBiome = biomeIndex;
  const biome = BIOMES[biomeIndex] || BIOMES[0];
  const base = biome.musicBase;
  const notes = [base, base * 1.25, base * 1.5, base * 2];
  notes.forEach((freq, i) => {
    const osc = audioContext.createOscillator();
    const g = audioContext.createGain();
    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.value = freq * biome.musicMul;
    g.gain.value = 0.04 / (i + 1);
    osc.connect(g);
    g.connect(musicGain);
    osc.start();
    musicOscs.push(osc);
  });
  const vol = 0.012 + difficulty * 0.018;
  musicGain.gain.setTargetAtTime(vol, audioContext.currentTime, 0.3);
  let step = 0;
  musicInterval = setInterval(() => {
    if (!audioCtx || !soundEnabled) return;
    step++;
    musicOscs.forEach((osc, i) => {
      const detune = Math.sin(step * 0.05 + i) * 3;
      osc.frequency.setTargetAtTime(
        notes[i % notes.length] * biome.musicMul + detune,
        audioCtx.currentTime,
        0.15
      );
    });
  }, 400);
}

function hapticJump() {
  vibrate(8);
}

function hapticLand() {
  vibrate(5);
}

function hapticCoin() {
  vibrate([8, 20, 8]);
}

function hapticFever() {
  vibrate([20, 30, 20, 30, 40]);
}

function hapticBoss() {
  vibrate([40, 60, 80]);
}

function hapticNearMiss() {
  vibrate([12, 8, 12]);
}

function hapticPowerUp(type) {
  const patterns = {
    shield: [15, 30, 15],
    magnet: [10, 10, 10, 20],
    slowmo: [25, 15, 25],
    star: [8, 8, 8, 8, 20],
    ghost: [5, 40, 5],
    doublejump: [12, 12, 24],
    minishield: [18, 18],
    coindoubler: [6, 6, 6, 6, 6],
    duck: 6,
  };
  vibrate(patterns[type] || 10);
}

function playPowerUpSound(type) {
  const sounds = {
    slowmo: () => {
      playTone(220, 0.2, "sine", 0.05);
      setTimeout(() => playTone(180, 0.25, "sine", 0.04), 100);
    },
    ghost: () => {
      playTone(520, 0.15, "sine", 0.04);
      setTimeout(() => playTone(780, 0.2, "triangle", 0.03), 80);
    },
    doublejump: () => {
      playTone(440, 0.08, "square", 0.05);
      setTimeout(() => playTone(660, 0.1, "square", 0.05), 70);
    },
    minishield: () => playTone(500, 0.12, "triangle", 0.05),
    coindoubler: () => {
      playTone(880, 0.08, "sine", 0.05);
      setTimeout(() => playTone(1320, 0.1, "sine", 0.04), 60);
    },
    duck: () => playTone(180, 0.06, "sine", 0.04),
  };
  (sounds[type] || (() => playTone(400, 0.1, "triangle", 0.04)))();
}
