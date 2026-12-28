/**
 * 《六年二班・暑假最後五天》同理心與臨場沉浸互動模組（EmpathyFX）
 * 四大強化功能（自動依角色視角 xiaoyu / akai / axiang 量身套用）：
 *  1. 「打了又刪的對話框」互動（模擬真實打字猶豫感）
 *  2. 生理壓迫感官回饋（低頻心跳聲、呼吸起伏光暈、螢幕微焦點、Node 19 已讀 0 靜音時鐘滴答）
 *  3. 關鍵抉擇「15 秒溫和倒數壓力條」＋「已讀人數即時跳動」（絕不強迫亂選）
 *  4. 終幕「寫給他的一句話」微光行動卡（即時 Canvas 高清卡片預覽、本機保存、PNG 下載與列印）
 */

window.EmpathyFX = (function () {
  const ROLE_CONFIG = {
    xiaoyu: {
      name: '小宇',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.22)',
      cardBg1: '#071526',
      cardBg2: '#0f2744',
      pledgeKey: 'sel_summer_xiaoyu_pledge_v1',
      pledgeQuestion: '如果能回到週五下午 2:20 的操場看台，你想對當時低著頭不敢出聲的小宇說哪一句話？',
      pledgePlaceholder: '寫下你想對小宇說的話，或你在面對網路傷害時願意採取的保護行動…',
      pledgeStarters: [
        '小宇，那張被亂改的照片不是你的錯，我們一起截圖告訴陳老師。',
        '就算群組裡都沒有人說話，我也會站在你這邊陪你。',
        '別一個人躲在樓梯間哭，你隨時可以找我或信任的大人幫忙。'
      ],
      drafts: {
        node_01: {
          to: '傳送至：六年二班暑假群',
          text: '阿凱，那張照片可以刪掉嗎？我真的覺得很不舒服…',
          afterNote: '（打了又刪——怕說出口反而被笑玻璃心）'
        },
        node_08: {
          to: '回覆：班長小美（私訊）',
          text: '其實我今晚躲在房間偷哭，覺得全班好像都在笑我…',
          afterNote: '（手指停在送出鍵上，最後全部刪掉）'
        },
        node_14: {
          to: '回覆：媽媽',
          text: '媽，我明天真的不想去安親班了，我好累…',
          afterNote: '（怕媽媽又說別逃避，一字一字按了刪除）'
        },
        node_19: {
          to: '傳送至：六年二班暑假群',
          text: '請問…有人看到我剛剛問明天要帶什麼作業嗎？',
          afterNote: '（看著螢幕上的「已讀 0」，連傳出去的勇氣都沒了）'
        }
      },
      pressureNodes: {
        node_01: { seconds: 15, hint: '群組已讀數字正一秒秒往上跳，手機不斷震動…', timeoutMsg: '時間一秒秒流逝，笑聲與已讀越來越多——下一步仍由你決定。' },
        node_04: { seconds: 15, hint: '林老師正拿著檢核表走到你的課桌旁…', timeoutMsg: '林老師已放慢腳步等你反應——請依你的直覺做出選擇。' },
        node_11: { seconds: 15, hint: '林老師拿著講義正從後方走來，螢幕彈幕還在狂刷…', timeoutMsg: '腳步聲越來越近，你的心跳也越來越快——請做出決定。' },
        node_15: { seconds: 15, hint: '阿傑已高舉手機對準你的臉錄影，情緒快壓不住了…', timeoutMsg: '鏡頭還在錄著——下一步仍由你決定。' }
      },
      highStressNodes: { node_09: 0.72, node_14: 0.78, node_15: 0.82, node_19: 0.74 },
      spokenClips: {
        node_01: { file: './assets/voices/xy_n01.mp3', tag: '小宇・現場口語', line: '「阿凱……那張照片可以刪掉嗎？我真的覺得很不舒服……」' },
        node_04: { file: './assets/voices/xy_n04.mp3', tag: '小宇・現場口語', line: '「林老師……我……沒、沒事，對不起，我再看一下檢核表就好。」' },
        node_09: { file: './assets/voices/xy_n09.mp3', tag: '小宇・深夜呢喃', line: '「凌晨一點半了……為什麼還不放過我？星期一我真的還要去安親班嗎？」' },
        node_14: { file: './assets/voices/xy_n14.mp3', tag: '小宇・樓梯間哽咽', line: '「媽……我沒有在逃避……我真的……快撐不住了……」' },
        node_15: { file: './assets/voices/xy_n15.mp3', tag: '小宇・情緒爆發', line: '「夠了沒有！不要再踢了！你為什麼一直拍我？把手機放下！」' },
        node_19: { file: './assets/voices/xy_n19.mp3', tag: '小宇・空教室低語', line: '「都過二十分鐘了……明明有二十七個人……怎麼連一個已讀都沒有……」' }
      },
      getStress: function (state) {
        return Math.max(state.helplessness || 0, (state.disappointment || 0) * 0.92) / 100;
      }
    },
    akai: {
      name: '阿凱',
      accent: '#fbbf24',
      accentSoft: 'rgba(251, 191, 36, 0.22)',
      cardBg1: '#1c1206',
      cardBg2: '#33200a',
      pledgeKey: 'sel_summer_akai_pledge_v1',
      pledgeQuestion: '如果能回到週五下午 2:20 按下傳送鍵的前一秒，你想對當時以為「只是開玩笑」的阿凱說什麼？',
      pledgePlaceholder: '寫下你想提醒阿凱的話，或當玩笑快越界時該怎麼煞車…',
      pledgeStarters: [
        '阿凱，只要當事人笑不出來，這就已經不是開玩笑了，快收回吧。',
        '真正的酷不是靠取笑別人換面子，而是敢在越界時先說對不起。',
        '傳出去的截圖永遠收不回來，別為了起鬨傷害同班同學。'
      ],
      drafts: {
        node_03: {
          to: '回覆：小宇（私訊）',
          text: '好啦我叫阿傑別再改圖了，剛剛對不起…',
          afterNote: '（瞥見旁邊起鬨的阿傑，拉不下臉又全部刪光）'
        },
        node_09: {
          to: '傳送至：六年二班暑假群',
          text: '喂，誰開匿名小帳亂恐嚇人的？太誇張了吧！',
          afterNote: '（怕被反嗆裝清高，手指僵住把字全刪掉）'
        },
        node_14: {
          to: '傳送至：小宇（私訊）',
          text: '小宇對不起，我明天去跟老師承認照片是我發的…',
          afterNote: '（聽見樓梯間壓抑的哭聲，心虛到按不下送出）'
        },
        node_19: {
          to: '傳送至：六二快樂新天地（27）',
          text: '這樣把小宇一個人踢掉真的很過分，不要這樣吧…',
          afterNote: '（怕下一個被踢掉的是自己，又把字刪回空白）'
        }
      },
      pressureNodes: {
        node_01: { seconds: 15, hint: '阿傑在旁邊笑到彎腰起鬨，班群已讀正急速飆升…', timeoutMsg: '起鬨聲一波接一波——現在怎麼回應由你決定。' },
        node_04: { seconds: 15, hint: '前排的小宇右手正緩緩舉起來，林老師就在他桌旁…', timeoutMsg: '空氣凝結了好幾秒——請依你的直覺做出選擇。' },
        node_11: { seconds: 15, hint: '林老師巡堂的腳步聲正一步步逼近電腦區後方…', timeoutMsg: '背脊發涼、腳步聲就在身後——請決定你的下一步。' },
        node_15: { seconds: 15, hint: '騎樓裡有人踢瓶挑釁又舉手機錄影，場面眼看要失控…', timeoutMsg: '場面越來越混亂——下一步由你決定。' }
      },
      highStressNodes: { node_09: 0.72, node_14: 0.78, node_15: 0.8, node_19: 0.72 },
      spokenClips: {
        node_01: { file: './assets/voices/ak_n01.mp3', tag: '阿凱・現場口語', line: '「哈哈哈！小宇你這張也太有梗了吧！開個玩笑而已，幹嘛那麼認真啦！」' },
        node_04: { file: './assets/voices/ak_n04.mp3', tag: '阿凱・壓低警告', line: '「喂，你手給我放下來喔。要是敢跟林老師亂講，明天全班都知道你是抓耙子。」' },
        node_09: { file: './assets/voices/ak_n09.mp3', tag: '阿凱・深夜慌張', line: '「等等……這誰開的匿名帳號啊？怎麼連恐嚇都出來了，這不是我發的啊！」' },
        node_14: { file: './assets/voices/ak_n14.mp3', tag: '阿凱・樓梯間震驚', line: '「他……他真的躲在樓梯間哭成這樣……我以為……真的只是開玩笑而已……」' },
        node_18: { file: './assets/voices/ak_n18.mp3', tag: '阿凱・走廊硬撐', line: '「對不起行了吧！哼，抓耙子，少在那邊裝可憐了！」' },
        node_21: { file: './assets/voices/ak_n21.mp3', tag: '阿凱・空球場懊悔', line: '「如果能回到週五下午兩點二十分……我當時幹嘛為了大家笑那五分鐘，按下發送鍵……」' }
      },
      getStress: function (state) {
        return Math.max(state.guilt || 0, (state.ego || 0) * 0.85) / 100;
      }
    },
    axiang: {
      name: '阿翔',
      accent: '#2dd4bf',
      accentSoft: 'rgba(45, 212, 191, 0.22)',
      cardBg1: '#051a19',
      cardBg2: '#0d312f',
      pledgeKey: 'sel_summer_axiang_pledge_v1',
      pledgeQuestion: '如果能回到看見「已讀 19」卻僵在原地的週五下午，你想對當時害怕被波及的阿翔（或自己）說什麼？',
      pledgePlaceholder: '寫下你想給旁觀者的勇氣，或下一次看見霸凌時你願意做的一個小行動…',
      pledgeStarters: [
        '就算不敢在群組裡硬碰硬，私訊一句「我陪你」就能接住快撐不住的人。',
        '不附和、不轉傳、幫忙截圖留證，也是非常有力的溫柔聲援。',
        '當沉默的多數願意多站出一個人，嘲笑的聲音就會開始變小。'
      ],
      drafts: {
        node_01: {
          to: '傳送至：六年二班暑假群',
          text: '阿凱不要這樣啦，這不好笑，快把那張照片收回！',
          afterNote: '（擔心下一個被做成梗圖的是自己，又一字字刪掉）'
        },
        node_08: {
          to: '傳送至：小宇（私訊）',
          text: '小宇快停！小美正在套你話準備截圖丟班群！',
          afterNote: '（想到小雯拜託別洩露，游標閃了半天又刪回空白）'
        },
        node_12: {
          to: '傳送至：六年二班暑假群',
          text: '阿傑你在併桌區偷拍小宇真的很沒禮貌，快刪掉…',
          afterNote: '（看著對桌笑成一團的同學，手指縮回按了刪除）'
        },
        node_19: {
          to: '傳送至：六年二班暑假群',
          text: '小宇！明天要帶自然觀察日記跟數學考卷喔，別擔心！',
          afterNote: '（盯著 27 人新群與「已讀 0」，心口發緊暫停在草稿）'
        }
      },
      pressureNodes: {
        node_01: { seconds: 15, hint: '右邊笑成一團、左邊小宇快哭了，已讀正一秒秒往上跳…', timeoutMsg: '猶豫的每一秒裡，群組已讀又多了好幾個人——現在怎麼做由你決定。' },
        node_08: { seconds: 15, hint: '此刻每一秒鐘，小宇可能都在對小美吐露真心話…', timeoutMsg: '時間正滴答流逝——下一步怎麼處理由你決定。' },
        node_11: { seconds: 15, hint: '林老師拿著講義正走過電腦區走道，螢幕彈幕還在狂刷…', timeoutMsg: '林老師就快走過去了——請做出你的抉擇。' },
        node_15: { seconds: 15, hint: '小宇雙拳緊握眼看就要被阿傑錄影反咬，千鈞一髮…', timeoutMsg: '氣氛繃到極限——下一步由你決定。' }
      },
      highStressNodes: { node_08: 0.64, node_09: 0.72, node_12: 0.66, node_15: 0.8, node_19: 0.74 },
      spokenClips: {
        node_01: { file: './assets/voices/ax_n01.mp3', tag: '阿翔・現場口語', line: '「欸、阿凱……大家都在看耶……這樣……會不會有點太過分了？」' },
        node_05: { file: './assets/voices/ax_n05.mp3', tag: '阿翔・走道猶豫', line: '「喔、好啦我跟你們去買飲料……小宇你、你等一下先自己走喔。」' },
        node_08: { file: './assets/voices/ax_n08.mp3', tag: '阿翔・深夜驚呼', line: '「什麼？小美現在正在套小宇的話、準備半夜截圖丟班群？我該不該立刻告訴他？」' },
        node_12: { file: './assets/voices/ax_n12.mp3', tag: '阿翔・午休開口', line: '「阿傑，小宇只是在吃便當，你幹嘛又偷偷舉手機拍他？這樣真的不好笑。」' },
        node_14: { file: './assets/voices/ax_n14.mp3', tag: '阿翔・樓梯間陪伴', line: '「小宇，衛生紙給你擦一下……別再看手機了，你不是一個人，我在這裡。」' },
        node_17: { file: './assets/voices/ax_n17.mp3', tag: '阿翔・返校日作證', line: '「陳老師，這不是開玩笑！從週五操場到週一騎樓，我都在現場，我可以作證！」' }
      },
      getStress: function (state) {
        return Math.max(state.conscience || 0, state.risk || 0) / 100;
      }
    }
  };

  let draftTimer = null;
  let pressureTimer = null;
  let readClimbTimer = null;
  let focusBlurTimer = null;
  let streamTimers = [];
  let bannerTimer = null;
  let activeDraftNodeId = null;
  let activeSpokenAudio = null;
  let spokenToken = 0;
  let spokenStartTimer = null;
  let spokenAudioCache = {};
  let preloadedPerspective = null;

  function preloadSpokenClips(perspective) {
    if (!perspective || preloadedPerspective === perspective) return;
    preloadedPerspective = perspective;
    const cfg = ROLE_CONFIG[perspective];
    if (!cfg || !cfg.spokenClips) return;
    Object.keys(cfg.spokenClips).forEach(function (nid) {
      const file = cfg.spokenClips[nid].file;
      if (!file || spokenAudioCache[file]) return;
      try {
        const a = new Audio(file);
        a.preload = 'auto';
        a.load();
        spokenAudioCache[file] = a;
      } catch (e) {}
    });
  }

  // 各節點對應之台灣暑假實景環境音場
  const NODE_SOUNDSCAPE = {
    node_01: 'playground',
    node_02a: 'playground',
    node_02b: 'playground',
    node_03: 'cram_ac',
    node_04: 'cram_ac',
    node_05: 'hallway_arcade',
    node_06: 'hallway_arcade',
    node_07: 'night_fan',
    node_08: 'night_fan',
    node_09: 'night_fan',
    node_10: 'hallway_arcade',
    node_11: 'computer_lab',
    node_12_hub: 'cram_ac',
    node_12: 'cram_ac',
    node_13: 'cram_ac',
    node_14: 'stairwell_corridor',
    node_15: 'hallway_arcade',
    node_16: 'hallway_arcade',
    node_17: 'stairwell_corridor',
    node_18: 'stairwell_corridor',
    node_19: 'dusk_empty',
    node_20: 'dusk_empty',
    node_21: 'dusk_empty',
    node_22: 'dusk_empty'
  };

  // 五日失控累積之手機未讀紅點基底（營造關不掉、持續堆疊的數位壓迫）
  const NODE_UNREAD_BASE = {
    node_01: 3, node_02a: 9, node_02b: 11, node_03: 16, node_04: 21,
    node_05: 27, node_06: 35, node_07: 42, node_08: 49, node_09: 64,
    node_10: 72, node_11: 79, node_12_hub: 84, node_12: 88, node_13: 89,
    node_14: 91, node_15: 96, node_16: 99, node_17: 99, node_18: 99,
    node_19: 99, node_20: 99, node_21: 99, node_22: 99
  };

  const PUSH_BANNER_NODES = {
    node_01: '🔔 六年二班暑假群・收到新梗圖與多則回覆',
    node_06: '🔔 新通知・外班群組轉傳了你的相關討論',
    node_08: '🔔 私訊通知・有一則標記「保密」的新訊息',
    node_09: '🔔 凌晨 01:35・群組與匿名小帳連續跳出通知',
    node_11: '🔔 暑期共學留言板・即時湧入多則匿名留言',
    node_15: '🔔 六年二班暑假群・發起新投票「返校日會不會哭」',
    node_16: '🔔 班導師陳老師・傳來明天返校日約談通知',
    node_18: '🔔 新群組邀請・六二快樂新天地（27）',
    node_19: '🔔 六年二班暑假群・20 分鐘前發出的訊息仍無人已讀'
  };

  function clearAllNodeTimers() {
    clearTimeout(draftTimer);
    clearInterval(pressureTimer);
    clearInterval(readClimbTimer);
    clearTimeout(focusBlurTimer);
    clearTimeout(bannerTimer);
    streamTimers.forEach(function (t) { clearTimeout(t); });
    streamTimers = [];
    draftTimer = null;
    pressureTimer = null;
    readClimbTimer = null;
    focusBlurTimer = null;
    bannerTimer = null;
    activeDraftNodeId = null;

    const stage = document.getElementById('stage-3d');
    if (stage) stage.classList.remove('micro-focus-blur');
    const pop = document.getElementById('phone-read-popover');
    if (pop) pop.classList.add('hidden');
    stopSpokenVoice();
  }

  function stopSpokenVoice() {
    spokenToken++;
    clearTimeout(spokenStartTimer);
    spokenStartTimer = null;
    if (activeSpokenAudio) {
      try {
        activeSpokenAudio.onended = null;
        activeSpokenAudio.onerror = null;
        activeSpokenAudio.pause();
        activeSpokenAudio.currentTime = 0;
      } catch (e) {}
      activeSpokenAudio = null;
    }
    const bar = document.getElementById('spoken-dialogue-bar');
    if (bar) bar.classList.remove('playing');
  }

  function ensureSpokenBar() {
    const inner = document.querySelector('#narrative-overlay .narrative-inner');
    if (!inner) return null;
    let bar = document.getElementById('spoken-dialogue-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'spoken-dialogue-bar';
      bar.className = 'spoken-dialogue-bar hidden';
      bar.innerHTML =
        '<div class="spoken-left">' +
          '<span class="spoken-tag" id="spoken-tag"></span>' +
          '<span class="spoken-wave" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="spoken-line" id="spoken-line"></span>' +
        '</div>' +
        '<button type="button" class="spoken-replay-btn" id="btn-replay-spoken" title="重播角色現場口語語音">🎙️ 重播口語</button>';
      const headerLine = inner.querySelector('.beat-header-line');
      if (headerLine) inner.insertBefore(bar, headerLine);
      else inner.prepend(bar);
    }
    return bar;
  }

  function hasSpokenClip(perspective, nodeId) {
    const cfg = ROLE_CONFIG[perspective];
    return !!(cfg && cfg.spokenClips && cfg.spokenClips[nodeId]);
  }

  function setupSpokenDialogue(opts) {
    const bar = ensureSpokenBar();
    const cfg = ROLE_CONFIG[opts.perspective];
    const clip = cfg && cfg.spokenClips && cfg.spokenClips[opts.node.id];

    if (!bar || !clip) {
      if (bar) bar.classList.add('hidden');
      return false;
    }

    bar.classList.remove('hidden', 'playing');
    bar.querySelector('#spoken-tag').textContent = '🎙️ ' + clip.tag;
    bar.querySelector('#spoken-line').textContent = clip.line;

    function playClip(autoChainCallback) {
      stopSpokenVoice();
      const myToken = spokenToken;
      if (opts.voice && typeof opts.voice.stop === 'function') {
        opts.voice.stop();
      }

      const cached = spokenAudioCache[clip.file];
      const audioEl = cached || new Audio(clip.file);
      audioEl.preload = 'auto';
      audioEl.volume = 0.94;
      try { audioEl.currentTime = 0; } catch (e) {}
      activeSpokenAudio = audioEl;

      if (opts.audio && typeof opts.audio.setDucking === 'function') {
        opts.audio.setDucking(true);
      }
      bar.classList.add('playing');

      let settled = false;
      function finish(shouldChain) {
        if (settled) return;
        settled = true;
        if (myToken !== spokenToken) return;
        bar.classList.remove('playing');
        if (activeSpokenAudio === audioEl) activeSpokenAudio = null;
        if (opts.audio && typeof opts.audio.setDucking === 'function') {
          opts.audio.setDucking(false);
        }
        if (shouldChain && typeof autoChainCallback === 'function') {
          autoChainCallback();
        }
      }

      audioEl.onended = function () { finish(true); };
      audioEl.onerror = function () { finish(true); };

      const p = audioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          // 瀏覽器阻擋自動播放時平滑接續獨白，不阻塞體驗
          finish(true);
        });
      }
    }

    const replayBtn = bar.querySelector('#btn-replay-spoken');
    if (replayBtn) {
      replayBtn.onclick = function () {
        playClip(null);
      };
    }

    const canAutoPlay =
      opts.voiceEnabled &&
      !(opts.audio && typeof opts.audio.isMuted === 'function' && opts.audio.isMuted());

    if (canAutoPlay) {
      const startToken = spokenToken;
      // Node 19 小宇篇先讓 3 聲「已讀 0」空教室牆上時鐘滴答落地，再切入低語，避免搶音場
      const startDelayMs = (opts.perspective === 'xiaoyu' && opts.node.id === 'node_19') ? 2450 : 120;
      spokenStartTimer = setTimeout(function () {
        spokenStartTimer = null;
        if (startToken !== spokenToken) return;
        playClip(opts.onSpokenComplete);
      }, startDelayMs);
      return true; // 表示會由口語播完後自動呼叫 onSpokenComplete 串接內心獨白
    }

    return false;
  }

  function clearSomaticVisuals(audio) {
    document.body.classList.remove('somatic-breathing', 'somatic-high');
    if (audio && typeof audio.setHeartbeatIntensity === 'function') {
      audio.setHeartbeatIntensity(0);
    }
    if (audio && typeof audio.stopSoundscape === 'function') {
      audio.stopSoundscape();
    }
    const badge = document.getElementById('hud-phone-badge');
    if (badge) badge.classList.add('hidden');
  }

  // =========================================================================
  // 0A. #1 台灣暑假實景環境音場自動對應與 HUD 聲景標記
  // =========================================================================
  function applySceneSoundscape(perspective, node, audio) {
    if (!node || !audio || typeof audio.setSceneSoundscape !== 'function') return;
    let profile = NODE_SOUNDSCAPE[node.id] || 'cram_ac';
    // 阿凱 Node 13 在樹蔭長椅街角（戶外騎樓街景），小宇與阿翔在社區圖書館冷氣室
    if (perspective === 'akai' && node.id === 'node_13') {
      profile = 'hallway_arcade';
    }
    audio.setSceneSoundscape(profile, { storeChime: node.id === 'node_06' });

    const label = typeof audio.getSoundscapeLabel === 'function' ? audio.getSoundscapeLabel(profile) : '';
    const btnMute = document.getElementById('btn-mute');
    if (btnMute && label) {
      btnMute.setAttribute('title', '開啟或靜音環境音效｜目前音場：' + label);
    }
    const hudMeta = document.querySelector('.hud-node-meta');
    if (hudMeta && label) {
      let scTag = document.getElementById('hud-soundscape-tag');
      if (!scTag) {
        scTag = document.createElement('span');
        scTag.id = 'hud-soundscape-tag';
        scTag.className = 'hud-soundscape-tag';
        hudMeta.appendChild(scTag);
      }
      scTag.textContent = '🎧 ' + label;
    }
  }

  // =========================================================================
  // 0B. #2 手機動態逐則跳訊＋對方正在輸入中＋未讀紅點壓迫＋已讀成員預覽
  // =========================================================================
  function formatUnreadText(num) {
    return num >= 99 ? '99+' : String(Math.max(1, num));
  }

  function updateUnreadBadges(nodeId, phonePanel, hasPhone, increment) {
    const base = NODE_UNREAD_BASE[nodeId] || 5;
    const count = Math.min(99, base + (increment || 0));
    const text = formatUnreadText(count);

    // 1) 頂部 HUD「手機」按鈕未讀紅點
    const btnPhone = document.getElementById('btn-toggle-phone');
    if (btnPhone) {
      btnPhone.classList.add('has-unread-host');
      let hudBadge = btnPhone.querySelector('#hud-phone-badge');
      if (!hudBadge) {
        hudBadge = document.createElement('span');
        hudBadge.id = 'hud-phone-badge';
        hudBadge.className = 'hud-phone-badge';
        btnPhone.appendChild(hudBadge);
      }
      if (hasPhone) {
        hudBadge.textContent = text;
        hudBadge.classList.remove('hidden', 'pop');
        void hudBadge.offsetWidth;
        hudBadge.classList.add('pop');
      } else {
        hudBadge.classList.add('hidden');
      }
    }

    // 2) 手機面板標頭未讀紅點
    if (phonePanel) {
      const header = phonePanel.querySelector('.phone-header');
      if (header) {
        let pill = header.querySelector('#phone-header-unread');
        if (!pill) {
          pill = document.createElement('span');
          pill.id = 'phone-header-unread';
          pill.className = 'phone-header-unread';
          const closeBtn = header.querySelector('#btn-close-phone');
          if (closeBtn) header.insertBefore(pill, closeBtn);
          else header.appendChild(pill);
        }
        if (hasPhone) {
          pill.textContent = text + ' 未讀';
          pill.classList.remove('hidden', 'pop');
          void pill.offsetWidth;
          pill.classList.add('pop');
        } else {
          pill.classList.add('hidden');
        }
      }
    }
  }

  function showPhonePushBanner(phonePanel, nodeId) {
    if (!phonePanel) return;
    let banner = phonePanel.querySelector('#phone-push-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'phone-push-banner';
      banner.className = 'phone-push-banner hidden';
      phonePanel.appendChild(banner);
    }
    const text = PUSH_BANNER_NODES[nodeId];
    if (!text) {
      banner.classList.add('hidden');
      return;
    }
    banner.textContent = text;
    banner.classList.remove('hidden', 'visible');
    void banner.offsetWidth;
    banner.classList.add('visible');
    bannerTimer = setTimeout(function () {
      banner.classList.remove('visible');
      setTimeout(function () { banner.classList.add('hidden'); }, 350);
    }, 2800);
  }

  function startSequentialPhoneStream(phonePanel, phoneSpec, nodeId, audio) {
    if (!phonePanel || !phoneSpec || phoneSpec.mode === 'poll') return;
    const body = phonePanel.querySelector('#phone-body');
    if (!body) return;
    const items = Array.prototype.slice.call(body.children);
    if (items.length <= 1) return;

    // 保留第 1 則訊息立即顯示，其餘訊息逐則搭配「對方正在輸入中…」彈出
    const pending = items.slice(1);
    pending.forEach(function (el) {
      el.classList.add('chat-stream-pending');
    });

    const typingRow = document.createElement('div');
    typingRow.id = 'phone-typing-indicator';
    typingRow.className = 'chat-typing-row hidden';
    typingRow.innerHTML =
      '<span class="typing-dots"><i></i><i></i><i></i></span>' +
      '<span class="typing-label">對方正在輸入中…</span>';
    body.appendChild(typingRow);

    let revealedCount = 0;

    function revealAllImmediately() {
      streamTimers.forEach(function (t) { clearTimeout(t); });
      streamTimers = [];
      typingRow.classList.add('hidden');
      pending.forEach(function (el) {
        el.classList.remove('chat-stream-pending');
        el.classList.add('chat-stream-in');
      });
      body.scrollTop = body.scrollHeight;
    }

    // 點擊手機內容區可一鍵展開全部待跳出訊息（方便老師或快速閱讀者）
    body.onclick = function (e) {
      if (e.target.closest('button')) return;
      if (pending.some(function (el) { return el.classList.contains('chat-stream-pending'); })) {
        revealAllImmediately();
      }
    };

    let elapsed = 420;
    pending.forEach(function (msgEl, idx) {
      const isChatBubble = msgEl.classList.contains('chat-row') && !msgEl.classList.contains('self');
      if (isChatBubble) {
        const showTypingAt = elapsed;
        streamTimers.push(setTimeout(function () {
          typingRow.classList.remove('hidden');
          body.scrollTop = body.scrollHeight;
        }, showTypingAt));
        elapsed += 390;
      }

      const showMsgAt = elapsed;
      streamTimers.push(setTimeout(function () {
        typingRow.classList.add('hidden');
        msgEl.classList.remove('chat-stream-pending');
        msgEl.classList.add('chat-stream-in');
        revealedCount++;
        updateUnreadBadges(nodeId, phonePanel, true, revealedCount);
        if (audio && typeof audio.playSoftPop === 'function' && !activeSpokenAudio) {
          audio.playSoftPop();
        }
        body.scrollTop = body.scrollHeight;
      }, showMsgAt));

      elapsed += 460;
    });
  }

  function bindReadListPopover(perspective, phonePanel, phoneSpec, readCountEl) {
    if (!phonePanel || !readCountEl) return;
    let pop = phonePanel.querySelector('#phone-read-popover');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'phone-read-popover';
      pop.className = 'phone-read-popover hidden';
      const footer = phonePanel.querySelector('.phone-footer');
      if (footer) phonePanel.insertBefore(pop, footer);
      else phonePanel.appendChild(pop);
    }
    pop.classList.add('hidden');

    if (!phoneSpec || typeof phoneSpec.readCount !== 'number') {
      readCountEl.classList.remove('read-clickable');
      readCountEl.onclick = null;
      return;
    }

    readCountEl.classList.add('read-clickable');
    readCountEl.setAttribute('title', '點擊查看已讀成員預覽');

    readCountEl.onclick = function () {
      const isHidden = pop.classList.contains('hidden');
      if (!isHidden) {
        pop.classList.add('hidden');
        return;
      }
      const target = phoneSpec.readCount;
      if (target === 0) {
        pop.innerHTML =
          '<div class="read-pop-head"><span>已讀成員（0 / 27）</span><button type="button" class="read-pop-close">✕</button></div>' +
          '<div class="read-pop-empty">全班 27 位同學都沒有點開這則訊息——他們此刻正在「六二快樂新天地（27）」熱烈討論開學事項。</div>';
      } else {
        const isExclGroup = String(phoneSpec.headerTitle || '').indexOf('六二快樂新天地') !== -1;
        const members =
          isExclGroup
            ? ['傑', '美', '翔', '雯', '豪', '琪', '哲', '琳']
            : perspective === 'xiaoyu'
            ? ['凱', '傑', '美', '翔', '雯', '豪', '琪', '哲']
            : perspective === 'akai'
            ? ['傑', '美', '翔', '宇', '雯', '豪', '琪', '哲']
            : ['凱', '傑', '美', '宇', '雯', '豪', '琪', '哲'];
        const chips = members
          .map(function (m) { return '<span class="read-pop-av">' + m + '</span>'; })
          .join('');
        const extra = Math.max(0, target - members.length);
        const note =
          perspective === 'xiaoyu'
            ? '全班這麼多雙眼睛都看到了，卻沒有半個人替你講一句話。'
            : perspective === 'akai'
            ? '超過半個班級都已經看到了這則動態，訊息再也收不回來。'
            : '二十多位同學同時按下已讀，卻都像你一樣靜靜看著螢幕。';
        pop.innerHTML =
          '<div class="read-pop-head"><span>已讀成員預覽（' + target + ' 人）</span><button type="button" class="read-pop-close">✕</button></div>' +
          '<div class="read-pop-avs">' + chips + (extra > 0 ? '<span class="read-pop-more">+' + extra + '</span>' : '') + '</div>' +
          '<div class="read-pop-note">' + note + '</div>';
      }
      pop.classList.remove('hidden');
      const closeBtn = pop.querySelector('.read-pop-close');
      if (closeBtn) {
        closeBtn.onclick = function (e) {
          e.stopPropagation();
          pop.classList.add('hidden');
        };
      }
    };
  }

  // =========================================================================
  // 1. 「打了又刪的對話框」互動
  // =========================================================================
  function ensureComposerEl(phonePanel) {
    if (!phonePanel) return null;
    let bar = phonePanel.querySelector('#phone-composer-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'phone-composer-bar';
      bar.className = 'phone-composer-bar hidden';
      bar.innerHTML =
        '<div class="composer-meta">' +
          '<span class="composer-to" id="composer-to-label"></span>' +
          '<button type="button" class="composer-replay-btn" id="btn-composer-replay" title="重看打字猶豫過程">↺ 重播草稿</button>' +
        '</div>' +
        '<div class="composer-input-row">' +
          '<div class="composer-field" id="composer-field"><span id="composer-typed"></span><span class="composer-caret" id="composer-caret">|</span></div>' +
          '<span class="composer-send-dummy" id="composer-send-dummy">送出</span>' +
        '</div>' +
        '<div class="composer-status" id="composer-status"></div>';
      const footer = phonePanel.querySelector('.phone-footer');
      if (footer) {
        phonePanel.insertBefore(bar, footer);
      } else {
        phonePanel.appendChild(bar);
      }
    }
    return bar;
  }

  function runDraftSequence(bar, spec, audio, nodeId) {
    clearTimeout(draftTimer);
    activeDraftNodeId = nodeId;

    const typedEl = bar.querySelector('#composer-typed');
    const caretEl = bar.querySelector('#composer-caret');
    const statusEl = bar.querySelector('#composer-status');
    const sendEl = bar.querySelector('#composer-send-dummy');
    const toEl = bar.querySelector('#composer-to-label');

    toEl.textContent = spec.to || '訊息草稿';
    typedEl.textContent = '';
    caretEl.classList.remove('hidden');
    sendEl.classList.remove('ready');
    statusEl.textContent = '正在輸入…';
    statusEl.className = 'composer-status typing';

    const chars = Array.from(spec.text || '');
    let idx = 0;

    function typeNext() {
      if (activeDraftNodeId !== nodeId) return;
      if (idx < chars.length) {
        typedEl.textContent += chars[idx];
        idx++;
        if (idx > 2) sendEl.classList.add('ready');
        if (audio && typeof audio.playKeyTick === 'function' && idx % 2 === 0) {
          audio.playKeyTick();
        }
        const delay = 52 + (idx % 3) * 18;
        draftTimer = setTimeout(typeNext, delay);
      } else {
        statusEl.textContent = '手指停在送出鍵上猶豫了…';
        statusEl.className = 'composer-status hesitating';
        draftTimer = setTimeout(deletePrev, 1650);
      }
    }

    function deletePrev() {
      if (activeDraftNodeId !== nodeId) return;
      if (idx > 0) {
        idx--;
        typedEl.textContent = chars.slice(0, idx).join('');
        statusEl.textContent = '逐字刪除中…';
        statusEl.className = 'composer-status deleting';
        if (idx <= 1) sendEl.classList.remove('ready');
        if (audio && typeof audio.playKeyTick === 'function' && idx % 3 === 0) {
          audio.playKeyTick(true);
        }
        draftTimer = setTimeout(deletePrev, 32);
      } else {
        caretEl.classList.add('hidden');
        statusEl.textContent = spec.afterNote || '（打了又刪，最後沒有送出）';
        statusEl.className = 'composer-status erased';
      }
    }

    draftTimer = setTimeout(typeNext, 650);
  }

  function applyDraftComposer(perspective, nodeId, phonePanel, hasPhone, audio) {
    const cfg = ROLE_CONFIG[perspective];
    const bar = ensureComposerEl(phonePanel);
    if (!bar) return;

    const spec = cfg && cfg.drafts && cfg.drafts[nodeId];
    if (!hasPhone || !spec) {
      bar.classList.add('hidden');
      return;
    }

    bar.classList.remove('hidden');
    const replayBtn = bar.querySelector('#btn-composer-replay');
    if (replayBtn) {
      replayBtn.onclick = function () {
        runDraftSequence(bar, spec, audio, nodeId);
      };
    }
    runDraftSequence(bar, spec, audio, nodeId);
  }

  // =========================================================================
  // 2. 生理壓迫感官回饋（心跳聲、呼吸起伏、螢幕微焦點、已讀 0 靜音時鐘滴答）
  // =========================================================================
  function triggerMicroFocusBlur() {
    const stage = document.getElementById('stage-3d');
    if (!stage) return;
    clearTimeout(focusBlurTimer);
    stage.classList.remove('micro-focus-blur');
    void stage.offsetWidth;
    stage.classList.add('micro-focus-blur');
    focusBlurTimer = setTimeout(function () {
      stage.classList.remove('micro-focus-blur');
    }, 760);
  }

  function applySomaticFeedback(perspective, node, state, audio) {
    const cfg = ROLE_CONFIG[perspective];
    if (!cfg || !node) return;

    const metricStress = cfg.getStress(state);
    const nodeBonus = cfg.highStressNodes[node.id] || 0;
    const stress = Math.max(metricStress, nodeBonus);

    // 呼吸起伏視覺光暈（維持劇照清晰亮度，只加邊緣柔和呼吸節律）
    if (stress >= 0.54) {
      document.body.classList.add('somatic-breathing');
      document.body.classList.toggle('somatic-high', stress >= 0.72);
    } else {
      document.body.classList.remove('somatic-breathing', 'somatic-high');
    }

    // 低頻微心跳（Node 19 已讀 0 改以 3 秒靜音＋牆上時鐘滴答呈現窒息孤立感）
    if (node.id === 'node_19') {
      if (audio && typeof audio.setHeartbeatIntensity === 'function') {
        audio.setHeartbeatIntensity(0);
      }
      if (audio && typeof audio.playReadZeroSilence === 'function') {
        audio.playReadZeroSilence();
      }
      triggerMicroFocusBlur();
      return;
    }

    if (audio && typeof audio.setHeartbeatIntensity === 'function') {
      audio.setHeartbeatIntensity(stress >= 0.56 ? stress : 0);
    }

    // 高壓衝擊節點或強烈震動時觸發螢幕微焦點脈動
    if (stress >= 0.62 || (node.sfx === 'buzz' && stress >= 0.45)) {
      setTimeout(triggerMicroFocusBlur, 260);
    }
  }

  // =========================================================================
  // 3. 關鍵抉擇「15 秒溫和倒數壓力條」＋「已讀人數即時跳動」
  // =========================================================================
  function ensurePressureHud(choiceSection) {
    if (!choiceSection) return null;
    let hud = choiceSection.querySelector('#pressure-hud-row');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'pressure-hud-row';
      hud.className = 'pressure-hud-row hidden';
      hud.innerHTML =
        '<span class="pressure-hint-text" id="pressure-hint-text"></span>' +
        '<span class="pressure-timer-pill" id="pressure-timer-pill">⏱ 15s</span>';
      const bar = choiceSection.querySelector('.choice-tension-bar');
      if (bar) {
        choiceSection.insertBefore(hud, bar);
      } else {
        choiceSection.prepend(hud);
      }
    }
    return hud;
  }

  function applyDecisionPressure(perspective, node, choiceSection, phoneSpec, readCountEl, audio) {
    const cfg = ROLE_CONFIG[perspective];
    const hud = ensurePressureHud(choiceSection);
    const fillEl = choiceSection ? choiceSection.querySelector('.choice-tension-fill') : null;
    const pSpec = cfg && cfg.pressureNodes && cfg.pressureNodes[node.id];

    // 先處理倒數壓力條
    if (hud && fillEl) {
      if (!pSpec) {
        hud.classList.add('hidden');
        fillEl.classList.remove('countdown-active', 'countdown-urgent', 'countdown-expired');
        fillEl.style.width = '';
      } else {
        const totalSec = pSpec.seconds || 15;
        let remain = totalSec;
        const hintEl = hud.querySelector('#pressure-hint-text');
        const pillEl = hud.querySelector('#pressure-timer-pill');

        hud.classList.remove('hidden');
        hintEl.textContent = pSpec.hint;
        pillEl.textContent = '⏱ 臨場張力 ' + remain + 's';
        pillEl.classList.remove('urgent', 'expired');
        fillEl.classList.add('countdown-active');
        fillEl.classList.remove('countdown-urgent', 'countdown-expired');
        fillEl.style.width = '100%';

        pressureTimer = setInterval(function () {
          remain--;
          if (remain > 0) {
            pillEl.textContent = '⏱ 臨場張力 ' + remain + 's';
            const pct = Math.max(4, Math.round((remain / totalSec) * 100));
            fillEl.style.width = pct + '%';
            if (remain <= 5) {
              pillEl.classList.add('urgent');
              fillEl.classList.add('countdown-urgent');
              if (audio && typeof audio.playClockTick === 'function') {
                audio.playClockTick(0.035);
              }
            }
          } else {
            clearInterval(pressureTimer);
            pressureTimer = null;
            pillEl.textContent = '時間流逝中…';
            pillEl.classList.remove('urgent');
            pillEl.classList.add('expired');
            fillEl.classList.add('countdown-expired');
            fillEl.style.width = '100%';
            hintEl.textContent = pSpec.timeoutMsg;
          }
        }, 1000);
      }
    }

    // 再處理右側手機「已讀人數即時跳動」或「已讀 0 冰冷定格」
    if (readCountEl && phoneSpec && typeof phoneSpec.readCount === 'number') {
      readCountEl.classList.remove('read-zero-chill', 'read-live-pulse');
      const target = phoneSpec.readCount;
      if (target === 0) {
        readCountEl.textContent = '已讀 0 · 無人回覆';
        readCountEl.style.color = '#94a3b8';
        readCountEl.classList.add('read-zero-chill');
      } else {
        const cap = Math.min(27, target + 2);
        let cur = Math.max(1, target - 6);
        readCountEl.style.color = '#93c5fd';
        readCountEl.textContent = '已讀 ' + cur;

        readClimbTimer = setInterval(function () {
          if (cur < target) {
            cur = Math.min(target, cur + (cur + 2 <= target ? 2 : 1));
          } else if (cur < cap) {
            cur++;
          } else {
            clearInterval(readClimbTimer);
            readClimbTimer = null;
            return;
          }
          readCountEl.textContent = '已讀 ' + cur;
          readCountEl.classList.remove('read-live-pulse');
          void readCountEl.offsetWidth;
          readCountEl.classList.add('read-live-pulse');
        }, 950);
      }
    }
  }

  // =========================================================================
  // 4. 終幕「寫給他的一句話」微光行動卡（HTML5 Canvas 生成高清 PNG）
  // =========================================================================
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function drawPledgeCanvas(canvas, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 1200;
    const H = 675;
    canvas.width = W;
    canvas.height = H;

    const cfg = ROLE_CONFIG[opts.perspective] || ROLE_CONFIG.xiaoyu;

    // 背景深藍漸層＋微弱藍圖網格
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, cfg.cardBg1);
    grad.addColorStop(1, cfg.cardBg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // 柔光圓暈
    const glow = ctx.createRadialGradient(W * 0.85, H * 0.18, 20, W * 0.85, H * 0.18, 420);
    glow.addColorStop(0, cfg.accentSoft);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // 外框與頂部強調色條
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    ctx.fillStyle = cfg.accent;
    ctx.fillRect(32, 32, W - 64, 6);

    // 標頭徽章
    ctx.fillStyle = cfg.accent;
    ctx.font = '700 22px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    ctx.fillText('◆ 六年二班・暑假最後五天｜微光行動留言卡', 72, 96);

    ctx.fillStyle = 'rgba(226,232,240,0.72)';
    ctx.font = '500 18px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    ctx.fillText('視角：' + cfg.name + '篇' + (opts.endingTitle ? '　·　達成結局：' + opts.endingTitle : ''), 72, 132);

    // 引言大字（自動換行，最多 5 行）
    const message = (opts.message || '').trim() || cfg.pledgeStarters[0];
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 36px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    const maxW = W - 168;
    const lines = [];
    let curLine = '';
    Array.from('「' + message + '」').forEach(function (ch) {
      if (ch === '\n') {
        lines.push(curLine);
        curLine = '';
        return;
      }
      const test = curLine + ch;
      if (ctx.measureText(test).width > maxW) {
        lines.push(curLine);
        curLine = ch;
      } else {
        curLine = test;
      }
    });
    if (curLine) lines.push(curLine);

    const drawLines = lines.slice(0, 5);
    const startY = drawLines.length <= 2 ? 275 : 235;
    drawLines.forEach(function (ln, idx) {
      ctx.fillText(ln, 80, startY + idx * 58);
    });

    // 左側引言發光豎條
    ctx.fillStyle = cfg.accent;
    ctx.fillRect(60, startY - 36, 6, Math.max(88, drawLines.length * 58 - 10));

    // 底部署名與日期
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.moveTo(72, H - 122);
    ctx.lineTo(W - 72, H - 122);
    ctx.stroke();

    const author = (opts.author || '').trim() || '六年二班同學';
    const today = new Date();
    const dateStr =
      today.getFullYear() + '/' +
      String(today.getMonth() + 1).padStart(2, '0') + '/' +
      String(today.getDate()).padStart(2, '0');

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 24px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    ctx.fillText('— ' + author + '　寫給 ' + cfg.name, 72, H - 72);

    ctx.fillStyle = 'rgba(148,163,184,0.85)';
    ctx.font = '500 18px "Microsoft JhengHei", "Noto Sans TC", sans-serif';
    const rightTxt = '不沉默、不附和、用行動接住彼此 · ' + dateStr;
    const rw = ctx.measureText(rightTxt).width;
    ctx.fillText(rightTxt, W - 72 - rw, H - 72);
  }

  function renderPledgeTab(container, opts) {
    if (!container || !opts) return;
    const perspective = opts.perspective || 'xiaoyu';
    const cfg = ROLE_CONFIG[perspective] || ROLE_CONFIG.xiaoyu;

    let saved = { author: '', message: '' };
    try {
      const raw = localStorage.getItem(cfg.pledgeKey);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    const startersHtml = cfg.pledgeStarters
      .map(function (s, i) {
        return '<button type="button" class="pledge-chip" data-starter-idx="' + i + '">' + escapeHtml(s) + '</button>';
      })
      .join('');

    container.innerHTML =
      '<div class="pledge-shell">' +
        '<div class="pledge-intro">' +
          '<div class="pledge-kicker" style="color:' + cfg.accent + ';">◆ 課後共感行動｜寫給' + cfg.name + '的一句話</div>' +
          '<h3 class="pledge-question">' + escapeHtml(cfg.pledgeQuestion) + '</h3>' +
          '<p class="pledge-sub">你可以點選下方靈感句，或直接寫下自己的真心話，系統將即時產生一張專屬「六年二班微光行動卡」供課堂分享或下載收藏。</p>' +
        '</div>' +
        '<div class="pledge-layout">' +
          '<div class="pledge-form-col">' +
            '<div class="pledge-starters-label">✨ 快速靈感句（點擊可直接帶入並修改）：</div>' +
            '<div class="pledge-starters">' + startersHtml + '</div>' +
            '<label class="pledge-label">我想說的話（限 90 字以內）' +
              '<textarea id="pledge-msg-input" class="pledge-textarea" maxlength="90" rows="3" placeholder="' + escapeHtml(cfg.pledgePlaceholder) + '">' + escapeHtml(saved.message || '') + '</textarea>' +
            '</label>' +
            '<label class="pledge-label">署名（可填綽號或座號，例如「六二 12 號」）' +
              '<input id="pledge-author-input" class="pledge-input" maxlength="20" type="text" placeholder="六年二班同學" value="' + escapeHtml(saved.author || '') + '" />' +
            '</label>' +
            '<div class="pledge-actions">' +
              '<button type="button" id="btn-pledge-download" class="btn-primary-cinema">⬇ 下載高清行動卡（PNG）</button>' +
              '<button type="button" id="btn-pledge-print" class="btn-secondary-cinema">🖨️ 列印課堂分享</button>' +
            '</div>' +
            '<div id="pledge-saved-hint" class="pledge-saved-hint"></div>' +
          '</div>' +
          '<div class="pledge-preview-col">' +
            '<div class="pledge-preview-label">即時卡片預覽（1200 × 675 HD）</div>' +
            '<canvas id="pledge-canvas" class="pledge-canvas"></canvas>' +
          '</div>' +
        '</div>' +
      '</div>';

    const msgInput = container.querySelector('#pledge-msg-input');
    const authorInput = container.querySelector('#pledge-author-input');
    const canvas = container.querySelector('#pledge-canvas');
    const hintEl = container.querySelector('#pledge-saved-hint');

    function updatePreview(showSavedMsg) {
      const message = msgInput.value;
      const author = authorInput.value;
      drawPledgeCanvas(canvas, {
        perspective: perspective,
        endingTitle: opts.endingTitle || '',
        message: message,
        author: author
      });
      try {
        localStorage.setItem(cfg.pledgeKey, JSON.stringify({ author: author, message: message }));
        if (showSavedMsg) hintEl.textContent = '✓ 已自動儲存至本機瀏覽器，卡片已即時更新';
      } catch (e) {}
    }

    container.querySelectorAll('.pledge-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-starter-idx')) || 0;
        msgInput.value = cfg.pledgeStarters[idx] || '';
        updatePreview(true);
      });
    });

    msgInput.addEventListener('input', function () { updatePreview(true); });
    authorInput.addEventListener('input', function () { updatePreview(true); });

    const btnDl = container.querySelector('#btn-pledge-download');
    if (btnDl) {
      btnDl.addEventListener('click', function () {
        updatePreview(false);
        if (window.LearningAnalytics) {
          window.LearningAnalytics.recordPledgeMessage(perspective, authorInput.value, msgInput.value);
        }
        try {
          const link = document.createElement('a');
          link.download = '六年二班微光行動卡_' + cfg.name + '篇.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
          hintEl.textContent = '✓ 已開始下載「六年二班微光行動卡_' + cfg.name + '篇.png」';
        } catch (e) {
          hintEl.textContent = '請於圖片上按右鍵「另存圖片」即可保存行動卡。';
        }
      });
    }

    const btnPrint = container.querySelector('#btn-pledge-print');
    if (btnPrint) {
      btnPrint.addEventListener('click', function () {
        updatePreview(false);
        const dataUrl = canvas.toDataURL('image/png');
        const w = window.open('', '_blank', 'width=960,height=620');
        if (w) {
          w.document.write(
            '<!DOCTYPE html><html><head><title>六年二班微光行動卡</title>' +
            '<style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#fff;}img{max-width:96%;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.18);}</style>' +
            '</head><body><img src="' + dataUrl + '" onload="window.print()" /></body></html>'
          );
          w.document.close();
        }
      });
    }

    updatePreview(false);
  }

  return {
    onEnterNode: function (opts) {
      clearAllNodeTimers();
      if (!opts) return;
      preloadSpokenClips(opts.perspective);
      applySceneSoundscape(opts.perspective, opts.node, opts.audio);
      updateUnreadBadges(opts.node.id, opts.phonePanel, !!opts.phoneSpec, 0);
      showPhonePushBanner(opts.phonePanel, opts.node.id);
      startSequentialPhoneStream(opts.phonePanel, opts.phoneSpec, opts.node.id, opts.audio);
      bindReadListPopover(opts.perspective, opts.phonePanel, opts.phoneSpec, opts.readCountEl);
      applyDraftComposer(opts.perspective, opts.node.id, opts.phonePanel, !!opts.phoneSpec, opts.audio);
      applySomaticFeedback(opts.perspective, opts.node, opts.state, opts.audio);
      applyDecisionPressure(opts.perspective, opts.node, opts.choiceSection, opts.phoneSpec, opts.readCountEl, opts.audio);
    },
    onChoiceSelected: function (choiceSection, audio) {
      clearAllNodeTimers();
      if (audio && typeof audio.cancelReadZeroSilence === 'function') {
        audio.cancelReadZeroSilence();
      }
      if (choiceSection) {
        const hud = choiceSection.querySelector('#pressure-hud-row');
        if (hud) hud.classList.add('hidden');
      }
    },
    onExitGameplay: function (audio) {
      clearAllNodeTimers();
      if (audio && typeof audio.cancelReadZeroSilence === 'function') {
        audio.cancelReadZeroSilence();
      }
      clearSomaticVisuals(audio);
    },
    setupSpokenDialogue: setupSpokenDialogue,
    stopSpokenVoice: stopSpokenVoice,
    hasSpokenClip: hasSpokenClip,
    triggerMicroFocusBlur: triggerMicroFocusBlur,
    renderPledgeTab: renderPledgeTab
  };
})();
