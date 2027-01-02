/* ==========================================================================
   focus-assist.js — 精簡版專注力輔助模組
   僅保留：
     1. subtitleFocus — 獨白字幕朗讀時逐句柔焦
     2. factUnderlines — 純客觀數字／關鍵事實詞極淡點狀底線
   移除方式：刪除各章節 index.html 中的 focus-assist.css 與 focus-assist.js 兩行
   ========================================================================== */
(function () {
  'use strict';

  // 一秒開關：將任一項目改為 false 即可單獨停用
  var FEATURES = {
    subtitleFocus: true,
    factUnderlines: true
  };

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

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var factRegex = new RegExp('(' + FACT_KEYWORDS.map(escapeRegExp).join('|') + ')', 'g');

  function syncSubtitleFocusClass() {
    document.body.classList.toggle('fa-subtitle-focus', !!FEATURES.subtitleFocus);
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
      factRegex.lastIndex = 0;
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

  function init() {
    syncSubtitleFocusClass();
    highlightFactKeywords();

    var mono = document.getElementById('monologue-box');
    if (mono) {
      var observer = new MutationObserver(function () {
        highlightFactKeywords();
      });
      observer.observe(mono, {
        childList: true,
        subtree: true
      });
    }
  }

  window.FocusAssist = {
    features: FEATURES,
    setEnabled: function (flag) {
      var on = !!flag;
      FEATURES.subtitleFocus = on;
      FEATURES.factUnderlines = on;
      syncSubtitleFocusClass();
      if (on) highlightFactKeywords();
    },
    setFeature: function (name, flag) {
      if (!(name in FEATURES)) return;
      FEATURES[name] = !!flag;
      syncSubtitleFocusClass();
      if (name === 'factUnderlines' && flag) highlightFactKeywords();
    },
    refresh: function () {
      syncSubtitleFocusClass();
      highlightFactKeywords();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
