/**
 * 《六年二班・暑假最後五天（SEL 社會情緒學習融入版）》核心互動與五力分析引擎
 *
 * 設計原則：
 *  1. 遊戲進行中 100% 隱藏「自我覺察／負責任的決定」等標籤與分數，維持盲測真實感。
 *  2. 採「不提前終結劇情，狀態分流延遲兌現」原則，於後台累積 CASEL 五力與狀態旗標。
 *  3. 提供 6+4 體感式 SEL 微互動（依角色精準配置，不重複不雜亂）。
 *  4. 終幕提供「CASEL 五力雷達圖（SVG）＋描述性回饋（不打分數）」、「關鍵分岔點改寫（Rewind）」、
 *     「阿翔 4D 安全守護技圖鑑」、「玩笑 vs. 霸凌紅綠燈檢核尺」與「Google 表單匿名統計對接」。
 */

window.SelEngine = (function () {
  const GFORM_CONFIG_KEY = 'sel_summer_gform_url_v1';

  const COMPETENCIES = [
    { key: 'selfAwareness',       name: '自我覺察', short: '自我覺察', desc: '辨識當下情緒、自我價值與真實需求' },
    { key: 'selfManagement',      name: '自我管理', short: '自我管理', desc: '衝動煞車、情緒降溫與挫折復原力' },
    { key: 'socialAwareness',     name: '社會覺察', short: '社會覺察', desc: '換位思考、辨識操弄與看見他人痛苦' },
    { key: 'relationshipSkills',  name: '人際技巧', short: '人際技巧', desc: '我訊息表達、溫和拒絕與建立正向盟友' },
    { key: 'responsibleDecision', name: '負責任決定', short: '負責任決定', desc: '理性蒐證、評估數位足跡與安全求助' }
  ];

  const FOUR_D_META = [
    { key: 'distract', name: 'Distract 轉移降溫', desc: '用自然話題（作業、打球）沖淡群組圍觀與起鬨焦點。' },
    { key: 'delay',    name: 'Delay 事後陪伴',    desc: '私訊關心、遞衛生紙或端便當並肩聊天，讓對方知道不是一個人。' },
    { key: 'delegate', name: 'Delegate 尋求大人', desc: '透過聯絡單夾紙條、舉手回報異常彈幕或作證，把保護交給信任的大人。' },
    { key: 'direct',   name: 'Direct 結盟發聲',   desc: '結合小雯等理性盟友公開表態或溫和制止，打破沉默多數的冷暴力。' }
  ];

  const COMMITMENT_OPTIONS = [
    '看到同學的醜照或梗圖，我選擇不按讚、不轉傳、不起鬨。',
    '在群組被激怒時，先深呼吸停 5 秒、放下手機 10 分鐘再處理。',
    '如果發現有人在班群被孤立或圍攻，我願意私訊一句「我在，你還好嗎？」。',
    '遇到無法自己解決的網路傷害，我會截圖保留時間軸，主動告訴信任的大人。'
  ];

  // 各角色專屬 SEL 體感微互動配置
  const NODE_WIDGETS = {
    xiaoyu: {
      node_01: {
        type: 'evidence_checklist',
        title: '📸 有效截圖蒐證演練：點選圈出 3 個關鍵要素（0/3）',
        sub: '只截罵人的字容易被否認——試著把真正有效的證據 3 要素都框起來',
        doneNote: '有效證據已完整收錄！留齊「帳號＋時間＋完整前後文」，之後求助才不會被反咬斷章取義。',
        items: [
          { tag: '① 發布者帳號／頭像', sample: '阿凱（六年二班暑假群）' },
          { tag: '② 完整日期與時間', sample: '週五 14:20 訊息時間戳' },
          { tag: '③ 改圖原貌與前後文', sample: '「六二地板清潔工」圖片＋起鬨對話' }
        ]
      },
      node_02a: {
        type: 'cognitive_reframe',
        title: '💭 腦中閃過的念頭（點擊氣泡檢核事實）',
        sub: '試著點一下刺眼的念頭，看看客觀事實是什麼',
        bubbles: [
          { neg: '「摔倒被拍下來，代表我真的很笨很丟臉…」', pos: '「摔倒只是打球時的意外，不代表我這個人不好。」' },
          { neg: '「全班 24 個人都已讀了，大家一定都在討厭我…」', pos: '「其實起鬨的只有 2、3 個人，其他人只是已讀沒有表態。」' }
        ]
      },
      node_02b: {
        type: 'cognitive_reframe',
        title: '💭 腦中閃過的念頭（點擊氣泡檢核事實）',
        sub: '被貼上「玻璃心」標籤時，先停下來檢查腦中的想法',
        bubbles: [
          { neg: '「是不是真的是我太小氣、開不起玩笑？」', pos: '「只要我已經說不舒服、對方卻不停手，這就不是玩笑。」' },
          { neg: '「全班都在笑我，開學後我一定沒有朋友了…」', pos: '「群組裡聲音最大的人，不代表全班 28 個人的想法。」' }
        ]
      },
      node_07: {
        type: 'i_message_builder',
        title: '🗣️ 練習用「我訊息」向媽媽開口（依序點選三段詞卡）',
        sub: '不賭氣也不只喊不想去，把事實、感受與需求說清楚',
        voiceFile: './assets/voices/xy_sel_n07.mp3',
        parts: [
          { label: '① 說明事實', text: '媽，我不是在玩，是班群發生讓我很害怕的事，' },
          { label: '② 表達感受', text: '同學把我的照片改圖一直傳，我覺得很委屈也很焦慮，' },
          { label: '③ 具體請求', text: '你可以陪我看一下截圖嗎？' }
        ]
      },
      node_08: {
        type: 'dm_lens_only',
        dmRiskLens: {
          toggleLabel: '🔍 停下來看懂這則私訊（風險放大鏡）',
          closeLabel: '🔍 收起私訊風險檢視',
          clues: [
            {
              quote: '「你跟我講沒關係，我絕對幫你保密！」',
              insight: '停下來想想：她昨天下午在班群起鬨時也在場，為什麼現在突然單獨要我說真心話？'
            },
            {
              quote: '「你是不是其實也很討厭阿凱？」',
              insight: '截圖風險：如果我回「超討厭他」，這一句被單獨截圖丟進班群，就會反過來變成攻擊我的把柄。'
            }
          ]
        }
      },
      node_09: {
        type: 'impulsive_send_brake',
        title: '⚡ 凌晨 01:35 情緒高漲：手指停在「送出」鍵上',
        sub: '群組剛被斷章取義公審，你已經打好一長段怒罵回嗆……',
        angryDraft: '你們全部都是雙面人！小美你最誇張，套我話還截圖丟群組，明天開學我就跟全校講你們有多過分！！',
        calmNote: '已停頓 3 秒刪掉暴怒長文——避免再被截圖斷章取義，先喝口水、開啟勿擾並完整備份截圖。'
      },
      node_11: {
        type: 'predict_only',
        empathyPredict: {
          title: '🔮 先猜猜看：我以為 vs. 班上其實',
          sub: '留言板一直刷「清潔工」——你猜全班 28 人裡，有多少％「真的覺得笑你很好笑」？',
          lowLabel: '很少人',
          midLabel: '一半',
          highLabel: '幾乎全班',
          unit: '%',
          actual: 25,
          isReverse: true,
          metricLabel: '小宇預測班上真的在笑的比例',
          guessBarLabel: '我以為',
          actualBarLabel: '班上其實',
          caption: '真正起鬨的往往只有少數 2～3 人＋少數跟風者；多數同學只是嚇到沒說話，並不是全班都討厭你。',
          img: '../xiaoyu/assets/scenes/xy_s08.jpg'
        }
      },
      node_15: {
        type: 'breath_brake',
        title: '🌬️ 鏡頭正對著你的臉錄影：5 秒衝動煞車',
        sub: '他們正在等你生氣大吼好剪片——試著跟著圓環深呼吸一次',
        doneNote: '呼吸稍微慢下來了：握緊拳頭穩住自己，別跳進錄影陷阱。'
      },
      node_16: {
        type: 'emotion_diary',
        title: '📓 返校日前夜：30 秒情緒命名日記',
        sub: '幫這三天胸口最常冒出來的感覺取個名字（會記錄在你的結局回顧中）',
        emotions: ['委屈與難過', '丟臉與羞恥', '害怕與緊繃', '憤怒想反擊', '無力與孤單'],
        regrets: ['週五操場剛被拍的那一秒', '週五晚上媽媽推門進房時', '週一騎樓差點失控時']
      },
      node_17: {
        type: 'boundary_traffic_light',
        title: '🚦 返校日約談：3 秒分辨「玩笑」與「霸凌」'
      }
    },
    akai: {
      node_01: {
        type: 'breath_brake',
        title: '🌬️ 按下傳送與起鬨前：5 秒停頓呼吸條',
        sub: '看見小宇膝蓋擦傷、臉色發白，先停 5 秒再決定怎麼做',
        doneNote: '停頓了 5 秒——起鬨的笑聲暫時退後，你開始注意到小宇低下去的眼神。',
        faceBehind: { img: '../xiaoyu/assets/scenes/xy_s01.jpg', caption: '同一秒螢幕另一端的小宇：手心發涼、盯著已讀 19 發抖。文字沒有表情，但收訊息的人有心。' },
        empathyPredict: {
          title: '🔮 主動預測：你覺得小宇此刻有多難過？',
          sub: '拖動拉桿先憑直覺猜猜看，再翻開另一端真正的重量',
          lowLabel: '還好',
          midLabel: '有點悶',
          highLabel: '超受傷',
          unit: ' 分',
          actual: 88,
          isReverse: false,
          metricLabel: '阿凱預測小宇難過程度(N01)',
          guessBarLabel: '我以為',
          actualBarLabel: '小宇其實',
          caption: '同一秒螢幕另一端的小宇手心全是冷汗、盯著「已讀 19」發抖——我們覺得只是鬧一下，對對方卻是沉甸甸的羞辱。',
          img: '../xiaoyu/assets/scenes/xy_s01.jpg'
        }
      },
      node_03: {
        type: 'impulsive_send_brake',
        title: '⚡ 阿傑湊過來起鬨「把小宇私訊截圖發出去！」',
        sub: '手指已經準備好轉傳小宇的求饒私訊……',
        angryDraft: '大家快看笑死，清潔工本人私訊求我刪文欸哈哈哈哈！',
        calmNote: '已停頓 3 秒把螢幕蓋上——不把私下求助變成全班的新笑料。'
      },
      node_06: {
        type: 'footprint_tree',
        title: '🕸️ 數位足跡即時擴散樹狀圖（已超出控制範圍）',
        sub: '就算現在按下收回或刪文，外流出去的截圖也收不回來了',
        voiceFile: './assets/voices/ak_sel_n06.mp3',
        nodes: ['週五 14:20 班群 (28人)', '15:30 四班陳同學轉傳', '16:10 匿名靠北版貼文', '3+ 個未知裝置已離線存檔'],
        faceBehind: { img: '../xiaoyu/assets/scenes/xy_s04.jpg', caption: '同一秒巷口超商外的小宇：聽見別班學生指著自己喊綽號，只想找地洞鑽進去。' }
      },
      node_14: {
        type: 'face_only',
        faceBehind: { img: '../xiaoyu/assets/scenes/xy_s11.jpg', caption: '樓梯間半層之下：原來那些被說成「只是開玩笑」的梗圖，真的把一個人壓垮到躲起來哭。' },
        empathyPredict: {
          title: '🔮 主動預測：躲在樓梯間的小宇有多無助？',
          sub: '拖動拉桿猜猜看，再翻開真實狀況對照',
          lowLabel: '生氣而已',
          midLabel: '很委屈',
          highLabel: '快撐不住',
          unit: ' 分',
          actual: 92,
          isReverse: false,
          metricLabel: '阿凱預測小宇無助程度(N14)',
          guessBarLabel: '我以為',
          actualBarLabel: '小宇其實',
          caption: '他不是在演戲，也不是玻璃心——媽媽一句「別逃避」加上滿群嘲笑，已經讓他喘不過氣。',
          img: '../xiaoyu/assets/scenes/xy_s11.jpg'
        }
      },
      node_16: {
        type: 'emotion_diary',
        title: '📓 返校日前夜：30 秒情緒命名日記',
        sub: '夜深人靜沒有同學起鬨時，你心裡最真實的感受是哪一種？',
        emotions: ['心虛與愧疚', '怕丟臉硬撐', '害怕被大人罰', '懊悔想收回', '其實也有點難過'],
        regrets: ['週五操場按下傳送鍵前', '週五安親班瞪眼警告時', '週一樓梯間轉頭走開時']
      },
      node_17: {
        type: 'boundary_traffic_light',
        title: '🚦 返校日約談：3 秒檢核「這真的只是開玩笑嗎？」'
      },
      node_18: {
        type: 'i_message_builder',
        title: '🗣️ 真誠修復道歉（非暴力溝通三步驟）',
        sub: '點選三段真誠道歉要素，感受它與敷衍說「對不起行了吧」的差別',
        voiceFile: './assets/voices/ak_sel_n18.mp3',
        parts: [
          { label: '① 承認行為', text: '小宇，對不起，我不應該拿你跌倒的照片開玩笑，' },
          { label: '② 看見傷害', text: '我知道這讓你這幾天很難受、壓力很大，' },
          { label: '③ 具體補救', text: '我現在把原檔刪掉，也會在班群公開澄清。' }
        ]
      }
    },
    axiang: {
      node_07: {
        type: 'i_message_builder',
        title: '🗣️ 在語音群被逼選邊站：練習「溫和且堅定地拒絕」',
        sub: '不用跟大家吵架，也能清楚畫出不參與嘲笑的界線',
        voiceFile: './assets/voices/ax_sel_n07.mp3',
        parts: [
          { label: '① 表達狀態', text: '我今天寫作業有點累，想先下線休息，' },
          { label: '② 畫出界線', text: '而且我也不想再討論小宇的照片或梗圖了，' },
          { label: '③ 溫和收尾', text: '大家早點睡，明天見。' }
        ]
      },
      node_08: {
        type: 'evidence_checklist',
        title: '📸 幫朋友留住真相：圈出有效截圖 3 要素（0/3）',
        sub: '得知小美正在設局套話，先把最完整的關鍵證據 3 要素框起來',
        doneNote: '完整證據鏈已備份！包含帳號、時間與前後文脈絡，返校日作證時最站得住腳。',
        items: [
          { tag: '① 帳號與對話對象', sample: '班長小美・私訊設局預告' },
          { tag: '② 完整時間戳記', sample: '週六 22:15 深夜時間線' },
          { tag: '③ 設局脈絡全文', sample: '「先套他話再半夜截圖丟班群」原文' }
        ],
        dmRiskLens: {
          toggleLabel: '🔍 用風險放大鏡看穿小美這招',
          closeLabel: '🔍 收起風險檢視',
          clues: [
            {
              quote: '「假裝關心套出小宇罵阿凱的話」',
              insight: '社交套話陷阱：利用受害者最孤單、最渴望傾訴的時刻，誘導他說出情緒字眼。'
            },
            {
              quote: '「只截他罵人的那兩行丟進班群」',
              insight: '斷章取義手法：抹掉前因後果，把受害者反過來包裝成「愛在背後說壞話的雙面人」。'
            }
          ]
        }
      },
      node_12_hub: {
        type: 'predict_only',
        empathyPredict: {
          title: '🔮 主動預測：十步外那個角落，他此刻有多孤單？',
          sub: '大家都在併桌笑鬧，先猜猜看小宇心裡的孤單指數',
          lowLabel: '習慣了',
          midLabel: '有點悶',
          highLabel: '像在無人島',
          unit: ' 分',
          actual: 90,
          isReverse: false,
          metricLabel: '阿翔預測小宇孤單程度(N12)',
          guessBarLabel: '我以為',
          actualBarLabel: '小宇其實',
          caption: '雖然只隔十步，但連便當盒都不敢拆開的他，覺得整個安親班好像只剩下自己一個人。',
          img: '../xiaoyu/assets/scenes/xy_s09.jpg'
        }
      },
      node_16: {
        type: 'emotion_diary',
        title: '📓 返校日前夜：30 秒情緒命名日記',
        sub: '站在朋友與全班風向之間，這三天最常困住你的感覺是？',
        emotions: ['害怕被波及', '良心不安愧疚', '左右為難緊繃', '生氣覺得太過分', '想幫忙卻猶豫'],
        regrets: ['週五操場沒第一時間出聲', '週五下課走道跟大夥離開', '週一午休猶豫要不要過去坐']
      },
      node_17: {
        type: 'boundary_traffic_light',
        title: '🚦 返校日作證前：確認保護同學不是「抓耙子」'
      }
    }
  };

  let activeAudio = null;
  let breathTimer = null;
  let brakeTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function createInitialSelState() {
    return {
      scores: {
        selfAwareness: 38,
        selfManagement: 38,
        socialAwareness: 38,
        relationshipSkills: 38,
        responsibleDecision: 38
      },
      flags: {
        allyXiaowen: false,
        reframedThought: false,
        breathCalmed: false,
        stoppedImpulsiveSend: false,
        usedIMessage: false,
        sawFaceBehindScreen: false,
        sawFootprintTree: false,
        masteredEvidence3: false,
        spottedDmTrap: false,
        predictedEmpathyGap: false,
        sincereApology: false,
        brokeIceGroup: false,
        used4D: { distract: false, delay: false, delegate: false, direct: false }
      },
      empathyPredictions: {},
      diary: { emotion: '', regret: '' },
      events: []
    };
  }

  function ensureSelState(state) {
    if (!state.sel || !state.sel.scores) {
      state.sel = createInitialSelState();
    }
    if (!state.sel.flags) state.sel.flags = createInitialSelState().flags;
    if (!state.sel.flags.used4D) state.sel.flags.used4D = { distract: false, delay: false, delegate: false, direct: false };
    if (!state.sel.empathyPredictions || typeof state.sel.empathyPredictions !== 'object') state.sel.empathyPredictions = {};
    if (!state.sel.diary) state.sel.diary = { emotion: '', regret: '' };
    if (!Array.isArray(state.sel.events)) state.sel.events = [];
    return state.sel;
  }

  function addScores(sel, delta) {
    if (!delta) return;
    Object.keys(delta).forEach(function (k) {
      if (typeof sel.scores[k] === 'number') {
        sel.scores[k] = clamp(sel.scores[k] + delta[k], 8, 100);
      }
    });
  }

  function stopSelAudio() {
    clearInterval(breathTimer);
    clearInterval(brakeTimer);
    breathTimer = null;
    brakeTimer = null;
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
  }

  function playSelVoice(filePath) {
    if (!filePath) return;
    stopSelAudio();
    if (window.EmpathyFX && typeof window.EmpathyFX.stopSpokenVoice === 'function') {
      window.EmpathyFX.stopSpokenVoice();
    }
    if (window.RashomonEcho && typeof window.RashomonEcho.stopEchoAudio === 'function') {
      window.RashomonEcho.stopEchoAudio();
    }
    if (window.VoiceEngine && typeof window.VoiceEngine.stop === 'function') {
      window.VoiceEngine.stop();
    }
    const a = new Audio(filePath);
    a.volume = 0.94;
    activeAudio = a;
    a.onended = function () { activeAudio = null; };
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  /**
   * 狀態分流：停用劇情中段強制覆蓋背景劇照（避免高 SEL 時將 Node 10/12/18/20 的無助/偷拍/冷暴力獨白
   * 誤替換成歡樂或跨視角不吻合的圖片）。各視角一律顯示與該節點獨白、情緒及機位嚴格吻合的基礎劇照。
   * （assets/sel_scenes/ 內 4 張圖片仍保留於專案供後續結局展示使用。）
   */
  function getDynamicSceneOverride(perspective, nodeId, state) {
    ensureSelState(state);
    return null;
  }

  /**
   * 根據選項自動更新隱藏 CASEL 五力、4D 標記與事件軌跡
   */
  function recordChoice(perspective, node, choice, state) {
    const sel = ensureSelState(state);
    stopSelAudio();

    // 1. 若選項有明確 selDelta 直接套用；否則依既有心理數值與旗標做精準推導（確保全部 24 節點都有細膩五力紀錄）
    let delta = choice.selDelta ? Object.assign({}, choice.selDelta) : {};
    const d = choice.delta || {};
    const txt = String(choice.text || '');

    if (!choice.selDelta) {
      if (perspective === 'xiaoyu') {
        if (d.evidence > 0) { delta.responsibleDecision = (delta.responsibleDecision || 0) + 10; delta.selfManagement = (delta.selfManagement || 0) + 5; }
        if (choice.clearEvidence) { delta.responsibleDecision = (delta.responsibleDecision || 0) - 10; delta.selfManagement = (delta.selfManagement || 0) - 8; }
        if (d.helplessness <= 0) { delta.selfAwareness = (delta.selfAwareness || 0) + 6; delta.selfManagement = (delta.selfManagement || 0) + 6; }
        if (d.helplessness >= 14) { delta.selfManagement = (delta.selfManagement || 0) - 6; }
        if (/老師|媽媽|家長|阿翔|小雯|私訊|說明|求助|陪我/.test(txt)) { delta.relationshipSkills = (delta.relationshipSkills || 0) + 8; }
        if (/冷靜|深呼吸|暫離|截圖|保留|界線|距離/.test(txt)) { delta.selfAwareness = (delta.selfAwareness || 0) + 6; delta.socialAwareness = (delta.socialAwareness || 0) + 5; }
      } else if (perspective === 'akai') {
        if (d.footprint <= 0) { delta.responsibleDecision = (delta.responsibleDecision || 0) + 10; delta.selfManagement = (delta.selfManagement || 0) + 8; }
        if (d.footprint >= 2) { delta.responsibleDecision = (delta.responsibleDecision || 0) - 8; delta.socialAwareness = (delta.socialAwareness || 0) - 6; }
        if (/對不起|道歉|收回|刪掉|澄清|承認|制止|停下來/.test(txt)) { delta.socialAwareness = (delta.socialAwareness || 0) + 9; delta.relationshipSkills = (delta.relationshipSkills || 0) + 8; delta.selfAwareness = (delta.selfAwareness || 0) + 6; }
        if (/起鬨|繼續|反擊|威脅|抓耙子|推給/.test(txt)) { delta.selfAwareness = (delta.selfAwareness || 0) - 6; delta.relationshipSkills = (delta.relationshipSkills || 0) - 6; }
      } else if (perspective === 'axiang') {
        if ((d.courage || 0) > 0) { delta.relationshipSkills = (delta.relationshipSkills || 0) + 9; delta.responsibleDecision = (delta.responsibleDecision || 0) + 8; delta.socialAwareness = (delta.socialAwareness || 0) + 6; }
        if ((d.conscience || 0) >= 12) { delta.responsibleDecision = (delta.responsibleDecision || 0) - 6; delta.relationshipSkills = (delta.relationshipSkills || 0) - 5; }
        if (/冷靜|拒絕|下線|不想討論|留證/.test(txt)) { delta.selfManagement = (delta.selfManagement || 0) + 7; delta.selfAwareness = (delta.selfAwareness || 0) + 6; }
      }
    }

    // 若玩家使用平行時空改寫（Rewind）重選同一節點，先扣除舊 delta 再覆寫紀錄，避免五力重複累計
    const prevIdx = sel.events.findIndex(function (ev) { return ev.nodeId === node.id; });
    if (prevIdx !== -1 && sel.events[prevIdx].selDelta) {
      const rev = {};
      Object.keys(sel.events[prevIdx].selDelta).forEach(function (k) {
        rev[k] = -(sel.events[prevIdx].selDelta[k] || 0);
      });
      addScores(sel, rev);
    }

    addScores(sel, delta);

    // 2. 更新高 SEL 狀態旗標（不提前終結劇情，延遲到 Node 10 / 12 / 18 / 20 兌現）
    if (choice.selFlags) {
      Object.keys(choice.selFlags).forEach(function (k) { sel.flags[k] = choice.selFlags[k]; });
    }
    if (perspective === 'axiang' && (node.id === 'node_01' || node.id === 'node_02a' || node.id === 'node_02b') && ((d.courage || 0) > 0 || /轉移|私訊|不好笑|關心/.test(txt))) {
      sel.flags.allyXiaowen = true;
    }
    if (perspective === 'xiaoyu' && (node.id === 'node_03' || node.id === 'node_07' || node.id === 'node_09') && (d.evidence > 0 || /阿翔|媽媽|截圖|冷靜/.test(txt))) {
      if (node.id === 'node_03') sel.flags.allyXiaowen = true;
    }
    if (perspective === 'akai' && (node.id === 'node_14' || node.id === 'node_17' || node.id === 'node_18') && /對不起|承認|刪掉|澄清|真誠|坦承/.test(txt)) {
      sel.flags.sincereApology = true;
    }
    if (node.id === 'node_20' && ((d.courage || 0) > 0 || /退出|回覆|破冰|拉小宇|站在/.test(txt))) {
      sel.flags.brokeIceGroup = true;
    }

    // 3. 阿翔 4D 安全干預偵測（隱性記錄，結局頁揭曉）
    if (perspective === 'axiang') {
      if (choice.sel4D && sel.flags.used4D.hasOwnProperty(choice.sel4D)) {
        sel.flags.used4D[choice.sel4D] = true;
      } else {
        if (/轉移|作業|打球|話題/.test(txt)) sel.flags.used4D.distract = true;
        if (/私訊|關心|衛生紙|陪|便當|坐對面|提醒/.test(txt)) sel.flags.used4D.delay = true;
        if (/老師|紙條|舉手|回報|作證|陳老師|林老師/.test(txt)) sel.flags.used4D.delegate = true;
        if (/制止|不好笑|退出|公開|小雯|別再/.test(txt)) sel.flags.used4D.direct = true;
      }
    }

    const totalDelta = Object.keys(delta).reduce(function (acc, k) { return acc + (delta[k] || 0); }, 0);
    const evObj = {
      nodeId: node.id,
      nodeCode: node.code,
      nodeTitle: node.title,
      choiceKey: choice.key,
      choiceText: choice.text,
      selDelta: delta,
      totalDelta: totalDelta
    };
    if (prevIdx !== -1) sel.events[prevIdx] = evObj;
    else sel.events.push(evObj);
  }

  /**
   * 進入節點時掛載該角色專屬的輕量 SEL 體感微互動（不會出現任何 SEL 標籤或對錯提示）
   */
  function mountNodeWidgets(opts) {
    stopSelAudio();
    const sel = ensureSelState(opts.state);
    const host = ensureWidgetHost();
    if (!host) return;
    host.innerHTML = '';

    // 清除手機內前一個節點的「螢幕背後的臉」與「私訊風險放大鏡」覆層
    const oldFaceWrap = document.getElementById('sel-face-wrap');
    if (oldFaceWrap) oldFaceWrap.remove();
    const oldLensWrap = document.getElementById('sel-dm-lens-wrap');
    if (oldLensWrap) oldLensWrap.remove();

    const spec = NODE_WIDGETS[opts.perspective] && NODE_WIDGETS[opts.perspective][opts.node.id];

    // 檢查高 SEL 正向分流場景覆寫
    const sceneOverride = getDynamicSceneOverride(opts.perspective, opts.node.id, opts.state);
    if (sceneOverride && typeof opts.applyOverrideScene === 'function') {
      opts.applyOverrideScene(sceneOverride.image);
      const banner = document.createElement('div');
      banner.className = 'sel-card';
      banner.style.borderColor = 'rgba(52, 211, 153, 0.46)';
      banner.style.background = 'rgba(6, 78, 59, 0.28)';
      banner.innerHTML =
        '<div class="sel-card-head">' +
          '<span class="sel-card-title" style="color:#6ee7b7;">✨ 局勢微光變化</span>' +
          (sceneOverride.bonusAudio ? '<button type="button" class="sel-mini-btn success" id="btn-sel-bonus-voice">🎙️ 聽見此刻心聲</button>' : '') +
        '</div>' +
        '<div style="font-size:12.2px;line-height:1.55;color:#ecfdf5;">' + escapeHtml(sceneOverride.note.replace(/^【[^】]+】/, '')) + '</div>';
      host.appendChild(banner);
      const bonusBtn = banner.querySelector('#btn-sel-bonus-voice');
      if (bonusBtn && sceneOverride.bonusAudio) {
        bonusBtn.addEventListener('click', function () { playSelVoice(sceneOverride.bonusAudio); });
      }
    }

    if (!spec) {
      host.classList.toggle('hidden', host.children.length === 0);
      return;
    }

    // 掛載阿凱手機面板內的「螢幕背後的臉」透視按鈕（固定於手機標頭下方、不隨訊息捲走）
    if (spec.faceBehind && opts.phonePanel) {
      const phoneBody = opts.phonePanel.querySelector('#phone-body');
      if (phoneBody && phoneBody.parentElement) {
        const wrap = document.createElement('div');
        wrap.id = 'sel-face-wrap';
        wrap.className = 'sel-phone-pin-wrap';
        wrap.innerHTML =
          '<button type="button" class="sel-face-toggle-btn" id="btn-sel-face">👁️ 想像螢幕另一端此刻的表情</button>' +
          '<div class="sel-face-overlay hidden" id="sel-face-box">' +
            '<img src="' + escapeHtml(spec.faceBehind.img) + '" alt="螢幕另一端真實表情" />' +
            '<div class="sel-face-caption">' + escapeHtml(spec.faceBehind.caption) + '</div>' +
          '</div>';
        phoneBody.parentElement.insertBefore(wrap, phoneBody);
        const btn = wrap.querySelector('#btn-sel-face');
        const box = wrap.querySelector('#sel-face-box');
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          const show = box.classList.contains('hidden');
          box.classList.toggle('hidden', !show);
          btn.classList.toggle('active', show);
          btn.textContent = show ? '👁️ 收起螢幕另一端畫面' : '👁️ 想像螢幕另一端此刻的表情';
          if (show && !sel.flags.sawFaceBehindScreen) {
            sel.flags.sawFaceBehindScreen = true;
            addScores(sel, { socialAwareness: 9, selfAwareness: 5 });
          }
          if (show && window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'face_behind_screen_open', '點開螢幕背後的臉透視');
          }
        });
      }
    }

    // 掛載手機面板內的「私訊風險放大鏡」（小宇／阿翔 Node 08，固定於手機標頭下方不隨訊息捲走）
    if (spec.dmRiskLens && opts.phonePanel) {
      const phoneBody = opts.phonePanel.querySelector('#phone-body');
      if (phoneBody && phoneBody.parentElement) {
        const lens = spec.dmRiskLens;
        const wrap = document.createElement('div');
        wrap.id = 'sel-dm-lens-wrap';
        wrap.className = 'sel-phone-pin-wrap';
        wrap.innerHTML =
          '<button type="button" class="sel-lens-toggle-btn" id="btn-sel-dm-lens">' + escapeHtml(lens.toggleLabel) + '</button>' +
          '<div class="sel-lens-panel hidden" id="sel-dm-lens-panel"></div>';
        phoneBody.parentElement.insertBefore(wrap, phoneBody);

        const toggleBtn = wrap.querySelector('#btn-sel-dm-lens');
        const panelEl = wrap.querySelector('#sel-dm-lens-panel');

        lens.clues.forEach(function (clue) {
          const cBtn = document.createElement('button');
          cBtn.type = 'button';
          cBtn.className = 'sel-lens-clue-btn';
          cBtn.innerHTML =
            '<div>⚠️ 可疑句子：' + escapeHtml(clue.quote) + ' <span style="opacity:.75;">（點此分析）</span></div>' +
            '<div class="sel-lens-insight hidden">💡 ' + escapeHtml(clue.insight) + '</div>';
          cBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const ins = cBtn.querySelector('.sel-lens-insight');
            const nowOpen = ins.classList.contains('hidden');
            ins.classList.toggle('hidden', !nowOpen);
            cBtn.classList.toggle('inspected', nowOpen);
            if (nowOpen && !sel.flags.spottedDmTrap) {
              sel.flags.spottedDmTrap = true;
              addScores(sel, { socialAwareness: 9, responsibleDecision: 5 });
            }
            if (nowOpen && window.LearningAnalytics) {
              window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'dm_risk_clue_inspect', clue.quote);
            }
          });
          panelEl.appendChild(cBtn);
        });

        toggleBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          const show = panelEl.classList.contains('hidden');
          panelEl.classList.toggle('hidden', !show);
          toggleBtn.classList.toggle('active', show);
          toggleBtn.textContent = show ? lens.closeLabel : lens.toggleLabel;
          if (show && window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'dm_risk_lens_open', '開啟私訊風險放大鏡');
          }
        });
      }
    }

    // 0. 有效截圖 3 要素圈選（小宇 N01 / 阿翔 N08）
    if (spec.type === 'evidence_checklist') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head">' +
          '<span class="sel-card-title" id="sel-ev-title">' + escapeHtml(spec.title) + '</span>' +
          '<span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span>' +
        '</div>' +
        '<div class="sel-evidence-grid" id="sel-ev-grid"></div>' +
        '<div class="sel-ev-done hidden" id="sel-ev-done"></div>';
      host.appendChild(card);

      const titleEl = card.querySelector('#sel-ev-title');
      const gridEl = card.querySelector('#sel-ev-grid');
      const doneEl = card.querySelector('#sel-ev-done');
      const locked = [false, false, false];

      spec.items.forEach(function (it, idx) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'sel-ev-chip';
        chip.innerHTML =
          '<span class="sel-ev-badge">○ ' + escapeHtml(it.tag) + '</span>' +
          '<span class="sel-ev-sample">' + escapeHtml(it.sample) + '</span>';
        chip.addEventListener('click', function () {
          locked[idx] = !locked[idx];
          chip.classList.toggle('locked', locked[idx]);
          chip.querySelector('.sel-ev-badge').textContent = (locked[idx] ? '✓ 已圈選 ' : '○ ') + it.tag;
          const cnt = locked.filter(Boolean).length;
          titleEl.textContent = spec.title.replace(/\(\d\/3\)/, '(' + cnt + '/3)').replace(/（\d\/3）/, '（' + cnt + '/3）');
          if (cnt === 3) {
            doneEl.textContent = '✓ ' + spec.doneNote;
            doneEl.classList.remove('hidden');
            if (opts.audio && typeof opts.audio.playShutter === 'function') {
              opts.audio.playShutter();
            }
            if (!sel.flags.masteredEvidence3) {
              sel.flags.masteredEvidence3 = true;
              addScores(sel, { responsibleDecision: 9, selfManagement: 4 });
            }
            if (window.LearningAnalytics) {
              window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'evidence3_complete', '完成有效截圖三要素圈選(3/3)');
            }
          } else {
            doneEl.classList.add('hidden');
          }
        });
        gridEl.appendChild(chip);
      });
    }

    // 0. 主動預測拉桿與認知落差翻牌（我以為 vs. 對方其實）
    if (spec.empathyPredict) {
      const ep = spec.empathyPredict;
      const savedPred = sel.empathyPredictions[opts.node.id];
      const card = document.createElement('div');
      card.className = 'sel-card sel-predict-card';
      const initVal = savedPred ? savedPred.guess : 50;
      card.innerHTML =
        '<div class="sel-card-head">' +
          '<span class="sel-card-title">' + escapeHtml(ep.title) + '</span>' +
          '<span class="sel-card-sub">' + escapeHtml(ep.sub) + '</span>' +
        '</div>' +
        '<div class="sel-predict-row">' +
          '<div class="sel-predict-slider-wrap">' +
            '<input type="range" class="sel-predict-slider" id="sel-ep-slider" min="0" max="100" step="5" value="' + initVal + '" />' +
            '<div class="sel-predict-scale"><span>' + escapeHtml(ep.lowLabel) + ' (0)</span><span>' + escapeHtml(ep.midLabel) + ' (50)</span><span>' + escapeHtml(ep.highLabel) + ' (100)</span></div>' +
          '</div>' +
          '<span class="sel-predict-val" id="sel-ep-val">' + initVal + escapeHtml(ep.unit) + '</span>' +
          '<button type="button" class="sel-predict-btn" id="btn-sel-ep-reveal">' + (savedPred ? '重新對照 ▸' : '翻開真實感受 ▸') + '</button>' +
        '</div>' +
        '<div class="sel-predict-reveal hidden" id="sel-ep-reveal">' +
          (ep.img ? '<img class="sel-predict-thumb" src="' + escapeHtml(ep.img) + '" alt="真實情境對照" />' : '') +
          '<div class="sel-predict-bars">' +
            '<div class="sel-pbar-row">' +
              '<span class="sel-pbar-lbl">' + escapeHtml(ep.guessBarLabel) + '</span>' +
              '<div class="sel-pbar-track"><div class="sel-pbar-fill guess" id="sel-ep-bar-guess"></div></div>' +
              '<span class="sel-pbar-num" id="sel-ep-num-guess">0</span>' +
            '</div>' +
            '<div class="sel-pbar-row">' +
              '<span class="sel-pbar-lbl">' + escapeHtml(ep.actualBarLabel) + '</span>' +
              '<div class="sel-pbar-track"><div class="sel-pbar-fill ' + (ep.isReverse ? 'actual-calm' : 'actual') + '" id="sel-ep-bar-actual"></div></div>' +
              '<span class="sel-pbar-num" id="sel-ep-num-actual">' + ep.actual + escapeHtml(ep.unit) + '</span>' +
            '</div>' +
            '<div class="sel-predict-insight" id="sel-ep-insight"></div>' +
            '<div class="sel-predict-caption">' + escapeHtml(ep.caption) + '</div>' +
          '</div>' +
        '</div>';
      host.appendChild(card);

      const slider = card.querySelector('#sel-ep-slider');
      const valEl = card.querySelector('#sel-ep-val');
      const revealBtn = card.querySelector('#btn-sel-ep-reveal');
      const revealBox = card.querySelector('#sel-ep-reveal');
      const barGuess = card.querySelector('#sel-ep-bar-guess');
      const barActual = card.querySelector('#sel-ep-bar-actual');
      const numGuess = card.querySelector('#sel-ep-num-guess');
      const insightEl = card.querySelector('#sel-ep-insight');

      function showReveal(guess, recordToCloud) {
        const gap = ep.actual - guess;
        const absDiff = Math.abs(gap);
        revealBox.classList.remove('hidden');
        numGuess.textContent = guess + ep.unit;
        setTimeout(function () {
          barGuess.style.width = guess + '%';
          barActual.style.width = ep.actual + '%';
        }, 30);

        if (ep.isReverse) {
          if (guess >= ep.actual + 15) {
            insightEl.className = 'sel-predict-insight';
            insightEl.textContent = '落差 ' + absDiff + ep.unit + '！你以為幾乎大家都在笑，其實真正起鬨的人少很多。';
          } else {
            insightEl.className = 'sel-predict-insight accurate';
            insightEl.textContent = '你看得很清楚（只差 ' + absDiff + ep.unit + '）！群組裡大聲的少數，不等於全班的想法。';
          }
        } else {
          if (gap >= 15) {
            insightEl.className = 'sel-predict-insight';
            insightEl.textContent = '落差 ' + absDiff + ' 分！當我們以為「還好吧」的時候，對方承受的其實比想像中重得多。';
          } else if (gap <= -15) {
            insightEl.className = 'sel-predict-insight accurate';
            insightEl.textContent = '你猜得很敏銳（' + absDiff + ' 分落差）！你甚至比畫面裡更擔心對方承受不住。';
          } else {
            insightEl.className = 'sel-predict-insight accurate';
            insightEl.textContent = '你猜得很接近（只差 ' + absDiff + ' 分）！你很能站在對方的位置感受他的重量。';
          }
        }

        if (recordToCloud) {
          const isFirst = !sel.empathyPredictions[opts.node.id];
          sel.empathyPredictions[opts.node.id] = { guess: guess, actual: ep.actual, gap: gap, absDiff: absDiff };
          if (!sel.flags.predictedEmpathyGap) {
            sel.flags.predictedEmpathyGap = true;
            addScores(sel, { socialAwareness: 8, selfAwareness: 4 });
          } else if (isFirst) {
            addScores(sel, { socialAwareness: 4 });
          }
          revealBtn.textContent = '已對照（可調整重看）';
          if (window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(
              opts.perspective,
              opts.node.id,
              'empathy_prediction_submit',
              ep.metricLabel + '：預測 ' + guess + ep.unit + '／實際 ' + ep.actual + ep.unit + '（落差 ' + absDiff + '）',
              { guess: guess, actual: ep.actual, gap: gap, absDiff: absDiff, metricLabel: ep.metricLabel, isReverse: !!ep.isReverse }
            );
          }
        }
      }

      slider.addEventListener('input', function () {
        valEl.textContent = slider.value + ep.unit;
      });
      revealBtn.addEventListener('click', function () {
        showReveal(Number(slider.value), true);
      });
      if (savedPred) {
        showReveal(Number(savedPred.guess), false);
      }
    }

    // A. 認知濾鏡翻轉氣泡
    if (spec.type === 'cognitive_reframe') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span></div>' +
        '<div class="sel-reframe-grid"></div>';
      const grid = card.querySelector('.sel-reframe-grid');
      spec.bubbles.forEach(function (b) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sel-bubble-btn';
        btn.innerHTML = '<div class="sel-bubble-tag">⚡ 刺眼念頭（點此翻面檢核）</div><div>' + escapeHtml(b.neg) + '</div>';
        btn.addEventListener('click', function () {
          const flipped = btn.classList.toggle('flipped');
          btn.innerHTML = flipped
            ? '<div class="sel-bubble-tag">✓ 客觀事實檢核</div><div>' + escapeHtml(b.pos) + '</div>'
            : '<div class="sel-bubble-tag">⚡ 刺眼念頭（點此翻面檢核）</div><div>' + escapeHtml(b.neg) + '</div>';
          if (flipped && !sel.flags.reframedThought) {
            sel.flags.reframedThought = true;
            addScores(sel, { selfAwareness: 9, selfManagement: 7 });
            document.body.classList.remove('somatic-high');
          }
          if (flipped && window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'cognitive_reframe_flip', b.pos);
          }
        });
        grid.appendChild(btn);
      });
      host.appendChild(card);
    }

    // B. 5 秒衝動煞車呼吸引導圓環
    if (spec.type === 'breath_brake') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span></div>' +
        '<div class="sel-breath-row">' +
          '<div class="sel-breath-ring" id="sel-breath-ring">5s</div>' +
          '<div class="sel-breath-track"><div class="sel-breath-fill" id="sel-breath-fill"></div></div>' +
          '<button type="button" class="sel-mini-btn" id="btn-sel-breath">開始 5 秒深呼吸</button>' +
        '</div>' +
        '<div class="sel-card-sub hidden" id="sel-breath-done" style="color:#6ee7b7;"></div>';
      host.appendChild(card);

      const ring = card.querySelector('#sel-breath-ring');
      const fill = card.querySelector('#sel-breath-fill');
      const btn = card.querySelector('#btn-sel-breath');
      const doneEl = card.querySelector('#sel-breath-done');

      btn.addEventListener('click', function () {
        if (breathTimer) return;
        btn.disabled = true;
        btn.textContent = '吸氣… 慢慢吐氣…';
        let elapsed = 0;
        const total = 4500;
        ring.classList.add('inhale');
        breathTimer = setInterval(function () {
          elapsed += 150;
          const pct = Math.min(100, Math.round((elapsed / total) * 100));
          fill.style.width = pct + '%';
          const rem = Math.max(0, Math.ceil((total - elapsed) / 1000));
          ring.textContent = rem > 0 ? rem + 's' : '✓';
          if (elapsed >= 2200) ring.classList.remove('inhale');
          if (elapsed >= total) {
            clearInterval(breathTimer);
            breathTimer = null;
            ring.classList.add('done');
            btn.textContent = '✓ 已完成降溫';
            doneEl.textContent = spec.doneNote;
            doneEl.classList.remove('hidden');
            if (!sel.flags.breathCalmed) {
              sel.flags.breathCalmed = true;
              addScores(sel, { selfManagement: 10, selfAwareness: 6 });
            }
            if (window.LearningAnalytics) {
              window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'breath_brake_complete', '完成5秒呼吸引導降溫');
            }
            if (opts.audio && typeof opts.audio.setHeartbeatIntensity === 'function') {
              opts.audio.setHeartbeatIntensity(0);
            }
          }
        }, 150);
      });
    }

    // C. 停頓 3 秒刪文重打（衝動控制體感）
    if (spec.type === 'impulsive_send_brake') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span></div>' +
        '<div class="sel-brake-draft" id="sel-brake-draft">「' + escapeHtml(spec.angryDraft) + '」</div>' +
        '<div class="sel-brake-actions">' +
          '<button type="button" class="sel-mini-btn danger" id="btn-brake-send">直接傳送這則氣話</button>' +
          '<button type="button" class="sel-mini-btn success" id="btn-brake-stop">⏸ 停頓 3 秒，全部刪掉重想</button>' +
          '<span class="sel-card-sub" id="sel-brake-status"></span>' +
        '</div>';
      host.appendChild(card);

      const draftEl = card.querySelector('#sel-brake-draft');
      const btnSend = card.querySelector('#btn-brake-send');
      const btnStop = card.querySelector('#btn-brake-stop');
      const statusEl = card.querySelector('#sel-brake-status');

      btnSend.addEventListener('click', function () {
        btnSend.disabled = true;
        btnStop.disabled = true;
        statusEl.style.color = '#fca5a5';
        statusEl.textContent = '氣話送出後立刻被截圖轉傳，情緒反而更失控……（請於下方決定下一步）';
        addScores(sel, { selfManagement: -5 });
        if (window.LearningAnalytics) {
          window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'impulsive_brake_send', '選擇直接傳送衝動氣話');
        }
      });

      btnStop.addEventListener('click', function () {
        btnSend.disabled = true;
        btnStop.disabled = true;
        let sec = 3;
        statusEl.style.color = '#93c5fd';
        statusEl.textContent = '正在放下手機冷靜 ' + sec + ' 秒…';
        brakeTimer = setInterval(function () {
          sec--;
          if (sec > 0) {
            statusEl.textContent = '正在放下手機冷靜 ' + sec + ' 秒…';
          } else {
            clearInterval(brakeTimer);
            brakeTimer = null;
            draftEl.style.borderColor = 'rgba(52, 211, 153, 0.45)';
            draftEl.style.color = '#a7f3d0';
            draftEl.textContent = '（已刪除衝動草稿）' + spec.calmNote;
            statusEl.style.color = '#6ee7b7';
            statusEl.textContent = '✓ 成功煞車！現在能用更冷靜的頭腦做選擇。';
            if (!sel.flags.stoppedImpulsiveSend) {
              sel.flags.stoppedImpulsiveSend = true;
              addScores(sel, { selfManagement: 10, responsibleDecision: 6 });
            }
            if (window.LearningAnalytics) {
              window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'impulsive_brake_stop', '選擇停頓3秒刪除衝動草稿');
            }
          }
        }, 900);
      });
    }

    // D. 「我訊息」三段式拼句互動
    if (spec.type === 'i_message_builder') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span></div>' +
        '<div class="sel-imsg-slots" id="sel-imsg-slots"></div>' +
        '<div class="sel-imsg-preview hidden" id="sel-imsg-preview"></div>';
      host.appendChild(card);

      const slotsEl = card.querySelector('#sel-imsg-slots');
      const prevEl = card.querySelector('#sel-imsg-preview');
      const picked = [false, false, false];

      spec.parts.forEach(function (part, idx) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'sel-imsg-chip';
        chip.textContent = part.label + '：' + part.text;
        chip.addEventListener('click', function () {
          picked[idx] = !picked[idx];
          chip.classList.toggle('selected', picked[idx]);
          const assembled = spec.parts
            .filter(function (_, i) { return picked[i]; })
            .map(function (p) { return p.text; })
            .join('');
          if (assembled) {
            const allThree = picked[0] && picked[1] && picked[2];
            prevEl.classList.remove('hidden');
            prevEl.innerHTML =
              '<span>「' + escapeHtml(assembled) + '」</span>' +
              (allThree && spec.voiceFile ? '<button type="button" class="sel-mini-btn success" id="btn-imsg-voice">🎙️ 聽見這樣說的語氣</button>' : '');
            const vBtn = prevEl.querySelector('#btn-imsg-voice');
            if (vBtn) {
              vBtn.addEventListener('click', function () { playSelVoice(spec.voiceFile); });
            }
            if (allThree && !sel.flags.usedIMessage) {
              sel.flags.usedIMessage = true;
              addScores(sel, { relationshipSkills: 10, selfAwareness: 6 });
              if (opts.perspective === 'akai' && opts.node.id === 'node_18') {
                sel.flags.sincereApology = true;
              }
            }
            if (allThree && window.LearningAnalytics) {
              window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'i_message_complete', assembled);
            }
          } else {
            prevEl.classList.add('hidden');
          }
        });
        slotsEl.appendChild(chip);
      });
    }

    // E. 數位足跡擴散樹狀圖（阿凱 N06）
    if (spec.type === 'footprint_tree') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.style.borderColor = 'rgba(248, 113, 113, 0.42)';
      const treeHtml = spec.nodes
        .map(function (n) { return '<span class="sel-fp-node">' + escapeHtml(n) + '</span>'; })
        .join('<span class="sel-fp-arrow">→</span>');
      card.innerHTML =
        '<div class="sel-card-head">' +
          '<span class="sel-card-title" style="color:#fca5a5;">' + escapeHtml(spec.title) + '</span>' +
          (spec.voiceFile ? '<button type="button" class="sel-mini-btn danger" id="btn-fp-voice">🎙️ 聽見阿凱此刻驚覺</button>' : '') +
        '</div>' +
        '<div class="sel-footprint-tree">' + treeHtml + '</div>' +
        '<div class="sel-card-sub">' + escapeHtml(spec.sub) + '</div>';
      host.appendChild(card);
      if (!sel.flags.sawFootprintTree) {
        sel.flags.sawFootprintTree = true;
        addScores(sel, { responsibleDecision: 5, selfAwareness: 5 });
      }
      const fpBtn = card.querySelector('#btn-fp-voice');
      if (fpBtn && spec.voiceFile) {
        fpBtn.addEventListener('click', function () { playSelVoice(spec.voiceFile); });
      }
    }

    // F. Node 16 睡前 30 秒情緒日記（情緒命名法）
    if (spec.type === 'emotion_diary') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">' + escapeHtml(spec.sub) + '</span></div>' +
        '<div style="font-size:11.5px;color:#cbd5e1;">① 這三天最常冒出的感覺：</div>' +
        '<div class="sel-diary-chips" id="sel-diary-emo"></div>' +
        '<div style="font-size:11.5px;color:#cbd5e1;margin-top:2px;">② 如果能倒帶，最想重來哪一幕：</div>' +
        '<div class="sel-diary-chips" id="sel-diary-regret"></div>';
      host.appendChild(card);

      const emoRow = card.querySelector('#sel-diary-emo');
      spec.emotions.forEach(function (emo) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sel-diary-chip' + (sel.diary.emotion === emo ? ' selected' : '');
        b.textContent = emo;
        b.addEventListener('click', function () {
          const firstPick = !sel.diary.emotion;
          sel.diary.emotion = emo;
          emoRow.querySelectorAll('.sel-diary-chip').forEach(function (x) { x.classList.toggle('selected', x === b); });
          if (firstPick) addScores(sel, { selfAwareness: 8 });
          if (window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'emotion_diary_pick', '情緒：' + emo, { emotion: emo, regret: sel.diary.regret || '' });
          }
        });
        emoRow.appendChild(b);
      });

      const regRow = card.querySelector('#sel-diary-regret');
      spec.regrets.forEach(function (reg) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sel-diary-chip' + (sel.diary.regret === reg ? ' selected' : '');
        b.textContent = reg;
        b.addEventListener('click', function () {
          const firstPick = !sel.diary.regret;
          sel.diary.regret = reg;
          regRow.querySelectorAll('.sel-diary-chip').forEach(function (x) { x.classList.toggle('selected', x === b); });
          if (firstPick) addScores(sel, { selfAwareness: 5, responsibleDecision: 5 });
          if (window.LearningAnalytics) {
            window.LearningAnalytics.recordInteraction(opts.perspective, opts.node.id, 'emotion_diary_regret', '最想重來：' + reg, { emotion: sel.diary.emotion || '', regret: reg });
          }
        });
        regRow.appendChild(b);
      });
    }

    // G. 玩笑 vs. 霸凌 三秒紅綠燈檢核尺（Node 17）
    if (spec.type === 'boundary_traffic_light') {
      const card = document.createElement('div');
      card.className = 'sel-card';
      card.innerHTML =
        '<div class="sel-card-head"><span class="sel-card-title">' + escapeHtml(spec.title) + '</span><span class="sel-card-sub">三條判準，不讓「開玩笑」成為傷害的藉口</span></div>' +
        '<div class="sel-traffic-grid">' +
          '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#34d399;"></span><strong>1. 當事人也在笑嗎？</strong><br>如果只有圍觀的人在笑，那就不是玩笑。</div>' +
          '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#fbbf24;"></span><strong>2. 有反覆或外流嗎？</strong><br>改圖進群組與截圖轉傳，會讓傷害無限放大。</div>' +
          '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#f87171;"></span><strong>3. 說不要後有停嗎？</strong><br>對方表達不舒服仍不停手，就已是霸凌。</div>' +
        '</div>';
      host.appendChild(card);
    }

    host.classList.toggle('hidden', host.children.length === 0);
  }

  function ensureWidgetHost() {
    const choiceSection = document.getElementById('choice-section');
    if (!choiceSection || !choiceSection.parentElement) return null;
    let host = document.getElementById('sel-widget-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'sel-widget-host';
      host.className = 'sel-widget-host hidden';
      choiceSection.parentElement.insertBefore(host, choiceSection);
    }
    return host;
  }

  function clearNodeWidgets() {
    stopSelAudio();
    const host = document.getElementById('sel-widget-host');
    if (host) {
      host.innerHTML = '';
      host.classList.add('hidden');
    }
    const oldFaceWrap = document.getElementById('sel-face-wrap');
    if (oldFaceWrap) oldFaceWrap.remove();
    const oldLensWrap = document.getElementById('sel-dm-lens-wrap');
    if (oldLensWrap) oldLensWrap.remove();
  }

  /**
   * 建構 SVG 五角形 CASEL 雷達圖（純視覺化傾向，不印數值分數、不評好壞）
   */
  function buildRadarSvg(scores, accent) {
    const cx = 150, cy = 148, R = 96;
    const levels = [0.25, 0.5, 0.75, 1.0];

    function pt(idx, ratio) {
      const angle = (-Math.PI / 2) + (idx * 2 * Math.PI / 5);
      return {
        x: cx + Math.cos(angle) * R * ratio,
        y: cy + Math.sin(angle) * R * ratio
      };
    }

    let gridPolys = '';
    levels.forEach(function (lv) {
      const pts = COMPETENCIES.map(function (_, i) {
        const p = pt(i, lv);
        return p.x.toFixed(1) + ',' + p.y.toFixed(1);
      }).join(' ');
      gridPolys += '<polygon points="' + pts + '" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>';
    });

    let axes = '';
    let labels = '';
    COMPETENCIES.forEach(function (c, i) {
      const p = pt(i, 1);
      const lp = pt(i, 1.24);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>';
      labels += '<text x="' + lp.x.toFixed(1) + '" y="' + (lp.y + 4).toFixed(1) + '" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">' + escapeHtml(c.short) + '</text>';
    });

    const dataPts = COMPETENCIES.map(function (c, i) {
      const ratio = clamp((scores[c.key] || 35) / 100, 0.16, 1.0);
      const p = pt(i, ratio);
      return p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ');

    const dots = COMPETENCIES.map(function (c, i) {
      const ratio = clamp((scores[c.key] || 35) / 100, 0.16, 1.0);
      const p = pt(i, ratio);
      return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + accent + '" stroke="#0f172a" stroke-width="1.5"/>';
    }).join('');

    return (
      '<svg viewBox="0 0 300 296" width="280" height="276" role="img" aria-label="CASEL 社會情緒學習五力雷達圖">' +
        gridPolys + axes +
        '<polygon points="' + dataPts + '" fill="' + accent + '" fill-opacity="0.26" stroke="' + accent + '" stroke-width="2.4"/>' +
        dots + labels +
      '</svg>'
    );
  }

  /**
   * 產生個人化敘述性回饋（絕不給分數或及格／不及格）
   */
  function generateNarrativeFeedback(perspective, state) {
    const sel = ensureSelState(state);
    const ranked = COMPETENCIES.slice().sort(function (a, b) {
      return (sel.scores[b.key] || 0) - (sel.scores[a.key] || 0);
    });
    const top1 = ranked[0];
    const top2 = ranked[1];
    const growth = ranked[ranked.length - 1];

    const roleName = perspective === 'xiaoyu' ? '小宇' : (perspective === 'akai' ? '阿凱' : '阿翔');
    const diaryNote = sel.diary && sel.diary.emotion
      ? '在週一返校日前夜的情緒日記中，你誠實辨識出自己最常浮現的感受是「' + sel.diary.emotion + '」' +
        (sel.diary.regret ? '，且最希望能倒帶重來「' + sel.diary.regret + '」。' : '。')
      : '五天的壓力起伏裡，每一個情緒反應都是真實且值得被理解的。';

    const skillBadges = [];
    if (sel.flags && sel.flags.masteredEvidence3) skillBadges.push('正確圈選「帳號＋時間＋全文」有效截圖三要素');
    if (sel.flags && sel.flags.spottedDmTrap) skillBadges.push('運用風險放大鏡識破私訊假關心套話與斷章取義陷阱');
    if (sel.flags && sel.flags.predictedEmpathyGap) skillBadges.push('透過「我以為 vs. 對方其實」主動預測練習換位校準');
    const skillNote = skillBadges.length
      ? '特別值得肯定的是，你也在過程中實際演練了「' + skillBadges.join('」與「') + '」。'
      : '';

    const strengthText =
      '在扮演' + roleName + '的五天旅程中，你在「' + top1.name + '」與「' + top2.name + '」展現出最明顯的覺察傾向——' +
      top1.desc + '，同時也練習了' + top2.desc + '。' + skillNote + diaryNote;

    const worstEv = sel.events.slice().sort(function (a, b) { return a.totalDelta - b.totalDelta; })[0];
    const growthText =
      '下一次面對類似的高張力數位衝突時，可以多給自己「' + growth.name + '」一點空間（' + growth.desc + '）。' +
      (worstEv && worstEv.totalDelta < 0
        ? '例如在 ' + worstEv.nodeCode + '《' + worstEv.nodeTitle + '》時，當下壓力很大很容易順著直覺做出反應；不妨點下方「平行時空改寫」，親身體驗先停 5 秒或換個說法會帶來什麼不同！'
        : '即使已經做出許多冷靜與善良的決定，記得在真實生活裡也不必一個人硬撐，隨時可以結合盟友與信任的大人一起面對。');

    return { strengthText: strengthText, growthText: growthText };
  }

  /**
   * 渲染結局頁專屬分頁：「🧭 SEL 策略雷達圖與平行時空改寫」
   */
  function renderSelDashboardTab(container, opts) {
    if (!container || !opts) return;
    const sel = ensureSelState(opts.state);
    const accent = opts.perspective === 'xiaoyu' ? '#38bdf8' : (opts.perspective === 'akai' ? '#fbbf24' : '#2dd4bf');
    const fb = generateNarrativeFeedback(opts.perspective, opts.state);

    // 挑選 2 個最關鍵的 Rewind 分岔點（優先挑落差最大或經典轉折節點）
    const keySet = opts.perspective === 'xiaoyu'
      ? ['node_01', 'node_07', 'node_09', 'node_15']
      : opts.perspective === 'akai'
      ? ['node_01', 'node_06', 'node_14', 'node_18']
      : ['node_01', 'node_04', 'node_07', 'node_14', 'node_20'];

    const candidates = sel.events.filter(function (ev) { return keySet.indexOf(ev.nodeId) !== -1; });
    const sortedRewinds = (candidates.length >= 2 ? candidates : sel.events).slice().sort(function (a, b) {
      return a.totalDelta - b.totalDelta;
    });
    const rewindPicks = [];
    sortedRewinds.forEach(function (ev) {
      if (rewindPicks.length < 2 && !rewindPicks.some(function (x) { return x.nodeId === ev.nodeId; })) {
        rewindPicks.push(ev);
      }
    });

    const rewindHtml = rewindPicks.length > 0
      ? rewindPicks.map(function (ev) {
          return (
            '<div class="sel-rewind-card">' +
              '<div style="font-size:11.5px;color:#fde68a;font-weight:700;">⏳ 關鍵轉折點 · ' + escapeHtml(ev.nodeCode) + '</div>' +
              '<div style="font-size:14.5px;font-weight:800;color:#ffffff;">' + escapeHtml(ev.nodeTitle) + '</div>' +
              '<div style="font-size:12.5px;color:#cbd5e1;line-height:1.6;">你這次選擇了（' + escapeHtml(ev.choiceKey) + '）：「' + escapeHtml(ev.choiceText) + '」</div>' +
              '<button type="button" class="sel-mini-btn" data-rewind-node="' + escapeHtml(ev.nodeId) + '" style="align-self:flex-start;margin-top:4px;">↺ 回到此節點改寫平行時空</button>' +
            '</div>'
          );
        }).join('')
      : '<div class="sel-card-sub">完成一次完整五日旅程後，系統將自動為你標出最值得平行時空改寫的關鍵分岔點。</div>';

    // 阿翔專屬：4D 安全旁觀者工具箱解鎖圖鑑
    const fourDHtml = opts.perspective === 'axiang'
      ? '<div>' +
          '<h4 style="margin:0 0 8px;font-size:14.5px;color:#5eead4;">🛡️ 你在這次體驗中實踐的「4D 安全守護技」</h4>' +
          '<div class="sel-4d-grid">' +
            FOUR_D_META.map(function (m) {
              const ok = !!(sel.flags.used4D && sel.flags.used4D[m.key]);
              return (
                '<div class="sel-4d-card' + (ok ? ' unlocked' : '') + '">' +
                  '<div style="font-weight:800;margin-bottom:4px;">' + (ok ? '✓ ' : '○ ') + escapeHtml(m.name) + '</div>' +
                  '<div>' + escapeHtml(m.desc) + '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    // 匿名課堂統計回傳列（支援老師設定 Google 表單預填連結或一鍵複製匿名代碼）
    let gformUrl = '';
    try { gformUrl = localStorage.getItem(GFORM_CONFIG_KEY) || ''; } catch (e) {}

    container.innerHTML =
      '<div class="sel-dashboard">' +
        '<div class="sel-radar-layout">' +
          '<div class="sel-radar-svg-wrap">' +
            '<div style="font-size:12px;font-weight:700;color:' + accent + ';letter-spacing:0.1em;">CASEL 社會情緒學習五力傾向圖</div>' +
            buildRadarSvg(sel.scores, accent) +
            '<div style="font-size:11px;color:#94a3b8;text-align:center;">本圖僅反映本次抉擇的策略傾向，沒有標準答案或分數好壞</div>' +
          '</div>' +
          '<div class="sel-narrative-col">' +
            '<div class="sel-feedback-block"><strong>✨ 你的優勢覺察：</strong><br>' + escapeHtml(fb.strengthText) + '</div>' +
            '<div class="sel-feedback-block growth"><strong>🌱 下一次可以多練習的策略：</strong><br>' + escapeHtml(fb.growthText) + '</div>' +
            '<div class="sel-traffic-grid">' +
              '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#34d399;"></span><strong>玩笑判準 1</strong><br>當事人也要真的覺得好笑。</div>' +
              '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#fbbf24;"></span><strong>玩笑判準 2</strong><br>不把別人的糗態截圖公開外流。</div>' +
              '<div class="sel-traffic-item"><span class="sel-traffic-dot" style="background:#f87171;"></span><strong>玩笑判準 3</strong><br>對方一說不要就立刻停下來。</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        fourDHtml +
        '<div>' +
          '<h4 style="margin:0 0 8px;font-size:14.5px;color:#fde68a;">⏳ 關鍵分岔點回放與平行時空改寫（Rewind & Reframe）</h4>' +
          '<div class="sel-rewind-grid">' + rewindHtml + '</div>' +
        '</div>' +
        '<div class="sel-card">' +
          '<div class="sel-card-head">' +
            '<span class="sel-card-title">📊 個人學習歷程檔案與課堂統計</span>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="sel-mini-btn success" id="btn-sel-dl-my-log">⬇ 下載我的學習歷程檔（JSON）</button>' +
              '<button type="button" class="sel-mini-btn" id="btn-sel-copy-anon">📋 複製匿名課堂摘要</button>' +
              (gformUrl ? '<a class="sel-mini-btn success" id="btn-sel-send-gform" target="_blank" rel="noopener" href="' + escapeHtml(gformUrl) + '">↗ 送出至老師的 Google 表單</a>' : '') +
            '</div>' +
          '</div>' +
          '<div class="sel-card-sub" id="sel-anon-status">你的三視角體驗進度、思考時間與 SEL 互動歷程皆已自動記錄；亦可一鍵下載歷程檔繳交給老師。</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-rewind-node]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetNode = btn.getAttribute('data-rewind-node');
        if (window.LearningAnalytics) {
          window.LearningAnalytics.recordInteraction(opts.perspective, targetNode, 'sel_rewind_jump', '使用平行時空改寫跳回 ' + targetNode);
        }
        if (typeof opts.onJumpNode === 'function' && targetNode) {
          opts.onJumpNode(targetNode);
        }
      });
    });

    const dlMyLogBtn = container.querySelector('#btn-sel-dl-my-log');
    if (dlMyLogBtn) {
      dlMyLogBtn.addEventListener('click', function () {
        const stEl = container.querySelector('#sel-anon-status');
        if (window.LearningAnalytics && window.LearningAnalytics.exportCurrentStudentJson()) {
          if (stEl) { stEl.style.color = '#6ee7b7'; stEl.textContent = '✓ 已下載你的個人學習歷程 JSON 檔！'; }
        } else if (stEl) {
          stEl.style.color = '#fde68a';
          stEl.textContent = '目前為教師預覽模式，尚未以學生身分登入；請點右上角「切換學生」登入後即可匯出。';
        }
      });
    }

    const copyBtn = container.querySelector('#btn-sel-copy-anon');
    const statusEl = container.querySelector('#sel-anon-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const summary = JSON.stringify({
          role: opts.perspective,
          ending: opts.endingTitle || '',
          diaryEmotion: sel.diary.emotion || '',
          topCompetency: COMPETENCIES.slice().sort(function (a, b) { return sel.scores[b.key] - sel.scores[a.key]; })[0].name,
          choices: sel.events.slice(0, 6).map(function (e) { return e.nodeId + ':' + e.choiceKey; })
        });
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(function () {
            statusEl.style.color = '#6ee7b7';
            statusEl.textContent = '✓ 已複製匿名課堂統計摘要，可直接貼給老師彙整全班熱點！';
          }).catch(function () {
            statusEl.textContent = summary;
          });
        } else {
          statusEl.textContent = summary;
        }
      });
    }
  }

  /**
   * 升級既有的「微光行動卡」：補上 STOP 數位冷靜口訣與 2 條個人防霸凌網路公約勾選
   */
  function enhancePledgeTab(container) {
    if (!container || container.querySelector('#sel-stop-box')) return;
    const formCol = container.querySelector('.pledge-form-col');
    if (!formCol) return;

    const box = document.createElement('div');
    box.id = 'sel-stop-box';
    box.style.marginBottom = '6px';
    box.innerHTML =
      '<div class="sel-stop-pill-row">' +
        '<span class="sel-stop-pill">S 停一下</span>' +
        '<span class="sel-stop-pill">T 深呼吸</span>' +
        '<span class="sel-stop-pill">O 想後果</span>' +
        '<span class="sel-stop-pill">P 選安全行動</span>' +
      '</div>' +
      '<div style="font-size:11.8px;color:#cbd5e1;margin-bottom:4px;">📌 勾選 1～2 條我的防霸凌網路小公約（自動帶入行動卡）：</div>' +
      '<div class="sel-pledge-commitments" id="sel-commit-list"></div>';

    formCol.insertBefore(box, formCol.firstChild);

    const listEl = box.querySelector('#sel-commit-list');
    const msgInput = container.querySelector('#pledge-msg-input');
    COMMITMENT_OPTIONS.forEach(function (txt, idx) {
      const lbl = document.createElement('label');
      lbl.className = 'sel-commit-check';
      lbl.innerHTML = '<input type="checkbox" data-cidx="' + idx + '" /><span>' + escapeHtml(txt) + '</span>';
      const cb = lbl.querySelector('input');
      cb.addEventListener('change', function () {
        lbl.classList.toggle('checked', cb.checked);
        const checked = Array.prototype.slice.call(listEl.querySelectorAll('input:checked')).map(function (x) {
          return COMMITMENT_OPTIONS[Number(x.getAttribute('data-cidx'))];
        });
        if (checked.length > 2) {
          cb.checked = false;
          lbl.classList.remove('checked');
          return;
        }
        if (msgInput && checked.length > 0) {
          msgInput.value = checked.join(' ').slice(0, 90);
          msgInput.dispatchEvent(new Event('input'));
        }
      });
      listEl.appendChild(lbl);
    });
  }

  // 全域防疊音守衛：點重播口語、重播旁白、靜音、旁白開關或羅生門膠囊時立即停止 SEL 試聽音檔
  document.addEventListener('click', function (e) {
    if (!e.target) return;
    if (e.target.closest('#btn-replay-spoken, #btn-replay-voice, #btn-mute, #btn-voice, #rashomon-echo-pill')) {
      stopSelAudio();
    }
  }, true);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'r' || e.key === 'R' || e.key === 'v' || e.key === 'V') {
      stopSelAudio();
    }
  }, true);

  return {
    COMPETENCIES: COMPETENCIES,
    FOUR_D_META: FOUR_D_META,
    GFORM_CONFIG_KEY: GFORM_CONFIG_KEY,
    createInitialSelState: createInitialSelState,
    ensureSelState: ensureSelState,
    getDynamicSceneOverride: getDynamicSceneOverride,
    recordChoice: recordChoice,
    mountNodeWidgets: mountNodeWidgets,
    clearNodeWidgets: clearNodeWidgets,
    renderSelDashboardTab: renderSelDashboardTab,
    enhancePledgeTab: enhancePledgeTab,
    stopSelAudio: stopSelAudio
  };
})();
