/**
 * 羅生門「跨視角記憶迴響（Rashomon Echo）」遊戲內即時聯動模組
 * - 無侵入掛載於 xiaoyu / akai / axiang 三章節，絕不更動原本劇情邏輯
 * - 自動偵測其他視角解鎖狀態：首次盲測 100% 隱藏零暴雷；進入第 2、3 視角後於七大交會瞬間浮現「另一雙眼睛的記憶碎片」
 * - 支援卡片內直接播放他者此刻的 VoAI 真人口語（自動暫停當前旁白與口語，絕不疊音）
 * - 自動為三章節補齊「⌂ 換角色」HUD 按鈕、「← 返回三視角選擇首頁」與「🔄 切換其他同學視角」按鈕，及教師抽屜全顯開關
 */

window.RashomonEcho = (function () {
  const RD = window.RashomonData;
  if (!RD) return {};

  let activePerspective = null;
  let activeNodeId = null;
  let activeAudioEngine = null;
  let activeEchoAudio = null;
  let activePlayBtn = null;
  let isOpen = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stopEchoAudio() {
    if (activeEchoAudio) {
      try {
        activeEchoAudio.onended = null;
        activeEchoAudio.onerror = null;
        activeEchoAudio.pause();
        activeEchoAudio.currentTime = 0;
      } catch (e) {}
      activeEchoAudio = null;
      if (activeAudioEngine && typeof activeAudioEngine.setDucking === 'function') {
        activeAudioEngine.setDucking(false);
      }
    }
    if (activePlayBtn) {
      activePlayBtn.classList.remove('playing');
      activePlayBtn.textContent = activePlayBtn.getAttribute('data-idle-label') || '🎙️ 聽見此刻口語';
      activePlayBtn = null;
    }
  }

  function playEchoAudio(relPath, btn) {
    const isSame = activePlayBtn === btn && activeEchoAudio && !activeEchoAudio.paused;
    stopEchoAudio();
    if (isSame) return;

    // 防疊音：播放他者記憶口語前先停止當前章節口語與內心獨白
    if (window.EmpathyFX && typeof window.EmpathyFX.stopSpokenVoice === 'function') {
      window.EmpathyFX.stopSpokenVoice();
    }
    if (window.VoiceEngine && typeof window.VoiceEngine.stop === 'function') {
      window.VoiceEngine.stop();
    }
    if (activeAudioEngine && typeof activeAudioEngine.setDucking === 'function') {
      activeAudioEngine.setDucking(true);
    }

    const audio = new Audio('../' + relPath);
    audio.volume = 0.94;
    activeEchoAudio = audio;
    activePlayBtn = btn;
    btn.classList.add('playing');
    btn.textContent = '⏹ 停止播放';

    audio.onended = function () { stopEchoAudio(); };
    audio.onerror = function () { stopEchoAudio(); };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () { stopEchoAudio(); });
    }
    if (window.LearningAnalytics) {
      window.LearningAnalytics.recordInteraction(activePerspective, activeNodeId, 'rashomon_audio_play', relPath);
    }
  }

  function ensureDock() {
    let dock = document.getElementById('rashomon-echo-dock');
    if (dock) return dock;

    dock = document.createElement('aside');
    dock.id = 'rashomon-echo-dock';
    dock.className = 'rashomon-echo-dock hidden';
    dock.setAttribute('aria-label', '跨視角記憶迴響');
    dock.innerHTML =
      '<button id="rashomon-echo-pill" class="rashomon-echo-pill" type="button">' +
        '<span class="rashomon-echo-dot" aria-hidden="true"></span>' +
        '<span id="rashomon-echo-pill-text">🪞 記憶迴響</span>' +
      '</button>' +
      '<div id="rashomon-echo-card" class="rashomon-echo-card hidden"></div>';
    document.body.appendChild(dock);

    const pill = dock.querySelector('#rashomon-echo-pill');
    const card = dock.querySelector('#rashomon-echo-card');
    pill.addEventListener('click', function () {
      isOpen = !isOpen;
      pill.classList.toggle('open', isOpen);
      card.classList.toggle('hidden', !isOpen);
      if (!isOpen) stopEchoAudio();
      else if (window.LearningAnalytics) {
        window.LearningAnalytics.recordInteraction(activePerspective, activeNodeId, 'rashomon_echo_open', '點開跨視角羅生門記憶迴響');
      }
    });

    return dock;
  }

  function hideDock() {
    stopEchoAudio();
    isOpen = false;
    const dock = document.getElementById('rashomon-echo-dock');
    if (!dock) return;
    dock.classList.add('hidden');
    const pill = dock.querySelector('#rashomon-echo-pill');
    const card = dock.querySelector('#rashomon-echo-card');
    if (pill) pill.classList.remove('open');
    if (card) card.classList.add('hidden');
    document.body.classList.remove('rashomon-dock-right');
  }

  function renderForNode(perspective, nodeId, audioEngine, phoneSpec) {
    activePerspective = perspective;
    activeNodeId = nodeId;
    activeAudioEngine = audioEngine || window.AudioEngine || null;
    stopEchoAudio();

    const moment = RD.getMomentByNodeId(nodeId);
    if (!moment) {
      hideDock();
      return;
    }

    const otherIds = ['xiaoyu', 'akai', 'axiang'].filter(function (id) {
      return id !== perspective;
    });
    const unlockedOthers = otherIds.filter(function (oid) {
      return RD.isPerspectiveMomentUnlocked(oid, nodeId);
    });
    const lockedOthers = otherIds.filter(function (oid) {
      return unlockedOthers.indexOf(oid) === -1;
    });

    if (unlockedOthers.length === 0) {
      hideDock();
      return;
    }

    const dock = ensureDock();
    const pill = dock.querySelector('#rashomon-echo-pill');
    const pillText = dock.querySelector('#rashomon-echo-pill-text');
    const card = dock.querySelector('#rashomon-echo-card');

    // 避開少數左側手機節點
    document.body.classList.toggle('rashomon-dock-right', !!(phoneSpec && phoneSpec.position === 'left'));

    const names = unlockedOthers.map(function (oid) { return RD.CHARACTERS[oid].name; }).join('・');
    pillText.textContent = '🪞 記憶迴響｜同一秒的' + names;
    isOpen = false;
    pill.classList.remove('open');
    card.classList.add('hidden');

    let fragHtml =
      '<div class="rashomon-card-head">' +
        '<div>' +
          '<div class="rashomon-card-kicker">RASHOMON ECHO // 同一秒的另一雙眼睛</div>' +
          '<div class="rashomon-card-title">' + escapeHtml(moment.title) + '</div>' +
        '</div>' +
        '<button type="button" class="rashomon-card-close" id="btn-close-rashomon-card">✕</button>' +
      '</div>';

    unlockedOthers.forEach(function (oid) {
      const charInfo = RD.CHARACTERS[oid];
      const spec = moment.perspectives[oid];
      const idleLabel = '🎙️ 聽見' + charInfo.name + '此刻說的話';
      const audioRow = spec.audio
        ? '<div class="rashomon-frag-audio-row">' +
            '<div class="rashomon-frag-quote">' + escapeHtml(spec.spokenLine) + '</div>' +
            '<button type="button" class="rashomon-frag-play" data-audio="' + escapeHtml(spec.audio) + '" data-idle-label="' + escapeHtml(idleLabel) + '">' + escapeHtml(idleLabel) + '</button>' +
          '</div>'
        : '';

      fragHtml +=
        '<div class="rashomon-fragment" style="--frag-accent:' + charInfo.accent + ';">' +
          '<div class="rashomon-frag-top">' +
            '<img class="rashomon-frag-thumb" src="../' + escapeHtml(spec.scene) + '" alt="' + escapeHtml(charInfo.name) + '同一秒的現場視角" />' +
            '<div class="rashomon-frag-meta">' +
              '<div class="rashomon-frag-name">' + escapeHtml(charInfo.name + '的記憶碎片 · ' + charInfo.chapterTitle) + '</div>' +
              '<p class="rashomon-frag-truth">' + escapeHtml(spec.innerTruth) + '</p>' +
            '</div>' +
          '</div>' +
          audioRow +
        '</div>';
    });

    if (lockedOthers.length > 0) {
      const lockNames = lockedOthers.map(function (oid) { return RD.CHARACTERS[oid].name; }).join('、');
      fragHtml +=
        '<div class="rashomon-locked-hint">🔒 還有另一雙眼睛尚未解鎖：切換體驗【' + escapeHtml(lockNames) + '】篇後，將在此處浮現完整三視角對照。</div>';
    }

    card.innerHTML = fragHtml;
    const closeBtn = card.querySelector('#btn-close-rashomon-card');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        isOpen = false;
        pill.classList.remove('open');
        card.classList.add('hidden');
        stopEchoAudio();
      });
    }

    card.querySelectorAll('.rashomon-frag-play').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playEchoAudio(btn.getAttribute('data-audio'), btn);
      });
    });

    dock.classList.remove('hidden');
  }

  function injectPortalNavigation() {
    // 1. 頂部 HUD 新增「⌂ 換角色」
    const hudActions = document.querySelector('#top-letterbox .hud-actions');
    if (hudActions && !document.getElementById('btn-portal-hub-hud')) {
      const a = document.createElement('a');
      a.id = 'btn-portal-hub-hud';
      a.className = 'hud-btn rashomon-hub-btn';
      a.href = '../index.html';
      a.title = '返回三視角入口首頁切換其他同學';
      a.textContent = '⌂ 換角色';
      hudActions.insertBefore(a, hudActions.firstChild);
    }

    // 2. 開場標題卡新增「← 返回三視角選擇首頁」
    const titleCta = document.querySelector('#title-screen .title-cta-group');
    if (titleCta && !document.getElementById('btn-portal-hub-title')) {
      const a = document.createElement('a');
      a.id = 'btn-portal-hub-title';
      a.className = 'btn-secondary-cinema rashomon-switch-btn';
      a.href = '../index.html';
      a.textContent = '← 返回三視角選擇首頁';
      titleCta.appendChild(a);
    }

    // 3. 終幕結局區新增「🔄 切換其他同學視角（觸發記憶迴響）」
    const btnEndingTitle = document.getElementById('btn-ending-title');
    if (btnEndingTitle && btnEndingTitle.parentElement && !document.getElementById('btn-portal-hub-ending')) {
      const a = document.createElement('a');
      a.id = 'btn-portal-hub-ending';
      a.className = 'btn-primary-cinema rashomon-switch-btn';
      a.href = '../index.html';
      a.textContent = '🔄 切換其他同學視角（觸發記憶迴響）';
      btnEndingTitle.parentElement.insertBefore(a, btnEndingTitle);
    }

    // 4. 教師抽屜新增「🪞 羅生門教學全顯」快速開關
    const unlockBtn = document.getElementById('btn-drawer-unlock-all');
    if (unlockBtn && unlockBtn.parentElement && !document.getElementById('btn-drawer-rashomon-demo')) {
      const btn = document.createElement('button');
      btn.id = 'btn-drawer-rashomon-demo';
      btn.type = 'button';
      btn.className = 'hud-btn';
      function syncBtn() {
        const on = RD.isTeacherDemoEnabled();
        btn.textContent = on ? '🪞 羅生門教學全顯：開' : '🪞 羅生門教學全顯：關';
        btn.classList.toggle('active', on);
      }
      btn.addEventListener('click', function () {
        RD.setTeacherDemoEnabled(!RD.isTeacherDemoEnabled());
        syncBtn();
        if (activePerspective && activeNodeId) {
          renderForNode(activePerspective, activeNodeId, activeAudioEngine, null);
        }
      });
      syncBtn();
      unlockBtn.parentElement.appendChild(btn);
    }
  }

  function hookEmpathyFX() {
    if (!window.EmpathyFX || window.EmpathyFX.__rashomonHooked) return;
    window.EmpathyFX.__rashomonHooked = true;

    const origEnter = window.EmpathyFX.onEnterNode;
    const origChoice = window.EmpathyFX.onChoiceSelected;
    const origExit = window.EmpathyFX.onExitGameplay;
    const origStopSpoken = window.EmpathyFX.stopSpokenVoice;

    window.EmpathyFX.onEnterNode = function (opts) {
      if (typeof origEnter === 'function') origEnter.apply(this, arguments);
      if (opts && opts.perspective && opts.node) {
        renderForNode(opts.perspective, opts.node.id, opts.audio, opts.phoneSpec);
      }
    };

    window.EmpathyFX.onChoiceSelected = function () {
      hideDock();
      if (typeof origChoice === 'function') origChoice.apply(this, arguments);
    };

    window.EmpathyFX.onExitGameplay = function () {
      hideDock();
      if (typeof origExit === 'function') origExit.apply(this, arguments);
    };

    window.EmpathyFX.stopSpokenVoice = function () {
      stopEchoAudio();
      if (typeof origStopSpoken === 'function') origStopSpoken.apply(this, arguments);
    };
  }

  hookEmpathyFX();
  document.addEventListener('click', function (e) {
    if (!e.target) return;
    if (e.target.closest('#btn-replay-spoken, #btn-replay-voice, #btn-mute, #btn-voice')) {
      stopEchoAudio();
    }
  }, true);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'r' || e.key === 'R' || e.key === 'v' || e.key === 'V') {
      stopEchoAudio();
    }
  }, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectPortalNavigation);
  } else {
    injectPortalNavigation();
  }

  return {
    renderForNode: renderForNode,
    hideDock: hideDock,
    stopEchoAudio: stopEchoAudio
  };
})();
