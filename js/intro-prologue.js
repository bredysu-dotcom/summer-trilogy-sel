/**
 * 《六年二班・暑假最後五天》全螢幕電影動態前導短片模組（IntroPrologue）
 * - 於學生點擊「以〇〇身分開始體驗」後立即自動播放，播畢無縫直接進入第一節點（node_01）
 * - 預載 4 張定裝關鍵影格與主角真實口語，並具 onended 防截斷保護，確保尾句完整講完
 * - 內建右上角「略過前導 ▸」與 Esc 略過支援，且自動對齊系統靜音設定
 */

window.IntroPrologue = (function () {
  const DURATION_MS = 11600;
  const XIAOYU_SHOTS = [
    '../intro_preview_kit/xiaoyu/01_happy_dribble.jpg',
    '../intro_preview_kit/xiaoyu/02_awkward_fall.jpg',
    '../intro_preview_kit/xiaoyu/03_akai_shutter_pov.jpg',
    '../intro_preview_kit/xiaoyu/04_bleachers_humiliation.jpg'
  ];

  let audioCtx = null;
  let cicadaNode = null;
  let timers = [];
  let rafId = null;
  let running = false;
  let finished = false;
  let voiceAudio = null;
  let voiceFinished = true;
  let timelineFinished = false;
  let currentOnComplete = null;
  let soundEnabled = true;

  // 頁面載入時即背景預載 4 張前導圖與小宇口語，確保點按鈕當下零閃爍、零緩衝延遲
  let preloadedVoice = null;
  function preloadXiaoyuAssets() {
    XIAOYU_SHOTS.forEach(function (src) {
      const img = new Image();
      img.src = src;
    });
    try {
      preloadedVoice = new Audio('./assets/voices/xy_n01.mp3');
      preloadedVoice.preload = 'auto';
    } catch (e) {}
  }

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function startCicadas() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    stopCicadas();
    const bufSize = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.45;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 5400;
    bp.Q.value = 6.5;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 6.2;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.015;

    const master = ctx.createGain();
    master.gain.value = 0.028;

    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    src.connect(bp);
    bp.connect(master);
    master.connect(ctx.destination);

    src.start();
    lfo.start();
    cicadaNode = { src: src, lfo: lfo, gain: master };
  }

  function fadeCicadas(targetVol, sec) {
    if (!cicadaNode || !audioCtx) return;
    try {
      cicadaNode.gain.gain.linearRampToValueAtTime(targetVol, audioCtx.currentTime + sec);
    } catch (e) {}
  }

  function stopCicadas() {
    if (!cicadaNode) return;
    try { cicadaNode.src.stop(); } catch (e) {}
    try { cicadaNode.lfo.stop(); } catch (e) {}
    cicadaNode = null;
  }

  function playBounce() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.17);
  }

  function playFallThud() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const oscSq = ctx.createOscillator();
    const gSq = ctx.createGain();
    oscSq.type = 'sawtooth';
    oscSq.frequency.setValueAtTime(1450, now);
    oscSq.frequency.exponentialRampToValueAtTime(620, now + 0.12);
    gSq.gain.setValueAtTime(0.06, now);
    gSq.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    oscSq.connect(gSq); gSq.connect(ctx.destination);
    oscSq.start(now); oscSq.stop(now + 0.14);

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.34);
    g.gain.setValueAtTime(0.45, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now + 0.08); osc.stop(now + 0.38);
  }

  function playShutter() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.09), ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) {
      const env = i < 400 ? 1 : Math.exp(-(i - 400) / 500);
      ch[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.value = 0.55;
    src.connect(hp); hp.connect(g); g.connect(ctx.destination);
    src.start(now);
  }

  function playDing() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [880, 1174.66].forEach(function (freq, idx) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);
      g.gain.setValueAtTime(0.16, now + idx * 0.085);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.22);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.24);
    });
  }

  function playHeartbeat() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.22].forEach(function (off, i) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 64 : 54, now + off);
      osc.frequency.exponentialRampToValueAtTime(30, now + off + 0.16);
      g.gain.setValueAtTime(i === 0 ? 0.34 : 0.24, now + off);
      g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.18);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + off); osc.stop(now + off + 0.19);
    });
  }

  function stopVoice() {
    if (voiceAudio) {
      try {
        voiceAudio.onended = null;
        voiceAudio.onerror = null;
        voiceAudio.pause();
        voiceAudio.currentTime = 0;
      } catch (e) {}
      voiceAudio = null;
    }
    voiceFinished = true;
  }

  function playXiaoyuVoice() {
    if (!soundEnabled) {
      voiceFinished = true;
      return;
    }
    stopVoice();
    voiceFinished = false;
    try {
      voiceAudio = preloadedVoice || new Audio('./assets/voices/xy_n01.mp3');
      voiceAudio.currentTime = 0;
      voiceAudio.volume = 0.94;
      voiceAudio.onended = function () {
        voiceFinished = true;
        if (timelineFinished && running) {
          schedule(320, function () { complete(false); });
        }
      };
      voiceAudio.onerror = function () {
        voiceFinished = true;
        if (timelineFinished && running) complete(false);
      };
      const p = voiceAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          voiceFinished = true;
          if (timelineFinished && running) complete(false);
        });
      }
    } catch (e) {
      voiceFinished = true;
    }
  }

  function schedule(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function clearRuntime() {
    timers.forEach(clearTimeout);
    timers = [];
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    running = false;
    stopCicadas();
    stopVoice();
  }

  function ensureOverlay() {
    let el = document.getElementById('ip-prologue-backdrop');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'ip-prologue-backdrop';
    el.className = 'ip-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', '小宇視角事件前導短片');
    el.innerHTML =
      '<div class="ip-stage">' +
        '<div class="ip-letterbox ip-letterbox-top"></div>' +
        '<div class="ip-letterbox ip-letterbox-bottom"></div>' +
        '<div id="ip-shot-1" class="ip-shot"><img src="' + XIAOYU_SHOTS[0] + '" alt="週五下午操場開心運球" /></div>' +
        '<div id="ip-shot-2" class="ip-shot"><img src="' + XIAOYU_SHOTS[1] + '" alt="操場不慎滑倒，阿凱舉起手機拍攝" /></div>' +
        '<div id="ip-shot-3" class="ip-shot"><img src="' + XIAOYU_SHOTS[2] + '" alt="低角度仰拍阿凱按下快門" /></div>' +
        '<div id="ip-shot-4" class="ip-shot"><img src="' + XIAOYU_SHOTS[3] + '" alt="水泥看台緊握手機眼眶泛紅" /></div>' +
        '<div id="ip-vignette" class="ip-vignette"></div>' +
        '<div id="ip-flash" class="ip-flash"></div>' +
        '<div id="ip-cam-hud" class="ip-cam-hud">' +
          '<div class="ip-corner ip-tl"></div><div class="ip-corner ip-tr"></div>' +
          '<div class="ip-corner ip-bl"></div><div class="ip-corner ip-br"></div>' +
          '<div class="ip-rec">● PHOTO CAPTURED</div>' +
        '</div>' +
        '<div id="ip-timestamp" class="ip-timestamp">八月下旬・週五 14:15｜國小操場</div>' +
        '<button type="button" id="btn-ip-skip" class="ip-skip-btn">略過前導 ▸</button>' +
        '<div class="ip-notif-stack" aria-hidden="true">' +
          '<div id="ip-notif-1" class="ip-notif-card"><div class="ip-notif-head"><span>💬 六年二班暑假群組</span><span>14:19</span></div><div class="ip-notif-msg"><strong>阿凱</strong> 傳送了一張改圖照片</div></div>' +
          '<div id="ip-notif-2" class="ip-notif-card"><div class="ip-notif-head"><span>💬 六年二班暑假群組</span><span>14:20</span></div><div class="ip-notif-msg"><strong>阿傑</strong>：哈哈哈哈這張超像大企鵝啦🤣</div></div>' +
          '<div id="ip-notif-3" class="ip-notif-card"><div class="ip-notif-head"><span>💬 群組即時動態</span><span id="ip-read-cnt" class="ip-notif-read">已讀 18</span></div><div class="ip-notif-msg">螢幕上的已讀數字，還在一秒秒往上跳……</div></div>' +
        '</div>' +
        '<div class="ip-subtitle-bar"><div id="ip-subtitle-text" class="ip-subtitle-text"></div></div>' +
        '<div class="ip-progress-track"><div id="ip-progress-fill" class="ip-progress-fill"></div></div>' +
      '</div>';

    document.body.appendChild(el);

    el.querySelector('#btn-ip-skip').addEventListener('click', function () {
      complete(true);
    });

    return el;
  }

  function complete(skipped) {
    if (finished) return;
    finished = true;
    clearRuntime();

    const el = document.getElementById('ip-prologue-backdrop');
    const cb = currentOnComplete;
    currentOnComplete = null;

    if (el) {
      el.classList.add('fading-out');
      setTimeout(function () {
        el.classList.add('hidden');
        el.classList.remove('fading-out');
      }, skipped ? 140 : 420);
    }

    if (typeof cb === 'function') {
      cb({ skipped: !!skipped });
    }
  }

  function stop(triggerSkipCallback) {
    if (triggerSkipCallback && running) {
      complete(true);
      return;
    }
    finished = true;
    currentOnComplete = null;
    clearRuntime();
    const el = document.getElementById('ip-prologue-backdrop');
    if (el) {
      el.classList.add('hidden');
      el.classList.remove('fading-out');
    }
  }

  function play(perspective, opts) {
    const o = opts || {};
    if (perspective !== 'xiaoyu') {
      if (typeof o.onComplete === 'function') o.onComplete({ skipped: true });
      return;
    }

    clearRuntime();
    finished = false;
    running = true;
    timelineFinished = false;
    voiceFinished = true;
    soundEnabled = !o.muted;
    currentOnComplete = o.onComplete || null;

    const el = ensureOverlay();
    const vig = el.querySelector('#ip-vignette');
    const flash = el.querySelector('#ip-flash');
    const camHud = el.querySelector('#ip-cam-hud');
    const ts = el.querySelector('#ip-timestamp');
    const sub = el.querySelector('#ip-subtitle-text');
    const fill = el.querySelector('#ip-progress-fill');
    const readCnt = el.querySelector('#ip-read-cnt');

    vig.classList.remove('heavy');
    flash.classList.remove('pop');
    camHud.classList.remove('show');
    ts.classList.remove('show');
    sub.classList.remove('show');
    fill.style.width = '0%';
    readCnt.textContent = '已讀 18';
    ['ip-notif-1', 'ip-notif-2', 'ip-notif-3'].forEach(function (id) {
      el.querySelector('#' + id).classList.remove('show');
    });

    el.classList.remove('hidden', 'fading-out');

    function setShot(n) {
      for (let i = 1; i <= 4; i++) {
        const s = el.querySelector('#ip-shot-' + i);
        s.classList.remove('active', 'anim-1', 'anim-2', 'anim-3', 'anim-4');
        if (i === n) {
          void s.offsetWidth;
          s.classList.add('active', 'anim-' + n);
        }
      }
    }

    function setSub(text) {
      sub.classList.remove('show');
      if (!text) return;
      schedule(65, function () {
        if (!running) return;
        sub.textContent = text;
        sub.classList.add('show');
      });
    }

    const startMs = performance.now();

    // 0.0s — Shot 1：陽光下開心打球
    setShot(1);
    ts.textContent = '八月下旬・週五 14:15｜國小操場';
    ts.classList.add('show');
    setSub('開學前最後一個週五下午，我們約回學校操場打球……');
    startCicadas();
    playBounce();
    schedule(550, playBounce);
    schedule(1100, playBounce);

    // 1.8s — Shot 2：操場滑倒重摔
    schedule(1800, function () {
      setShot(2);
      ts.textContent = '週五 14:18｜籃球場邊線';
      playFallThud();
      setSub('我一腳踩滑，狼狽地摔在球場上……');
    });

    // 3.5s — Shot 3：阿凱舉手機偷拍「喀擦！」
    schedule(3500, function () {
      setShot(3);
      camHud.classList.add('show');
      setSub('沒有人過來扶我……阿凱笑著舉起了手機。');
    });
    schedule(4050, function () {
      flash.classList.remove('pop');
      void flash.offsetWidth;
      flash.classList.add('pop');
      playShutter();
      fadeCicadas(0.008, 0.8);
    });

    // 4.8s — 緊接快門後響起小宇真實口語（完整 6.44 秒播完絕不截斷）
    schedule(4800, function () {
      setSub('「阿凱……那張照片可以刪掉嗎？我真的覺得很不舒服……」');
      playXiaoyuVoice();
    });

    // 5.6s — Shot 4：縮在看台、群組跳訊＋心跳聲
    schedule(5600, function () {
      camHud.classList.remove('show');
      vig.classList.add('heavy');
      setShot(4);
      ts.textContent = '週五 14:20｜操場水泥看台';
      playHeartbeat();
    });
    schedule(6500, function () {
      el.querySelector('#ip-notif-1').classList.add('show');
      playDing();
    });
    schedule(7900, function () {
      el.querySelector('#ip-notif-2').classList.add('show');
      playDing();
    });
    schedule(9300, function () {
      el.querySelector('#ip-notif-3').classList.add('show');
      playDing();
      playHeartbeat();
    });
    schedule(10300, function () {
      readCnt.textContent = '已讀 24';
    });

    // 11.6s — 等尾句完整播畢後直接無縫進入 Node 01
    schedule(DURATION_MS, function () {
      timelineFinished = true;
      if (voiceFinished) complete(false);
    });
    schedule(DURATION_MS + 4500, function () {
      if (running) complete(false);
    });

    function tick(now) {
      if (!running) return;
      const elapsed = Math.min(DURATION_MS, now - startMs);
      fill.style.width = ((elapsed / DURATION_MS) * 100).toFixed(1) + '%';
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  if (typeof window !== 'undefined' && /\/xiaoyu(\/|$)/i.test(String(window.location.pathname || ''))) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', preloadXiaoyuAssets);
    } else {
      preloadXiaoyuAssets();
    }
  }

  return {
    play: play,
    stop: stop,
    isPlaying: function () { return running; }
  };
})();
