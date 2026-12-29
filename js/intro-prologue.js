/**
 * 《六年二班・暑假最後五天》三視角「同一秒不同機位」全螢幕電影動態前導模組（IntroPrologue）
 * - 支援小宇篇（xiaoyu）、阿凱篇（akai）、阿翔篇（axiang）各自專屬 4 鏡電影分鏡與實景音效
 * - 於學生點擊「以〇〇身分開始體驗」後立即全螢幕自動播放，播畢無縫直接進入 Node 01
 * - 預載 4 張定裝關鍵影格與主角真實口語，並具 onended 防截斷保護，確保最後一句完整講完
 * - 內建右上角「略過前導 ▸」與 Esc 略過支援，並自動對齊系統靜音設定
 */

window.IntroPrologue = (function () {
  const PROLOGUES = {
    xiaoyu: {
      ariaLabel: '小宇視角事件前導短片',
      themeClass: 'theme-xiaoyu',
      durationMs: 11600,
      camRecText: '● PHOTO CAPTURED',
      shots: [
        { src: '../intro_preview_kit/xiaoyu/01_happy_dribble.jpg', alt: '週五下午操場開心運球' },
        { src: '../intro_preview_kit/xiaoyu/02_awkward_fall.jpg', alt: '操場不慎滑倒，阿凱舉起手機拍攝' },
        { src: '../intro_preview_kit/xiaoyu/03_akai_shutter_pov.jpg', alt: '低角度仰拍阿凱按下快門' },
        { src: '../intro_preview_kit/xiaoyu/04_bleachers_humiliation.jpg', alt: '水泥看台緊握手機眼眶泛紅' }
      ],
      voicePath: './assets/voices/xy_n01.mp3',
      notifs: [
        { id: 'ip-notif-1', head: '💬 六年二班暑假群組', right: '14:19', msg: '<strong>阿凱</strong> 傳送了一張改圖照片', readPill: false },
        { id: 'ip-notif-2', head: '💬 六年二班暑假群組', right: '14:20', msg: '<strong>阿傑</strong>：哈哈哈哈這張超像大企鵝啦🤣', readPill: false },
        { id: 'ip-notif-3', head: '💬 群組即時動態', right: '已讀 18', rightId: 'ip-read-cnt', msg: '螢幕上的已讀數字，還在一秒秒往上跳……', readPill: true }
      ]
    },
    akai: {
      ariaLabel: '阿凱視角事件前導短片',
      themeClass: 'theme-akai',
      durationMs: 11800,
      camRecText: '● SNAP! 準備發送至班群',
      shots: [
        { src: '../intro_preview_kit/akai/01_crowd_highfive.jpg', alt: '阿凱與阿傑在操場擊掌大笑，後方小宇正運球' },
        { src: '../intro_preview_kit/akai/02_ots_camera_aim.jpg', alt: '阿凱過肩視角舉手機拍下跌倒的小宇' },
        { src: '../intro_preview_kit/akai/03_send_thumb_laugh.jpg', alt: '阿凱與阿傑擠在一起大笑準備按發送' },
        { src: '../intro_preview_kit/akai/04_group_reactions_handoff.jpg', alt: '阿凱看著群組笑臉洗版得意大笑' }
      ],
      voicePath: './assets/voices/ak_n01.mp3',
      notifs: [
        { id: 'ip-notif-1', head: '📤 已傳送至「六年二班暑假群組」', right: '14:19', msg: '你傳送了一張現場改圖照片', readPill: false },
        { id: 'ip-notif-2', head: '🔥 群組洗版中', right: '+12 則回覆', msg: '<strong>阿傑</strong>：🤣🤣🤣快笑死！阿凱你超會拍！', readPill: true },
        { id: 'ip-notif-3', head: '💬 同學接連起鬨', right: '已讀 22', rightId: 'ip-read-cnt', msg: '笑聲越滾越大……你還以為這只是一場五分鐘的玩笑。', readPill: true }
      ]
    },
    axiang: {
      ariaLabel: '阿翔視角事件前導短片',
      themeClass: 'theme-axiang',
      durationMs: 10400,
      camRecText: '',
      shots: [
        { src: '../intro_preview_kit/axiang/01_sideline_watch.jpg?v=2', alt: '阿翔面向球場微笑看著小宇運球與同學打籃球' },
        { src: '../intro_preview_kit/axiang/02_frozen_hesitation.jpg?v=2', alt: '阿翔面向球場目睹小宇跌倒與阿凱偷拍，伸出一半的手卻僵住' },
        { src: '../intro_preview_kit/axiang/03_caught_in_middle.jpg', alt: '阿翔夾在兩邊中間一臉不安' },
        { src: '../intro_preview_kit/axiang/04_phone_distance_handoff.jpg', alt: '阿翔低頭緊握手機，手指停在已讀螢幕上方' }
      ],
      voicePath: './assets/voices/ax_n01.mp3',
      notifs: [
        { id: 'ip-notif-1', head: '💬 六年二班暑假群組', right: '14:19', msg: '<strong>阿凱</strong> 傳送了一張改圖照片', readPill: false },
        { id: 'ip-notif-2', head: '💬 六年二班暑假群組', right: '已讀 19（未回覆）', rightId: 'ip-read-cnt', msg: '左邊是好朋友，右邊是大笑的風向——你要按下去嗎？', readPill: true }
      ]
    }
  };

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
  let currentPerspective = null;
  let preloadedVoices = {};

  function detectChapter() {
    const path = String((window.location && window.location.pathname) || '');
    if (/\/xiaoyu(\/|$)/i.test(path)) return 'xiaoyu';
    if (/\/akai(\/|$)/i.test(path)) return 'akai';
    if (/\/axiang(\/|$)/i.test(path)) return 'axiang';
    return null;
  }

  function preloadAssets(perspective) {
    const cfg = PROLOGUES[perspective];
    if (!cfg) return;
    cfg.shots.forEach(function (s) {
      const img = new Image();
      img.src = s.src;
    });
    try {
      const a = new Audio(cfg.voicePath);
      a.preload = 'auto';
      preloadedVoices[perspective] = a;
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

  function startCicadas(vol) {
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
    master.gain.value = typeof vol === 'number' ? vol : 0.026;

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

  function playBounce(freqStart) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqStart || 165, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.14);
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.17);
  }

  function playClap() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.08), ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / 650);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1400;
    const g = ctx.createGain();
    g.gain.value = 0.45;
    src.connect(bp); bp.connect(g); g.connect(ctx.destination);
    src.start(now);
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

  function playShutter(vol, filterFreq) {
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
    const flt = ctx.createBiquadFilter();
    flt.type = filterFreq ? 'bandpass' : 'highpass';
    flt.frequency.value = filterFreq || 1800;
    const g = ctx.createGain();
    g.gain.value = typeof vol === 'number' ? vol : 0.55;
    src.connect(flt); flt.connect(g); g.connect(ctx.destination);
    src.start(now);
  }

  function playWhooshSend() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1280, now + 0.14);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.17);
  }

  function playDing(f1, f2, vol) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [f1 || 880, f2 || 1174.66].forEach(function (freq, idx) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);
      g.gain.setValueAtTime(typeof vol === 'number' ? vol : 0.16, now + idx * 0.085);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.22);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.24);
    });
  }

  function playHeartbeat(strength) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const s = typeof strength === 'number' ? strength : 1;
    [0, 0.22].forEach(function (off, i) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 64 : 52, now + off);
      osc.frequency.exponentialRampToValueAtTime(29, now + off + 0.16);
      g.gain.setValueAtTime((i === 0 ? 0.34 : 0.23) * s, now + off);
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

  function playVoice(perspective) {
    const cfg = PROLOGUES[perspective];
    if (!cfg || !soundEnabled) {
      voiceFinished = true;
      return;
    }
    stopVoice();
    voiceFinished = false;
    try {
      voiceAudio = preloadedVoices[perspective] || new Audio(cfg.voicePath);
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

  function ensureOverlay(perspective) {
    const cfg = PROLOGUES[perspective];
    let el = document.getElementById('ip-prologue-backdrop');
    if (el && currentPerspective === perspective) return el;
    if (el) el.remove();

    currentPerspective = perspective;
    el = document.createElement('div');
    el.id = 'ip-prologue-backdrop';
    el.className = 'ip-backdrop hidden ' + cfg.themeClass;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', cfg.ariaLabel);

    const shotsHtml = cfg.shots.map(function (s, idx) {
      return '<div id="ip-shot-' + (idx + 1) + '" class="ip-shot"><img src="' + s.src + '" alt="' + s.alt + '" /></div>';
    }).join('');

    const notifsHtml = cfg.notifs.map(function (n) {
      const rightClass = n.readPill ? 'ip-notif-read' : '';
      const rightIdAttr = n.rightId ? ' id="' + n.rightId + '"' : '';
      return '<div id="' + n.id + '" class="ip-notif-card">' +
        '<div class="ip-notif-head"><span>' + n.head + '</span><span' + rightIdAttr + ' class="' + rightClass + '">' + n.right + '</span></div>' +
        '<div class="ip-notif-msg">' + n.msg + '</div>' +
      '</div>';
    }).join('');

    el.innerHTML =
      '<div class="ip-stage">' +
        '<div class="ip-letterbox ip-letterbox-top"></div>' +
        '<div class="ip-letterbox ip-letterbox-bottom"></div>' +
        shotsHtml +
        '<div id="ip-vignette" class="ip-vignette"></div>' +
        '<div id="ip-flash" class="ip-flash"></div>' +
        '<div id="ip-cam-hud" class="ip-cam-hud">' +
          '<div class="ip-corner ip-tl"></div><div class="ip-corner ip-tr"></div>' +
          '<div class="ip-corner ip-bl"></div><div class="ip-corner ip-br"></div>' +
          '<div class="ip-rec">' + (cfg.camRecText || '') + '</div>' +
        '</div>' +
        '<div id="ip-timestamp" class="ip-timestamp"></div>' +
        '<button type="button" id="btn-ip-skip" class="ip-skip-btn">略過前導 ▸</button>' +
        '<div class="ip-notif-stack" aria-hidden="true">' + notifsHtml + '</div>' +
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
    const cfg = PROLOGUES[perspective];
    if (!cfg) {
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

    const el = ensureOverlay(perspective);
    const vig = el.querySelector('#ip-vignette');
    const flash = el.querySelector('#ip-flash');
    const camHud = el.querySelector('#ip-cam-hud');
    const ts = el.querySelector('#ip-timestamp');
    const sub = el.querySelector('#ip-subtitle-text');
    const fill = el.querySelector('#ip-progress-fill');

    vig.classList.remove('heavy');
    flash.classList.remove('pop', 'soft');
    camHud.classList.remove('show');
    ts.classList.remove('show');
    sub.classList.remove('show');
    fill.style.width = '0%';
    cfg.notifs.forEach(function (n) {
      const node = el.querySelector('#' + n.id);
      if (node) node.classList.remove('show');
    });

    const readCntInit = el.querySelector('#ip-read-cnt');
    if (readCntInit) {
      if (perspective === 'xiaoyu') readCntInit.textContent = '已讀 18';
      else if (perspective === 'akai') readCntInit.textContent = '已讀 22';
      else readCntInit.textContent = '已讀 19（未回覆）';
    }

    el.classList.remove('hidden', 'fading-out');

    function setShot(n) {
      for (let i = 1; i <= 4; i++) {
        const s = el.querySelector('#ip-shot-' + i);
        if (!s) continue;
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

    function triggerFlash(isSoft) {
      flash.classList.remove('pop', 'soft');
      void flash.offsetWidth;
      flash.classList.add(isSoft ? 'soft' : 'pop');
    }

    const startMs = performance.now();

    if (perspective === 'xiaoyu') {
      setShot(1);
      ts.textContent = '八月下旬・週五 14:15｜國小操場';
      ts.classList.add('show');
      setSub('開學前最後一個週五下午，我們約回學校操場打球……');
      startCicadas(0.028);
      playBounce(165);
      schedule(550, function () { playBounce(165); });
      schedule(1100, function () { playBounce(165); });

      schedule(1800, function () {
        setShot(2);
        ts.textContent = '週五 14:18｜籃球場邊線';
        playFallThud();
        setSub('我一腳踩滑，狼狽地摔在球場上……');
      });

      schedule(3500, function () {
        setShot(3);
        camHud.classList.add('show');
        setSub('沒有人過來扶我……阿凱笑著舉起了手機。');
      });
      schedule(4050, function () {
        triggerFlash(false);
        playShutter(0.55);
        fadeCicadas(0.008, 0.8);
      });

      schedule(4800, function () {
        setSub('「阿凱……那張照片可以刪掉嗎？我真的覺得很不舒服……」');
        playVoice('xiaoyu');
      });

      schedule(5600, function () {
        camHud.classList.remove('show');
        vig.classList.add('heavy');
        setShot(4);
        ts.textContent = '週五 14:20｜操場水泥看台';
        playHeartbeat(1);
      });
      schedule(6500, function () { el.querySelector('#ip-notif-1').classList.add('show'); playDing(); });
      schedule(7900, function () { el.querySelector('#ip-notif-2').classList.add('show'); playDing(); });
      schedule(9300, function () { el.querySelector('#ip-notif-3').classList.add('show'); playDing(); playHeartbeat(1); });
      schedule(10300, function () {
        const rc = el.querySelector('#ip-read-cnt');
        if (rc) rc.textContent = '已讀 24';
      });
    } else if (perspective === 'akai') {
      setShot(1);
      ts.textContent = '八月下旬・週五 14:15｜國小操場';
      ts.classList.add('show');
      setSub('暑假最後一個週五，只要我在場，操場上就永遠不缺笑聲……');
      startCicadas(0.025);
      schedule(480, playClap);

      schedule(1900, function () {
        setShot(2);
        camHud.classList.add('show');
        ts.textContent = '週五 14:18｜籃球場邊線';
        setSub('小宇一腳踩滑摔成那樣——手比腦袋還快，舉起手機就拍了下來！');
      });
      schedule(2900, function () {
        triggerFlash(false);
        playShutter(0.55);
      });

      schedule(3900, function () {
        camHud.classList.remove('show');
        setShot(3);
        ts.textContent = '週五 14:19｜跑道紅磚道';
        setSub('「快傳進班群啦！大家一定笑翻！」——手指輕輕一點。');
      });
      schedule(4650, function () {
        playWhooshSend();
        el.querySelector('#ip-notif-1').classList.add('show');
      });

      schedule(4800, function () {
        setSub('「哈哈哈！小宇你這張也太有梗了吧！開個玩笑而已，幹嘛那麼認真啦！」');
        playVoice('akai');
      });

      schedule(6600, function () {
        vig.classList.add('heavy');
        setShot(4);
        ts.textContent = '週五 14:20｜操場看台前';
        el.querySelector('#ip-notif-2').classList.add('show');
        playDing(784, 1046.5, 0.14);
      });
      schedule(8500, function () {
        el.querySelector('#ip-notif-3').classList.add('show');
        playDing(784, 1046.5, 0.14);
      });
    } else if (perspective === 'axiang') {
      setShot(1);
      ts.textContent = '八月下旬・週五 14:15｜操場紅磚道旁';
      ts.classList.add('show');
      setSub('週五下午我在場邊等大家打完球，本來以為只是平常的一天……');
      startCicadas(0.024);
      playBounce(155);
      schedule(650, function () { playBounce(155); });

      schedule(1900, function () {
        setShot(2);
        ts.textContent = '週五 14:18｜跑道與球場之間';
        setSub('小宇摔倒的那一秒，我本來想走過去扶他——腳步卻突然停住了。');
      });
      schedule(2950, function () {
        triggerFlash(true);
        playShutter(0.36, 2100);
      });

      schedule(4100, function () {
        setShot(3);
        ts.textContent = '週五 14:19｜看台與跑道之間';
        playHeartbeat(0.88);
      });

      schedule(4800, function () {
        setSub('「欸、阿凱……大家都在看耶……這樣……會不會有點太過分了？」');
        playVoice('axiang');
      });

      schedule(6400, function () {
        vig.classList.add('heavy');
        setShot(4);
        ts.textContent = '週五 14:20｜看台與跑道正中間';
        el.querySelector('#ip-notif-1').classList.add('show');
        playDing(880, 1174.66, 0.15);
      });
      schedule(8000, function () {
        el.querySelector('#ip-notif-2').classList.add('show');
        playDing(880, 1174.66, 0.15);
        playHeartbeat(0.88);
      });
    }

    schedule(cfg.durationMs, function () {
      timelineFinished = true;
      if (voiceFinished) complete(false);
    });
    schedule(cfg.durationMs + 4500, function () {
      if (running) complete(false);
    });

    function tick(now) {
      if (!running) return;
      const elapsed = Math.min(cfg.durationMs, now - startMs);
      fill.style.width = ((elapsed / cfg.durationMs) * 100).toFixed(1) + '%';
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  const detected = detectChapter();
  if (detected) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { preloadAssets(detected); });
    } else {
      preloadAssets(detected);
    }
  }

  return {
    play: play,
    stop: stop,
    isPlaying: function () { return running; }
  };
})();
