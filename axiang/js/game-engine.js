/**
 * 《已讀的距離：阿翔的暑假最後五天》阿翔視角 3D 電影感敘事核心引擎（暑假版）
 */

(function () {
  const DATA = window.STORY_DATA;
  const AUDIO = window.AudioEngine;
  const VOICE = window.VoiceEngine;

  const SAVE_KEY = 'sel_summer_axiang_save_v1';
  const UNLOCK_KEY = 'sel_summer_axiang_endings_v1';
  const EXPLORE_KEY = 'sel_summer_axiang_explored_v1';

  const el = {
    stage3d: document.getElementById('stage-3d'),
    layerA: document.getElementById('scene-layer-a'),
    layerB: document.getElementById('scene-layer-b'),
    canvas: document.getElementById('atmosphere-canvas'),
    fxFlash: document.getElementById('fx-flash'),
    topBar: document.getElementById('top-letterbox'),
    hudNodeCode: document.getElementById('hud-node-code'),
    hudTimeLoc: document.getElementById('hud-time-loc'),
    barConscience: document.getElementById('bar-conscience'),
    valConscience: document.getElementById('val-conscience'),
    barRisk: document.getElementById('bar-risk'),
    valRisk: document.getElementById('val-risk'),
    valCourage: document.getElementById('val-courage'),
    btnTogglePhone: document.getElementById('btn-toggle-phone'),
    btnImmersion: document.getElementById('btn-immersion'),
    btnVoice: document.getElementById('btn-voice'),
    btnMute: document.getElementById('btn-mute'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnPopout: document.getElementById('btn-popout'),
    btnTeacherDrawer: document.getElementById('btn-teacher-drawer'),
    toast: document.getElementById('consequence-toast'),
    toastText: document.getElementById('toast-text'),
    phonePanel: document.getElementById('phone-stage-panel'),
    phoneClock: document.getElementById('phone-clock'),
    phoneTitle: document.getElementById('phone-title'),
    phoneSub: document.getElementById('phone-sub'),
    phoneBody: document.getElementById('phone-body'),
    phoneReadCount: document.getElementById('phone-read-count'),
    phoneSysNote: document.getElementById('phone-sys-note'),
    btnClosePhone: document.getElementById('btn-close-phone'),
    narrativeOverlay: document.getElementById('narrative-overlay'),
    innerWhisper: document.getElementById('inner-whisper'),
    voiceWave: document.getElementById('voice-wave'),
    beatEmotionPill: document.getElementById('beat-emotion-pill'),
    btnReplayVoice: document.getElementById('btn-replay-voice'),
    beatSceneTitle: document.getElementById('beat-scene-title'),
    beatBranchBadge: document.getElementById('beat-branch-badge'),
    monologueBox: document.getElementById('monologue-box'),
    choiceSection: document.getElementById('choice-section'),
    choicesGrid: document.getElementById('choices-grid'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackText: document.getElementById('feedback-text'),
    deltaPills: document.getElementById('delta-pills'),
    btnNextNode: document.getElementById('btn-next-node'),
    titleScreen: document.getElementById('title-screen'),
    btnStartNew: document.getElementById('btn-start-new'),
    btnResumeSave: document.getElementById('btn-resume-save'),
    btnOpenDebriefTitle: document.getElementById('btn-open-debrief-from-title'),
    btnTitlePopout: document.getElementById('btn-title-popout'),
    titleUnlockedHint: document.getElementById('title-unlocked-hint'),
    chapterCard: document.getElementById('chapter-card'),
    chapterTag: document.getElementById('chapter-tag'),
    chapterTitle: document.getElementById('chapter-title'),
    chapterSub: document.getElementById('chapter-sub'),
    endingScreen: document.getElementById('ending-screen'),
    endingHero: document.getElementById('ending-hero'),
    endingKicker: document.getElementById('ending-kicker'),
    endingTitle: document.getElementById('ending-title'),
    endingBody: document.getElementById('ending-body'),
    endingEpilogue: document.getElementById('ending-epilogue'),
    btnEndingVoiceReplay: document.getElementById('btn-ending-voice-replay'),
    tabTrajectory: document.getElementById('tab-trajectory'),
    tabSel: document.getElementById('tab-sel'),
    tabFlowchart: document.getElementById('tab-flowchart'),
    tabPledge: document.getElementById('tab-pledge'),
    tabDebrief: document.getElementById('tab-debrief'),
    tabGallery: document.getElementById('tab-gallery'),
    btnEndingReplay: document.getElementById('btn-ending-replay'),
    btnEndingTitle: document.getElementById('btn-ending-title'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    btnDrawerRestart: document.getElementById('btn-drawer-restart'),
    btnDrawerDebrief: document.getElementById('btn-drawer-debrief'),
    btnDrawerUnlockAll: document.getElementById('btn-drawer-unlock-all'),
    voiceSelect: document.getElementById('voice-select'),
    voiceRateSlider: document.getElementById('voice-rate-slider'),
    voiceRateLabel: document.getElementById('voice-rate-label'),
    drawerNodeList: document.getElementById('drawer-node-list')
  };

  function createInitialState() {
    return {
      currentNodeId: 'node_01',
      conscience: 35,
      risk: 15,
      courage: 0,
      sel: window.SelEngine ? window.SelEngine.createInitialSelState() : null,
      flags: {
        stoodUpPublicly: false,
        supportedPrivately: false,
        ralliedAllies: false,
        ignoredSilently: false,
        joinedMocking: false,
        becameTarget: false,
        retreatedInFear: false,
        lunchChoice: 'cram'
      },
      stats: {
        rally: 0,
        privateHelp: 0,
        publicStand: 0,
        targeted: 0,
        fear: 0,
        ignore: 0,
        mock: 0
      },
      seenChapters: {},
      history: [
        {
          nodeCode: '初始',
          title: '週五暑假校園打球站在中間',
          choiceKey: '-',
          choiceText: '故事開始',
          conscience: 35,
          risk: 15,
          courage: 0
        }
      ],
      finalChoiceKey: null
    };
  }

  let state = createInitialState();
  let mode = 'title';
  let pendingNext = null;
  let pendingFinalChoiceKey = null;
  let activeLayer = 'a';
  let currentSceneId = null;
  let phoneManualHidden = false;
  let toastTimer = null;
  let chapterTimer = null;
  let chapterCallback = null;
  let readCounterTimer = null;
  let titleBgTimer = null;
  let currentNodeVoicePayload = null;
  let currentEndingVoicePayload = null;
  const preloadedScenes = {};
  const isEmbeddedIframe = (function () {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  })();

  function preloadScene(sceneId) {
    if (!sceneId || preloadedScenes[sceneId]) return;
    const sc = DATA.SCENES[sceneId];
    if (!sc || !sc.image) return;
    preloadedScenes[sceneId] = true;
    const img = new Image();
    img.decoding = 'async';
    img.src = sc.image;
  }

  function preloadUpcomingForNode(nodeId) {
    const node = DATA.NODES[nodeId];
    if (!node) return;
    preloadScene(node.scene);
    if (Array.isArray(node.choices)) {
      node.choices.forEach(function (ch) {
        if (ch.next && DATA.NODES[ch.next]) {
          preloadScene(DATA.NODES[ch.next].scene);
        }
      });
    }
  }

  function startBackgroundPreloadQueue() {
    const allSceneIds = Object.keys(DATA.SCENES);
    let idx = 0;
    function loadNext() {
      if (idx >= allSceneIds.length) return;
      preloadScene(allSceneIds[idx++]);
      setTimeout(loadNext, 320);
    }
    setTimeout(loadNext, 1200);
  }

  function openStandaloneWindow() {
    const base = window.location.href.split('#')[0];
    const hash = mode === 'playing' || mode === 'feedback' ? '#' + state.currentNodeId : '';
    window.open(base + hash, '_blank', 'noopener');
  }

  function toggleFullscreen() {
    const docEl = document.documentElement;
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);

    if (isFs) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (exitFn) exitFn.call(document);
      return;
    }

    const reqFn = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (reqFn) {
      try {
        const res = reqFn.call(docEl);
        if (res && typeof res.catch === 'function') {
          res.catch(function () {
            if (isEmbeddedIframe) {
              showToast('協作平台內嵌框限制全螢幕，已為你另開全螢幕分頁');
              openStandaloneWindow();
            }
          });
        }
      } catch (e) {
        if (isEmbeddedIframe) openStandaloneWindow();
      }
    } else if (isEmbeddedIframe) {
      openStandaloneWindow();
    }
  }

  function syncFullscreenButton() {
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    el.btnFullscreen.textContent = isFs ? '✕ 退出全螢幕' : '⛶ 全螢幕';
    el.btnFullscreen.classList.toggle('active', isFs);
  }

  const cam = {
    targetRx: 0,
    targetRy: 0,
    targetTx: 0,
    targetTy: 0,
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0
  };

  const particles = [];
  let atmosphereMode = 'sun-dust';
  const ctx2d = el.canvas.getContext('2d');

  function initParticles() {
    resizeCanvas();
    particles.length = 0;
    for (let i = 0; i < 42; i++) {
      particles.push({
        x: Math.random() * el.canvas.width,
        y: Math.random() * el.canvas.height,
        r: 0.9 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.08 - Math.random() * 0.25,
        alpha: 0.14 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resizeCanvas() {
    el.canvas.width = window.innerWidth;
    el.canvas.height = window.innerHeight;
  }

  function getParticleColor() {
    switch (atmosphereMode) {
      case 'sun-dust':
      case 'dusk-dust':
        return '253, 224, 171';
      case 'lamp-motes':
        return '254, 240, 199';
      case 'midnight-blue':
        return '147, 197, 253';
      case 'twilight-wind':
        return '153, 246, 228';
      default:
        return '226, 232, 240';
    }
  }

  function renderLoop(now) {
    const breathY = Math.sin(now * 0.00065) * 2.2;
    const breathRx = Math.cos(now * 0.0005) * 0.22;

    cam.rx += (cam.targetRx + breathRx - cam.rx) * 0.06;
    cam.ry += (cam.targetRy - cam.ry) * 0.06;
    cam.tx += (cam.targetTx - cam.tx) * 0.06;
    cam.ty += (cam.targetTy + breathY - cam.ty) * 0.06;

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--cam-rx', cam.rx.toFixed(3) + 'deg');
    rootStyle.setProperty('--cam-ry', cam.ry.toFixed(3) + 'deg');
    rootStyle.setProperty('--cam-tx', cam.tx.toFixed(2) + 'px');
    rootStyle.setProperty('--cam-ty', cam.ty.toFixed(2) + 'px');

    if (ctx2d) {
      ctx2d.clearRect(0, 0, el.canvas.width, el.canvas.height);
      const rgb = getParticleColor();
      const windX = atmosphereMode === 'twilight-wind' ? -0.55 : 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + windX + Math.sin(now * 0.0008 + p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = el.canvas.height + 10;
          p.x = Math.random() * el.canvas.width;
        }
        if (p.x < -10) p.x = el.canvas.width + 10;
        if (p.x > el.canvas.width + 10) p.x = -10;

        const flicker = 0.65 + 0.35 * Math.sin(now * 0.0018 + p.phase);
        ctx2d.beginPath();
        ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx2d.fillStyle = 'rgba(' + rgb + ', ' + (p.alpha * flicker).toFixed(3) + ')';
        ctx2d.fill();
      }
    }

    requestAnimationFrame(renderLoop);
  }

  function setScene(sceneId) {
    const sc = DATA.SCENES[sceneId];
    if (!sc) return;
    if (currentSceneId === sceneId) return;
    currentSceneId = sceneId;
    atmosphereMode = sc.atmosphere || 'classroom-dust';

    const incoming = activeLayer === 'a' ? el.layerB : el.layerA;
    const outgoing = activeLayer === 'a' ? el.layerA : el.layerB;
    activeLayer = activeLayer === 'a' ? 'b' : 'a';

    incoming.className = 'scene-layer cam-' + (sc.camera || 'subtle-drift');
    incoming.style.backgroundImage = 'url("' + sc.image + '")';
    incoming.style.backgroundPosition = sc.focusX + '% ' + sc.focusY + '%';

    void incoming.offsetWidth;
    incoming.classList.add('active');
    outgoing.classList.remove('active');
  }

  function applyPsychologicalVisuals() {
    // 鎖定全片與第一幕一致的明亮清晰度，不隨進度變暗
    const rs = document.documentElement.style;
    rs.setProperty('--sat-level', '1.020');
    rs.setProperty('--bright-level', '0.980');
    rs.setProperty('--contrast-level', '1.030');
    rs.setProperty('--vignette-opacity', '0.400');
    rs.setProperty('--cold-wash-opacity', '0.060');

    el.barConscience.style.width = state.conscience + '%';
    el.valConscience.textContent = state.conscience + '%';
    el.barRisk.style.width = state.risk + '%';
    el.valRisk.textContent = state.risk + '%';
    el.valCourage.textContent = state.courage + ' 次';

    AUDIO.updateAtmosphere(Math.max(state.conscience, state.risk));
  }

  function triggerFxFlash(type) {
    el.fxFlash.className = '';
    void el.fxFlash.offsetWidth;
    el.fxFlash.classList.add(type === 'danger' ? 'danger-flash' : 'shutter-flash');
  }

  function showToast(text, variant) {
    if (!text) return;
    clearTimeout(toastTimer);
    el.toastText.textContent = text;
    el.toast.className = 'show' + (variant ? ' ' + variant : '');
    toastTimer = setTimeout(function () {
      el.toast.classList.remove('show');
    }, 4600);
  }

  function renderPhone(phoneSpec) {
    clearInterval(readCounterTimer);
    if (!phoneSpec) {
      el.phonePanel.classList.add('phone-hidden');
      el.btnTogglePhone.disabled = true;
      el.btnTogglePhone.classList.remove('active');
      return;
    }

    el.btnTogglePhone.disabled = false;
    el.phoneClock.textContent = phoneSpec.time || phoneSpec.clock || '14:20';
    el.phoneTitle.textContent = phoneSpec.headerTitle || phoneSpec.title || '訊息';
    el.phoneSub.textContent = phoneSpec.headerSub || phoneSpec.sub || '';
    el.phoneSysNote.textContent = phoneSpec.systemNote || phoneSpec.sysNote || '';
    el.phoneBody.innerHTML = '';

    if (phoneSpec.mode === 'poll') {
      const card = document.createElement('div');
      card.className = 'poll-card';
      let optsHtml = '';
      phoneSpec.pollOptions.forEach(function (opt) {
        optsHtml +=
          '<div class="poll-opt">' +
          '<div class="poll-opt-row"><span>' + escapeHtml(opt.label) + '</span><span>' + opt.votes + ' 票</span></div>' +
          '<div class="poll-bar"><div class="poll-bar-fill" style="width:' + opt.pct + '%"></div></div>' +
          '</div>';
      });
      card.innerHTML =
        '<div style="font-size:11px;color:#fca5a5;">📊 群組即時投票進行中</div>' +
        '<div class="poll-q">' + escapeHtml(phoneSpec.pollQuestion) + '</div>' +
        optsHtml;
      el.phoneBody.appendChild(card);
    } else if (phoneSpec.messages) {
      phoneSpec.messages.forEach(function (msg, idx) {
        const delayStyle = 'animation-delay:' + idx * 80 + 'ms;';
        if (msg.type === 'system') {
          const pill = document.createElement('div');
          pill.className = 'chat-system-pill';
          pill.style.cssText = delayStyle;
          pill.textContent = msg.text;
          el.phoneBody.appendChild(pill);
          return;
        }
        if (msg.type === 'alert') {
          const alertCard = document.createElement('div');
          alertCard.className = 'chat-alert-card';
          alertCard.style.cssText = delayStyle;
          alertCard.innerHTML =
            '<div class="chat-alert-title">' + escapeHtml(msg.title || msg.sender) + '</div>' +
            '<div class="chat-alert-body">' + escapeHtml(msg.text) + '</div>';
          el.phoneBody.appendChild(alertCard);
          return;
        }

        const row = document.createElement('div');
        row.className = 'chat-row' + (msg.isSelf ? ' self' : '');
        row.style.cssText = delayStyle;

        const avatarHtml = msg.isSelf
          ? ''
          : '<div class="chat-avatar" style="background:' + (msg.color || '#64748b') + ';">' +
            escapeHtml(msg.avatar || '匿') +
            '</div>';

        let bodyHtml = '';
        if (msg.type === 'meme') {
          bodyHtml =
            '<div class="chat-meme-card">' +
            '<div class="chat-meme-badge">🖼️ ' + escapeHtml(msg.filename) + '</div>' +
            '<div class="chat-meme-caption">' + escapeHtml(msg.caption) + '</div>' +
            '</div>';
        } else {
          bodyHtml = '<div class="chat-bubble">' + escapeHtml(msg.text) + '</div>';
        }

        row.innerHTML =
          avatarHtml +
          '<div class="chat-content">' +
          (!msg.isSelf ? '<div class="chat-sender">' + escapeHtml(msg.sender) + '</div>' : '') +
          bodyHtml +
          '<div class="chat-time">' + escapeHtml(msg.time || '') + '</div>' +
          '</div>';
        el.phoneBody.appendChild(row);
      });
    }

    if (typeof phoneSpec.readCount === 'number') {
      const target = phoneSpec.readCount;
      if (target === 0) {
        el.phoneReadCount.textContent = '已讀 0';
        el.phoneReadCount.style.color = '#94a3b8';
      } else {
        el.phoneReadCount.style.color = '#5eead4';
        let cur = Math.max(1, target - 5);
        el.phoneReadCount.textContent = '已讀 ' + cur;
        readCounterTimer = setInterval(function () {
          cur++;
          el.phoneReadCount.textContent = '已讀 ' + cur;
          if (cur >= target) clearInterval(readCounterTimer);
        }, 280);
      }
    } else {
      el.phoneReadCount.textContent = '';
    }

    if (!phoneManualHidden) {
      el.phonePanel.classList.remove('phone-hidden');
      el.btnTogglePhone.classList.add('active');
      el.phonePanel.classList.remove('vibrate');
      void el.phonePanel.offsetWidth;
      el.phonePanel.classList.add('vibrate');
      el.phoneBody.scrollTop = 0;
    }
  }

  function showChapterCard(chapterKey, onDone) {
    const ch = DATA.CHAPTERS[chapterKey];
    if (!ch) {
      onDone();
      return;
    }
    mode = 'chapter';
    chapterCallback = onDone;
    el.chapterTag.textContent = ch.tag;
    el.chapterTitle.textContent = ch.title;
    el.chapterSub.textContent = ch.subtitle;
    el.chapterCard.classList.add('visible');
    AUDIO.playChapterChime();

    clearTimeout(chapterTimer);
    chapterTimer = setTimeout(dismissChapterCard, 2700);
  }

  function dismissChapterCard() {
    if (mode !== 'chapter') return;
    clearTimeout(chapterTimer);
    el.chapterCard.classList.remove('visible');
    const cb = chapterCallback;
    chapterCallback = null;
    if (cb) cb();
  }

  function enterNode(nodeId, options) {
    options = options || {};
    const node = DATA.NODES[nodeId];
    if (!node) return;

    VOICE.stop();
    if (window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();

    state.currentNodeId = nodeId;
    recordExploredNode(nodeId);
    saveProgress();

    if (node.chapter && !state.seenChapters[node.chapter] && !options.skipChapterCard) {
      state.seenChapters[node.chapter] = true;
      setScene(node.scene);
      showChapterCard(node.chapter, function () {
        renderNodeContent(node, options);
      });
      return;
    }

    if (node.chapter) {
      state.seenChapters[node.chapter] = true;
    }
    renderNodeContent(node, options);
  }

  function renderNodeContent(node, renderOpts) {
    const rOpts = renderOpts || {};
    mode = 'playing';
    if (window.PrevChoiceHistory) window.PrevChoiceHistory.update(state.history);
    if (window.PhoneReplyFX) window.PhoneReplyFX.clear();
    if (window.ExitGuard) window.ExitGuard.setPlaying(true, node.code);
    pendingNext = null;
    pendingFinalChoiceKey = null;
    VOICE.stop();

    el.topBar.classList.remove('hidden');
    el.narrativeOverlay.classList.remove('hidden');
    el.endingScreen.classList.add('hidden');

    setScene(node.scene);
    preloadUpcomingForNode(node.id);
    applyPsychologicalVisuals();

    if (node.sfx === 'bell') {
      AUDIO.playSchoolBell();
    } else if (node.sfx === 'buzz') {
      setTimeout(function () {
        AUDIO.playMessageBuzz();
      }, 220);
    }

    el.hudNodeCode.textContent = node.code;
    el.hudTimeLoc.textContent = node.time + '｜' + node.location;
    el.beatSceneTitle.textContent = node.title;

    const emotionKey = node.emotion || 'torn';
    el.beatEmotionPill.textContent = VOICE.getEmotionLabel(emotionKey);
    el.beatEmotionPill.setAttribute('data-emotion', emotionKey);

    if (node.innerWhisper) {
      el.innerWhisper.textContent = '「' + node.innerWhisper + '」';
      el.innerWhisper.classList.remove('hidden');
      el.innerWhisper.style.animation = 'none';
      void el.innerWhisper.offsetWidth;
      el.innerWhisper.style.animation = '';
    } else {
      el.innerWhisper.classList.add('hidden');
    }

    if (el.beatBranchBadge) {
      el.beatBranchBadge.textContent = '';
      el.beatBranchBadge.classList.add('hidden');
    }

    const phoneSpec = typeof node.dynamicPhone === 'function' ? node.dynamicPhone(state) : node.phone;
    el.phonePanel.classList.toggle('phone-left', !!(phoneSpec && phoneSpec.position === 'left'));
    renderPhone(phoneSpec);

    const lines =
      typeof node.dynamicMonologue === 'function'
        ? node.dynamicMonologue(state)
        : Array.isArray(node.monologueLines)
        ? node.monologueLines
        : [node.monologue || ''];

    el.monologueBox.classList.remove('narrating');
    el.monologueBox.innerHTML = lines
      .map(function (line, i) {
        const prefix = i === 0 ? '「' : '';
        const suffix = i === lines.length - 1 ? '」' : '';
        return '<span class="mono-sentence" data-idx="' + i + '">' + prefix + escapeHtml(line) + suffix + '</span>';
      })
      .join('');

    el.feedbackPanel.classList.add('hidden');
    el.choiceSection.classList.remove('hidden');

    el.choicesGrid.innerHTML = '';
    node.choices.forEach(function (choice) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-pill';
      btn.setAttribute('data-key', choice.key);
      const osText = window.SelChoiceOS ? window.SelChoiceOS.getInnerOS('axiang', node.id, choice) : '';
      btn.innerHTML =
        '<div class="choice-pill-main">' +
          '<span class="choice-keycap">' + choice.key + '</span>' +
          '<span class="choice-text">' + escapeHtml(choice.text) + '</span>' +
        '</div>' +
        (osText ? '<div class="choice-inner-os">💭 ' + escapeHtml(osText) + '</div>' : '');

      btn.addEventListener('mouseenter', function () {
        AUDIO.playUiHover();
      });
      btn.addEventListener('click', function () {
        handleChoice(node, choice);
      });
      el.choicesGrid.appendChild(btn);
    });

    refreshDrawerActiveNode();

    if (window.EmpathyFX) {
      clearInterval(readCounterTimer);
      window.EmpathyFX.onEnterNode({
        perspective: 'axiang',
        node: node,
        state: state,
        phonePanel: el.phonePanel,
        phoneSpec: phoneSpec,
        choiceSection: el.choiceSection,
        readCountEl: el.phoneReadCount,
        audio: AUDIO
      });
    }

    if (window.SelEngine) {
      window.SelEngine.mountNodeWidgets({
        perspective: 'axiang',
        node: node,
        state: state,
        phonePanel: el.phonePanel,
        audio: AUDIO,
        applyOverrideScene: function (imgUrl) {
          const curLayer = activeLayer === 'a' ? el.layerA : el.layerB;
          if (curLayer && imgUrl) {
            curLayer.style.backgroundImage = 'url("' + imgUrl + '")';
            currentSceneId = '__sel_override__';
          }
        }
      });
    }
    if (window.LearningAnalytics) window.LearningAnalytics.markNodeEnter('axiang', node.id);

    currentNodeVoicePayload = {
      lines: lines,
      emotion: emotionKey,
      helplessness: state.conscience,
      onSentence: function (activeIdx) {
        updateMonologueHighlight(activeIdx);
      }
    };

    let chainedBySpoken = false;
    if (window.EmpathyFX && typeof window.EmpathyFX.setupSpokenDialogue === 'function') {
      chainedBySpoken = window.EmpathyFX.setupSpokenDialogue({
        perspective: 'axiang',
        node: node,
        audio: AUDIO,
        voice: VOICE,
        voiceEnabled: rOpts.skipInitialSpoken ? false : VOICE.isEnabled(),
        onSpokenComplete: function () {
          if (mode !== 'playing' || state.currentNodeId !== node.id) return;
          if (VOICE.isEnabled()) {
            setTimeout(function () {
              if (mode !== 'playing' || state.currentNodeId !== node.id) return;
              VOICE.speak(currentNodeVoicePayload);
            }, 160);
          }
        }
      });
    }

    if (VOICE.isEnabled() && !chainedBySpoken) {
      setTimeout(function () {
        if (mode !== 'playing' || state.currentNodeId !== node.id) return;
        VOICE.speak(currentNodeVoicePayload);
      }, 240);
    }
  }

  function updateMonologueHighlight(activeIdx) {
    const spans = el.monologueBox.querySelectorAll('.mono-sentence');
    if (activeIdx < 0) {
      el.monologueBox.classList.remove('narrating');
      spans.forEach(function (sp) {
        sp.classList.remove('speaking', 'spoken');
      });
      return;
    }
    el.monologueBox.classList.add('narrating');
    spans.forEach(function (sp, idx) {
      sp.classList.toggle('speaking', idx === activeIdx);
      sp.classList.toggle('spoken', idx < activeIdx);
    });
  }

  function handleChoice(node, choice) {
    if (mode !== 'playing') return;
    mode = 'feedback';
    if (window.EmpathyFX) window.EmpathyFX.onChoiceSelected(el.choiceSection, AUDIO);
    if (window.SelEngine) {
      window.SelEngine.recordChoice('axiang', node, choice, state);
      window.SelEngine.clearNodeWidgets();
    }
    VOICE.stop();
    updateMonologueHighlight(-1);

    const d = choice.delta || { conscience: 0, risk: 0, courage: 0 };
    state.conscience = clamp(state.conscience + (d.conscience || 0), 0, 100);
    state.risk = clamp(state.risk + (d.risk || 0), 0, 100);
    state.courage = Math.max(0, state.courage + (d.courage || 0));

    let toastVariant = '';
    if ((d.courage || 0) > 0) {
      toastVariant = 'evidence';
      AUDIO.playShutter();
    } else if ((d.risk || 0) >= 6 || (choice.setFlags && choice.setFlags.joinedMocking)) {
      toastVariant = 'danger';
      triggerFxFlash('danger');
      AUDIO.playDeleteShock();
    } else {
      AUDIO.playUiConfirm();
    }

    if (choice.setFlags) {
      if (!state.stats) {
        state.stats = { rally: 0, privateHelp: 0, publicStand: 0, targeted: 0, fear: 0, ignore: 0, mock: 0 };
      }
      Object.keys(choice.setFlags).forEach(function (k) {
        state.flags[k] = choice.setFlags[k];
      });
      if (choice.setFlags.ralliedAllies) state.stats.rally++;
      if (choice.setFlags.supportedPrivately) state.stats.privateHelp++;
      if (choice.setFlags.stoodUpPublicly) state.stats.publicStand++;
      if (choice.setFlags.becameTarget) state.stats.targeted++;
      if (choice.setFlags.retreatedInFear) state.stats.fear++;
      if (choice.setFlags.ignoredSilently) state.stats.ignore++;
      if (choice.setFlags.joinedMocking) state.stats.mock++;
    }

    recordExploredChoice(node.id, choice.key);
    state.history.push({
      nodeCode: node.code,
      title: node.title,
      choiceKey: choice.key,
      choiceText: choice.text,
      conscience: state.conscience,
      risk: state.risk,
      courage: state.courage
    });

    applyPsychologicalVisuals();
    showToast(choice.toast, toastVariant);

    const fb =
      typeof choice.dynamicFeedback === 'function'
        ? choice.dynamicFeedback(state)
        : choice.feedback;

    el.feedbackText.textContent = fb || '你把手機收進口袋，心裡的距離又悄悄移動了一步。';

    if (VOICE.isEnabled()) {
      const fbEmotion = (d.courage || 0) > 0 ? 'brave' : (d.risk || 0) >= 6 ? 'targeted' : node.emotion || 'torn';
      setTimeout(function () {
        if (mode !== 'feedback') return;
        VOICE.speak({
          lines: el.feedbackText.textContent,
          emotion: fbEmotion,
          helplessness: state.conscience
        });
      }, 240);
    }

    el.deltaPills.innerHTML = '';
    if (d.conscience) {
      el.deltaPills.appendChild(
        makeDeltaPill('內心掙扎 ' + (d.conscience > 0 ? '+' : '') + d.conscience + '%', d.conscience > 0 ? 'up-bad' : 'up-good')
      );
    }
    if (d.risk) {
      el.deltaPills.appendChild(
        makeDeltaPill('波及風險 ' + (d.risk > 0 ? '+' : '') + d.risk + '%', d.risk > 0 ? 'up-warn' : 'up-good')
      );
    }
    if (d.courage > 0) {
      el.deltaPills.appendChild(makeDeltaPill('聲援行動 +' + d.courage, 'up-good'));
    }

    if (window.PhoneReplyFX) window.PhoneReplyFX.trigger('axiang', node.id, choice.key);
    el.choiceSection.classList.add('hidden');
    el.feedbackPanel.classList.remove('hidden');

    if (choice.isFinal) {
      pendingFinalChoiceKey = choice.key;
      state.finalChoiceKey = choice.key;
      pendingNext = null;
      el.btnNextNode.textContent = '查看五日抉擇結局 ▸';
    } else {
      pendingNext = choice.next;
      el.btnNextNode.textContent = '繼續下個時刻 ▸';
    }

    saveProgress();
    if (window.LearningAnalytics) {
      window.LearningAnalytics.recordDecision({ perspective: 'axiang', node: node, choice: choice, state: state });
    }
  }

  function makeDeltaPill(text, cls) {
    const span = document.createElement('span');
    span.className = 'delta-pill ' + cls;
    span.textContent = text;
    return span;
  }

  function proceedAfterFeedback() {
    if (mode !== 'feedback') return;
    VOICE.stop();
    AUDIO.playUiConfirm();
    if (pendingFinalChoiceKey) {
      const ending = DATA.evaluateEnding(state, pendingFinalChoiceKey);
      showEndingScreen(ending);
    } else if (pendingNext) {
      enterNode(pendingNext);
    }
  }

  function showEndingScreen(ending, initialTab) {
    mode = 'ending';
    if (window.PrevChoiceHistory) window.PrevChoiceHistory.hide();
    if (window.PhoneReplyFX) window.PhoneReplyFX.clear();
    if (window.ExitGuard) window.ExitGuard.setPlaying(false);
    if (window.EmpathyFX) window.EmpathyFX.onExitGameplay(AUDIO);
    if (window.SelEngine) window.SelEngine.clearNodeWidgets();
    el.topBar.classList.add('hidden');
    el.narrativeOverlay.classList.add('hidden');
    el.phonePanel.classList.add('phone-hidden');
    el.titleScreen.classList.add('hidden');
    el.endingScreen.classList.remove('hidden');

    setScene('AX_S22');
    AUDIO.playChapterChime();

    if (ending) {
      unlockEnding(ending.id);
      if (window.LearningAnalytics) window.LearningAnalytics.recordEndingReached('axiang', ending, state);
      el.endingHero.classList.remove('hidden');
      el.endingHero.style.setProperty('--ending-accent', ending.accent);
      el.endingKicker.textContent = ending.number + '・' + ending.subtitle + '（阿翔視角・暑假篇）';
      el.endingTitle.textContent = ending.title;
      el.endingBody.textContent = ending.body;

      if (ending.epilogueLine) {
        el.endingEpilogue.textContent = ending.epilogueLine;
        el.endingEpilogue.classList.remove('hidden');
      } else {
        el.endingEpilogue.classList.add('hidden');
      }

      el.btnEndingVoiceReplay.classList.remove('hidden');
      const endingLines = [ending.number + '，' + ending.title, ending.body];
      if (ending.epilogueLine) endingLines.push(ending.epilogueLine);
      currentEndingVoicePayload = {
        lines: endingLines,
        emotion: ending.id === 'ending_1' || ending.id === 'ending_2' ? 'brave' : 'ending',
        helplessness: state.conscience
      };
      if (VOICE.isEnabled()) {
        setTimeout(function () {
          if (mode !== 'ending') return;
          VOICE.speak(currentEndingVoicePayload);
        }, 480);
      }
    } else {
      VOICE.stop();
      currentEndingVoicePayload = null;
      el.endingHero.classList.remove('hidden');
      el.endingHero.style.setProperty('--ending-accent', '#2dd4bf');
      el.endingKicker.textContent = '數位素養與網路霸凌防治教育・阿翔視角課後引導（暑假版）';
      el.endingTitle.textContent = '《已讀的距離：阿翔的暑假最後五天》課後教學復盤';
      el.endingBody.textContent =
        '本版本從「阿翔」第一人稱切入，讓學生身歷其境地在「挺身幫助、沉默無視、跟風助長、害怕波及」之間做出直覺選擇，理解沉默多數如何改變網路霸凌的走向，並可與小宇篇、阿凱篇進行三視角對照復盤。';
      el.endingEpilogue.classList.add('hidden');
      el.btnEndingVoiceReplay.classList.add('hidden');
    }

    renderTrajectoryTab();
    if (el.tabSel && window.SelEngine) {
      window.SelEngine.renderSelDashboardTab(el.tabSel, {
        perspective: 'axiang',
        state: state,
        endingTitle: ending ? ending.title : '',
        onJumpNode: function (nodeId) {
          AUDIO.startAmbient();
          el.endingScreen.classList.add('hidden');
          el.titleScreen.classList.add('hidden');
          enterNode(nodeId, { skipChapterCard: true });
        }
      });
    }
    renderFlowchartTab(ending ? ending.id : null);
    if (el.tabPledge && window.EmpathyFX) {
      window.EmpathyFX.renderPledgeTab(el.tabPledge, {
        perspective: 'axiang',
        endingTitle: ending ? ending.title : ''
      });
      if (window.SelEngine) window.SelEngine.enhancePledgeTab(el.tabPledge);
    }
    renderDebriefTab();
    renderGalleryTab(ending ? ending.id : null);
    switchEndingTab(initialTab || 'trajectory');
  }

  function renderFlowchartTab(currentEndingId) {
    if (!el.tabFlowchart || !window.FlowchartView) return;
    window.FlowchartView.render(el.tabFlowchart, {
      data: DATA,
      state: state,
      explored: getExploredLedger(),
      unlockedEndings: getUnlockedEndings(),
      currentEndingId: currentEndingId,
      onJumpNode: function (nodeId) {
        AUDIO.startAmbient();
        el.endingScreen.classList.add('hidden');
        el.titleScreen.classList.add('hidden');
        enterNode(nodeId, { skipChapterCard: true });
      }
    });
  }

  function renderTrajectoryTab() {
    const pts = state.history;
    const w = 860;
    const h = 190;
    const padL = 38;
    const padR = 18;
    const padT = 18;
    const padB = 26;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;

    const stepX = pts.length > 1 ? innerW / (pts.length - 1) : innerW;
    const mapY = function (v) {
      return padT + innerH - (Math.max(0, Math.min(100, v)) / 100) * innerH;
    };

    const conscienceLine = pts
      .map(function (p, i) {
        return (padL + i * stepX).toFixed(1) + ',' + mapY(p.conscience).toFixed(1);
      })
      .join(' ');
    const riskLine = pts
      .map(function (p, i) {
        return (padL + i * stepX).toFixed(1) + ',' + mapY(p.risk).toFixed(1);
      })
      .join(' ');

    let gridLines = '';
    [0, 25, 50, 75, 100].forEach(function (val) {
      const y = mapY(val).toFixed(1);
      gridLines +=
        '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />' +
        '<text x="' + (padL - 8) + '" y="' + (Number(y) + 4) + '" text-anchor="end" fill="#7f8ca0" font-size="11">' + val + '%</text>';
    });

    const flagChipsHtml = Object.keys(DATA.FLAG_META)
      .map(function (key) {
        const meta = DATA.FLAG_META[key];
        const active = !!state.flags[key];
        return (
          '<span class="flag-chip ' + (active ? '' : 'inactive') + '" title="' + escapeHtml(meta.desc) + '">' +
          (active ? '◆ 已觸發：' : '○ 未觸發：') +
          escapeHtml(meta.label) +
          '</span>'
        );
      })
      .join('');

    const historyHtml = pts
      .slice(1)
      .map(function (item) {
        return (
          '<div class="history-row">' +
          '<span class="history-node">' + escapeHtml(item.nodeCode) + ' [' + escapeHtml(item.choiceKey) + ']</span>' +
          '<span>' + escapeHtml(item.choiceText) + '</span>' +
          '</div>'
        );
      })
      .join('');

    el.tabTrajectory.innerHTML =
      '<div class="summary-stats-grid">' +
      '<div class="stat-card"><div class="stat-card-label">最終內心掙扎值</div><div class="stat-card-val" style="color:#f87171;">' + state.conscience + '%</div></div>' +
      '<div class="stat-card"><div class="stat-card-label">最終受波及風險</div><div class="stat-card-val" style="color:#fbbf24;">' + state.risk + '%</div></div>' +
      '<div class="stat-card"><div class="stat-card-label">實質聲援行動</div><div class="stat-card-val" style="color:#2dd4bf;">' + state.courage + ' 次</div></div>' +
      '</div>' +
      '<div class="chart-box">' +
      '<div class="chart-legend">' +
      '<span>阿翔五日心理變化曲線（共 ' + Math.max(0, pts.length - 1) + ' 次抉擇）</span>' +
      '<span><span style="color:#f87171;">● 內心掙扎值</span>　<span style="color:#fbbf24;">● 受波及風險</span></span>' +
      '</div>' +
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="auto" role="img" aria-label="阿翔五日心理變化折線圖">' +
      gridLines +
      '<polyline fill="none" stroke="#f87171" stroke-width="2.5" stroke-linejoin="round" points="' + conscienceLine + '" />' +
      '<polyline fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linejoin="round" points="' + riskLine + '" />' +
      '</svg>' +
      '</div>' +
      '<div style="font-size:13px;font-weight:700;color:#cbd5e1;margin-bottom:8px;">關鍵行動與立場旗標</div>' +
      '<div class="flags-grid">' + flagChipsHtml + '</div>' +
      '<div style="font-size:13px;font-weight:700;color:#cbd5e1;margin-bottom:8px;">你的五日抉擇紀錄</div>' +
      '<div class="history-list">' +
      (historyHtml || '<div style="color:var(--text-muted);font-size:13px;">尚未完成任何劇情抉擇。</div>') +
      '</div>';
  }

  function renderDebriefTab() {
    if (window.PersonalReflection && typeof window.PersonalReflection.renderStudentReflectionTab === 'function') {
      window.PersonalReflection.renderStudentReflectionTab(el.tabDebrief, 'axiang');
      return;
    }
    const cardsHtml = DATA.TEACHER_DISCUSSION.map(function (item) {
      return (
        '<div class="discussion-card">' +
        '<div class="discussion-title">討論題綱 ' + item.index + '｜' + escapeHtml(item.title) + '</div>' +
        '<div class="discussion-q">' + escapeHtml(item.question) + '</div>' +
        '<div class="discussion-focus"><strong>教學引導重點：</strong>' + escapeHtml(item.focus) + '</div>' +
        '</div>'
      );
    }).join('');

    el.tabDebrief.innerHTML =
      '<div style="margin-bottom:16px;font-size:14px;line-height:1.75;color:#cbd5e1;">' +
      '建議搭配《無聲的已讀（小宇暑假篇）》與《玩笑的重量（阿凱暑假篇）》進行三視角對照教學，於學生完成體驗後以大螢幕投影引導討論：' +
      '</div>' +
      cardsHtml;
  }

  function renderGalleryTab(currentEndingId) {
    const unlocked = getUnlockedEndings();
    const cardsHtml = Object.keys(DATA.ENDINGS)
      .map(function (id) {
        const end = DATA.ENDINGS[id];
        const isOpen = unlocked.indexOf(id) !== -1;
        const isCurrent = id === currentEndingId;
        return (
          '<div class="gallery-card ' + (isOpen ? '' : 'locked') + (isCurrent ? ' current' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:12px;font-weight:700;color:' + end.accent + ';">' + end.number + '・' + escapeHtml(end.subtitle) + '</span>' +
          '<span style="font-size:11px;color:var(--text-muted);">' + (isCurrent ? '本次達成' : isOpen ? '已解鎖' : '未解鎖') + '</span>' +
          '</div>' +
          '<div style="font-size:16px;font-weight:700;color:#fff;">' + (isOpen ? escapeHtml(end.title) : '《？？？》') + '</div>' +
          '<div style="font-size:13px;line-height:1.65;color:#cbd5e1;">' +
          (isOpen ? escapeHtml(end.body) : '觸發線索：' + escapeHtml(end.conditionHint)) +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    el.tabGallery.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">' +
      '<span style="font-size:13.5px;color:#cbd5e1;">已解鎖抉擇結局進度：<strong>' + unlocked.length + ' / 6</strong></span>' +
      '<button id="btn-gallery-unlock-all" class="hud-btn" type="button">教師模式：一次展開全部 6 種結局</button>' +
      '</div>' +
      '<div class="gallery-grid">' + cardsHtml + '</div>';

    const btnAll = document.getElementById('btn-gallery-unlock-all');
    if (btnAll) {
      btnAll.addEventListener('click', function () {
        unlockAllEndings();
        renderGalleryTab(currentEndingId);
      });
    }
  }

  function switchEndingTab(tabName) {
    document.querySelectorAll('.ending-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    el.tabTrajectory.classList.toggle('hidden', tabName !== 'trajectory');
    if (el.tabSel) el.tabSel.classList.toggle('hidden', tabName !== 'sel');
    if (el.tabFlowchart) el.tabFlowchart.classList.toggle('hidden', tabName !== 'flowchart');
    if (el.tabPledge) el.tabPledge.classList.toggle('hidden', tabName !== 'pledge');
    el.tabDebrief.classList.toggle('hidden', tabName !== 'debrief');
    el.tabGallery.classList.toggle('hidden', tabName !== 'gallery');
  }

  function buildTeacherDrawer() {
    el.drawerNodeList.innerHTML = '';
    DATA.NODE_ORDER.forEach(function (nodeId) {
      const node = DATA.NODES[nodeId];
      if (!node) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'node-jump-btn';
      btn.setAttribute('data-node-id', nodeId);
      btn.innerHTML =
        '<div class="node-jump-top"><span>' + escapeHtml(node.code) + '</span><span>' + escapeHtml(node.time) + '</span></div>' +
        '<div class="node-jump-title">' + escapeHtml(node.title) + '</div>';
      btn.addEventListener('click', function () {
        AUDIO.startAmbient();
        closeDrawer();
        el.titleScreen.classList.add('hidden');
        el.endingScreen.classList.add('hidden');
        stopTitleSlideshow();
        enterNode(nodeId, { skipChapterCard: true });
      });
      el.drawerNodeList.appendChild(btn);
    });
  }

  function refreshDrawerActiveNode() {
    document.querySelectorAll('.node-jump-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-node-id') === state.currentNodeId);
    });
  }

  function openDrawer() {
    refreshDrawerActiveNode();
    el.drawerBackdrop.classList.remove('hidden');
  }

  function closeDrawer() {
    el.drawerBackdrop.classList.add('hidden');
  }

  function saveProgress() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadSavedProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.currentNodeId && DATA.NODES[parsed.currentNodeId]) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function getExploredLedger() {
    try {
      const raw = localStorage.getItem(EXPLORE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.nodes) && Array.isArray(parsed.choices)) return parsed;
    } catch (e) {}
    return { nodes: [], choices: [] };
  }

  function recordExploredNode(nodeId) {
    if (!nodeId) return;
    const led = getExploredLedger();
    if (led.nodes.indexOf(nodeId) === -1) {
      led.nodes.push(nodeId);
      try { localStorage.setItem(EXPLORE_KEY, JSON.stringify(led)); } catch (e) {}
    }
  }

  function recordExploredChoice(nodeId, choiceKey) {
    if (!nodeId || !choiceKey) return;
    const key = nodeId + ':' + choiceKey;
    const led = getExploredLedger();
    if (led.nodes.indexOf(nodeId) === -1) led.nodes.push(nodeId);
    if (led.choices.indexOf(key) === -1) {
      led.choices.push(key);
      try { localStorage.setItem(EXPLORE_KEY, JSON.stringify(led)); } catch (e) {}
    }
  }

  function getUnlockedEndings() {
    try {
      const raw = localStorage.getItem(UNLOCK_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function unlockEnding(endingId) {
    const arr = getUnlockedEndings();
    if (arr.indexOf(endingId) === -1) {
      arr.push(endingId);
      try {
        localStorage.setItem(UNLOCK_KEY, JSON.stringify(arr));
      } catch (e) {}
    }
    updateTitleMeta();
  }

  function unlockAllEndings() {
    const allIds = Object.keys(DATA.ENDINGS);
    try {
      localStorage.setItem(UNLOCK_KEY, JSON.stringify(allIds));
    } catch (e) {}
    updateTitleMeta();
  }

  function updateTitleMeta() {
    const saved = loadSavedProgress();
    if (saved && saved.currentNodeId !== 'node_01' && DATA.NODES[saved.currentNodeId]) {
      const n = DATA.NODES[saved.currentNodeId];
      el.btnResumeSave.textContent = '繼續上次進度（' + n.code + '）';
      el.btnResumeSave.classList.remove('hidden');
      if (window.ExitGuard) window.ExitGuard.applyResumeEnhancement(true, n.code);
    } else {
      el.btnResumeSave.classList.add('hidden');
      if (window.ExitGuard) window.ExitGuard.applyResumeEnhancement(false, '');
    }

    const unlocked = getUnlockedEndings();
    el.titleUnlockedHint.textContent =
      unlocked.length > 0
        ? '目前本機已解鎖抉擇結局：' + unlocked.length + ' / 6'
        : '建議開啟音效與語音旁白全螢幕體驗・支援鍵盤 A/B/C/D 快速抉擇';
  }

  function startTitleSlideshow() {
    stopTitleSlideshow();
    const reel = ['AX_S01', 'AX_S03', 'AX_S14', 'AX_S15'];
    let idx = 0;
    setScene(reel[0]);
    titleBgTimer = setInterval(function () {
      idx = (idx + 1) % reel.length;
      setScene(reel[idx]);
    }, 6500);
  }

  function stopTitleSlideshow() {
    if (titleBgTimer) {
      clearInterval(titleBgTimer);
      titleBgTimer = null;
    }
  }

  function returnToTitle() {
    if (window.IntroPrologue) window.IntroPrologue.stop(false);
    if (window.PrevChoiceHistory) window.PrevChoiceHistory.hide();
    if (window.PhoneReplyFX) window.PhoneReplyFX.clear();
    if (window.ExitGuard) window.ExitGuard.setPlaying(false);
    VOICE.stop();
    if (window.EmpathyFX) window.EmpathyFX.onExitGameplay(AUDIO);
    if (window.SelEngine) window.SelEngine.clearNodeWidgets();
    mode = 'title';
    el.endingScreen.classList.add('hidden');
    el.topBar.classList.add('hidden');
    el.narrativeOverlay.classList.add('hidden');
    el.phonePanel.classList.add('phone-hidden');
    el.titleScreen.classList.remove('hidden');
    updateTitleMeta();
    startTitleSlideshow();
  }

  function startNewGame(opts) {
    const skipPrologue = !!(opts && opts.skipPrologue);
    stopTitleSlideshow();
    VOICE.stop();
    if (window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
    state = createInitialState();
    phoneManualHidden = false;
    el.titleScreen.classList.add('hidden');
    el.endingScreen.classList.add('hidden');

    if (!skipPrologue && window.IntroPrologue && typeof window.IntroPrologue.play === 'function') {
      mode = 'prologue';
      if (window.ExitGuard) window.ExitGuard.setPlaying(true, '');
      preloadScene('AX_S01');
      window.IntroPrologue.play('axiang', {
        muted: AUDIO.isMuted(),
        onComplete: function (info) {
          AUDIO.startAmbient();
          if (window.LearningAnalytics) window.LearningAnalytics.startPerspectiveSession('axiang');
          enterNode('node_01', {
            skipChapterCard: true,
            skipInitialSpoken: !(info && info.skipped)
          });
        }
      });
      return;
    }

    AUDIO.startAmbient();
    if (window.LearningAnalytics) window.LearningAnalytics.startPerspectiveSession('axiang');
    enterNode('node_01');
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function bindEvents() {
    window.addEventListener('mousemove', function (e) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      cam.targetRy = nx * 2.1;
      cam.targetRx = -ny * 1.5;
      cam.targetTx = -nx * 14;
      cam.targetTy = -ny * 10;
    });

    window.addEventListener('resize', resizeCanvas);

    el.btnStartNew.addEventListener('click', function () { startNewGame(); });
    el.btnResumeSave.addEventListener('click', function () {
      const saved = loadSavedProgress();
      if (!saved) {
        startNewGame();
        return;
      }
      AUDIO.startAmbient();
      stopTitleSlideshow();
      state = saved;
      el.titleScreen.classList.add('hidden');
      enterNode(state.currentNodeId, { skipChapterCard: true });
    });
    el.btnOpenDebriefTitle.addEventListener('click', function () {
      const openGuide = function () {
        if (window.PersonalReflection && typeof window.PersonalReflection.openTeacherGuideModal === 'function') {
          window.PersonalReflection.openTeacherGuideModal('axiang');
        } else {
          AUDIO.startAmbient();
          stopTitleSlideshow();
          showEndingScreen(null, 'debrief');
        }
      };
      if (window.LearningAnalytics && typeof window.LearningAnalytics.requireTeacherPasscode === 'function') {
        window.LearningAnalytics.requireTeacherPasscode(openGuide);
      } else {
        openGuide();
      }
    });

    el.btnFullscreen.addEventListener('click', toggleFullscreen);
    el.btnPopout.addEventListener('click', openStandaloneWindow);
    el.btnTitlePopout.addEventListener('click', openStandaloneWindow);
    document.addEventListener('fullscreenchange', syncFullscreenButton);
    document.addEventListener('webkitfullscreenchange', syncFullscreenButton);

    if (isEmbeddedIframe) {
      el.btnPopout.classList.remove('hidden');
      el.btnTitlePopout.classList.remove('hidden');
    }

    el.chapterCard.addEventListener('click', dismissChapterCard);
    el.btnNextNode.addEventListener('click', proceedAfterFeedback);

    el.btnTogglePhone.addEventListener('click', function () {
      phoneManualHidden = !phoneManualHidden;
      if (phoneManualHidden) {
        el.phonePanel.classList.add('phone-hidden');
        el.btnTogglePhone.classList.remove('active');
      } else {
        el.phonePanel.classList.remove('phone-hidden');
        el.btnTogglePhone.classList.add('active');
      }
    });

    el.btnClosePhone.addEventListener('click', function () {
      phoneManualHidden = true;
      el.phonePanel.classList.add('phone-hidden');
      el.btnTogglePhone.classList.remove('active');
    });

    el.btnImmersion.addEventListener('click', function () {
      const active = document.body.classList.toggle('immersion-mode');
      el.btnImmersion.classList.toggle('active', active);
      if (active && window.PrevChoiceHistory) window.PrevChoiceHistory.closeIfOpen();
    });

    el.btnMute.addEventListener('click', function () {
      const muted = AUDIO.toggleMute();
      if (muted && window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
      el.btnMute.textContent = muted ? '已靜音' : '音效開';
      el.btnMute.classList.toggle('active', muted);
    });

    function syncVoiceUi() {
      const on = VOICE.isEnabled() && VOICE.isSupported();
      el.btnVoice.textContent = on ? '旁白開' : '旁白關';
      el.btnVoice.classList.toggle('active', on);
    }

    el.btnVoice.addEventListener('click', function () {
      const enabledNow = VOICE.toggleEnabled();
      if (!enabledNow && window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
      syncVoiceUi();
    });

    el.btnReplayVoice.addEventListener('click', function () {
      if (window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
      if (!VOICE.isEnabled()) VOICE.toggleEnabled();
      if (currentNodeVoicePayload) {
        VOICE.speak(currentNodeVoicePayload);
      } else {
        VOICE.replay();
      }
      syncVoiceUi();
    });

    el.btnEndingVoiceReplay.addEventListener('click', function () {
      if (!VOICE.isEnabled()) VOICE.toggleEnabled();
      if (currentEndingVoicePayload) {
        VOICE.speak(currentEndingVoicePayload);
      } else {
        VOICE.replay();
      }
      syncVoiceUi();
    });

    el.voiceSelect.addEventListener('change', function () {
      VOICE.setVoiceURI(el.voiceSelect.value);
    });

    el.voiceRateSlider.addEventListener('input', function () {
      const offset = Number(el.voiceRateSlider.value);
      VOICE.setRateOffset(offset);
      const label = offset <= -0.1 ? '慢速沉重' : offset >= 0.1 ? '稍快節奏' : '標準自然';
      el.voiceRateLabel.textContent = label;
    });

    VOICE.setListeners({
      onStateChange: function (info) {
        el.voiceWave.classList.toggle('speaking', !!info.speaking);
      },
      onVoicesLoaded: function (voiceList, currentURI) {
        el.voiceSelect.innerHTML = '';
        if (!voiceList || voiceList.length === 0) {
          const opt = document.createElement('option');
          opt.value = '';
          opt.textContent = '（此瀏覽器未偵測到系統語音）';
          el.voiceSelect.appendChild(opt);
          return;
        }
        voiceList.forEach(function (v) {
          const opt = document.createElement('option');
          opt.value = v.voiceURI;
          opt.textContent = v.name + ' (' + v.lang + ')';
          if (v.voiceURI === currentURI) opt.selected = true;
          el.voiceSelect.appendChild(opt);
        });
      }
    });
    syncVoiceUi();

    el.btnTeacherDrawer.addEventListener('click', function () {
      if (window.LearningAnalytics && typeof window.LearningAnalytics.requireTeacherPasscode === 'function') {
        window.LearningAnalytics.requireTeacherPasscode(openDrawer);
      } else {
        openDrawer();
      }
    });
    el.btnCloseDrawer.addEventListener('click', closeDrawer);
    el.drawerBackdrop.addEventListener('click', function (e) {
      if (e.target === el.drawerBackdrop) closeDrawer();
    });
    el.btnDrawerRestart.addEventListener('click', function () {
      closeDrawer();
      startNewGame({ skipPrologue: true });
    });
    el.btnDrawerDebrief.addEventListener('click', function () {
      closeDrawer();
      if (window.PersonalReflection && typeof window.PersonalReflection.openTeacherGuideModal === 'function') {
        window.PersonalReflection.openTeacherGuideModal('axiang');
      } else {
        showEndingScreen(null, 'debrief');
      }
    });
    el.btnDrawerUnlockAll.addEventListener('click', function () {
      unlockAllEndings();
      showToast('已解鎖全部 6 種抉擇結局供課堂展示', 'evidence');
    });

    document.querySelectorAll('.ending-tab').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        switchEndingTab(tabBtn.getAttribute('data-tab'));
      });
    });
    el.btnEndingReplay.addEventListener('click', function () { startNewGame(); });
    el.btnEndingTitle.addEventListener('click', returnToTitle);

    window.addEventListener('keydown', function (e) {
      if (mode === 'prologue') {
        if (e.key === 'Escape' && window.IntroPrologue) {
          window.IntroPrologue.stop(true);
        }
        return;
      }
      if (document.querySelector('.la-modal-backdrop:not(.hidden)')) {
        return;
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT' || e.target.isContentEditable)) {
        return;
      }
      if (window.ExitGuard && window.ExitGuard.isModalOpen()) {
        if (e.key === 'Escape') window.ExitGuard.closeModalIfOpen();
        return;
      }
      if (e.key === 'Escape' && window.PrevChoiceHistory && window.PrevChoiceHistory.closeIfOpen()) {
        return;
      }
      if (!el.drawerBackdrop.classList.contains('hidden')) {
        if (e.key === 'Escape') closeDrawer();
        return;
      }

      if (mode === 'chapter' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        dismissChapterCard();
        return;
      }

      if (mode === 'feedback' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        proceedAfterFeedback();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        if (mode === 'playing') {
          if (window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
          if (!VOICE.isEnabled()) VOICE.toggleEnabled();
          if (currentNodeVoicePayload) VOICE.speak(currentNodeVoicePayload);
          else VOICE.replay();
          syncVoiceUi();
        } else if (mode === 'feedback') {
          if (!VOICE.isEnabled()) VOICE.toggleEnabled();
          VOICE.speak({
            lines: el.feedbackText.textContent,
            emotion: (DATA.NODES[state.currentNodeId] && DATA.NODES[state.currentNodeId].emotion) || 'torn',
            helplessness: state.conscience
          });
          syncVoiceUi();
        } else if (mode === 'ending' && currentEndingVoicePayload) {
          if (!VOICE.isEnabled()) VOICE.toggleEnabled();
          VOICE.speak(currentEndingVoicePayload);
          syncVoiceUi();
        }
        return;
      }

      if (e.key === 'v' || e.key === 'V') {
        if (mode === 'playing' || mode === 'feedback' || mode === 'ending') {
          const enabledNow = VOICE.toggleEnabled();
          if (!enabledNow && window.EmpathyFX) window.EmpathyFX.stopSpokenVoice();
          syncVoiceUi();
        }
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
        return;
      }

      if (mode === 'playing') {
        const keyMap = {
          a: 'A', A: 'A', '1': 'A',
          b: 'B', B: 'B', '2': 'B',
          c: 'C', C: 'C', '3': 'C',
          d: 'D', D: 'D', '4': 'D'
        };
        const targetKey = keyMap[e.key];
        if (targetKey) {
          const btn = el.choicesGrid.querySelector('.choice-pill[data-key="' + targetKey + '"]');
          if (btn) btn.click();
        }
      }
    });
  }

  function boot() {
    initParticles();
    buildTeacherDrawer();
    bindEvents();
    updateTitleMeta();
    if (window.LearningAnalytics) {
      window.LearningAnalytics.requireLoginIfNeeded();
      window.LearningAnalytics.onLoginChange(function () { updateTitleMeta(); });
    }

    const hash = (window.location.hash || '').replace(/^#/, '').trim();
    const canUseHash = !window.LearningAnalytics || window.LearningAnalytics.isTeacherAuthorized() || window.LearningAnalytics.isLoggedIn();
    if (hash === 'debrief' && canUseHash) {
      showEndingScreen(null, 'debrief');
    } else if (hash && DATA.NODES[hash] && canUseHash) {
      el.titleScreen.classList.add('hidden');
      enterNode(hash, { skipChapterCard: true });
    } else {
      startTitleSlideshow();
    }

    preloadScene('AX_S01');
    preloadScene('AX_S03');
    startBackgroundPreloadQueue();

    requestAnimationFrame(renderLoop);
  }

  boot();
})();
