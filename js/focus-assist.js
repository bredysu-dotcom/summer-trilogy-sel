/* ==========================================================================
   focus-assist.js — 黃金三件組專注力輔助疊加模組（完全獨立、可一秒開關或拔除）
   移除方式：刪除各章節 index.html 中的 focus-assist.css 與 focus-assist.js 兩行
   設計原則：
     - 不修改 game-engine.js、story-data.js 或任何場景圖檔
     - 零答案暗示、零黃色警告標籤、零道德說教
     - 僅使用純客觀事實標註與低干擾視覺節奏
   ========================================================================== */
(function () {
  'use strict';

  // 🔧 一秒開關：將任一項目改為 false 即可單獨停用
  var FEATURES = {
    characterSpotlights: true, // 語音／劇情同步：極簡人物名牌＋微光呼吸圈（最多同時 1 個）
    subtitleFocus: true,       // 獨白字幕：朗讀時逐句柔焦
    autoDimHud: true,          // 頂部 HUD：待機自動半透明淡出
    detailHotspots: true,      // 極簡背景：每場最多 1 顆客觀環境觀察微光點
    factUnderlines: true       // 獨白文字：純客觀數字／關鍵事實詞極淡底線
  };

  var SPOTLIGHT_SHOW_MS = 2600;
  var SPOTLIGHT_GAP_MS = 450;
  var HUD_IDLE_MS = 3200;
  var HOTSPOT_AUTO_HIDE_MS = 4800;

  // 純客觀、無暗示性的事實詞彙（僅加極淡點狀底線，絕不改寫原句）
  var FACT_KEYWORDS = [
    '已讀 19',
    '已讀 24',
    '已讀 26',
    '已讀 0',
    '27 人新群組',
    '絕對保密',
    '掃地機器人',
    '抓耙子'
  ];

  // 各角色精選場景的人物座標（以頭頂／肩側空白處為基準，避免遮擋臉部）
  var SPOTLIGHTS = {
    xiaoyu: {
      node_01: [
        { name: '阿翔', x: 56, y: 20 },
        { name: '阿傑', x: 75, y: 28 },
        { name: '阿凱', x: 86, y: 26 }
      ],
      node_02a: [
        { name: '阿凱', x: 66, y: 28 },
        { name: '小美', x: 75, y: 31 },
        { name: '阿傑', x: 85, y: 28 }
      ],
      node_02b: [
        { name: '阿凱', x: 66, y: 28 },
        { name: '小美', x: 75, y: 31 },
        { name: '阿傑', x: 85, y: 28 }
      ],
      node_03: [
        { name: '林老師', x: 18, y: 15 },
        { name: '小宇', x: 47, y: 31 }
      ],
      node_15: [
        { name: '小宇', x: 44, y: 20 },
        { name: '阿傑', x: 67, y: 20 },
        { name: '阿凱', x: 78, y: 17 }
      ],
      node_17: [
        { name: '陳老師', x: 63, y: 20 },
        { name: '阿凱', x: 81, y: 22 }
      ]
    },
    akai: {
      node_01: [
        { name: '小宇', x: 22, y: 35 },
        { name: '阿翔', x: 44, y: 22 },
        { name: '阿傑', x: 79, y: 23 }
      ],
      node_02a: [
        { name: '小宇', x: 17, y: 37 },
        { name: '阿傑', x: 38, y: 28 },
        { name: '小美', x: 63, y: 29 }
      ],
      node_03: [
        { name: '林老師', x: 19, y: 16 },
        { name: '小宇', x: 27, y: 32 },
        { name: '阿傑', x: 55, y: 29 }
      ],
      node_12_hub: [
        { name: '小宇', x: 17, y: 32 },
        { name: '阿傑', x: 47, y: 31 },
        { name: '阿翔', x: 60, y: 34 }
      ],
      node_15: [
        { name: '小宇', x: 42, y: 19 },
        { name: '阿傑', x: 68, y: 21 },
        { name: '阿凱', x: 82, y: 16 }
      ],
      node_17: [
        { name: '小宇', x: 18, y: 40 },
        { name: '阿凱', x: 40, y: 27 },
        { name: '小美', x: 58, y: 28 },
        { name: '陳老師', x: 75, y: 19 }
      ]
    },
    axiang: {
      node_01: [
        { name: '小宇', x: 17, y: 41 },
        { name: '阿凱', x: 72, y: 26 },
        { name: '阿傑', x: 84, y: 25 }
      ],
      node_02a: [
        { name: '小宇', x: 15, y: 38 },
        { name: '阿凱', x: 66, y: 25 },
        { name: '阿傑', x: 79, y: 23 }
      ],
      node_03: [
        { name: '林老師', x: 20, y: 15 },
        { name: '小宇', x: 34, y: 31 },
        { name: '阿凱', x: 75, y: 32 },
        { name: '阿傑', x: 85, y: 32 }
      ],
      node_12_hub: [
        { name: '小宇', x: 20, y: 42 },
        { name: '阿傑', x: 67, y: 35 },
        { name: '阿凱', x: 83, y: 40 }
      ],
      node_15: [
        { name: '阿翔', x: 21, y: 21 },
        { name: '小宇', x: 45, y: 23 },
        { name: '阿凱', x: 67, y: 22 },
        { name: '阿傑', x: 84, y: 21 }
      ],
      node_17: [
        { name: '小宇', x: 21, y: 40 },
        { name: '阿翔', x: 43, y: 23 },
        { name: '陳老師', x: 60, y: 18 },
        { name: '阿凱', x: 77, y: 21 }
      ]
    }
  };

  // 極簡背景「環境觀察微光點」（每場最多 1 顆，文字保持 100% 客觀描述）
  var HOTSPOTS = {
    xiaoyu: {
      node_01: { x: 19, y: 50, note: '身旁的水泥看台空著一段距離，右後方同學正笑著滑手機。' },
      node_03: { x: 64, y: 45, note: '後排兩位同學正摀著嘴往這邊看，小聲交談。' },
      node_12_hub: { x: 35, y: 58, note: '桌上的便當盒還沒有打開，周圍座位空了下來。' },
      node_15: { x: 55, y: 66, note: '腳邊地上躺著空寶特瓶與衛生紙團，右側有人舉著手機拍攝。' },
      node_17: { x: 44, y: 56, note: '走廊長椅與牆邊之間保留著一段安靜的距離。' }
    },
    akai: {
      node_01: { x: 19, y: 56, note: '小宇獨自坐在看台角落低頭看手機，和右邊站成一排的三人分開。' },
      node_03: { x: 27, y: 54, note: '教室裡大部分同學都在寫作業，但後排的視線停留在手機螢幕上。' },
      node_12_hub: { x: 18, y: 66, note: '小宇桌前的便當蓋著，沒有跟著其他併桌同學說話。' },
      node_15: { x: 54, y: 68, note: '他把腳伸向地上的空寶特瓶，右側還有人舉著手機對準這個方向。' }
    },
    axiang: {
      node_01: { x: 19, y: 58, note: '小宇低著頭坐在左側看台邊緣，沒有抬頭看球場這邊。' },
      node_03: { x: 79, y: 50, note: '後排兩位同學湊在一起盯著同一支手機，笑容停不下來。' },
      node_12_hub: { x: 18, y: 68, note: '小宇的便當盒還蓋著，和右邊併桌聊天的同學隔開一條走道。' },
      node_15: { x: 55, y: 66, note: '地面上有空寶特瓶與衛生紙團，右側有人舉著手機對準這個方向。' },
      node_17: { x: 43, y: 62, note: '阿翔手裡握著手機垂在身側，眼神望向陳老師與阿凱之間。' }
    }
  };

  function detectPerspective() {
    var path = (window.location.pathname || '').toLowerCase();
    if (path.indexOf('/xiaoyu/') !== -1) return 'xiaoyu';
    if (path.indexOf('/akai/') !== -1) return 'akai';
    if (path.indexOf('/axiang/') !== -1) return 'axiang';
    return null;
  }

  function detectNodeKey() {
    var codeEl = document.getElementById('hud-node-code');
    if (!codeEl) return null;
    var raw = (codeEl.textContent || '').trim();
    if (!raw) return null;
    var m = raw.match(/Node\s*(\d+[a-zA-Z]?)/i);
    if (!m) return null;
    var base = 'node_' + m[1].toLowerCase();
    if (base === 'node_12') {
      var titleEl = document.getElementById('beat-scene-title');
      var titleText = titleEl ? (titleEl.textContent || '') : '';
      if (raw.indexOf('分流') !== -1 || titleText.indexOf('三條路') !== -1 || titleText.indexOf('十二點十分') !== -1) {
        return 'node_12_hub';
      }
    }
    return base;
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var factRegex = new RegExp('(' + FACT_KEYWORDS.map(escapeRegExp).join('|') + ')', 'g');

  var perspective = detectPerspective();
  if (!perspective) return;

  var overlay = null;
  var spotlightEl = null;
  var hotspotBtn = null;
  var popoverEl = null;

  var currentNodeKey = null;
  var shownSpotlightsForNode = {};
  var spotlightQueue = [];
  var spotlightActive = false;
  var spotlightTimer = null;
  var spotlightGapTimer = null;
  var popoverTimer = null;
  var idleTimer = null;
  var lastSpokenIndex = -1;
  var isDestroyed = false;

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'fa-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);
    return overlay;
  }

  function isGameplayVisible() {
    var topBar = document.getElementById('top-letterbox');
    if (!topBar || topBar.classList.contains('hidden')) return false;
    var ending = document.getElementById('ending-screen');
    if (ending && !ending.classList.contains('hidden')) return false;
    var title = document.getElementById('title-screen');
    if (title && !title.classList.contains('hidden')) return false;
    var drawer = document.getElementById('drawer-backdrop');
    if (drawer && !drawer.classList.contains('hidden')) return false;
    var body = document.body;
    if (body && body.classList.contains('immersion-mode')) return false;
    return true;
  }

  function isRectBlocked(px, py, pad) {
    var p = typeof pad === 'number' ? pad : 18;
    // 避開右側展開的手機面板
    var phone = document.getElementById('phone-stage-panel');
    if (phone && !phone.classList.contains('phone-hidden')) {
      var pr = phone.getBoundingClientRect();
      if (pr.width > 0 && px >= pr.left - p && px <= pr.right + p && py >= pr.top - p && py <= pr.bottom + p) {
        return true;
      }
    }
    // 避開底部對話與抉擇區
    var narr = document.getElementById('narrative-overlay');
    if (narr && !narr.classList.contains('hidden')) {
      var nr = narr.getBoundingClientRect();
      if (nr.height > 0 && py >= nr.top - p) {
        return true;
      }
    }
    // 避開頂部 HUD
    var top = document.getElementById('top-letterbox');
    if (top && !top.classList.contains('hidden')) {
      var tr = top.getBoundingClientRect();
      if (tr.height > 0 && py <= tr.bottom + p) {
        return true;
      }
    }
    return false;
  }

  function toViewport(xPct, yPct) {
    return {
      px: (window.innerWidth * xPct) / 100,
      py: (window.innerHeight * yPct) / 100
    };
  }

  function clearSpotlight() {
    if (spotlightTimer) {
      clearTimeout(spotlightTimer);
      spotlightTimer = null;
    }
    if (spotlightGapTimer) {
      clearTimeout(spotlightGapTimer);
      spotlightGapTimer = null;
    }
    if (spotlightEl && spotlightEl.parentNode) {
      spotlightEl.parentNode.removeChild(spotlightEl);
    }
    spotlightEl = null;
    spotlightActive = false;
  }

  function showNextSpotlight() {
    if (isDestroyed || !FEATURES.characterSpotlights || !isGameplayVisible()) {
      clearSpotlight();
      return;
    }
    if (spotlightActive || spotlightQueue.length === 0) return;

    var item = spotlightQueue.shift();
    if (!item) return;

    var pt = toViewport(item.x, item.y);
    if (isRectBlocked(pt.px, pt.py, 26)) {
      // 若被手機或對話框遮住就靜默跳過，絕不重疊
      spotlightGapTimer = setTimeout(showNextSpotlight, 120);
      return;
    }

    ensureOverlay();
    var el = document.createElement('div');
    el.className = 'fa-spotlight';
    el.style.left = item.x + '%';
    el.style.top = item.y + '%';

    var ring = document.createElement('span');
    ring.className = 'fa-spotlight-ring';
    var tag = document.createElement('span');
    tag.className = 'fa-spotlight-tag';
    tag.textContent = item.name;

    el.appendChild(ring);
    el.appendChild(tag);
    overlay.appendChild(el);
    spotlightEl = el;
    spotlightActive = true;

    window.requestAnimationFrame(function () {
      if (spotlightEl === el) el.classList.add('fa-visible');
    });

    spotlightTimer = setTimeout(function () {
      if (spotlightEl !== el) return;
      el.classList.remove('fa-visible');
      el.classList.add('fa-leaving');
      spotlightGapTimer = setTimeout(function () {
        if (spotlightEl === el && el.parentNode) {
          el.parentNode.removeChild(el);
        }
        if (spotlightEl === el) {
          spotlightEl = null;
          spotlightActive = false;
        }
        showNextSpotlight();
      }, SPOTLIGHT_GAP_MS);
    }, SPOTLIGHT_SHOW_MS);
  }

  function queueSpotlightsForText(text) {
    if (!FEATURES.characterSpotlights || !currentNodeKey || !text) return;
    var list = (SPOTLIGHTS[perspective] && SPOTLIGHTS[perspective][currentNodeKey]) || [];
    if (list.length === 0) return;

    var added = false;
    list.forEach(function (item) {
      if (shownSpotlightsForNode[item.name]) return;
      if (text.indexOf(item.name) !== -1) {
        shownSpotlightsForNode[item.name] = true;
        spotlightQueue.push(item);
        added = true;
      }
    });
    if (added) showNextSpotlight();
  }

  function seedInitialSpotlight() {
    if (!FEATURES.characterSpotlights || !currentNodeKey) return;
    var list = (SPOTLIGHTS[perspective] && SPOTLIGHTS[perspective][currentNodeKey]) || [];
    if (list.length === 0) return;
    var mono = document.getElementById('monologue-box');
    var monoText = mono ? (mono.textContent || '') : '';
    if (monoText) {
      queueSpotlightsForText(monoText);
    }
    // 若獨白沒直接點名，仍低調提示場景中的第一個對照人物（僅一次）
    if (spotlightQueue.length === 0 && !spotlightActive && Object.keys(shownSpotlightsForNode).length === 0) {
      for (var i = 0; i < list.length; i++) {
        var pt = toViewport(list[i].x, list[i].y);
        if (!isRectBlocked(pt.px, pt.py, 26)) {
          shownSpotlightsForNode[list[i].name] = true;
          spotlightQueue.push(list[i]);
          showNextSpotlight();
          break;
        }
      }
    }
  }

  function closeHotspotPopover() {
    if (popoverTimer) {
      clearTimeout(popoverTimer);
      popoverTimer = null;
    }
    if (hotspotBtn) hotspotBtn.classList.remove('fa-open');
    if (popoverEl && popoverEl.parentNode) {
      popoverEl.parentNode.removeChild(popoverEl);
    }
    popoverEl = null;
  }

  function clearHotspot() {
    closeHotspotPopover();
    if (hotspotBtn && hotspotBtn.parentNode) {
      hotspotBtn.parentNode.removeChild(hotspotBtn);
    }
    hotspotBtn = null;
  }

  function openHotspotPopover(data) {
    closeHotspotPopover();
    if (!hotspotBtn) return;
    ensureOverlay();
    hotspotBtn.classList.add('fa-open');

    var pop = document.createElement('div');
    pop.className = 'fa-hotspot-popover';
    pop.setAttribute('role', 'note');
    pop.textContent = data.note;
    overlay.appendChild(pop);
    popoverEl = pop;

    var br = hotspotBtn.getBoundingClientRect();
    var pw = pop.offsetWidth || 240;
    var ph = pop.offsetHeight || 48;
    var left = br.right + 12;
    if (left + pw > window.innerWidth - 16) {
      left = Math.max(16, br.left - pw - 12);
    }
    var top = Math.max(64, Math.min(br.top - ph / 2 + 12, window.innerHeight - ph - 20));
    var narr = document.getElementById('narrative-overlay');
    if (narr && !narr.classList.contains('hidden')) {
      var nr = narr.getBoundingClientRect();
      if (top + ph > nr.top - 10) {
        top = Math.max(64, nr.top - ph - 12);
      }
    }
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';

    window.requestAnimationFrame(function () {
      if (popoverEl === pop) pop.classList.add('fa-visible');
    });

    popoverTimer = setTimeout(closeHotspotPopover, HOTSPOT_AUTO_HIDE_MS);
  }

  function renderHotspot() {
    clearHotspot();
    if (!FEATURES.detailHotspots || !isGameplayVisible() || !currentNodeKey) return;
    var data = HOTSPOTS[perspective] && HOTSPOTS[perspective][currentNodeKey];
    if (!data) return;

    var pt = toViewport(data.x, data.y);
    if (isRectBlocked(pt.px, pt.py, 22)) return;

    ensureOverlay();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fa-hotspot';
    btn.style.left = data.x + '%';
    btn.style.top = data.y + '%';
    btn.setAttribute('aria-label', '查看畫面細節');

    var dot = document.createElement('span');
    dot.className = 'fa-hotspot-dot';
    btn.appendChild(dot);

    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (popoverEl) {
        closeHotspotPopover();
      } else {
        openHotspotPopover(data);
      }
    });

    overlay.appendChild(btn);
    hotspotBtn = btn;
  }

  // 安全地只針對純文字節點加上極淡點狀底線，保留既有 .mono-sentence span 與事件
  function highlightFactKeywords() {
    if (!FEATURES.factUnderlines) return;
    var mono = document.getElementById('monologue-box');
    if (!mono) return;
    var targets = mono.querySelectorAll('.mono-sentence');
    if (targets.length === 0) targets = [mono];

    targets.forEach(function (container) {
      if (container.getAttribute('data-fa-kw-done') === '1') return;
      var text = container.textContent || '';
      if (!factRegex.test(text)) {
        factRegex.lastIndex = 0;
        return;
      }
      factRegex.lastIndex = 0;

      var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
      var textNodes = [];
      var node;
      while ((node = walker.nextNode())) {
        if (!node.parentElement || node.parentElement.classList.contains('fa-fact-kw')) continue;
        textNodes.push(node);
      }
      textNodes.forEach(function (tn) {
        var val = tn.nodeValue || '';
        factRegex.lastIndex = 0;
        if (!factRegex.test(val)) return;
        factRegex.lastIndex = 0;

        var frag = document.createDocumentFragment();
        var lastIdx = 0;
        var match;
        while ((match = factRegex.exec(val)) !== null) {
          if (match.index > lastIdx) {
            frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
          }
          var span = document.createElement('span');
          span.className = 'fa-fact-kw';
          span.textContent = match[0];
          frag.appendChild(span);
          lastIdx = match.index + match[0].length;
        }
        if (lastIdx < val.length) {
          frag.appendChild(document.createTextNode(val.slice(lastIdx)));
        }
        if (tn.parentNode) tn.parentNode.replaceChild(frag, tn);
      });
      container.setAttribute('data-fa-kw-done', '1');
    });
  }

  function syncSubtitleFocusClass() {
    if (FEATURES.subtitleFocus) {
      document.body.classList.add('fa-subtitle-focus');
    } else {
      document.body.classList.remove('fa-subtitle-focus');
    }
  }

  function resetHudIdle(ev) {
    if (!FEATURES.autoDimHud) {
      document.body.classList.remove('fa-hud-dim');
      return;
    }
    document.body.classList.remove('fa-hud-dim');
    if (idleTimer) clearTimeout(idleTimer);
    if (!isGameplayVisible()) return;
    if (ev && typeof ev.clientY === 'number' && ev.clientY < 110) return;

    idleTimer = setTimeout(function () {
      if (isDestroyed || !FEATURES.autoDimHud || !isGameplayVisible()) return;
      var top = document.getElementById('top-letterbox');
      if (top && (top.matches(':hover') || top.contains(document.activeElement))) return;
      document.body.classList.add('fa-hud-dim');
    }, HUD_IDLE_MS);
  }

  function syncScene(forceNodeRefresh) {
    ensureOverlay();
    syncSubtitleFocusClass();

    var visible = isGameplayVisible();
    overlay.classList.toggle('fa-hidden', !visible);
    if (!visible) {
      clearSpotlight();
      clearHotspot();
      document.body.classList.remove('fa-hud-dim');
      return;
    }

    var nodeKey = detectNodeKey();
    if (forceNodeRefresh || nodeKey !== currentNodeKey) {
      currentNodeKey = nodeKey;
      shownSpotlightsForNode = {};
      spotlightQueue = [];
      lastSpokenIndex = -1;
      clearSpotlight();
      renderHotspot();
      setTimeout(function () {
        if (!isDestroyed && currentNodeKey === nodeKey) {
          highlightFactKeywords();
          seedInitialSpotlight();
        }
      }, 280);
    } else {
      highlightFactKeywords();
    }
  }

  function handleMonologueMutation() {
    if (!isGameplayVisible()) return;
    highlightFactKeywords();
    var mono = document.getElementById('monologue-box');
    if (!mono) return;
    var speaking = mono.querySelector('.mono-sentence.speaking');
    if (speaking) {
      var idx = parseInt(speaking.getAttribute('data-idx') || '-1', 10);
      if (idx !== lastSpokenIndex) {
        lastSpokenIndex = idx;
        queueSpotlightsForText(speaking.textContent || '');
      }
    }
  }

  function bindObservers() {
    var watchTargets = [
      document.getElementById('hud-node-code'),
      document.getElementById('beat-scene-title'),
      document.getElementById('top-letterbox'),
      document.getElementById('ending-screen'),
      document.getElementById('title-screen'),
      document.getElementById('drawer-backdrop')
    ];

    var uiObserver = new MutationObserver(function () {
      syncScene(false);
    });

    watchTargets.forEach(function (el) {
      if (!el) return;
      uiObserver.observe(el, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true,
        characterData: true,
        subtree: true
      });
    });

    var phonePanel = document.getElementById('phone-stage-panel');
    if (phonePanel) {
      var phoneWasHidden = phonePanel.classList.contains('phone-hidden');
      var phoneObserver = new MutationObserver(function () {
        var isHidden = phonePanel.classList.contains('phone-hidden');
        if (isHidden !== phoneWasHidden) {
          phoneWasHidden = isHidden;
          if (isGameplayVisible()) renderHotspot();
        }
      });
      phoneObserver.observe(phonePanel, {
        attributes: true,
        attributeFilter: ['class']
      });
    }

    var mono = document.getElementById('monologue-box');
    if (mono) {
      var monoObserver = new MutationObserver(handleMonologueMutation);
      monoObserver.observe(mono, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true,
        subtree: true
      });
    }

    var wasImmersion = document.body.classList.contains('immersion-mode');
    var bodyObserver = new MutationObserver(function () {
      var nowImmersion = document.body.classList.contains('immersion-mode');
      if (nowImmersion !== wasImmersion) {
        wasImmersion = nowImmersion;
        syncScene(false);
      }
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });

    document.addEventListener('mousemove', resetHudIdle, { passive: true });
    document.addEventListener('mousedown', function (ev) {
      resetHudIdle(ev);
      if (popoverEl && !popoverEl.contains(ev.target) && hotspotBtn && !hotspotBtn.contains(ev.target)) {
        closeHotspotPopover();
      }
    }, { passive: true });
    document.addEventListener('keydown', function () {
      resetHudIdle();
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (isGameplayVisible()) renderHotspot();
    }, { passive: true });
  }

  function init() {
    ensureOverlay();
    syncSubtitleFocusClass();
    bindObservers();
    syncScene(true);
    resetHudIdle();
  }

  // 對外 API：方便隨時開關測試（例如 FocusAssist.setEnabled(false)）
  window.FocusAssist = {
    features: FEATURES,
    setEnabled: function (flag) {
      var on = !!flag;
      Object.keys(FEATURES).forEach(function (k) {
        FEATURES[k] = on;
      });
      if (!on) {
        clearSpotlight();
        clearHotspot();
        document.body.classList.remove('fa-hud-dim');
      }
      syncScene(on);
    },
    setFeature: function (name, flag) {
      if (!(name in FEATURES)) return;
      FEATURES[name] = !!flag;
      if (name === 'characterSpotlights' && !flag) clearSpotlight();
      if (name === 'detailHotspots' && !flag) clearHotspot();
      if (name === 'autoDimHud' && !flag) document.body.classList.remove('fa-hud-dim');
      syncSubtitleFocusClass();
      syncScene(false);
    },
    refresh: function () {
      syncScene(true);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
