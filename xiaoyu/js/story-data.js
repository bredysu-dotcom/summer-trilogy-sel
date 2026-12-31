/**
 * 《無聲的已讀：小宇的暑假最後五天》暑假版・小宇視角完整 22 核心節點多分支劇本
 * - 完整對應《六年二班・暑假最後五天》15 張暑假便服實景劇照（S_01 – S_15）
 * - 24 可遊玩節點（含 02A/02B 與 12_Hub）、96 個零提示標籤直覺選項、3 指標、8 旗標
 * - 5 個寫實悲觀結局 ＋ 1 個正向修復結局《開學前亮起的微光》（必須完整走完五天至 Node 22 方能判定）
 */

window.STORY_DATA = (function () {
  const SCENES = {
    S_01: {
      id: 'S_01',
      image: './assets/scenes/xy_s01.jpg',
      label: '週五 14:20｜暑假開放國小操場・水泥看台',
      camera: 'pan-right',
      atmosphere: 'sun-dust',
      tint: 'rgba(18, 28, 42, 0.12)',
      focusX: 44,
      focusY: 40
    },
    S_02: {
      id: 'S_02',
      image: './assets/scenes/xy_s02.jpg',
      label: '週五 15:15｜暑期安親班教室',
      camera: 'push-in',
      atmosphere: 'classroom-dust',
      tint: 'rgba(15, 23, 38, 0.16)',
      focusX: 46,
      focusY: 44
    },
    S_03: {
      id: 'S_03',
      image: './assets/scenes/xy_s03.jpg',
      label: '週五 16:05｜安親班下課走道',
      camera: 'pan-left',
      atmosphere: 'dusk-dust',
      tint: 'rgba(20, 24, 38, 0.18)',
      focusX: 54,
      focusY: 36
    },
    S_04: {
      id: 'S_04',
      image: './assets/scenes/xy_s04.jpg',
      label: '週五 16:25｜補習班外騎樓與巷口超商',
      camera: 'push-in',
      atmosphere: 'dusk-dust',
      tint: 'rgba(16, 24, 38, 0.20)',
      focusX: 46,
      focusY: 32
    },
    S_05: {
      id: 'S_05',
      image: './assets/scenes/xy_s05.jpg',
      label: '週五 21:30｜家中書桌檯燈下・夏夜電扇',
      camera: 'tight-close',
      atmosphere: 'lamp-motes',
      tint: 'rgba(10, 18, 34, 0.24)',
      focusX: 52,
      focusY: 38
    },
    S_06: {
      id: 'S_06',
      image: './assets/scenes/xy_s06.jpg',
      label: '週六 01:35｜夏夜黑暗臥室・涼被藍光',
      camera: 'tight-close',
      atmosphere: 'midnight-blue',
      tint: 'rgba(6, 16, 38, 0.34)',
      focusX: 56,
      focusY: 36
    },
    S_07: {
      id: 'S_07',
      image: './assets/scenes/xy_s07.jpg',
      label: '週一 08:30｜安親班大樓入口與騎樓走廊',
      camera: 'push-in',
      atmosphere: 'cold-haze',
      tint: 'rgba(14, 24, 40, 0.22)',
      focusX: 50,
      focusY: 22
    },
    S_08: {
      id: 'S_08',
      image: './assets/scenes/xy_s08.jpg',
      label: '週一 10:25｜安親班電腦區・暑期線上專題共學',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      tint: 'rgba(12, 24, 42, 0.22)',
      focusX: 48,
      focusY: 38
    },
    S_09: {
      id: 'S_09',
      image: './assets/scenes/xy_s09.jpg',
      label: '週一 12:15｜安親班午休・冷掉的外訂便當',
      camera: 'pan-right',
      atmosphere: 'classroom-dust',
      tint: 'rgba(14, 22, 38, 0.24)',
      focusX: 44,
      focusY: 42
    },
    S_10: {
      id: 'S_10',
      image: './assets/scenes/xy_s10.jpg',
      label: '週一 12:35｜社區圖書館冷氣自習室',
      camera: 'tight-close',
      atmosphere: 'classroom-dust',
      tint: 'rgba(12, 22, 38, 0.24)',
      focusX: 54,
      focusY: 38
    },
    S_11: {
      id: 'S_11',
      image: './assets/scenes/xy_s11.jpg',
      label: '週一 12:40｜安親班大樓偏僻水泥樓梯間',
      camera: 'push-in',
      atmosphere: 'cold-haze',
      tint: 'rgba(10, 20, 36, 0.30)',
      focusX: 48,
      focusY: 38
    },
    S_12: {
      id: 'S_12',
      image: './assets/scenes/xy_s12.jpg',
      label: '週一 15:10｜安親班外走廊與騎樓休息時間',
      camera: 'pan-left',
      atmosphere: 'cold-haze',
      tint: 'rgba(14, 24, 40, 0.24)',
      focusX: 46,
      focusY: 22
    },
    S_13: {
      id: 'S_13',
      image: './assets/scenes/xy_s13.jpg',
      label: '週二 09:20｜暑假返校日・導師約談門外長椅',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      tint: 'rgba(10, 22, 36, 0.24)',
      focusX: 50,
      focusY: 42
    },
    S_14: {
      id: 'S_14',
      image: './assets/scenes/xy_s14.jpg',
      label: '週二 16:40｜返校日後黃昏・椅子倒放空教室',
      camera: 'pull-back',
      atmosphere: 'dusk-dust',
      tint: 'rgba(18, 20, 34, 0.28)',
      focusX: 46,
      focusY: 44
    },
    S_15: {
      id: 'S_15',
      image: './assets/scenes/xy_s15.jpg',
      label: '週二 17:35｜夏末黃昏・街邊公車站木長椅',
      camera: 'pull-back',
      atmosphere: 'twilight-wind',
      tint: 'rgba(12, 18, 32, 0.30)',
      focusX: 46,
      focusY: 42
    },
    S_16: {
      id: 'S_16',
      image: './assets/scenes/xy_s16.jpg?v=2',
      label: '週五 14:28｜操場邊緣・已讀 24 圍笑孤立',
      camera: 'pan-left',
      atmosphere: 'sun-dust',
      tint: 'rgba(18, 28, 42, 0.14)',
      focusX: 46,
      focusY: 36
    },
    S_17: {
      id: 'S_17',
      image: './assets/scenes/xy_s17.jpg',
      label: '週五 15:50｜安親班教室・舉到一半的手',
      camera: 'push-in',
      atmosphere: 'classroom-dust',
      tint: 'rgba(15, 23, 38, 0.16)',
      focusX: 48,
      focusY: 40
    },
    S_18: {
      id: 'S_18',
      image: './assets/scenes/xy_s18.jpg',
      label: '週五 22:15｜家中書桌・檯燈轉暗私訊試探',
      camera: 'tight-close',
      atmosphere: 'lamp-motes',
      tint: 'rgba(10, 18, 34, 0.28)',
      focusX: 54,
      focusY: 38
    },
    S_19: {
      id: 'S_19',
      image: './assets/scenes/xy_s19.jpg',
      label: '週一 15:30｜安親班騎樓外・導師返校通知',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      tint: 'rgba(14, 24, 40, 0.24)',
      focusX: 46,
      focusY: 36
    },
    S_20: {
      id: 'S_20',
      image: './assets/scenes/xy_s20.jpg',
      label: '週二 10:05｜返校日辦公室門外・冷笑抓耙子',
      camera: 'pan-right',
      atmosphere: 'cold-haze',
      tint: 'rgba(12, 22, 36, 0.22)',
      focusX: 50,
      focusY: 36
    },
    S_21: {
      id: 'S_21',
      image: './assets/scenes/xy_s21.jpg',
      label: '週二 16:55｜夕陽空教室桌旁・27 人新群組平板',
      camera: 'push-in',
      atmosphere: 'dusk-dust',
      tint: 'rgba(18, 20, 34, 0.28)',
      focusX: 50,
      focusY: 36
    },
    S_22: {
      id: 'S_22',
      image: './assets/scenes/xy_s22.jpg',
      label: '開學日清晨 07:40｜陽光校門口・開學前亮起的微光',
      camera: 'pull-back',
      atmosphere: 'sun-dust',
      tint: 'rgba(16, 26, 40, 0.12)',
      focusX: 50,
      focusY: 38
    }
  };

  const CHAPTERS = {
    day1: {
      tag: 'ACT I · DAY 01',
      title: '第一日：週五・烈日球場與裂縫的開端',
      subtitle: '開學前倒數五天，一場暑假便服球賽與螢幕上跳升的「已讀 19」'
    },
    night1: {
      tag: 'ACT II · NIGHT 01',
      title: '第一夜：週五晚間・暑假作業檯燈與孤島陷阱',
      subtitle: '電風扇轉著悶熱的夏夜，一則「保證絕對保密」的關心訊息正在等待回覆'
    },
    day2: {
      tag: 'ACT III · DAY 02',
      title: '第二日：週六凌晨・夏夜藍光與斷章取義的狂歡',
      subtitle: '凌晨一點半的冷冽藍光裡，三小時前的真心話變成了全班公審的箭靶'
    },
    day3: {
      tag: 'ACT IV · DAY 03',
      title: '第三日：週一・暑期安親班的雙重絞殺',
      subtitle: '開學前倒數兩天，螢幕裡的惡意跟著走進安親班走廊、電腦區與冷掉的便當'
    },
    day4: {
      tag: 'ACT V · DAY 04',
      title: '第四日：週二・暑假返校日・導師排解與徹底放逐',
      subtitle: '形式化的口頭道歉過後，問開學作業的那則訊息停在刺眼的「已讀 0」'
    },
    day5: {
      tag: 'FINALE · DAY 05',
      title: '第五日終幕：週二黃昏・開學前夜的餘波',
      subtitle: '橘色街燈在夏末晚風中亮起，明天就要開學了，你將迎向哪一個結局'
    }
  };

  const FLAG_META = {
    isClownRoute: {
      label: '迎合自嘲標籤',
      desc: '選擇退讓、自嘲或卑微求饒，被群體定位成「怎麼開玩笑都不會生氣的小丑」。'
    },
    isGlassHeartRoute: {
      label: '玻璃心圍攻標籤',
      desc: '公開要求刪照卻遭阿凱與阿傑反貼「開不起玩笑、弄僵氣氛」標籤。'
    },
    foughtBack: {
      label: '情緒反擊把柄',
      desc: '曾暴怒回嗆、私訊吐露怨言或挑釁時失控大吼，留下被斷章取義反咬的片段。'
    },
    deletedEvidence: {
      label: '證據鏈斷裂',
      desc: '在崩潰中退群並清空相簿與聊天紀錄，原始時間軸證據全數歸零。'
    },
    xiaomeiTrap: {
      label: '小美套話設局',
      desc: '向班長小美吐露真心抱怨，三小時後被截圖公審成「雙面人」。'
    },
    momDismissed: {
      label: '家庭溝通受阻',
      desc: '向媽媽求救卻遭誤解成「暑假愛玩手機、逃避安親班」，家庭防線一度斷裂。'
    },
    soughtAdultAlly: {
      label: '理性求助師長與家長',
      desc: '在關鍵時刻冷靜留證並誠實向媽媽、安親班老師或班導師說明完整經過。'
    },
    allySupported: {
      label: '接住同儕聲援',
      desc: '未將善意推開，讓阿翔等願意挺身作證的同學知道你需要並肩陪伴。'
    }
  };

  const NODES = {
    node_01: {
      id: 'node_01',
      code: 'Node 01',
      chapter: 'day1',
      emotion: 'shock',
      innerWhisper: '早知道剛才就不要去撲接那顆球了……為什麼全班都在看卻沒有人說話？',
      title: '烈日看台上的第一聲震動',
      time: '週五 14:20',
      location: '暑假開放國小操場・水泥看台',
      scene: 'S_01',
      sfx: 'buzz',
      phone: {
        clock: '14:20',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 19,
        sysNote: '已讀人數持續上升',
        messages: [
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '14:19',
            type: 'meme',
            filename: 'IMG_0828_地板清潔工.jpg',
            caption: '【六二地板清潔工・跪求原諒哥😂】開學前先幫學校擦紅土跑道喔！！'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '14:20',
            text: '哈哈哈哈哈這個姿勢也太標準了吧🤣🤣🤣 跪超直的'
          }
        ]
      },
      monologueLines: [
        '開學前最後的週五，回學校打球時，我撲球跌倒在跑道邊。',
        '手機震動兩下，阿凱已把我的醜照 P 成「地板清潔工」丟進班群。',
        '阿凱在遠處大笑、阿翔想說又不敢說，已讀 19 卻沒人幫我。'
      ],
      choices: [
        {
          key: 'A',
          text: '強忍著臉上的難堪，在群組發流汗大笑貼圖自嘲：「哈哈我幫大家掃跑道啦」。',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '你試著用自嘲掩蓋難堪，卻讓起鬨變得更理所當然',
          feedback: '你硬擠出一個笑臉貼圖送出，以為跟著笑就能讓大家快點滑過去，手心卻被冷汗浸得冰涼。',
          next: 'node_02a'
        },
        {
          key: 'B',
          text: '直接在群組打字回應：「阿凱這張很醜，我沒答應你拍，可以收回嗎？」',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          setFlags: { isGlassHeartRoute: true },
          toast: '你的公開要求瞬間讓群組安靜了兩秒',
          feedback: '訊息送出後，遠處球場上的笑聲停了一拍，阿凱低頭看了一眼手機，嘴角慢慢垮下來露出不以為然的冷笑。',
          next: 'node_02b'
        },
        {
          key: 'C',
          text: '先忍住發抖的手不回嘴，把這張梗圖、對話和時間全部截圖存進相簿。',
          delta: { helplessness: 2, disappointment: 3, evidence: 1 },
          setFlags: { isGlassHeartRoute: true },
          toast: '已保留關鍵原始截圖（證據 +1）',
          feedback: '截圖快門的微光閃過螢幕。你的心跳快得幾乎撞出胸口，但你告訴自己至少要把發生的時間和名字先留住。',
          next: 'node_02b'
        },
        {
          key: 'D',
          text: '收起手機站起來走去跑道旁，小聲拜託阿凱把群組那張照片刪掉。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '阿凱當著眾人的面聳了聳肩，完全沒有要收回的意思',
          feedback: '你走過去低聲拜託他刪圖，阿凱卻故意提高音量笑說「拜託大家玩玩而已，你不要這麼認真好不好」，旁邊幾個同學又笑了起來。',
          next: 'node_02a'
        }
      ]
    },

    node_02a: {
      id: 'node_02a',
      code: 'Node 02A',
      emotion: 'hurt',
      innerWhisper: '連班長小美都這樣講……所以我只要一開口反對，就變成掃興的人嗎？',
      title: '變質的笑聲與「好脾氣」枷鎖',
      time: '週五 14:28',
      location: '暑假開放國小操場・跑道邊緣',
      scene: 'S_16',
      sfx: 'buzz',
      phone: {
        clock: '14:28',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 24,
        sysNote: '3 則新訊息',
        messages: [
          {
            sender: '班長小美',
            avatar: '美',
            color: '#eab308',
            time: '14:26',
            text: '哈哈哈小宇脾氣超好的啦！這張以後每天早安都能當長輩貼圖用欸😂'
          },
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '14:27',
            text: '對啊小宇自己都沒差了，大家快存圖，開學前拿來當群組大頭貼！'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '14:28',
            text: '+1 已設成桌面🤣'
          }
        ]
      },
      monologueLines: [
        '已讀到 24。我以為自嘲就會結束，沒想到小美也跟著笑說能當早安貼圖。',
        '阿凱馬上揪大家換成我的頭貼，和同學笑成一團。',
        '太陽明明很熱，我握著手機卻冷得發抖，退讓反而讓他們笑得更兇。'
      ],
      choices: [
        {
          key: 'A',
          text: '默默截圖存下這些起鬨對話，不再回覆，把手機切靜音塞進書包。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '你悄悄保存了班長與同學起鬨的對話紀錄（證據 +1）',
          feedback: '你沒有再多打一個字，只安靜地按下截圖鍵。螢幕暗下去的那一秒，操場上的蟬鳴顯得刺耳極了。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '勉強打字拜託：「不要拿去當群組頭貼啦。」語氣放得很軟很低。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '卑微的請求換來更多哈哈大笑的貼圖刷屏',
          feedback: '群組裡立刻跳出五六個偷笑貼圖，有人回「好啦地板哥別哭哭」，你的胃像被一塊冷石頭壓住。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '再也忍不住，直接在群組打字嗆回去：「你們全部都很幼稚，好無聊！」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true, isGlassHeartRoute: true },
          toast: '你的反嗆立刻被阿凱截圖留存',
          feedback: '訊息才剛跳出去，阿凱馬上回「哇原來剛才是裝大度喔，真雙面」，語氣瞬間反過來指責你的態度。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '看一眼不遠處的阿翔，主動走過去小聲問他：「你也覺得這張很好笑嗎？」',
          delta: { helplessness: 3, disappointment: 2, evidence: 0 },
          setFlags: { allySupported: true },
          toast: '阿翔紅著臉小聲說「我覺得不好笑，只是我剛剛不敢講」',
          feedback: '阿翔愣了一下，連忙搖頭壓低聲音對你說「我覺得一點都不好笑，阿凱太過分了」。雖然他不敢在眾人面前出聲，但那句低語讓你心口稍微沒那麼窒息。',
          next: 'node_03'
        }
      ]
    },

    node_02b: {
      id: 'node_02b',
      code: 'Node 02B',
      emotion: 'anxious',
      innerWhisper: '明明是他們亂拍我的醜照，為什麼現在變成是我「弄僵氣氛」？',
      title: '被反貼上的「玻璃心」標籤',
      time: '週五 14:28',
      location: '暑假開放國小操場・跑道邊緣',
      scene: 'S_16',
      sfx: 'buzz',
      phone: {
        clock: '14:28',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 24,
        sysNote: '群組氣氛驟冷',
        messages: [
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '14:26',
            text: '欸開個玩笑而已這麼玻璃心喔？大家暑假打球開心一下，不要搞得氣氛很僵好不好🙄'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '14:27',
            text: '就是啊，開不起玩笑以後打球誰敢約你，大家說是不是'
          },
          {
            sender: '班長小美',
            avatar: '美',
            color: '#eab308',
            time: '14:28',
            text: '好啦大家別吵架，小宇也不要太敏感啦，阿凱平常就愛鬧而已～'
          }
        ]
      },
      monologueLines: [
        '已讀 24 了。我只是請他收回，阿凱和阿傑卻笑我「玻璃心、開不起玩笑」。',
        '連小美都要我「別太敏感」，好像錯的不是偷拍，而是生氣的我。',
        '看著他們圍在一起大笑，我想解釋的話全都卡在喉嚨裡。'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸一口氣不再跟他們吵架，安靜把阿凱、阿傑和小美的對話全部截圖。',
          delta: { helplessness: 2, disappointment: 3, evidence: 1 },
          toast: '你避開了口水戰，並完整留存了群組圍攻證據（證據 +1）',
          feedback: '手指在鍵盤上方停了三秒，你最後選擇按下電源鍵加音量鍵截圖。你知道在起鬨的群組裡越吵只會越亂。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '氣到連續傳訊息回罵：「換成你跌倒被 P 圖會開心嗎？憑什麼叫我別敏感！」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '群組立刻冷掉，你的情緒發言成了對方眼中的「太激動」',
          feedback: '你把心裡的委屈一口氣打出來，群組卻瞬間靜止，三分鐘後只剩阿凱冷冷回了一個「蛤？超兇的欸」。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '怕真的被全班排擠，趕緊收回訊息，改回：「抱歉我剛才語氣不好，沒事了。」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '你選擇了低頭道歉，心裡的委屈卻像石頭一樣往下沉',
          feedback: '明明是你被偷拍，最後說出「抱歉」的卻是你自己。阿凱只淡淡回了一個 OK 貼圖，那張醜照依舊掛在群組裡。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '先把群組開靜音，低頭收好水壺和書包，默默離開操場去安親班。',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          toast: '你獨自走出校門，身後球場的笑聲仍隱約追著你',
          feedback: '你背上深藍色書包走過紅磚道，離開前瞄見阿翔對你微微點了下頭，眼神裡帶著說不出口的愧疚。',
          next: 'node_03'
        }
      ]
    },

    node_03: {
      id: 'node_03',
      code: 'Node 03',
      emotion: 'anxious',
      innerWhisper: '三張新改圖……大家明明坐在同一間安親班冷氣房裡，我卻覺得像被丟在冰庫裡。',
      title: '安親班冷氣房裡的「掃地機器人」',
      time: '週五 15:15',
      location: '暑期安親班／補習班教室',
      scene: 'S_02',
      sfx: 'buzz',
      phone: {
        clock: '15:15',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 26,
        sysNote: '已讀 26・新增 3 張圖片',
        messages: [
          {
            sender: '地板清潔隊長',
            avatar: '隊',
            color: '#dc2626',
            time: '15:13',
            type: 'meme',
            filename: '掃地機器人小宇_01.jpg',
            caption: '最新型號【掃地機器人小宇】暑假特價 0 元！附贈自動擦地板功能🤖'
          },
          {
            sender: '地板清潔隊長',
            avatar: '隊',
            color: '#dc2626',
            time: '15:14',
            text: '還有兩張高清版要看的刷一排 666😂😂'
          },
          {
            sender: '小豪',
            avatar: '豪',
            color: '#6366f1',
            time: '15:15',
            text: '666666 誰把名字改這樣啦笑死'
          }
        ]
      },
      monologueLines: [
        '到了安親班，群組又冒出「地板清潔隊長」連發三張改圖，已讀衝到 26。',
        '後面小美和同學偷笑，講台前的林老師忙著發作業完全沒發現。',
        '我的手指在阿翔私訊框上發抖，他願意幫我說句話嗎？'
      ],
      choices: [
        {
          key: 'A',
          text: '私訊阿翔求救：「他們一直改圖我真的很難受，可以幫我跟大家說別再傳嗎？」',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { allySupported: true },
          toast: '阿翔秒讀了你的私訊，悄悄回了一句「好，你別怕，我幫你記下來」',
          feedback: '幾秒後手機輕輕震了一下，阿翔私訊回你「我很抱歉剛才不敢在大家面前講，我先幫你把那幾張改圖都存起來，等下下課我們一起走」。那行字像一道極細的微光。',
          next: 'node_04'
        },
        {
          key: 'B',
          text: '強忍著眼眶發熱，冷靜把這三張改圖和發文帳號一一截圖備份下來。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '已存檔三張惡意改圖與改名帳號證據（證據 +1）',
          feedback: '你把螢幕亮度調到最低，悄悄截了三張完整的圖，連同發文時間與已讀數都清楚框進畫面裡。',
          next: 'node_04'
        },
        {
          key: 'C',
          text: '直接私訊阿凱求情：「不要再改圖了好不好？明天我請你喝飲料，算我拜託你。」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '阿凱已讀了你的私訊，卻只冷回「又不是我改的，幹嘛賴我」',
          feedback: '斜後方傳來一聲輕蔑的嗤笑，阿傑還湊過去偷看阿凱的螢幕。你的低聲下氣反而成了他們下一個笑柄。',
          next: 'node_04'
        },
        {
          key: 'D',
          text: '把手機螢幕蓋在桌上假裝專心寫數學，緊張到連鉛筆都握不穩。',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          toast: '你試圖假裝什麼都沒發生，身後的竊笑卻愈來愈刺耳',
          feedback: '鉛筆尖在評量紙上用力劃破了一個洞。你知道就算不看螢幕，那三張圖依然在二十六支手機裡不斷放大。',
          next: 'node_04'
        }
      ]
    },

    node_04: {
      id: 'node_04',
      code: 'Node 04',
      emotion: 'anxious',
      innerWhisper: '林老師就在講台前面三步遠……可是如果現在舉手，全班都會盯著我看。',
      title: '作業檢核表與舉到一半的手',
      time: '週五 15:50',
      location: '暑期安親班教室・發放開學作業檢核表',
      scene: 'S_17',
      sfx: 'bell',
      phone: {
        clock: '15:50',
        title: '私訊・阿凱',
        sub: '剛剛上線',
        readCount: null,
        sysNote: '林老師正走下講台發放作業檢核表',
        messages: [
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '15:49',
            text: '警告你喔，等一下不要無聊跟安親班老師亂打小報告，當抓耙子在班上會很難看。'
          }
        ]
      },
      monologueLines: [
        '林老師走來發作業檢核表，關心問我臉色怎麼這麼白。',
        '我剛要舉手，手機跳出阿凱警告別當「抓耙子」，他在旁邊瞪著我。',
        '教室突然變得很安靜，林老師站在旁邊等我說話。'
      ],
      choices: [
        {
          key: 'A',
          text: '硬著頭皮小聲說「沒事老師，我只是有點累」，把舉到一半的手縮回來。',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          toast: '林老師點點頭轉身繼續發考卷，你錯失了當下求助的空檔',
          feedback: '「多喝點水喔！」林老師說完便走向下一排。阿凱在右側鄰座滿意地勾了勾嘴角，你的胸口卻像壓了千斤重。',
          next: 'node_05'
        },
        {
          key: 'B',
          text: '等林老師轉身後，把阿凱的警告訊息截圖存證，再寫小紙條夾進聯絡單交給老師。',
          delta: { helplessness: 2, disappointment: 2, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '你悄悄留存了恐嚇私訊，也透過聯絡單向大人送出訊號（證據 +1）',
          feedback: '你沒有當場引爆衝突，而是在收聯絡簿時把摺好的紙條連同自己留證的事實寫下夾進去，手心雖滿是汗，卻第一次覺得自己沒有完全被封口。',
          next: 'node_05'
        },
        {
          key: 'C',
          text: '當場站起來指著阿凱大喊：「老師，阿凱他們在班群一直 P 我的醜照！」',
          delta: { helplessness: 3, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true, isGlassHeartRoute: true },
          toast: '全班瞬間鴉雀無聲，阿凱立刻裝傻否認並倒打一耙',
          feedback: '林老師愣住問怎麼回事，阿凱馬上攤手裝無辜說「那是學校班群的事，而且大家都只是在開玩笑啊，小宇幹嘛突然發飆」。林老師只能先安撫雙方「安親班專心寫作業，私事下課自己處理」。',
          next: 'node_05'
        },
        {
          key: 'D',
          text: '把阿凱的警告訊息截圖後，趁下課前偷偷傳紙條問阿翔：「你剛才說的是真的嗎？」',
          delta: { helplessness: 2, disappointment: 2, evidence: 1 },
          setFlags: { allySupported: true },
          toast: '你保存了威脅訊息，也確認了身邊還有一份真誠的善意（證據 +1）',
          feedback: '你把紙條滑過走道縫隙。阿翔看了一眼後很快寫回「是真的，有需要我作證我會講」，並悄悄把紙條收進鉛筆盒。',
          next: 'node_05'
        }
      ]
    },

    node_05: {
      id: 'node_05',
      code: 'Node 05',
      emotion: 'hurt',
      innerWhisper: '大家走過我身邊時，腳步都刻意往另一邊偏了半步……原來被當成空氣是這種感覺。',
      title: '刻意繞開的下課人流',
      time: '週五 16:05',
      location: '安親班下課走道',
      scene: 'S_03',
      sfx: 'bell',
      phone: {
        clock: '16:05',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 27,
        sysNote: '2 位成員更換了大頭貼',
        messages: [
          {
            sender: '系統通知',
            type: 'alert',
            title: '群組成員動態',
            text: '阿傑、小豪將個人大頭貼更換為「地板清潔工跌倒剪影」圖片。'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '16:04',
            text: '走啦去買飲料，今天慶祝我們二班新吉祥物誕生😎'
          }
        ]
      },
      monologueLines: [
        '下課時又有兩個人換成我的跌倒頭貼，走過來的人都故意繞開我。',
        '阿凱笑著勾住阿翔的肩膀，拉他往外去買飲料。',
        '阿翔回頭看了我一眼，表情很抱歉又為難，還是被拉走了。'
      ],
      choices: [
        {
          key: 'A',
          text: '靜靜站著不強留阿翔，低頭截圖那兩位同學的新頭貼，等大家走光再離開。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '你記錄了集體換頭貼嘲諷的證據（證據 +1）',
          feedback: '你把兩張嘲諷大頭貼與時間截圖存進相簿。人潮很快湧出玻璃門，偌大的鞋櫃走廊只剩下你一個人的影子拉得很長。',
          next: 'node_06'
        },
        {
          key: 'B',
          text: '對回頭的阿翔微微點頭示意沒關係，不害他被阿凱牽連，回家再私訊他。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { allySupported: true },
          toast: '你的體諒讓阿翔記在心裡，他下定決心不能再一直沉默',
          feedback: '阿翔看見你的眼神後眼眶微微泛紅，趁阿凱轉頭推門時對你比了一個「晚上傳訊息」的手勢。',
          next: 'node_06'
        },
        {
          key: 'C',
          text: '心裡覺得好委屈，快步追上去拉住阿翔問：「你怎麼也跟阿凱走在一起？」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '阿凱立刻擋在中間嘲諷「幹嘛連人家交朋友都要管」',
          feedback: '阿凱順勢大聲笑說「哇清潔工吃醋囉」，阿翔尷尬僵在原地不知所措，周圍幾個同學回頭圍觀，你只能紅著臉鬆開手。',
          next: 'node_06'
        },
        {
          key: 'D',
          text: '把頭埋得低低的，趁大家背對著我時快步跑出安親班玻璃門。',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          toast: '你只想快點逃離這條令人窒息的走廊',
          feedback: '書包背帶隨著腳步晃動，身後傳來零星笑聲，你甚至不敢回頭確認他們是不是在笑你。',
          next: 'node_06'
        }
      ]
    },

    node_06: {
      id: 'node_06',
      code: 'Node 06',
      emotion: 'panic',
      innerWhisper: '連四班跟別年級都知道了……這張照片根本停不下來。',
      title: '跨出班群的擴散與巷口笑聲',
      time: '週五 16:25',
      location: '補習班外騎樓與巷口便利商店',
      scene: 'S_04',
      sfx: 'buzz',
      phone: {
        clock: '16:25',
        title: '私訊・四班陳同學',
        sub: '剛傳來 2 則訊息',
        readCount: null,
        sysNote: '梗圖已跨班外流',
        messages: [
          {
            sender: '四班陳同學',
            avatar: '陳',
            color: '#0ea5e9',
            time: '16:23',
            text: '小宇，剛剛我看到四、五年級的暑期遊戲群組也在傳你那張地板清潔工的圖欸……'
          },
          {
            sender: '四班陳同學',
            avatar: '陳',
            color: '#0ea5e9',
            time: '16:24',
            text: '好像還有人把圖匿名貼到「靠北國小」的版面了，你自己小心一點喔。'
          }
        ]
      },
      monologueLines: [
        '走到超商外，四班同學突然私訊我，說梗圖已傳到別班和匿名版。',
        '超商門口兩個別班男生看著手機笑：「就是二班那個地板王！」',
        '我緊抓書包縮在柱子旁，臉又熱又丟臉，眼淚快掉下來。'
      ],
      choices: [
        {
          key: 'A',
          text: '拜託四班陳同學幫忙把外流群組和匿名貼文的網址、截圖傳給我一起存檔。',
          delta: { helplessness: 2, disappointment: 3, evidence: 1 },
          toast: '已掌握跨班外流與匿名版貼文證據（證據 +1）',
          feedback: '陳同學很快把外流截圖傳了過來。你咬緊牙關一張張存進資料夾，心裡明白這已經不是一句「班上開玩笑」能帶過的事了。',
          next: 'node_07'
        },
        {
          key: 'B',
          text: '假裝沒聽到那兩個男生的笑聲，死盯著地板快步拐進巷子回家。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '背後的笑聲雖然遠了，羞恥感卻一路跟著你回到家門口',
          feedback: '你加快腳步幾乎用跑的離開超商騎樓，卻覺得路上每一個拿著手機的路人都在看那張醜照。',
          next: 'node_07'
        },
        {
          key: 'C',
          text: '氣到回頭瞪著那兩個男生大聲回嘴：「看什麼看！有這麼好笑嗎？」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '對方嚇了一跳後反而起鬨笑得更大聲「本人真的超兇欸」',
          feedback: '其中一個男生立刻舉起手機對著你晃，旁邊等接送的家長也紛紛側目，你只能狼狽轉身逃走。',
          next: 'node_07'
        },
        {
          key: 'D',
          text: '躲在騎樓柱子後面搜尋那個匿名版面，雙手發抖著按下檢舉按鈕。',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          toast: '檢舉已送出，但底下留言數字仍在每分鐘不斷增加',
          feedback: '系統只跳出一行冰冷的「我們已收到您的回報」，頁面上那張放大後的醜照卻依然好端端地掛在最上方。',
          next: 'node_07'
        }
      ]
    },

    node_07: {
      id: 'node_07',
      code: 'Node 07',
      chapter: 'night1',
      emotion: 'hurt',
      innerWhisper: '連玩了一整個暑假的遊戲戰隊也把我踢掉了……媽媽，我真的不是在貪玩手機……',
      title: '檯燈下的戰隊移出通知與門口的責備',
      time: '週五 21:30',
      location: '家中書桌檯燈下・夏夜電扇',
      scene: 'S_05',
      sfx: 'buzz',
      phone: {
        clock: '21:30',
        title: '遊戲系統通知',
        sub: '六二王者聯盟戰隊',
        readCount: null,
        sysNote: '您已不屬於此戰隊',
        messages: [
          {
            sender: '系統通知',
            type: 'alert',
            title: '戰隊成員異動',
            text: '你已被隊長「阿凱」移出暑期排位戰隊【六二王者聯盟】。'
          },
          {
            sender: '戰隊公告',
            avatar: '訊',
            color: '#64748b',
            time: '21:29',
            text: '開學前最後一週衝分，不收玻璃心跟拖油瓶。'
          }
        ]
      },
      monologueLines: [
        '晚上寫自然日記時，手機突然跳出「已被阿凱踢出【六二王者聯盟】戰隊」。',
        '媽媽推門進來生氣地說：「作業到現在還沒寫完，整天只會滑手機！」',
        '心裡好委屈，我緊緊握著手機，不知道要不要說出來。'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸一口氣把手機轉給媽媽看，哭著把被拍醜照、改圖和踢出戰隊的事老實說出來。',
          delta: { helplessness: -3, disappointment: -3, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '媽媽愣了一下收起怒氣，臉色沉下來仔細看著你的手機螢幕（證據 +1）',
          feedback: '媽媽原本還要念你，看清那些改圖與群組對話後眼神突然一震。她走進來輕輕摸了摸你的頭說「怎麼會這樣……你先不要刪掉，明天媽媽幫你問問班導怎麼處理」。雖然煩惱還沒解決，心裡的冰塊卻化開了一角。',
          next: 'node_08'
        },
        {
          key: 'B',
          text: '怕媽媽擔心又怕被沒收手機，趕快反扣手機低頭說：「對不起，我馬上寫作業。」',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          toast: '媽媽嘆了口氣帶上房門，你把所有委屈再次鎖進心底',
          feedback: '媽媽叮嚀「寫完早點睡、別再玩手機了」便關上了門。房間恢復安靜，只剩電風扇嗡嗡轉動，你卻連一個字也寫不出來。',
          next: 'node_08'
        },
        {
          key: 'C',
          text: '委屈氣得大聲頂嘴：「我才沒在玩手機！你們大人都只會看表面就罵人！」',
          delta: { helplessness: 4, disappointment: 5, evidence: 0 },
          setFlags: { momDismissed: true },
          toast: '媽媽氣得嚴厲警告再不寫作業就要沒收手機',
          feedback: '媽媽被你突然的大吼嚇到也動了氣：「我辛辛苦苦上班煮飯還不能說你兩句？再滑手機我明天直接把手機收起來！」門用力關上後，你連解釋的勇氣都沒了。',
          next: 'node_08'
        },
        {
          key: 'D',
          text: '試探性地小聲問媽媽：「媽……星期一我不想去安親班和返校日，可以嗎？」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { momDismissed: true },
          toast: '媽媽以為你只是想偷懶，皺眉回絕了你的請求',
          feedback: '「暑假安親班學費都繳了，返校日怎麼可以不去？不要找藉口偷懶！」媽媽沒有聽出你聲音裡的求救，轉身走回走廊。',
          next: 'node_08'
        }
      ]
    },

    node_08: {
      id: 'node_08',
      code: 'Node 08',
      emotion: 'hope',
      innerWhisper: '班長小美突然私訊關心我……她是真的想幫我，還是……？',
      title: '檯燈轉暗後的「絕對保密」私訊',
      time: '週五 22:15',
      location: '家中書桌・檯燈轉暗',
      scene: 'S_18',
      sfx: 'buzz',
      phone: {
        clock: '22:15',
        title: '私訊・班長小美',
        sub: '輸入中…',
        readCount: null,
        sysNote: '班長主動傳來私訊',
        messages: [
          {
            sender: '班長小美',
            avatar: '美',
            color: '#eab308',
            time: '22:13',
            text: '小宇你還好嗎？我覺得阿凱今天下午真的有點過火了，我下午在群組只是怕氣氛太僵才隨便回的啦，你別放在心上喔🥺'
          },
          {
            sender: '班長小美',
            avatar: '美',
            color: '#eab308',
            time: '22:15',
            text: '你老實跟我說，你是不是私底下真的很討厭阿凱？平常也覺得他很愛炫耀又霸道對不對？放心啦我絕對不會跟別人說，我會幫你保密的！'
          }
        ]
      },
      monologueLines: [
        '媽媽離開後，房間變得很安靜，班長小美突然私訊來關心我。',
        '她問我是不是很討厭阿凱，還一直保證「絕對會幫我保密」。',
        '想到她下午也有跟著笑，我既想找人說說，又覺得有點不安。'
      ],
      choices: [
        {
          key: 'A',
          text: '覺得終於有人懂我，把委屈全說出來：「老實說我真的很討厭阿凱，他一直欺負人！」',
          delta: { helplessness: 2, disappointment: 3, evidence: 0 },
          setFlags: { xiaomeiTrap: true, foughtBack: true },
          toast: '小美秒讀了你的真心話，只回了一個「嗯嗯我知道了～」',
          feedback: '打完那段真心話時你覺得稍微輕鬆了一點，卻沒注意到小美之後再也沒有多問一句，只匆匆結束了對話。',
          next: 'node_09'
        },
        {
          key: 'B',
          text: '保持小心不說同學壞話，只回：「我沒討厭誰，只希望醜照別再被亂改跟外傳。」並順手截圖。',
          delta: { helplessness: 2, disappointment: 2, evidence: 1 },
          toast: '你避開了套話陷阱，並保留了小美刻意引導對話的截圖（證據 +1）',
          feedback: '你刻意讓自己的回覆不帶任何情緒字眼。小美已讀了將近一分鐘，才冷冷回了一句「喔，你防備心也太重了吧，算我多管閒事」。',
          next: 'node_09'
        },
        {
          key: 'C',
          text: '已讀不回小美，也不再解釋，直接把她這段試探的私訊截圖存進相簿。',
          delta: { helplessness: 2, disappointment: 3, evidence: 1 },
          toast: '你選擇沉默並存下這段異常的私訊紀錄（證據 +1）',
          feedback: '螢幕停在已讀狀態。十分鐘後，小美又補傳了一句「不回喔？算了隨便你」，字裡行間剛才的溫柔瞬間消失無蹤。',
          next: 'node_09'
        },
        {
          key: 'D',
          text: '低聲拜託小美：「我不討厭阿凱啦，只是怕大家不理我，妳可以幫我說好話嗎？」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true, xiaomeiTrap: true },
          toast: '小美只回了一句「好喔我看情況啦」，卻早已悄悄按下了截圖鍵',
          feedback: '你以為放低姿態就能換來班長替你斡旋，心裡卻隱隱覺得這場對話從頭到尾都不太對勁。',
          next: 'node_09'
        }
      ]
    },

    node_09: {
      id: 'node_09',
      code: 'Node 09',
      chapter: 'day2',
      emotion: 'panic',
      innerWhisper: '凌晨一點半……為什麼連睡覺的時間都不放過我？手抖得連解鎖都按不準……',
      title: '夏夜藍光與斷章取義的午夜公審',
      time: '週六 01:35',
      location: '夏夜黑暗臥室・涼被藍光',
      scene: 'S_06',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        const smearMsg = state.flags.xiaomeiTrap
          ? '大家看！這個人表面裝可憐，私底下卻跟班長狂罵阿凱霸道有夠煩，根本雙面人吧🤮'
          : '大家看！班長好心私訊關心他，他居然擺架子冷回又裝無辜，根本看不起全班吧🙄';
        return {
          clock: '01:35',
          title: '六年二班暑假群',
          sub: '凌晨瘋狂震動中',
          readCount: 16,
          sysNote: '另有 1 則陌生匿名小帳私訊',
          messages: [
            {
              sender: '班長小美',
              avatar: '美',
              color: '#eab308',
              time: '01:31',
              type: 'meme',
              filename: '截圖_私訊對話片段.png',
              caption: '【只截取了小宇回覆的局部畫面，把小美先前主動套話的句子全裁切掉】'
            },
            {
              sender: '阿凱',
              avatar: '凱',
              color: '#ef4444',
              time: '01:33',
              text: smearMsg
            },
            {
              sender: '匿名小帳 user_9981',
              type: 'alert',
              title: '陌生訊息恐嚇',
              text: '雙面地板王，星期一安親班跟星期二返校日你還敢來嗎？等你喔👀'
            }
          ]
        };
      },
      dynamicMonologue: function (state) {
        const trapLine = state.flags.xiaomeiTrap
          ? '說好保密的小美，竟把我罵阿凱的話裁掉前後，丟進班群罵我雙面！'
          : '假裝關心我的小美，竟把我的回覆斷章取義，丟進班群說我看不起全班！';
        return [
          '週六半夜一點半，手機在黑漆漆的被窩狂震，藍光照著滿是眼淚的臉。',
          trapLine,
          '陌生匿名帳號接著恐嚇：「星期一還敢來嗎？」嚇得我快喘不過氣。'
        ];
      },
      choices: [
        {
          key: 'A',
          text: '崩潰按下退出暑假群組，順手把相簿裡所有截圖和紀錄全刪光，只想眼不見為淨。',
          delta: { helplessness: 7, disappointment: 6, evidence: 0 },
          clearEvidence: true,
          setFlags: { deletedEvidence: true },
          toast: '警告：退群並清空相簿導致先前所有時間軸證據歸零！',
          feedback: '按下「刪除全部」的那一秒，螢幕確實乾淨了，但你不知道的是，群組裡的嘲諷仍在繼續，而你手裡唯一能證明自己清白的原始紀錄已經徹底消失。',
          next: 'node_10'
        },
        {
          key: 'B',
          text: '一邊流淚一邊穩住手，把小美套話的原對話、群組公審截圖和匿名恐嚇全部備份。',
          delta: { helplessness: 3, disappointment: 4, evidence: 2 },
          toast: '你守住了最關鍵的完整證據鏈與匿名恐嚇紀錄（證據 +2）',
          feedback: '每一張截圖都像往傷口上再撒一把鹽，但你逼著自己把小美先引導套話的完整前後文、匿名小帳 ID 和時間通通存進雲端與相簿，然後關閉群組提醒。',
          next: 'node_10'
        },
        {
          key: 'C',
          text: '氣到渾身發抖，凌晨打了一大串長文在群組裡和小美、阿凱對罵發洩。',
          delta: { helplessness: 5, disappointment: 5, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '你的午夜情緒長文立刻被對方截圖，成為反咬你的新素材',
          feedback: '你的長文還沒傳完，阿凱就笑著截圖回「大家快看他自己承認多沒水準」，你的怒火正中他們下懷。',
          next: 'node_10'
        },
        {
          key: 'D',
          text: '哭著私訊小美和阿凱道歉：「對不起都是我的錯，別再傳了，星期一我請大家吃東西。」',
          delta: { helplessness: 6, disappointment: 5, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '你的求饒訊息再次遭到無視與已讀不回',
          feedback: '兩則求饒訊息都在幾秒內變成「已讀」，沒有任何人回覆，黑暗的房間裡只剩下你壓抑的抽泣聲。',
          next: 'node_10'
        }
      ]
    },

    node_10: {
      id: 'node_10',
      code: 'Node 10',
      chapter: 'day3',
      emotion: 'anxious',
      innerWhisper: '開學前倒數兩天……這條安親班騎樓才短短二十公尺，我卻覺得走了一輩子。',
      title: '陰熱週一的騎樓夾擊與背影偷拍',
      time: '週一 08:30',
      location: '安親班大樓入口與騎樓走廊',
      scene: 'S_07',
      sfx: 'buzz',
      phone: {
        clock: '08:30',
        title: '六年二班暑假群',
        sub: '週一早上',
        readCount: 25,
        sysNote: '剛上傳 1 張現場偷拍照',
        messages: [
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '08:29',
            type: 'meme',
            filename: '走廊偷拍背影.jpg',
            caption: '快報！地板清潔工穿條紋衣服準時上工囉，今天會不會哭出來啊😂'
          }
        ]
      },
      monologueLines: [
        '開學前的悶熱週一，我提著作業袋低頭走進安親班騎樓。',
        '旁邊有人舉手機偷拍又偷笑，群組馬上跳出「清潔工準時上工」的背影照。',
        '短短二十公尺的走廊像走不完，嘲笑已經追到現實裡了。'
      ],
      choices: [
        {
          key: 'A',
          text: '強迫自己挺直背脊走進教室，坐下後默默截圖留存那張偷拍的背影照。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '已新增現場偷拍追蹤證據（證據 +1）',
          feedback: '你沒有停下腳步跟他們起衝突，走進安親班把這張明確拍到當天時間與衣服的偷拍照存進證據相簿。',
          next: 'node_11'
        },
        {
          key: 'B',
          text: '停在騎樓轉身瞪著偷拍男生大喊：「你剛才是不是在拍我？手機拿來刪掉！」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '對方笑著把手機藏到身後，還故意喊「大家快來看清潔工要搶手機喔」',
          feedback: '你的怒吼引來騎樓所有人的目光，旁邊兩個女生笑得更大聲，你反而成了全場顯眼又狼狽的焦點。',
          next: 'node_11'
        },
        {
          key: 'C',
          text: '低頭用作業袋遮住臉，一路貼著牆角小跑步鑽進教室最角落的位子。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '躲進角落後，你的雙肩依舊止不住地輕微發抖',
          feedback: '你把臉埋進桌上的暑假作業裡，耳邊卻彷彿一直迴盪著剛才騎樓裡的快門聲與竊笑。',
          next: 'node_11'
        },
        {
          key: 'D',
          text: '走進前先經過櫃檯，低聲把手機上剛才的偷拍背影照拿給林老師看。',
          delta: { helplessness: 2, disappointment: 2, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '林老師皺起眉頭拍下畫面，說會立刻聯絡你學校的班導師了解（證據 +1）',
          feedback: '林老師看完後神色變得嚴肅：「在安親班門口偷拍同學這已經太過分了，我先記錄下來，也會通知你們學校導師注意。」這是這三天來第一次有大人沒有把你的話當成小事。',
          next: 'node_11'
        }
      ]
    },

    node_11: {
      id: 'node_11',
      code: 'Node 11',
      emotion: 'hurt',
      innerWhisper: '林老師就在後面走動……螢幕上全是匿名罵我的便利貼，難道沒有人看見嗎？',
      title: '線上專題留言板的匿名彈幕',
      time: '週一 10:25',
      location: '安親班電腦區／暑期線上專題共學',
      scene: 'S_08',
      sfx: 'buzz',
      phone: {
        clock: '10:25',
        title: '暑期專題共學留言板',
        sub: '匿名協作模式開啟中',
        readCount: null,
        sysNote: '螢幕便利貼持續彈出',
        messages: [
          {
            sender: '匿名訪客 #14',
            avatar: '匿',
            color: '#64748b',
            time: '10:23',
            text: '【黃色便利貼】地板清潔工做的專題一定超乾淨哈哈哈🧹'
          },
          {
            sender: '匿名訪客 #29',
            avatar: '匿',
            color: '#475569',
            time: '10:24',
            text: '【粉紅便利貼】雙面玻璃心不要亂告狀喔～明天返校日見'
          },
          {
            sender: '匿名訪客 #07',
            avatar: '匿',
            color: '#334155',
            time: '10:25',
            text: '【藍色便利貼】誰要跟他一組啊快逃喔'
          }
        ]
      },
      monologueLines: [
        '在電腦區打暑假報告，共用留言板一直刷出「清潔工」「雙面玻璃心」。',
        '旁邊同學邊打字邊偷笑，走過去的林老師卻完全沒看到。',
        '盯著螢幕眼眶發紅，我的手僵在鍵盤前快喘不過氣。'
      ],
      choices: [
        {
          key: 'A',
          text: '按下截圖後平靜舉手請林老師過來：「老師，共用討論板一直有人匿名罵我，可以查後台嗎？」',
          delta: { helplessness: 1, disappointment: 2, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '林老師立刻拍下螢幕並鎖定匿名版後台 IP 與時間（證據 +1）',
          feedback: '林老師一看到螢幕立刻板起臉關閉匿名權限，嚴肅向全場宣佈「電腦都有登入紀錄，亂留言的人我全部截圖留存」。後排原本在笑的幾個男生瞬間把頭低了下去。',
          next: 'node_12_hub'
        },
        {
          key: 'B',
          text: '不動聲色用電腦截圖再用手機拍螢幕存證，然後縮小視窗默默繼續做報告。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '你悄悄拍下了線上共學匿名霸凌畫面（證據 +1）',
          feedback: '你把螢幕上的三張惡意便利貼拍得清清楚楚，心裡卻一陣發涼——就算躲在電腦前面，他們依然找得到方法刺傷你。',
          next: 'node_12_hub'
        },
        {
          key: 'C',
          text: '忍不住在留言板上開大字便利貼回罵：「有種別匿名！躲在鍵盤後面算什麼！」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '林老師這時正好回頭看到你的大字留言，反過來提醒你注意網路禮儀',
          feedback: '偏偏你剛送出怒罵便利貼，其他匿名留言就被刪掉了。林老師經過時只看見螢幕上你的字，皺眉要你「專心做報告別吵架」。',
          next: 'node_12_hub'
        },
        {
          key: 'D',
          text: '直接把整個網頁關掉，雙手握拳放在膝蓋上盯著螢幕發呆直到下課。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '報告一個字都沒寫完，對開學的恐懼又加重了一層',
          feedback: '直到下課鐘響，你的專題報告依舊是一片空白，而身旁的竊笑聲從頭到尾沒有停過。',
          next: 'node_12_hub'
        }
      ]
    },

    node_12_hub: {
      id: 'node_12_hub',
      code: 'Node 12（分流）',
      emotion: 'numb',
      innerWhisper: '十二點十分了……只要能離開這些視線三十分鐘，去哪裡都好。',
      title: '安親班午休前的三條路',
      time: '週一 12:10',
      location: '安親班教室・外訂便當送達',
      scene: 'S_09',
      sfx: 'bell',
      phone: null,
      monologueLines: [
        '中午便當來了，大家併桌邊吃邊聊手遊，沒有留位置給我。',
        '我端著便當完全吃不下，只想離開這裡喘口氣。',
        '午休有三十分鐘：要坐角落吃、去隔壁圖書館，還是去樓梯間找媽媽？'
      ],
      choices: [
        {
          key: 'A',
          text: '不想顯得自己在逃跑，回到最角落的單人座位，面對眼前冷掉的便當。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { lunchLocation: 'cram' },
          toast: '你選擇留在安親班角落座位獨自度過午休',
          feedback: '你拉開藍色塑膠椅坐下，把綁著橡皮筋的便當盒放在桌正中央，感覺自己和另一邊的歡笑隔著一道看不見的玻璃牆。',
          next: 'node_12'
        },
        {
          key: 'B',
          text: '向林老師報備要查暑假資料，拿著水壺和背包走進隔壁安靜的社區圖書館。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { lunchLocation: 'library' },
          toast: '你走進社區圖書館自習室，試圖透過檢舉機制終止匿名貼文',
          feedback: '推開圖書館厚重的玻璃門，裡頭只有翻書聲和安靜的冷氣運轉聲，你終於能稍微喘口氣。',
          next: 'node_13'
        },
        {
          key: 'C',
          text: '藉口去上廁所，一個人躲進沒冷氣的偏僻樓梯間，想傳訊求媽媽接我回家。',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          setFlags: { lunchLocation: 'stairwell' },
          toast: '你走進悶熱寂靜的水泥樓梯間，握緊手機想向家人求救',
          feedback: '樓梯間的鐵門在身後輕輕合上，沒有冷氣的悶熱空氣撲面而來，眼淚再也關不住。',
          next: 'node_14'
        },
        {
          key: 'D',
          text: '留在角落座位打開便當，但先傳訊問阿翔要不要一起到圖書館查資料。',
          delta: { helplessness: 1, disappointment: 1, evidence: 0 },
          setFlags: { lunchLocation: 'library', allySupported: true },
          toast: '阿翔秒回「好，我三分鐘後帶筆電過去找你」',
          feedback: '看到「我過去找你」這五個字時，你緊繃了一早上的肩膀終於鬆了一小寸，背起書包先往社區圖書館走去。',
          next: 'node_13'
        }
      ]
    },

    node_12: {
      id: 'node_12',
      code: 'Node 12（分流 A）',
      emotion: 'hurt',
      innerWhisper: '便當盒上的橡皮筋我都沒解開……可他們連我一個人安靜坐著都要偷拍。',
      title: '透明孤島與鄰座偷拍的鏡頭',
      time: '週一 12:15',
      location: '安親班教室・角落單人桌',
      scene: 'S_09',
      sfx: 'buzz',
      phone: {
        clock: '12:15',
        title: '私訊・阿翔',
        sub: '剛傳來訊息',
        readCount: null,
        sysNote: '遠處鄰座男生正側舉手機對準你',
        messages: [
          {
            sender: '阿翔',
            avatar: '翔',
            color: '#22c55e',
            time: '12:14',
            text: '小宇，剛才坐在另一排的小豪好像又偷拍你吃便當發限動說什麼「孤單老人午餐時間」……我幫你截下來了，你有沒有吃飯？'
          }
        ]
      },
      monologueLines: [
        '便當一口沒吃就冷了，遠處併桌區有男生偷舉手機拍我。',
        '阿翔私訊提醒我被發限動笑「孤單老人吃飯」，他已幫我截圖並關心我。',
        '看著冷掉的便當和阿翔的關心，我猶豫要不要回他。'
      ],
      choices: [
        {
          key: 'A',
          text: '謝謝阿翔，請他把限動截圖傳給我一起存檔，並跟他說了聲「還好有你」。',
          delta: { helplessness: -2, disappointment: -2, evidence: 1 },
          setFlags: { allySupported: true },
          toast: '收到阿翔傳來的限動偷拍截圖，你不再是一個人孤軍作戰（證據 +1）',
          feedback: '阿翔立刻把清楚拍到對方帳號與時間的限動截圖傳給你，還回說「你不要餓肚子，如果明天返校日老師問起來，我會站出來講實話」。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '回阿翔「謝謝，但別捲進來免得阿凱找你麻煩」，默默把便當收進袋子。',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          toast: '你為了不連累阿翔，選擇獨自承擔所有壓力',
          feedback: '阿翔停了幾秒才回「對不起，可是真的需要我時隨時叫我」。你盯著冷掉的便當，一口都嚥不下去。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '直接起身走到那個偷拍男生桌前，氣急地要他當場拿出手機刪掉限動。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '整桌同學立刻起鬨幫對方護航，反指你「動手動腳」',
          feedback: '對方笑著把手機舉高不給你碰，周圍好幾個同學起鬨說「哇清潔工要打人囉」，你只能握緊拳頭退回角落。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '連阿翔的訊息都不敢點開，把額頭趴在冰冷桌面上閉眼假裝沒人。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '你把自己關進沉默的殼裡，聽著身旁的笑聲度過整個午休',
          feedback: '額頭壓在課桌上又硬又冷，胃裡空蕩蕩地抽痛，而午休的鐘聲彷彿永遠不會響。',
          next: 'node_15'
        }
      ]
    },

    node_13: {
      id: 'node_13',
      code: 'Node 13（分流 B）',
      emotion: 'numb',
      innerWhisper: '兩分鐘……系統只花了兩分鐘就決定這張讓我睡不著的貼文「沒有違反守則」。',
      title: '兩分鐘被秒拒的平台檢舉',
      time: '週一 12:35',
      location: '社區圖書館冷氣自習室',
      scene: 'S_10',
      sfx: 'buzz',
      phone: {
        clock: '12:35',
        title: '平台系統回報通知',
        sub: '自動審核結果',
        readCount: null,
        sysNote: '已結案・不予移除',
        messages: [
          {
            sender: '系統自動通知',
            type: 'alert',
            title: '您的檢舉結果：未違反社群守則',
            text: '感謝您的回報。經系統審核，該則匿名貼文並未違反本平台社群安全守則，因此我們不會將其移除。'
          },
          {
            sender: '阿翔',
            avatar: '翔',
            color: '#22c55e',
            time: '12:34',
            text: '小宇我在圖書館外面買了麵包，順便把靠北版那篇破百讚的貼文和留言都備份起來了，等下拿進去給你。'
          }
        ]
      },
      monologueLines: [
        '在安靜的圖書館檢舉破百讚的匿名貼文，兩分鐘就被系統回「未違反守則」。',
        '我無力地扶著額頭，連平台都不覺得這算傷害。',
        '正快要絕望時，阿翔傳訊說他已幫我備份好，帶麵包要進來找我。'
      ],
      choices: [
        {
          key: 'A',
          text: '把平台拒絕刪除的通知一起截圖存檔，再起身去門口找阿翔拿備份檔案。',
          delta: { helplessness: -2, disappointment: 1, evidence: 1 },
          setFlags: { allySupported: true },
          toast: '你留存了平台失靈的證明，也在寂靜的圖書館裡接住了朋友的善意（證據 +1）',
          feedback: '阿翔把熱騰騰的麵包推到你面前，小聲說「平台不管，但我們把連結和截圖留著，明天返校日一定拿給陳老師看」。這是這幾天來你第一次吃得下東西。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '只把系統拒絕通知截圖收好，卻傳訊跟阿翔說「我自己處理就好，你別靠太近」。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '你留存了證據，卻因為害怕連累朋友而再次選擇獨自承受（證據 +1）',
          feedback: '你想保護阿翔不被貼上標籤，卻也讓這張木桌重新變回只有你一個人的孤島。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '氣憤地開小帳號在匿名貼文底下回嗆：「亂貼別人照片的等著被記過！」',
          delta: { helplessness: 3, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '留言秒被認出是本人，底下瞬間湧入更多嘲諷回覆',
          feedback: '不到三分鐘底下就多了十幾則「本人崩潰囉」「笑死快來朝聖」的留言，你的心跳瞬間亂成一團。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '難過地把手機反蓋在桌上望著窗外發呆，覺得這世上根本沒人管得了網路惡意。',
          delta: { helplessness: 5, disappointment: 5, evidence: 0 },
          toast: '對平台機制的最後一絲信任徹底碎裂',
          feedback: '圖書館的冷氣很涼，卻吹不散你胸口那股沉重得幾乎喘不過氣的無力感。',
          next: 'node_15'
        }
      ]
    },

    node_14: {
      id: 'node_14',
      code: 'Node 14（分流 C）',
      emotion: 'panic',
      innerWhisper: '樓梯間好悶……連媽媽都覺得我只是在逃避安親班嗎……',
      title: '悶熱水泥階梯上的眼淚與腳步聲',
      time: '週一 12:40',
      location: '安親班大樓偏僻水泥樓梯間',
      scene: 'S_11',
      sfx: 'buzz',
      phone: {
        clock: '12:40',
        title: '私訊・媽媽',
        sub: '剛回覆訊息',
        readCount: null,
        sysNote: '樓梯間安全門外突然響起輕輕的腳步聲',
        messages: [
          {
            sender: '小宇',
            isSelf: true,
            time: '12:36',
            text: '媽，我肚子好痛又很不舒服，下午可不可以先來接我回家……'
          },
          {
            sender: '媽媽',
            avatar: '媽',
            color: '#ec4899',
            time: '12:39',
            text: '我現在在忙客人走不開啦！暑假安親班都交了學費，不要遇到一點小事就想逃避回家，撐一下就放學了！'
          }
        ]
      },
      monologueLines: [
        '在悶熱的樓梯間傳訊請媽媽接我回家，她忙著罵：「交錢了別逃避！」',
        '忍了一早上的眼淚突然停不住，滴在手機螢幕上。',
        '鐵門輕輕打開，阿翔拿著衛生紙默默坐到我旁邊。'
      ],
      choices: [
        {
          key: 'A',
          text: '接過阿翔遞的衛生紙擦眼淚，把這幾天整理好的截圖給他看，謝謝他願意來陪我。',
          delta: { helplessness: -2, disappointment: -2, evidence: 1 },
          setFlags: { allySupported: true },
          toast: '在最無助的樓梯間裡，你終於不是一個人面對這場風暴（證據 +1）',
          feedback: '阿翔看完你的相簿後紅著眼眶說：「太過分了……我也把他們在群組笑你的截圖補傳給你。明天返校日如果老師問，我一定陪你一起講！」悶熱的樓梯間忽然有了一點呼吸的空間。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '慌張擦掉眼淚把手機藏到身後，強撐著說：「沒事只是眼睛進沙子，你快回去休息。」',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          setFlags: { momDismissed: true },
          toast: '你把媽媽的訓斥與朋友的關心全都鎖回心底',
          feedback: '阿翔欲言又止地把衛生紙留在台階上才慢慢離開。門關上後，你覺得自己連哭都沒有地方可以躲。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '擦乾眼淚回傳媽媽：「我不是逃避，我是被同學網路霸凌了，晚上回家給你看截圖。」',
          delta: { helplessness: 1, disappointment: 1, evidence: 1 },
          setFlags: { soughtAdultAlly: true, allySupported: true },
          toast: '媽媽三分鐘後回了一句「你先待在安全的地方，等我下班立刻看」（證據 +1）',
          feedback: '這一次你沒有再用「肚子痛」當藉口，而是把真實的求救說出口。看到媽媽回訊的那一刻，坐在旁邊的阿翔也輕輕拍了拍你的肩膀。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '對大人徹底失望，把媽媽對話關靜音，縮在台階上默默哭到上課鐘響。',
          delta: { helplessness: 6, disappointment: 6, evidence: 0 },
          setFlags: { momDismissed: true },
          toast: '家庭求助防線徹底受挫，失望指數急劇攀升',
          feedback: '你想，既然連最親近的媽媽都覺得是我在小題大作，這世界上大概真的沒有任何大人會相信我了吧。',
          next: 'node_15'
        }
      ]
    },

    node_15: {
      id: 'node_15',
      code: 'Node 15',
      emotion: 'panic',
      innerWhisper: '旁邊有人舉著手機在錄影……他們是故意激怒我、等我失控的！',
      title: '騎樓踢瓶挑釁與高舉的錄影鏡頭',
      time: '週一 15:10',
      location: '安親班外走廊／騎樓下午休息時間',
      scene: 'S_12',
      sfx: 'buzz',
      phone: {
        clock: '15:10',
        title: '六年二班暑假群',
        sub: '群組投票進行中',
        readCount: 27,
        sysNote: '已有 18 人參與投票',
        mode: 'poll',
        pollQuestion: '猜猜清潔工明天返校日會不會哭？',
        pollOptions: [
          { label: '一定會哭給老師看', votes: 13, pct: 72 },
          { label: '根本不敢來返校日', votes: 5, pct: 28 }
        ]
      },
      monologueLines: [
        '群組辦「猜清潔工返校日會不會哭」投票，阿凱還踢空瓶和紙團氣我。',
        '我氣到雙手發抖，卻看到旁邊有人舉起手機正在錄影！',
        '他們在等我失控大吼，好剪成短片去說我先威脅人。'
      ],
      choices: [
        {
          key: 'A',
          text: '忍住發抖的怒火不喊不推，看清瓶子和錄影的人，直接轉身去請林老師出來處理。',
          delta: { helplessness: 1, disappointment: 3, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '你識破了錄影陷阱，沒有留下任何失控把柄並請師長目擊現場（證據 +1）',
          feedback: '阿凱原本等著看你暴走，沒想到你竟然直接轉頭拉開玻璃門把林老師叫了出來。那名錄影的同學慌張把手機塞進口袋，你同時悄悄截下剛才的群組投票畫面。',
          next: 'node_16'
        },
        {
          key: 'B',
          text: '忍了整整三天的委屈全爆開，對阿凱大吼：「你們到底煩不煩！再弄我就跟你們拚了！」',
          delta: { helplessness: 4, disappointment: 5, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '五秒「暴走威脅同學」剪輯影片立刻開始在群組瘋傳！',
          feedback: '你一喊出口，拿手機的同學立刻露出得逞的笑容按下停止鍵。五分鐘後，只剩你暴怒吼叫的那五秒片段已經在全班群組瘋傳，完全沒拍到前面是誰踢瓶子挑釁。',
          next: 'node_16'
        },
        {
          key: 'C',
          text: '強忍難過蹲下去把地上的空瓶和紙團撿進垃圾桶，希望他們玩膩就離開。',
          delta: { helplessness: 6, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '你撿垃圾的畫面同樣被拍了下來，配文「超敬業清潔工」',
          feedback: '身後爆出一陣刺耳的起鬨與口哨聲。你手裡捏著皺巴巴的紙團，尊嚴像掉在地上被踩扁的寶特瓶一樣碎得徹底。',
          next: 'node_16'
        },
        {
          key: 'D',
          text: '緊握雙拳站在原地不動，紅著眼眶死盯地板直到上課鐘響把大家趕散。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '雖然沒有失控，但你的雙手在回到座位後仍抖得寫不了字',
          feedback: '阿凱覺得沒趣才踢了最後一下瓶子走開。群組裡那個「明天會不會哭」的投票數字，還在默默往上跳。',
          next: 'node_16'
        }
      ]
    },

    node_16: {
      id: 'node_16',
      code: 'Node 16',
      emotion: 'anxious',
      innerWhisper: '班導師陳老師傳訊息來了……明天星期二暑假返校日，所有事都要攤在陽光下了。',
      title: '放學前的導師傳喚與失眠前夜',
      time: '週一 15:30',
      location: '安親班放學前・騎樓外',
      scene: 'S_19',
      sfx: 'buzz',
      phone: {
        clock: '15:30',
        title: '私訊・六年二班 陳老師',
        sub: '班級導師',
        readCount: null,
        sysNote: '明天週二是暑假返校日',
        messages: [
          {
            sender: '陳老師（班導師）',
            avatar: '師',
            color: '#f59e0b',
            time: '15:28',
            text: '小宇，老師剛才聽說這幾天暑假班群和安親班發生的事了。明天星期二是暑假返校日，早上九點二十分，老師會請你、阿凱、小美和阿翔一起到辦公室外面把事情說清楚。'
          },
          {
            sender: '陳老師（班導師）',
            avatar: '師',
            color: '#f59e0b',
            time: '15:29',
            text: '別太緊張，這幾天有什麼相關紀錄明天記得帶來給老師看喔。'
          }
        ]
      },
      monologueLines: [
        '放學人散了，班導陳老師傳來訊息，這件事終於被老師知道了。',
        '陳老師叫我、阿凱、小美和阿翔：「明天週二返校日一早到辦公室談。」',
        '心裡一半覺得有救了、一半又好害怕，今晚肯定睡不著了。'
      ],
      choices: [
        {
          key: 'A',
          text: '回家忍著疲累把截圖照時間順序排好，先給媽媽看並一起討論明天怎麼向老師說。',
          delta: { helplessness: -2, disappointment: -2, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '你整理出條理分明的完整時間軸證據，媽媽也答應明天會跟陳老師聯繫（證據 +1）',
          feedback: '飯桌燈光下，媽媽切了一盤芭樂放你旁邊，一邊聽你按時間順序唸出每張截圖，眼神從心疼轉為堅定：「你做得很好沒有亂罵人，這件事媽媽不會讓它隨便糊弄過去。」',
          next: 'node_17'
        },
        {
          key: 'B',
          text: '私訊謝謝陳老師，並鼓起勇氣問阿翔明天願不願意幫老師說出實情。',
          delta: { helplessness: -1, disappointment: 0, evidence: 0 },
          setFlags: { allySupported: true },
          toast: '阿翔很快回覆「我已經把我存的圖也整理好了，明天辦公室門口見」',
          feedback: '至少明天站在那條長廊外頭時，不再只有阿凱和小美互相幫腔，還有一雙看清真相的眼睛站在你這邊。',
          next: 'node_17'
        },
        {
          key: 'C',
          text: '害怕明天當面對質會更糟，回覆陳老師說「其實真的沒什麼大事，不用麻煩了」。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '你試圖息事寧人，但陳老師仍堅持明天早上要了解狀況',
          feedback: '你連自己都不敢替自己撐腰，一整晚翻來覆去，腦子裡全是阿凱瞪人的眼神。',
          next: 'node_17'
        },
        {
          key: 'D',
          text: '把手機開飛航模式塞進抽屜，躲在被窩裡盯著天花板數時間失眠到天亮。',
          delta: { helplessness: 4, disappointment: 3, evidence: 0 },
          toast: '漫長的失眠夜過去，暑假返校日還是準時來臨了',
          feedback: '鬧鐘響起時你的眼睛又乾又澀，卻還是得換上便服、背起書包走進校園。',
          next: 'node_17'
        }
      ]
    },

    node_17: {
      id: 'node_17',
      code: 'Node 17',
      chapter: 'day4',
      emotion: 'anxious',
      innerWhisper: '門裡面阿凱還在搶先說是「開玩笑」……老師，你會聽完我這邊的完整版本嗎？',
      title: '暑假返校日・辦公室門外的長椅',
      time: '週二 09:20',
      location: '暑假返校日・導師約談門外長椅',
      scene: 'S_13',
      sfx: 'ambient-tense',
      phone: null,
      dynamicMonologue: function (state) {
        const evText =
          state.evidence >= 5 && !state.flags.deletedEvidence
            ? '手裡存著這四天 ' + state.evidence + ' 份完整的截圖，陳老師正叫我進去說明。'
            : state.flags.deletedEvidence
            ? '相簿一片空白，半夜崩潰刪掉的紀錄，現在讓人好後悔。'
            : '手邊只有幾張截圖，聽他們一搭一唱辯解，手心全是冷汗。';
        return [
          '週二返校日大家都穿便服，我緊抱書包坐在走廊長椅上，胸口好悶。',
          '阿凱搶先說「只是開玩笑，小宇自己也有罵人」，小美也在旁邊點頭。',
          evText
        ];
      },
      choices: [
        {
          key: 'A',
          text: '把手機裡按時間排好的截圖逐一給陳老師看，冷靜說出這五天的完整經過，並請阿翔作證。',
          delta: { helplessness: -2, disappointment: 1, evidence: 1 },
          setFlags: { soughtAdultAlly: true, allySupported: true },
          toast: '完整的時間軸與阿翔的證詞，讓阿凱和小美頓時啞口無言（證據 +1）',
          dynamicFeedback: function (state) {
            if (state.evidence >= 5 && !state.flags.deletedEvidence && !state.flags.foughtBack) {
              return '陳老師仔細滑過每一張原始對話與時間戳記，又聽完阿翔的補充，臉色沉了下來：「這已經遠超過開玩笑了。」阿凱和小美低下頭再也狡辯不出來。';
            }
            return '你盡力把過程講清楚，阿凱卻立刻跳出來反咬你先前情緒失控或對話片段，陳老師眉頭深鎖，表示開學在即希望能先讓雙方把誤會講開。';
          },
          next: 'node_18'
        },
        {
          key: 'B',
          text: '雖然緊張得聲音發抖，還是把經過告訴老師，強調自己從沒同意他們發醜照上網。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { soughtAdultAlly: true },
          toast: '你說出了自己的感受，但缺乏完整佐證時雙方說詞仍各執一詞',
          feedback: '陳老師溫和地點點頭安慰你別哭，但看著阿凱「我們真的只是愛鬧」的無辜臉孔，仍傾向認定這是一場溝通不良的同學口角。',
          next: 'node_18'
        },
        {
          key: 'C',
          text: '聽到阿凱亂講氣得當場打斷他：「少在那邊說謊！明明從頭到尾都是你帶頭弄我的！」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { foughtBack: true },
          toast: '陳老師連忙出聲制止「小宇你先冷靜，不要用吼的」',
          feedback: '阿凱立刻露出一副「你看吧老師他平常就這麼兇」的表情。陳老師嘆了口氣說「一個巴掌拍不響，兩邊都有情緒太衝動的地方」。',
          next: 'node_18'
        },
        {
          key: 'D',
          text: '低著頭一句話都不敢反駁，只小聲說：「老師我不想鬧大，只要他們以後別再傳就好。」',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '陳老師聽了鬆了一口氣，決定直接讓大家當場口頭道歉結案',
          feedback: '你想快點結束這場折磨，卻沒發現這正讓事件被草率定調成「雙方小摩擦」。',
          next: 'node_18'
        }
      ]
    },

    node_18: {
      id: 'node_18',
      code: 'Node 18',
      emotion: 'hurt',
      innerWhisper: '一句敷衍的「對不起行了吧」，然後五分鐘後就是 27 人新群組……這哪裡算結束？',
      title: '形式化握手與「抓耙子」的冷笑',
      time: '週二 10:05',
      location: '返校日下課・辦公室門外走廊',
      scene: 'S_20',
      sfx: 'buzz',
      phone: {
        clock: '10:05',
        title: '六年二班暑假群',
        sub: '剛跳出貼圖',
        readCount: 24,
        sysNote: '氣氛詭異安靜',
        messages: [
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '10:03',
            text: '以後大家講話小心一點喔，旁邊隨時有錄音筆跟抓耙子喔🤐'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            time: '10:04',
            text: '收到🫡 我們轉移陣地聊天比較安全'
          }
        ]
      },
      monologueLines: [
        '陳老師想趕快和好，要阿凱和小美隨便說「對不起行了吧」再握手。',
        '一走出門口，阿凱立刻冷冷罵「抓耙子」，小美低頭忙著滑手機。',
        '五分鐘後班群跳出「換地方比較安全」，接著整群安靜下來。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻把這兩句暗諷和時間截圖存檔，心裡提醒自己表面握手不算真正解決。',
          delta: { helplessness: 2, disappointment: 3, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '你留存了道歉五分鐘後隨即反悔報復的鐵證（證據 +1）',
          feedback: '手指按下截圖時你格外清醒——形式化的道歉不但沒有修復任何事，反而讓對方把惡意藏得更深，這份證據一定要讓真正願意負責的大人看見。',
          next: 'node_19'
        },
        {
          key: 'B',
          text: '呆呆望著螢幕上「換地方」這幾個字，不敢回頭找老師，怕又被覺得小題大作。',
          delta: { helplessness: 4, disappointment: 5, evidence: 0 },
          toast: '你吞下喉嚨裡的苦澀，眼睜睜看著整個班群徹底沉寂',
          feedback: '你以為找到老師就能雨過天晴，沒想到走出那扇門才短短五分鐘，另一場更冷酷的放逐就已經啟動。',
          next: 'node_19'
        },
        {
          key: 'C',
          text: '追回辦公室門口敲門告訴陳老師：「老師，阿凱一出來就罵我抓耙子，還要大家排擠我！」',
          delta: { helplessness: 3, disappointment: 3, evidence: 0 },
          setFlags: { soughtAdultAlly: true },
          toast: '陳老師表情終於一沉，說下午會聯繫家長與輔導室正式追蹤',
          feedback: '陳老師接過你遞上的手機看了兩秒，眼裡浮現一絲懊悔：「原來我太急著讓你們握手了……小宇，這件事老師不會就此放著不管，開學前我會再跟家長聯繫。」',
          next: 'node_19'
        },
        {
          key: 'D',
          text: '苦笑著把手機塞進書包，心想再撐一年就畢業，乾脆放棄跟大家當朋友了。',
          delta: { helplessness: 5, disappointment: 6, evidence: 0 },
          toast: '你在心裡悄悄拉下了一道冰冷的鐵門',
          feedback: '走廊上的陽光依然耀眼，你卻覺得自己與六年二班之間已經隔開了一整個季節。',
          next: 'node_19'
        }
      ]
    },

    node_19: {
      id: 'node_19',
      code: 'Node 19',
      emotion: 'numb',
      innerWhisper: '已經二十分鐘了……明明有二十七個人，為什麼連一個「已讀 1」都沒有？',
      title: '橘紅夕陽裡刺眼的「已讀 0」',
      time: '週二 16:40',
      location: '返校日後黃昏・椅子倒放空教室',
      scene: 'S_14',
      sfx: 'ambient-tense',
      phone: {
        clock: '16:40',
        title: '六年二班暑假群',
        sub: '28 位成員',
        readCount: 0,
        sysNote: '送出已超過 20 分鐘・無人已讀',
        messages: [
          {
            sender: '小宇',
            isSelf: true,
            time: '16:18',
            text: '請問明天開學，暑假作業除了國語數學還要交哪些？自然觀察學習單明天要帶嗎？'
          }
        ]
      },
      monologueLines: [
        '返校日下午的空教室，我試著在舊班群問明天要交哪些作業。',
        '二十分鐘過去了，教室一片安靜，訊息旁邊還停在刺眼的「已讀 0」。',
        '大家不是沒看手機，只是沒有人想再點開有我在的群組。'
      ],
      choices: [
        {
          key: 'A',
          text: '截下這張停在「已讀 0」二十分鐘的畫面，默默收好書包準備離開空教室。',
          delta: { helplessness: 3, disappointment: 3, evidence: 1 },
          toast: '原來沒有髒話的集體忽視，才是最安靜也最痛的冷暴力（證據 +1）',
          feedback: '你把這張靜止的「已讀 0」存進相簿。沒有梗圖、沒有髒話，卻比任何嘲笑都更清楚地宣告你被整個班級抹掉了。',
          next: 'node_20'
        },
        {
          key: 'B',
          text: '慌張地補傳一句「不好意思我自己再查聯絡簿就好」，接著把剛才的提問收回。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          setFlags: { isClownRoute: true },
          toast: '就連收回訊息的通知，也沒有引來任何一個已讀',
          feedback: '空蕩的群組連波瀾都沒有泛起。你把手機緊緊貼在胸口，覺得自己像個多餘的幽靈。',
          next: 'node_20'
        },
        {
          key: 'C',
          text: '私訊問阿翔明天開學要帶的作業清單，想知道班上到底發生什麼事。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          setFlags: { allySupported: true },
          toast: '阿翔很快把完整的開學清單拍給你，同時語氣沉重地告訴你一件事',
          feedback: '阿翔不到一分鐘就拍了詳細清單傳來，卻在下一行小聲說：「小宇，對不起，我剛才發現小美拉了一個新群組……我有拒絕進去，但大部分人都轉過去了。」',
          next: 'node_20'
        },
        {
          key: 'D',
          text: '對著一片安靜的螢幕發呆，覺得明天的開學日好像一座跨不過去的高牆。',
          delta: { helplessness: 5, disappointment: 4, evidence: 0 },
          toast: '夕陽把空椅子的長影拉過你的課桌，整間教室靜得令人發冷',
          feedback: '你知道問題根本不是「作業要帶什麼」，而是明天早上推開這扇門時，再也沒有人會對你說聲早安。',
          next: 'node_20'
        }
      ]
    },

    node_20: {
      id: 'node_20',
      code: 'Node 20',
      emotion: 'numb',
      innerWhisper: '【六二快樂新天地（27）】……全班二十八個人，少掉的那一個，就是我。',
      title: '夕陽桌旁瞥見的「27 人新群組」',
      time: '週二 16:55',
      location: '返校日後黃昏・空教室桌旁',
      scene: 'S_21',
      sfx: 'buzz',
      phone: {
        clock: '16:55',
        title: '六二快樂新天地（27）',
        sub: '遺留平板亮起的通知預覽',
        readCount: null,
        sysNote: '全班 28 人唯獨少了你',
        messages: [
          {
            sender: '班長小美',
            avatar: '美',
            color: '#eab308',
            time: '16:52',
            text: '提醒大家明天開學要帶國數暑假作業＋自然觀察單喔！'
          },
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            time: '16:53',
            text: '收到！這個群組舒服多了哈哈，開學見啦各位～'
          },
          {
            sender: '小雯',
            avatar: '雯',
            color: '#a855f7',
            time: '16:54',
            text: '大家明天早上要不要先在巷口集合買早餐？'
          }
        ]
      },
      monologueLines: [
        '經過前排時，同學留下的平板突然亮起「六二快樂新天地（27）」通知。',
        '全班二十八個人只少了我，裡面正開心聊著作業和明天早餐。',
        '沒有髒話也沒梗圖，卻是一場老師很難抓到把柄的集體排擠。'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸一口氣強迫自己冷靜，沒動別人的平板，記下事實後轉身走出空教室。',
          delta: { helplessness: 3, disappointment: 4, evidence: 0 },
          toast: '沒有髒話的排擠，比言語辱罵更難被看見',
          feedback: '你把目光從發亮的平板螢幕移開，背起沉重的書包一步步走下安靜無人的樓梯。',
          next: 'node_21'
        },
        {
          key: 'B',
          text: '用自己的手機拍下這個「27 人新群組」亮起的通知，讓大人看見假和好的真相。',
          delta: { helplessness: 2, disappointment: 4, evidence: 1 },
          setFlags: { soughtAdultAlly: true },
          toast: '你記錄下了集體冷暴力排擠的關鍵畫面（證據 +1）',
          feedback: '按下快門時你的手冰涼，卻明白如果沒有留下這個畫面，明天大概又會被大人說成「同學只是各自聊各自的天」。',
          next: 'node_21'
        },
        {
          key: 'C',
          text: '眼淚一下子掉下來，衝出教室跑向校門口，一刻都不想再多待在這裡。',
          delta: { helplessness: 6, disappointment: 5, evidence: 0 },
          toast: '空教室在身後關上，你覺得整個六年級都還沒開學就已經結束了',
          feedback: '你在夕陽的走廊裡一路小跑出校門，微風吹在淚濕的臉頰上涼得發疼。',
          next: 'node_21'
        },
        {
          key: 'D',
          text: '停在桌旁深呼吸，拿出手機把今天發生的事簡短傳訊告訴阿翔和媽媽。',
          delta: { helplessness: 1, disappointment: 2, evidence: 0 },
          setFlags: { soughtAdultAlly: true, allySupported: true },
          toast: '你沒有把自己鎖在空教室的絕望裡，選擇把真相傳給信任的人',
          feedback: '訊息送出後沒多久，手機在掌心輕輕震了一下——那不是嘲笑，而是真正關心你的人正在趕來接住你。',
          next: 'node_21'
        }
      ]
    },

    node_21: {
      id: 'node_21',
      code: 'Node 21',
      chapter: 'day5',
      emotion: 'numb',
      innerWhisper: '橘色街燈一盞一盞亮了起來……明天就是開學日了。',
      title: '夏末黃昏的公車站與最後一則嘲笑',
      time: '週二 17:20',
      location: '夏末黃昏・街邊公車站木長椅',
      scene: 'S_15',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        const canRestore =
          state.evidence >= 5 &&
          !state.flags.deletedEvidence &&
          !state.flags.foughtBack &&
          state.flags.soughtAdultAlly &&
          state.flags.allySupported;
        const msgs = [
          {
            sender: '匿名小帳 user_9981',
            type: 'alert',
            title: '最後一則匿名嘲笑',
            text: '明天開學見囉～就算你轉學，我們也會把地板清潔工梗圖寄去你新學校喔👋'
          },
          {
            sender: '媽媽',
            avatar: '媽',
            color: '#ec4899',
            time: '17:19',
            text: canRestore
              ? '小宇你在公車站了嗎？我剛才已經跟陳老師通完電話了，她說今晚會整理你所有的截圖，明天一早正式開會處理，你先平安回家吃飯，媽媽等你！'
              : '小宇都五點二十了怎麼還沒回家？晚飯快煮好了快點回來！'
          }
        ];
        if (canRestore) {
          msgs.push({
            sender: '阿翔',
            avatar: '翔',
            color: '#22c55e',
            time: '17:20',
            text: '小宇別理那個假帳號！我跟小雯還有班上三個同學剛才一起退出那個 27 人新群組了，我們不想跟著這樣排擠人。明天開學我們校門口等你一起走！'
          });
        }
        return {
          clock: '17:20',
          title: '手機通知總覽',
          sub: '夏末黃昏 17:20',
          readCount: null,
          sysNote: canRestore ? '收到來自媽媽與阿翔的新訊息' : '街燈亮起・晚風微涼',
          messages: msgs
        };
      },
      dynamicMonologue: function (state) {
        const canRestore =
          state.evidence >= 5 &&
          !state.flags.deletedEvidence &&
          !state.flags.foughtBack &&
          state.flags.soughtAdultAlly &&
          state.flags.allySupported;
        if (canRestore) {
          return [
            '黃昏路燈亮了，匿名帳號又傳嘲笑：「轉學也會把梗圖寄過去」。',
            '但媽媽說已和陳老師約好拿證據正式處理，阿翔也退出了 27 人群組。',
            '看著阿翔寫「明天校門口等你」，我冰冷的手心終於慢慢暖起來。'
          ];
        }
        return [
          '傍晚路燈亮起，我一個人坐在公車站長椅上等天黑。',
          '手機跳出媽媽催吃飯的訊息，還有匿名帳號說「轉學也會寄梗圖」。',
          '熬過這五天，明天就要開學了，我低頭盯著發亮的螢幕。'
        ];
      },
      choices: [
        {
          key: 'A',
          text: '長按電源鍵把手機強制關機，塞進深藍書包的最底層。',
          delta: { helplessness: 4, disappointment: 4, evidence: 0 },
          toast: '螢幕陷入漆黑，街頭的車聲顯得無比遙遠',
          feedback: '關機微弱的震動在掌心消失，螢幕暗了下來，心裡卻仍回盪著這五天所有的已讀與沉默。',
          next: 'node_22'
        },
        {
          key: 'B',
          text: '看著匿名威脅訊息和眼前的車流，坐在街邊長椅上低頭安靜掉眼淚。',
          delta: { helplessness: 6, disappointment: 6, evidence: 0 },
          toast: '晚風吹過樹梢，沒有路人停下腳步注意到長椅上的眼淚',
          feedback: '忍了整整五天的疲憊在黃昏裡傾瀉而出，淚珠滴在運動短褲膝蓋上，街上的機車依舊呼嘯而過。',
          next: 'node_22'
        },
        {
          key: 'C',
          text: '最後一次打開相簿滑看這五天留下的每張截圖，安靜檢視自己走過的每一步。',
          delta: { helplessness: 2, disappointment: 2, evidence: 0 },
          toast: '每一張截圖都誠實記錄了這五天發生的真實經過',
          feedback: '你一張一張往回滑，從週五下午兩點二十分的操場看台一直看到今天的空教室，手心不再像第一天那樣劇烈發抖。',
          next: 'node_22'
        },
        {
          key: 'D',
          text: '把最後那則匿名恐嚇也截圖存檔，望著亮起的路燈思考開學前該怎麼做。',
          delta: { helplessness: -2, disappointment: 0, evidence: 1 },
          toast: '連最後一則匿名威脅也納入了完整證據紀錄（證據 +1）',
          feedback: '你沒有讓恐懼替你關掉螢幕，而是穩穩按下最後一次截圖，準備做出這五天來的最後一個選擇。',
          next: 'node_22'
        }
      ]
    },

    node_22: {
      id: 'node_22',
      code: 'Node 22',
      emotion: 'ending',
      innerWhisper: '公車進站的煞車聲響起了……明天就是開學日，這五天的終點，我選擇怎麼面對？',
      title: '暑假最後五日的終點抉擇',
      time: '週二 17:35',
      location: '夜幕降臨前・街邊公車站木長椅',
      scene: 'S_15',
      sfx: 'ambient-tense',
      phone: null,
      monologueLines: [
        '公車慢慢停下，時鐘跳到五點三十五分，天色漸漸暗了下來。',
        '這五天我試過忍耐、反擊和留證，明白這不只是我的事，還有同學與大人。',
        '面對明天的開學鐘聲，我深吸一口氣，做出了最後決定……'
      ],
      choices: [
        {
          key: 'A',
          text: '背起書包走回家，決定放棄溝通，明天把自己鎖在房間裡不去學校了。',
          delta: { helplessness: 0, disappointment: 0, evidence: 0 },
          toast: '你決定關上房門，切斷與外界的一切聯繫……',
          feedback: '公車關門駛離站牌，你沿著騎樓慢慢走回家，心裡想著只要再也不踏進那間教室，就不會再聽見那些笑聲了。',
          isFinal: true
        },
        {
          key: 'B',
          text: '把手機 SIM 卡拔出來藏進錢包，決定從此在網路和群組裡徹底消失。',
          delta: { helplessness: 0, disappointment: 0, evidence: 0 },
          toast: '你切斷了與網路世界的最後一條連線……',
          feedback: '右上角的訊號格瞬間變成「沒有服務」。你把小小的晶片藏進錢包夾層，替自己築起一道不再讓人靠近的高牆。',
          isFinal: true
        },
        {
          key: 'C',
          text: '擦乾眼淚站起身來，默默練習明天開學戴上笑容假裝沒事走進教室。',
          delta: { helplessness: 0, disappointment: 0, evidence: 0 },
          toast: '你決定把所有委屈藏進微笑背後……',
          feedback: '你對著公車站玻璃微弱的反光試著牽動嘴角，告訴自己只要裝作沒事、跟著大家笑，撐完六年級就會過去。',
          isFinal: true
        },
        {
          key: 'D',
          text: '把這五天的紀錄整理傳給媽媽和陳老師請求正式處理，並回阿翔：「好，明天開學一起走。」',
          delta: { helplessness: 0, disappointment: 0, evidence: 0 },
          toast: '你選擇把真相交到願意接住你的人手中……',
          dynamicFeedback: function (state) {
            const ok =
              state.evidence >= 5 &&
              !state.flags.deletedEvidence &&
              !state.flags.foughtBack &&
              state.flags.soughtAdultAlly &&
              state.flags.allySupported;
            if (ok) {
              return '訊息傳送完成的那一秒，阿翔幾乎立刻跳出「已讀」並回了一個加油手勢；媽媽也打來電話說她正騎車來巷口接你。晚風不再冰冷，這一次，已讀背後終於有了回應。';
            }
            return '你鼓起勇氣送出了最後的求救訊息，但回頭檢視這五天殘缺的紀錄或先前留下的爭執裂痕，現實的重量依舊沉沉壓在肩頭。';
          },
          isFinal: true
        }
      ]
    }
  };

  // 5 個寫實悲觀結局 ＋ 1 個正向修復結局（皆須完整走完五天至 Node 22 方能判定）
  const ENDINGS = {
    ending_1: {
      id: 'ending_1',
      number: '結局一',
      title: '《被反咬的加害者》',
      subtitle: '誤判與污名結局',
      isPositive: false,
      conditionHint: '證據不足（≤ 2 件或曾崩潰清空刪證），且曾暴怒回嗆、怒罵或騎樓失控大吼。',
      accent: '#ef4444',
      body:
        '在原始證據鏈殘缺的情況下，阿凱與小美率先拿出了你凌晨對罵的長文截圖，以及騎樓挑釁時被惡意剪輯的五秒「暴走威脅同學」影片。大人們以「一個巴掌拍不響、雙方都有情緒失控行為」為由各打五十大板，甚至要求你為「言語恐嚇同學」在開學時寫反省單。你百口莫辯，從被害者變成了被記在紀錄上的加害者。',
      epilogueLine: '「我明明只是想保護自己，為什麼最後留下紀錄的，卻是我的名字……」'
    },
    ending_2: {
      id: 'ending_2',
      number: '結局二',
      title: '《二十七人之外的透明空氣》',
      subtitle: '冷暴力放逐結局',
      isPositive: false,
      conditionHint: '冷靜保存 5 件以上截圖且全程未留下情緒反擊把柄，但缺少同儕聲援或大人實質後續介入。',
      accent: '#38bdf8',
      body:
        '你忍住所有委屈、完整保留了這五天的時間軸證據並交給班導師，阿凱與小美確實受到校規警告與口頭處分。然而缺乏持續追蹤與同儕打破沉默，開學後全班仍悄悄活在「六二快樂新天地（27）」裡。沒有人再罵你，也沒有人再看你一眼；你在六年級最後一個學期，活成了教室裡最安靜的透明空氣。',
      epilogueLine: '「我照著大人教的每一步都冷靜蒐證了……可為什麼，開學後的教室裡還是只剩我一個人？」'
    },
    ending_3: {
      id: 'ending_3',
      number: '結局三',
      title: '《被沒收的求救訊號》',
      subtitle: '家庭斷裂結局',
      isPositive: false,
      conditionHint: '家庭溝通受阻（momDismissed），且失望透頂指數 ≥ 62%。',
      accent: '#f59e0b',
      body:
        '回到透天厝家裡，媽媽因為擔心開學課業加上學校來電，一口認定這五天的風波全是「暑假太愛滑手機惹的禍」，直接把你的手機收進抽屜上鎖。你失去了唯一能蒐證與對外求援的工具，明天開學依然得獨自走進充滿竊笑的教室，回到家卻再也不敢向任何大人吐露半句委屈。',
      epilogueLine: '「手機被鎖進抽屜了，可明天開學走進走廊，他們的笑聲並沒有一起消失。」'
    },
    ending_4: {
      id: 'ending_4',
      number: '結局四',
      title: '《戴著笑臉的小丑烙印》',
      subtitle: '自我消磨結局',
      isPositive: false,
      conditionHint: '前期迎合自嘲、卑微求饒或撿起垃圾默默承受（isClownRoute）。',
      accent: '#eab308',
      body:
        '開學後風波表面上平息了，因為全班都「習慣」了你是一個怎麼開玩笑都不會反抗的好脾氣對象。「地板清潔工」成了跟著你直到畢業的永久綽號，分組或掃地時大家總笑著把最累的差事推給你。你學會了每天戴著毫無破綻的微笑面具進校門，卻再也找不回暑假前那個能真正開懷大笑的自己。',
      epilogueLine: '「只要我笑得比他們還大聲，就沒有人會發現我其實有多難過了吧……」'
    },
    ending_5: {
      id: 'ending_5',
      number: '結局五',
      title: '《逃不出的雲端殘影》',
      subtitle: '證據歸零與數位退縮結局',
      isPositive: false,
      conditionHint: '拔出 SIM 卡徹底消失、退群刪證致無力反擊，或其餘高無助與高失望狀態收斂。',
      accent: '#94a3b8',
      body:
        '你拔掉了手機 SIM 卡，關掉所有群組與通訊帳號，在真實世界與網路世界同時築起了高牆。就算刪掉了自己手機裡的紀錄，那些早已外流出去的截圖仍留在雲端殘影裡。在升上六年級的這個開學前夕，你提早學會用徹底的沉默把自己包起來，只求不再受傷。',
      epilogueLine: '「只要不再期待任何人拉我一把，就不會再因為『已讀 0』而失望了吧。」'
    },
    ending_6: {
      id: 'ending_6',
      number: '結局六',
      title: '《不再一個人等開學》',
      subtitle: '高 SEL 成長與正向修復結局',
      isPositive: true,
      conditionHint:
        '完整走完五天並展現高自我調節與求助策略：冷靜保留截圖證據、避免衝動反擊留把柄、運用我訊息或具體求助連結媽媽與師長、接住同儕盟友，並於 Node 22 選擇挺身面對（選項 D）。',
      accent: '#34d399',
      body:
        '走完最煎熬的五天後，你沒有因為一次冷靜就讓風暴憑空消失，但每一次深呼吸降溫、事實檢核、理性留存完整時間軸證據，以及鼓起勇氣用清楚的話向媽媽與陳老師求助，都成了關鍵時刻最穩固的籌碼。開學前夕，阿翔與小雯主動打破沉默並肩站到你身旁，陳老師也啟動正式的反霸凌修復處理——傷口不會一夜痊癒，但你親手拿回了主導權，這一次，你不再是一個人等開學。',
      epilogueLine: '「原來撐過濃霧並不是靠我一個人硬扛，而是因為我照顧好自己的情緒、留住了真相，也接住了伸出來的手。」'
    }
  };

  function evaluateEnding(state, finalChoiceKey) {
    const f = state.flags;
    const sel = state.sel || { scores: {}, flags: {} };
    const sf = sel.flags || {};
    const selAvg = sel.scores
      ? ((sel.scores.selfAwareness || 0) + (sel.scores.selfManagement || 0) + (sel.scores.socialAwareness || 0) + (sel.scores.relationshipSkills || 0) + (sel.scores.responsibleDecision || 0)) / 5
      : 0;

    // 結局六（高 SEL 成長修復結局）：必須完整走完五天，並兼具冷靜蒐證、情緒調節、大人實質求助與同儕支持
    if (
      (state.evidence >= 4 || selAvg >= 58) &&
      !f.deletedEvidence &&
      !f.foughtBack &&
      (f.soughtAdultAlly || sf.usedIMessage) &&
      (f.allySupported || sf.allyXiaowen) &&
      finalChoiceKey === 'D'
    ) {
      return ENDINGS.ending_6;
    }

    // 結局一：證據殘缺且情緒反擊被反咬
    if ((f.deletedEvidence || state.evidence <= 2) && f.foughtBack) {
      return ENDINGS.ending_1;
    }

    // 結局二：有完整蒐證且沒留反擊把柄，但缺少大人持續介入或同儕破冰聲援 -> 仍陷入 27 人冷暴力放逐
    if (state.evidence >= 5 && !f.deletedEvidence && !f.foughtBack) {
      return ENDINGS.ending_2;
    }

    // 結局三：家庭溝通受阻且高度失望
    if (f.momDismissed && state.disappointment >= 62) {
      return ENDINGS.ending_3;
    }

    // 結局五：明確選擇拔卡消失或拒學退縮
    if (finalChoiceKey === 'A' || finalChoiceKey === 'B') {
      return ENDINGS.ending_5;
    }

    // 結局四：自嘲迎合或選擇戴上微笑面具
    if (f.isClownRoute || finalChoiceKey === 'C') {
      return ENDINGS.ending_4;
    }

    return ENDINGS.ending_5;
  }

  const TEACHER_DISCUSSION = [
    {
      index: '01',
      title: '為什麼「只靠自己做對」還是好難？',
      question:
        '在小宇的暑假最後五天裡，就算他忍住怒氣、完整留存截圖證據（結局二），為什麼仍可能被全班拉進「27 人新群組」變成透明空氣？需要多出哪兩個關鍵力量，才能真正走向《開學前亮起的微光》（結局六）？',
      focus: '引導學生發現：被害者冷靜留證固然重要，但真正能扭轉局勢的，是「旁觀者願意打破沉默作證」與「家長、師長不草率結案的實質介入」。'
    },
    {
      index: '02',
      title: '暑假期間的「手機孤島」與數位足跡',
      question:
        '當網路霸凌發生在暑假、安親班與凌晨臥室裡，沒有上課鐘聲與走廊巡堂時，小宇面對「已讀 19」到「已讀 0」的焦慮有什麼不同？為什麼一句「開玩笑而已」會滾雪球到跨班外流？',
      focus: '貼近台灣小學生暑假使用手機的真實情境，討論截圖斷章取義、匿名留言板與冷暴力分群的傷害本質。'
    },
    {
      index: '03',
      title: '返校日的「形式化道歉」vs.「真正的修復」',
      question:
        '為什麼週二返校日門外急著要求「說聲對不起、握手言和」，反而讓阿凱五分鐘後罵出「抓耙子」並觸發 27 人排擠群組？如果是你，你希望老師和爸媽怎麼接住遭遇網路霸凌的孩子？',
      focus: '反思「少滑手機就沒事」、「各打五十大板」與「表面和解」的二次傷害，練習具體可行的求助與同理回應方式。'
    },
    {
      index: '04',
      title: '【SEL 深化】情緒降溫、「我訊息」與事實檢核',
      question:
        '在 Node 01 操場剛被改圖、Node 07 媽媽誤解滑手機，以及 Node 15 騎樓被錄影挑釁時，哪一個微小的自我管理動作（深呼吸 5 秒、停頓 3 秒刪掉氣話、用「我訊息」說出害怕與請求）最能幫助小宇穩住局勢？',
      focus: '對照 CASEL 自我覺察、自我管理與人際關係技巧，讓學生體會「先照顧情緒再處理問題」，並非軟弱，而是保護自己的具體策略。'
    }
  ];

  const NODE_ORDER = [
    'node_01', 'node_02a', 'node_02b', 'node_03', 'node_04', 'node_05', 'node_06',
    'node_07', 'node_08', 'node_09', 'node_10', 'node_11',
    'node_12_hub', 'node_12', 'node_13', 'node_14',
    'node_15', 'node_16', 'node_17', 'node_18', 'node_19', 'node_20', 'node_21', 'node_22'
  ];

  return {
    SCENES,
    CHAPTERS,
    FLAG_META,
    NODES,
    NODE_ORDER,
    ENDINGS,
    TEACHER_DISCUSSION,
    evaluateEnding
  };
})();

