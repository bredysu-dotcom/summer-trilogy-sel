/**
 * 《無聲的已讀》情緒感中文語音旁白引擎（Web Speech API）
 * - 自動優先挑選自然度最高的台灣繁體中文語音（Edge Neural / Google 國語（臺灣） / Windows 國語）
 * - 依據節點情緒標籤與主角無助值，動態微調語速、音調與句間氣口停頓
 * - 支援逐句字幕同步回呼（onSentence）、環境音自動閃避（Audio Ducking）與隨時停止／重播
 */

window.VoiceEngine = (function () {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;

  // 阿凱（霸凌者視角）情緒韻律設定表（語速、音高、句間氣口毫秒）
  const EMOTION_PROFILES = {
    cocky:     { rate: 1.03, pitch: 1.04, pauseMs: 250, label: '炫耀起鬨' },
    pressured: { rate: 0.98, pitch: 1.01, pauseMs: 300, label: '騎虎難下' },
    uneasy:    { rate: 0.94, pitch: 0.97, pauseMs: 360, label: '心虛發慌' },
    defensive: { rate: 1.01, pitch: 1.03, pauseMs: 280, label: '嘴硬防衛' },
    panic:     { rate: 0.97, pitch: 1.05, pauseMs: 310, label: '失控恐懼' },
    guilty:    { rate: 0.87, pitch: 0.93, pauseMs: 460, label: '內疚沉重' },
    hollow:    { rate: 0.85, pitch: 0.91, pauseMs: 500, label: '懊惱自責' },
    ending:    { rate: 0.83, pitch: 0.90, pauseMs: 560, label: '悔恨沉思' }
  };

  let enabled = true;
  let speaking = false;
  let voices = [];
  let selectedVoiceURI = '';
  let userRateOffset = 0; // -0.15 ~ +0.20
  let queueToken = 0;
  let pauseTimer = null;
  let activeUtterance = null;
  let lastPayload = null;
  let listeners = {
    onStateChange: null,
    onVoicesLoaded: null
  };

  function scoreVoice(v) {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    let score = 0;

    if (lang === 'zh-tw' || lang === 'zh_tw') score += 100;
    else if (lang.indexOf('zh-hant') !== -1) score += 90;
    else if (lang.indexOf('zh') === 0) score += 45;
    else return -1;

    // 優先選擇自然度高的台灣神經網路語音與較貼近少年／清亮聲線
    if (name.indexOf('natural') !== -1 || name.indexOf('online') !== -1) score += 60;
    if (name.indexOf('yunjhe') !== -1) score += 35;      // 台灣男聲神經語音（最適合小宇內心獨白）
    if (name.indexOf('hsiaochen') !== -1) score += 30;   // 台灣自然語音
    if (name.indexOf('hsiaoyu') !== -1) score += 26;
    if (name.indexOf('google') !== -1 && lang.indexOf('tw') !== -1) score += 28;
    if (name.indexOf('zhiwei') !== -1) score += 20;
    if (name.indexOf('yating') !== -1 || name.indexOf('hanhan') !== -1) score += 16;

    return score;
  }

  function loadVoices() {
    if (!synth) return [];
    const all = synth.getVoices() || [];
    const zhVoices = all
      .map(function (v) { return { voice: v, score: scoreVoice(v) }; })
      .filter(function (item) { return item.score >= 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (item) { return item.voice; });

    voices = zhVoices.length > 0 ? zhVoices : all;

    if (!selectedVoiceURI && voices.length > 0) {
      selectedVoiceURI = voices[0].voiceURI;
    }

    if (typeof listeners.onVoicesLoaded === 'function') {
      listeners.onVoicesLoaded(voices, selectedVoiceURI);
    }
    return voices;
  }

  function getSelectedVoice() {
    if (!voices.length) loadVoices();
    for (let i = 0; i < voices.length; i++) {
      if (voices[i].voiceURI === selectedVoiceURI) return voices[i];
    }
    return voices[0] || null;
  }

  function setSpeakingState(isSpeaking, activeIdx) {
    speaking = isSpeaking;
    if (window.AudioEngine && typeof window.AudioEngine.setDucking === 'function') {
      window.AudioEngine.setDucking(isSpeaking);
    }
    if (typeof listeners.onStateChange === 'function') {
      listeners.onStateChange({ speaking: isSpeaking, activeIdx: activeIdx });
    }
  }

  function stop() {
    queueToken++;
    clearTimeout(pauseTimer);
    activeUtterance = null;
    if (synth) {
      try {
        synth.cancel();
      } catch (e) {}
    }
    setSpeakingState(false, -1);
  }

  /**
   * 依情緒韻律分段朗讀台詞陣列
   * @param {Object} payload
   *   - lines: string[] 或 string
   *   - emotion: 'shock' | 'anxious' | 'hurt' | 'panic' | 'hope' | 'numb' | 'ending'
   *   - helplessness: number (20..100)
   *   - onSentence: function(index)
   *   - onComplete: function()
   */
  function speak(payload) {
    if (!payload) return;
    lastPayload = payload;
    const wasBusy = !!(synth && (synth.speaking || synth.pending));
    stop();

    if (!enabled || !synth) return;

    const rawLines = Array.isArray(payload.lines)
      ? payload.lines.slice()
      : splitIntoPhrases(payload.lines || '');
    const lines = rawLines.filter(function (s) { return s && s.trim().length > 0; });
    if (!lines.length) return;

    const token = ++queueToken;
    const profile = EMOTION_PROFILES[payload.emotion] || EMOTION_PROFILES.uneasy;
    const hFactor = Math.max(0, Math.min(1, ((payload.helplessness || 20) - 20) / 80));

    // 無助值越高，語速再微幅放慢、音調略沉，強化窒息與疲憊感
    const baseRate = clamp(profile.rate - hFactor * 0.05 + userRateOffset, 0.72, 1.28);
    const basePitch = clamp(profile.pitch - hFactor * 0.04, 0.80, 1.18);
    const voice = getSelectedVoice();

    function playNext(idx) {
      if (token !== queueToken || !enabled) return;
      if (idx >= lines.length) {
        setSpeakingState(false, -1);
        if (typeof payload.onSentence === 'function') payload.onSentence(-1);
        if (typeof payload.onComplete === 'function') payload.onComplete();
        return;
      }

      const text = cleanForSpeech(lines[idx]);
      if (!text) {
        playNext(idx + 1);
        return;
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = (voice && voice.lang) || 'zh-TW';
      if (voice) utter.voice = voice;

      // 依標點符號微調該句語氣（問句微揚、刪節號放慢低沉）
      let lineRate = baseRate;
      let linePitch = basePitch;
      if (text.indexOf('……') !== -1 || text.indexOf('——') !== -1) {
        lineRate = clamp(baseRate - 0.05, 0.72, 1.25);
        linePitch = clamp(basePitch - 0.03, 0.78, 1.18);
      } else if (text.indexOf('？') !== -1) {
        linePitch = clamp(basePitch + 0.04, 0.80, 1.22);
      } else if (text.indexOf('！') !== -1) {
        lineRate = clamp(baseRate + 0.03, 0.75, 1.28);
      }

      utter.rate = lineRate;
      utter.pitch = linePitch;
      utter.volume = 0.96;

      utter.onstart = function () {
        if (token !== queueToken) return;
        setSpeakingState(true, idx);
        if (typeof payload.onSentence === 'function') payload.onSentence(idx);
      };

      utter.onend = function () {
        if (token !== queueToken) return;
        const extraPause = text.indexOf('……') !== -1 ? 180 : 0;
        pauseTimer = setTimeout(function () {
          playNext(idx + 1);
        }, profile.pauseMs + extraPause);
      };

      utter.onerror = function () {
        if (token !== queueToken) return;
        activeUtterance = null;
        setSpeakingState(false, -1);
      };

      activeUtterance = utter;
      try {
        synth.speak(utter);
      } catch (e) {
        activeUtterance = null;
        setSpeakingState(false, -1);
      }
    }

    if (wasBusy) {
      pauseTimer = setTimeout(function () {
        if (token !== queueToken || !enabled) return;
        playNext(0);
      }, 35);
    } else {
      playNext(0);
    }
  }

  function replay() {
    if (!lastPayload) return;
    if (!enabled) enabled = true;
    speak(lastPayload);
  }

  function splitIntoPhrases(text) {
    if (!text) return [];
    const parts = String(text).match(/[^。！？\n]+[。！？]?/g);
    return parts ? parts.map(function (s) { return s.trim(); }).filter(Boolean) : [text];
  }

  function cleanForSpeech(str) {
    return String(str || '')
      .replace(/[「」『』【】]/g, '')
      .trim();
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function toggleEnabled() {
    enabled = !enabled;
    if (!enabled) {
      stop();
    } else if (lastPayload) {
      speak(lastPayload);
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function isSpeaking() {
    return speaking;
  }

  function isSupported() {
    return !!synth;
  }

  function setVoiceURI(uri) {
    selectedVoiceURI = uri || '';
    if (speaking && lastPayload) {
      speak(lastPayload);
    }
  }

  function setRateOffset(offset) {
    userRateOffset = clamp(Number(offset) || 0, -0.15, 0.25);
    if (speaking && lastPayload) {
      speak(lastPayload);
    }
  }

  function getVoices() {
    if (!voices.length) loadVoices();
    return voices;
  }

  function getSelectedVoiceURI() {
    return selectedVoiceURI;
  }

  function getEmotionLabel(emotionKey) {
    return (EMOTION_PROFILES[emotionKey] && EMOTION_PROFILES[emotionKey].label) || '內心獨白';
  }

  function setListeners(opts) {
    if (opts.onStateChange) listeners.onStateChange = opts.onStateChange;
    if (opts.onVoicesLoaded) listeners.onVoicesLoaded = opts.onVoicesLoaded;
    if (voices.length && listeners.onVoicesLoaded) {
      listeners.onVoicesLoaded(voices, selectedVoiceURI);
    }
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = loadVoices;
    }
  }

  return {
    speak,
    stop,
    replay,
    toggleEnabled,
    isEnabled,
    isSpeaking,
    isSupported,
    setVoiceURI,
    setRateOffset,
    getVoices,
    getSelectedVoiceURI,
    getEmotionLabel,
    setListeners
  };
})();
