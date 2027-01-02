/* ==========================================================================
   mono-audio-bridge.js — VoAI 真人級預錄獨白播放橋接層（相容 file:// 與 HTTPS）
   作用：
     - 攔截並增強 window.VoiceEngine：
       1. 若當前句子在 window.MONO_AUDIO_MAP 有預錄 VoAI .mp3 → 優先播放真人級音檔
       2. 播放期間同步觸發 onSentence(idx)（字幕逐句柔焦）、聲波圖示與環境音閃避
       3. 找不到對應 .mp3 的句子 → 自動無縫退回原本的 Web Speech API
     - 含純 JS SHA-1（支援離線雙擊 file://，不依賴 crypto.subtle）
   ========================================================================== */
(function () {
  'use strict';

  var base = window.VoiceEngine;
  if (!base || base.__voaiBridgeInstalled) return;
  base.__voaiBridgeInstalled = true;

  var PAUSE_MS = {
    shock: 260,
    anxious: 290,
    hurt: 420,
    panic: 300,
    hope: 360,
    numb: 480,
    hollow: 480,
    guilt: 400,
    ending: 540
  };

  // 純 JS UTF-8 + SHA-1（取前 12 碼 hex，與 generate_voai_mono.ps1 完全一致）
  function sha1Hex12(str) {
    var utf8 = unescape(encodeURIComponent(String(str || '').replace(/\s+/g, '').trim()));
    var words = [];
    var i;
    for (i = 0; i < utf8.length; i++) {
      words[i >> 2] |= (utf8.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    }
    var bitLen = utf8.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

    var h0 = 0x67452301;
    var h1 = 0xefcdab89;
    var h2 = 0x98badcfe;
    var h3 = 0x10325476;
    var h4 = 0xc3d2e1f0;
    var w = new Array(80);

    function rotl(n, s) { return (n << s) | (n >>> (32 - s)); }

    for (i = 0; i < words.length; i += 16) {
      for (var t = 0; t < 16; t++) w[t] = words[i + t] | 0;
      for (t = 16; t < 80; t++) w[t] = rotl(w[t - 3] ^ w[t - 8] ^ w[t - 14] ^ w[t - 16], 1);

      var a = h0, b = h1, c = h2, d = h3, e = h4;
      for (t = 0; t < 80; t++) {
        var f, k;
        if (t < 20) { f = (b & c) | ((~b) & d); k = 0x5a827999; }
        else if (t < 40) { f = b ^ c ^ d; k = 0x6ed9eba1; }
        else if (t < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc; }
        else { f = b ^ c ^ d; k = 0xca62c1d6; }
        var temp = (rotl(a, 5) + f + e + k + w[t]) | 0;
        e = d; d = c; c = rotl(b, 30); b = a; a = temp;
      }
      h0 = (h0 + a) | 0;
      h1 = (h1 + b) | 0;
      h2 = (h2 + c) | 0;
      h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0;
    }

    function hex(n) { return ((n >>> 0) + 0x100000000).toString(16).slice(1); }
    return (hex(h0) + hex(h1) + hex(h2) + hex(h3) + hex(h4)).slice(0, 12);
  }

  function lookupInMap(map, line) {
    if (!map || !line) return null;
    var exact = map[sha1Hex12(line)];
    if (exact) return exact;
    // 支援動態數字句（例如 node_17 截圖份數、node_21 紀錄筆數）
    var masked = String(line).replace(/\d+/g, '{NUM}');
    if (masked !== line) {
      var byMask = map[sha1Hex12(masked)];
      if (byMask) return byMask;
    }
    return null;
  }

  function lookupAudio(line) {
    if (!line) return null;
    // 先查主角獨白音檔（辰辰／皓軒／軒軒），再查說書人女聲音檔（選項回覆／結局旁白）
    return lookupInMap(window.MONO_AUDIO_MAP, line) || lookupInMap(window.NARRATOR_AUDIO_MAP, line);
  }

  var token = 0;
  var currentAudio = null;
  var pauseTimer = null;
  var mp3Speaking = false;
  var lastPayload = null;
  var userRateOffset = 0;
  var userListener = null;
  var preloadCache = {};

  function notifyState(isSpeaking, activeIdx) {
    mp3Speaking = isSpeaking;
    if (window.AudioEngine && typeof window.AudioEngine.setDucking === 'function') {
      window.AudioEngine.setDucking(isSpeaking);
    }
    if (typeof userListener === 'function') {
      userListener({ speaking: isSpeaking, activeIdx: activeIdx });
    }
  }

  function stopMp3Only() {
    token++;
    if (pauseTimer) {
      clearTimeout(pauseTimer);
      pauseTimer = null;
    }
    if (currentAudio) {
      try {
        currentAudio.onended = null;
        currentAudio.onerror = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (mp3Speaking) {
      notifyState(false, -1);
    }
  }

  function preloadUrl(url) {
    if (!url || preloadCache[url]) return;
    try {
      var a = new Audio();
      a.preload = 'auto';
      a.src = url;
      preloadCache[url] = true;
    } catch (e) {}
  }

  var origStop = base.stop.bind(base);
  var origSpeak = base.speak.bind(base);
  var origToggle = base.toggleEnabled.bind(base);
  var origIsSpeaking = base.isSpeaking.bind(base);
  var origSetRate = base.setRateOffset.bind(base);
  var origSetListeners = base.setListeners.bind(base);

  base.setListeners = function (opts) {
    if (opts && typeof opts.onStateChange === 'function') {
      userListener = opts.onStateChange;
    }
    return origSetListeners(opts);
  };

  base.stop = function () {
    stopMp3Only();
    return origStop();
  };

  base.isSpeaking = function () {
    return mp3Speaking || origIsSpeaking();
  };

  base.setRateOffset = function (offset) {
    userRateOffset = Math.max(-0.15, Math.min(0.25, Number(offset) || 0));
    if (currentAudio) {
      try { currentAudio.playbackRate = Math.max(0.8, Math.min(1.25, 1 + userRateOffset)); } catch (e) {}
    }
    return origSetRate(offset);
  };

  base.speak = function (payload) {
    if (!payload) return;
    lastPayload = payload;
    stopMp3Only();
    origStop();

    if (!base.isEnabled()) return;

    var rawLines = Array.isArray(payload.lines) ? payload.lines.slice() : [String(payload.lines || '')];
    var lines = rawLines.filter(function (s) { return s && String(s).trim().length > 0; });
    if (!lines.length) return;

    // 檢查本段獨白是否全部有對應的預錄 VoAI .mp3（部分命中則退回整段統一聲線，避免中途突變聲音）
    var urls = lines.map(lookupAudio);
    var allMatched = urls.length > 0 && urls.every(Boolean);
    if (!allMatched) {
      return origSpeak(payload);
    }

    // 預載接下來所有句子的 mp3，消除句間延遲
    urls.forEach(preloadUrl);

    var myToken = ++token;
    var pauseMs = PAUSE_MS[payload.emotion] || 320;
    var playbackRate = Math.max(0.82, Math.min(1.22, 1 + userRateOffset));

    function playIdx(idx) {
      if (myToken !== token || !base.isEnabled()) return;
      if (idx >= urls.length) {
        currentAudio = null;
        notifyState(false, -1);
        if (typeof payload.onSentence === 'function') payload.onSentence(-1);
        if (typeof payload.onComplete === 'function') payload.onComplete();
        return;
      }

      var audio = new Audio(urls[idx]);
      audio.volume = 0.96;
      try { audio.playbackRate = playbackRate; } catch (e) {}
      currentAudio = audio;

      notifyState(true, idx);
      if (typeof payload.onSentence === 'function') payload.onSentence(idx);

      var lineText = String(lines[idx] || '');
      var extraPause = lineText.indexOf('……') !== -1 ? 160 : 0;

      audio.onended = function () {
        if (myToken !== token) return;
        currentAudio = null;
        if (idx + 1 >= urls.length) {
          playIdx(idx + 1);
          return;
        }
        pauseTimer = setTimeout(function () {
          playIdx(idx + 1);
        }, pauseMs + extraPause);
      };

      audio.onerror = function () {
        if (myToken !== token) return;
        // 若網路或檔案偶發載入失敗，平順退回 Web Speech API
        stopMp3Only();
        origSpeak(payload);
      };

      var p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          if (myToken !== token) return;
          stopMp3Only();
          notifyState(false, -1);
        });
      }
    }

    playIdx(0);
  };

  base.replay = function () {
    if (!lastPayload) return;
    if (!base.isEnabled()) {
      origToggle();
    }
    base.speak(lastPayload);
  };

  base.toggleEnabled = function () {
    var next = origToggle();
    if (!next) {
      stopMp3Only();
    } else if (lastPayload) {
      base.speak(lastPayload);
    }
    return next;
  };
})();
