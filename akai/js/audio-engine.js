/**
 * Web Audio API 電影感氛圍音效引擎
 * 零外部音檔相依，於瀏覽器即時合成環境底噪、校園鐘聲、手機震動、截圖快門與低沉心跳聲
 */

window.AudioEngine = (function () {
  let ctx = null;
  let masterGain = null;
  let ambientGain = null;
  let droneOsc1 = null;
  let droneOsc2 = null;
  let droneFilter = null;
  let muted = false;
  let ducked = false;
  let initialized = false;
  let heartbeatTimer = null;
  let currentHelplessness = 20;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.72;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return true;
  }

  function startAmbient() {
    if (!ensureContext() || initialized) return;
    initialized = true;

    ambientGain = ctx.createGain();
    ambientGain.gain.value = 0.001;

    droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 340;
    droneFilter.Q.value = 1.2;

    droneOsc1 = ctx.createOscillator();
    droneOsc1.type = 'sine';
    droneOsc1.frequency.value = 65.41; // C2

    droneOsc2 = ctx.createOscillator();
    droneOsc2.type = 'triangle';
    droneOsc2.frequency.value = 98.0; // G2

    const g1 = ctx.createGain();
    g1.gain.value = 0.22;
    const g2 = ctx.createGain();
    g2.gain.value = 0.07;

    droneOsc1.connect(g1);
    droneOsc2.connect(g2);
    g1.connect(droneFilter);
    g2.connect(droneFilter);
    droneFilter.connect(ambientGain);
    ambientGain.connect(masterGain);

    droneOsc1.start();
    droneOsc2.start();

    ambientGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 2.2);
  }

  function updateAtmosphere(helplessness) {
    currentHelplessness = helplessness;
    if (!ctx || !initialized) return;

    const now = ctx.currentTime;
    // 無助值越高，低頻濾波越沉重，音程從穩定五度略微滑向陰鬱小二度／三全音張力
    const t = Math.max(0, Math.min(1, (helplessness - 20) / 80));
    if (droneFilter) {
      droneFilter.frequency.setTargetAtTime(340 - t * 170, now, 1.2);
    }
    if (droneOsc2) {
      // 98Hz (G2) -> 92.5Hz (F#2 tritone tension)
      droneOsc2.frequency.setTargetAtTime(98.0 - t * 5.5, now, 1.8);
    }

    if (helplessness >= 78 && !heartbeatTimer && !muted) {
      startHeartbeatLoop();
    } else if ((helplessness < 78 || muted) && heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
  }

  function startHeartbeatLoop() {
    if (heartbeatTimer) return;
    heartbeatTimer = setInterval(function () {
      if (muted || !ctx || ctx.state !== 'running') return;
      playHeartbeat();
    }, 1750);
  }

  function playHeartbeat() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    [0, 0.22].forEach(function (offset, idx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 58 : 48, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.14);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.16 : 0.11, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.25);
    });
  }

  function playMessageBuzz() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;

    // 細微震動低頻嗡鳴
    const buzzOsc = ctx.createOscillator();
    const buzzGain = ctx.createGain();
    buzzOsc.type = 'sawtooth';
    buzzOsc.frequency.value = 115;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 210;

    buzzGain.gain.setValueAtTime(0.001, now);
    buzzGain.gain.linearRampToValueAtTime(0.06, now + 0.02);
    buzzGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    buzzOsc.connect(filter);
    filter.connect(buzzGain);
    buzzGain.connect(masterGain);
    buzzOsc.start(now);
    buzzOsc.stop(now + 0.16);

    // 雙音通訊提示音（清脆略冷）
    [880, 1174.66].forEach(function (freq, i) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = now + 0.04 + i * 0.08;
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.08, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }

  function playShutter() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;

    // 兩段短促白噪音模擬手機截圖快門聲
    [0, 0.055].forEach(function (offset, idx) {
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.value = idx === 0 ? 2800 : 1800;
      hp.Q.value = 1.5;

      const gain = ctx.createGain();
      gain.gain.value = idx === 0 ? 0.26 : 0.18;

      noise.connect(hp);
      hp.connect(gain);
      gain.connect(masterGain);
      noise.start(now + offset);
    });
  }

  function playSchoolBell() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    // 經典校園鐘聲四音（E5 - C5 - D5 - G4，柔和帶回音感）
    const notes = [659.25, 523.25, 587.33, 392.0];
    notes.forEach(function (freq, idx) {
      const start = now + idx * 0.36;
      const osc = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;
      oscHarm.type = 'triangle';
      oscHarm.frequency.value = freq * 2;

      const hGain = ctx.createGain();
      hGain.gain.value = 0.12;

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.085, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.95);

      osc.connect(gain);
      oscHarm.connect(hGain);
      hGain.connect(gain);
      gain.connect(masterGain);

      osc.start(start);
      oscHarm.start(start);
      osc.stop(start + 1.0);
      oscHarm.stop(start + 1.0);
    });
  }

  function playChapterChime() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    // 深沉電影轉場低音撞擊＋單音鋼琴餘韻
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(92, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 1.2);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.24, now + 0.04);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
    sub.connect(subGain);
    subGain.connect(masterGain);
    sub.start(now);
    sub.stop(now + 1.7);

    const note = ctx.createOscillator();
    const nGain = ctx.createGain();
    note.type = 'triangle';
    note.frequency.value = 329.63; // E4
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900;
    nGain.gain.setValueAtTime(0.001, now + 0.06);
    nGain.gain.linearRampToValueAtTime(0.09, now + 0.12);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
    note.connect(lp);
    lp.connect(nGain);
    nGain.connect(masterGain);
    note.start(now + 0.06);
    note.stop(now + 2.3);
  }

  function playUiHover() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 620;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.025, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  function playUiConfirm() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playDeleteShock() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.75);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 360;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    osc.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.9);
  }

  let dynamicHeartbeatLevel = 0;
  let silenceRestoreTimer = null;
  let readZeroTimers = [];
  let inReadZeroSilence = false;

  // =========================================================================
  // #1 台灣暑假實景環境音場（6 種聲景即時合成，自動淡入淡出與語音閃避）
  // =========================================================================
  const SOUNDSCAPE_LABELS = {
    playground: '盛夏操場蟬鳴',
    cram_ac: '安親班冷氣',
    computer_lab: '電腦區冷氣',
    hallway_arcade: '超商騎樓微風',
    night_fan: '夏夜擺頭電扇',
    stairwell_corridor: '樓梯間走廊',
    dusk_empty: '黃昏微風'
  };

  let soundscapeMaster = null;
  let activeSoundscape = null;
  let activeScapeNodes = [];
  let activeScapeTimers = [];

  function createNoiseBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // 柔和粉紅/微棕雜訊基底，避免刺耳白噪音
      lastOut = (lastOut + 0.06 * white) / 1.06;
      data[i] = lastOut * 2.4;
    }
    return buf;
  }

  function createWhiteNoiseBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function cancelReadZeroSilence() {
    clearTimeout(silenceRestoreTimer);
    silenceRestoreTimer = null;
    readZeroTimers.forEach(function (t) { clearTimeout(t); });
    readZeroTimers = [];
    if (inReadZeroSilence) {
      inReadZeroSilence = false;
      if (ambientGain && initialized && ctx) {
        ambientGain.gain.setTargetAtTime(ducked ? 0.065 : 0.18, ctx.currentTime, 0.25);
      }
      if (soundscapeMaster && ctx) {
        soundscapeMaster.gain.setTargetAtTime(ducked ? 0.35 : 0.85, ctx.currentTime, 0.25);
      }
    }
  }

  function stopSoundscape() {
    cancelReadZeroSilence();
    activeScapeTimers.forEach(function (t) { clearInterval(t); clearTimeout(t); });
    activeScapeTimers = [];
    if (soundscapeMaster && ctx) {
      try {
        soundscapeMaster.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      } catch (e) {}
    }
    const oldNodes = activeScapeNodes;
    activeScapeNodes = [];
    setTimeout(function () {
      oldNodes.forEach(function (n) {
        try { if (typeof n.stop === 'function') n.stop(); } catch (e) {}
        try { if (typeof n.disconnect === 'function') n.disconnect(); } catch (e) {}
      });
    }, 520);
    activeSoundscape = null;
  }

  function playStoreChime() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    // 台灣便利商店經典兩音開門提示（柔和不突兀）
    [659.25, 523.25].forEach(function (freq, i) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = now + i * 0.22;
      g.gain.setValueAtTime(0.0008, t0);
      g.gain.linearRampToValueAtTime(0.048, t0 + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.42);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.45);
    });
  }

  function playSoftPop() {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.055);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.042, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  function setSceneSoundscape(profile, opts) {
    opts = opts || {};
    if (!profile || !SOUNDSCAPE_LABELS[profile]) {
      stopSoundscape();
      return;
    }
    if (profile === activeSoundscape) {
      cancelReadZeroSilence();
      if (opts.storeChime) playStoreChime();
      return;
    }
    if (!ensureContext()) {
      activeSoundscape = profile;
      return;
    }

    stopSoundscape();
    activeSoundscape = profile;

    const now = ctx.currentTime;
    soundscapeMaster = ctx.createGain();
    soundscapeMaster.gain.setValueAtTime(0.0005, now);
    soundscapeMaster.connect(masterGain);
    activeScapeNodes.push(soundscapeMaster);

    const targetVol = ducked ? 0.35 : 0.85;
    soundscapeMaster.gain.setTargetAtTime(targetVol, now, 0.75);

    if (profile === 'playground') {
      // 1. 盛夏台灣蟬鳴（4.7kHz 帶通雜訊 + 慢速閃爍調變）
      const src = ctx.createBufferSource();
      src.buffer = createWhiteNoiseBuffer(3.0);
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 4750;
      bp.Q.value = 6.5;
      const cicadaGain = ctx.createGain();
      cicadaGain.gain.value = 0.016;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 5.2;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.0045;
      lfo.connect(lfoGain);
      lfoGain.connect(cicadaGain.gain);

      src.connect(bp);
      bp.connect(cicadaGain);
      cicadaGain.connect(soundscapeMaster);
      src.start(now);
      lfo.start(now);
      activeScapeNodes.push(src, bp, cicadaGain, lfo, lfoGain);

      // 偶爾遠處籃球拍地聲
      const ballTimer = setInterval(function () {
        if (muted || !ctx || ctx.state !== 'running' || activeSoundscape !== 'playground') return;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(102, t);
        osc.frequency.exponentialRampToValueAtTime(48, t + 0.12);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.032, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(g);
        g.connect(soundscapeMaster);
        osc.start(t);
        osc.stop(t + 0.18);
      }, 6400);
      activeScapeTimers.push(ballTimer);
    } else if (profile === 'cram_ac' || profile === 'computer_lab') {
      // 2. 安親班冷氣低鳴送風聲
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(3.0);
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 230;
      const g = ctx.createGain();
      g.gain.value = 0.042;
      src.connect(lp);
      lp.connect(g);
      g.connect(soundscapeMaster);
      src.start(now);
      activeScapeNodes.push(src, lp, g);

      if (profile === 'computer_lab') {
        const kbTimer = setInterval(function () {
          if (muted || !ctx || ctx.state !== 'running' || activeSoundscape !== 'computer_lab') return;
          if (Math.random() < 0.65) playKeyTick(Math.random() < 0.3);
        }, 1150);
        activeScapeTimers.push(kbTimer);
      }
    } else if (profile === 'night_fan') {
      // 3. 夏夜電風扇左右擺頭嗡鳴（LFO 掃頻模擬擺頭風聲）
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(3.0);
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 280;
      const fanLfo = ctx.createOscillator();
      fanLfo.type = 'sine';
      fanLfo.frequency.value = 0.18; // 約 5.5 秒擺頭一趟
      const fanLfoGain = ctx.createGain();
      fanLfoGain.gain.value = 95;
      fanLfo.connect(fanLfoGain);
      fanLfoGain.connect(lp.frequency);

      const g = ctx.createGain();
      g.gain.value = 0.052;
      src.connect(lp);
      lp.connect(g);
      g.connect(soundscapeMaster);
      src.start(now);
      fanLfo.start(now);
      activeScapeNodes.push(src, lp, fanLfo, fanLfoGain, g);
    } else if (profile === 'hallway_arcade' || profile === 'dusk_empty') {
      // 4. 騎樓街口／黃昏微風與遠處車流底韻
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(3.5);
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = profile === 'dusk_empty' ? 260 : 340;
      bp.Q.value = 0.9;
      const breezeLfo = ctx.createOscillator();
      breezeLfo.type = 'sine';
      breezeLfo.frequency.value = 0.14;
      const breezeGain = ctx.createGain();
      breezeGain.gain.value = 75;
      breezeLfo.connect(breezeGain);
      breezeGain.connect(bp.frequency);

      const g = ctx.createGain();
      g.gain.value = profile === 'dusk_empty' ? 0.036 : 0.044;
      src.connect(bp);
      bp.connect(g);
      g.connect(soundscapeMaster);
      src.start(now);
      breezeLfo.start(now);
      activeScapeNodes.push(src, bp, breezeLfo, breezeGain, g);

      if (opts.storeChime) {
        const chimeTimer = setTimeout(playStoreChime, 480);
        activeScapeTimers.push(chimeTimer);
      }
    } else if (profile === 'stairwell_corridor') {
      // 5. 水泥樓梯間／走廊悶熱空曠底噪＋極微遠處蟬鳴
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(3.0);
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 185;
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.value = 0.032;
      src.connect(bp);
      bp.connect(g);
      g.connect(soundscapeMaster);
      src.start(now);
      activeScapeNodes.push(src, bp, g);
    }
  }

  function getSoundscapeLabel(profile) {
    return SOUNDSCAPE_LABELS[profile || activeSoundscape] || '';
  }

  function getActiveSoundscape() {
    return activeSoundscape;
  }

  function setHeartbeatIntensity(level) {
    dynamicHeartbeatLevel = Math.max(0, Math.min(1, Number(level) || 0));
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
    if (muted || dynamicHeartbeatLevel < 0.52) return;
    const intervalMs = Math.round(1120 - (dynamicHeartbeatLevel - 0.5) * 620); // ~1100ms -> ~810ms
    heartbeatTimer = setInterval(function () {
      if (muted || !ctx || ctx.state !== 'running') return;
      playHeartbeat();
    }, Math.max(740, intervalMs));
  }

  function playKeyTick(isBackspace) {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = isBackspace ? 420 : 680 + Math.random() * 90;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.022, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  function playClockTick(vol) {
    if (!ensureContext() || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1420, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.024);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol || 0.055, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function playReadZeroSilence() {
    if (!ensureContext() || muted) return;
    cancelReadZeroSilence();
    inReadZeroSilence = true;
    if (ambientGain && initialized) {
      ambientGain.gain.setTargetAtTime(0.004, ctx.currentTime, 0.15);
    }
    if (soundscapeMaster) {
      soundscapeMaster.gain.setTargetAtTime(0.004, ctx.currentTime, 0.15);
    }
    silenceRestoreTimer = setTimeout(function () {
      inReadZeroSilence = false;
      if (ambientGain && ctx) {
        ambientGain.gain.setTargetAtTime(ducked ? 0.065 : 0.18, ctx.currentTime, 0.55);
      }
      if (soundscapeMaster && ctx) {
        soundscapeMaster.gain.setTargetAtTime(ducked ? 0.35 : 0.85, ctx.currentTime, 0.55);
      }
    }, 3100);
    [420, 1280, 2140].forEach(function (ms) {
      readZeroTimers.push(setTimeout(function () {
        if (!muted && inReadZeroSilence) playClockTick(0.065);
      }, ms));
    });
  }

  function setDucking(isDucked) {
    ducked = !!isDucked;
    if (!ctx || inReadZeroSilence) return;
    if (ambientGain && initialized) {
      ambientGain.gain.setTargetAtTime(ducked ? 0.065 : 0.18, ctx.currentTime, 0.28);
    }
    if (soundscapeMaster) {
      soundscapeMaster.gain.setTargetAtTime(ducked ? 0.35 : 0.85, ctx.currentTime, 0.28);
    }
  }

  function toggleMute() {
    muted = !muted;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, ctx.currentTime, 0.08);
    }
    if (muted && heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    } else if (!muted && (dynamicHeartbeatLevel >= 0.52 || currentHelplessness >= 78)) {
      setHeartbeatIntensity(Math.max(dynamicHeartbeatLevel, currentHelplessness / 100));
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return {
    startAmbient,
    updateAtmosphere,
    setSceneSoundscape,
    stopSoundscape,
    getSoundscapeLabel,
    getActiveSoundscape,
    setHeartbeatIntensity,
    playMessageBuzz,
    playSoftPop,
    playStoreChime,
    playShutter,
    playSchoolBell,
    playChapterChime,
    playUiHover,
    playUiConfirm,
    playDeleteShock,
    playKeyTick,
    playClockTick,
    playReadZeroSilence,
    cancelReadZeroSilence,
    setDucking,
    toggleMute,
    isMuted
  };
})();
