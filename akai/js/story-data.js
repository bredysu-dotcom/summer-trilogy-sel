/**
 * 《玩笑的重量：阿凱的暑假最後五天》阿凱視角（暑假版）完整 24 節點多分支劇本
 * - 嚴格對齊《六年二班・暑假最後五天》五日時間軸（八月下旬週五 14:20 → 週二返校日傍晚 17:35）
 * - 24 個專屬暑假生活實景（AK_S01 至 AK_S24）、24 個可遊玩節點、96 項無提示直覺抉擇、6 大寫實反思結局
 * - 全段獨白精簡控制在 3 行以內，降低學生閱讀認知負荷並保留完整情緒張力
 */

window.STORY_DATA = (function () {
  const SCENES = {
    AK_S01: {
      id: 'AK_S01',
      image: './assets/scenes/ak_s01.jpg',
      label: '週五 14:20｜暑假開放國小操場・跑道與看台',
      camera: 'pan-right',
      atmosphere: 'sun-dust',
      focusX: 46,
      focusY: 22
    },
    AK_S16: {
      id: 'AK_S16',
      image: './assets/scenes/ak_s16.jpg',
      label: '週五 14:28｜操場跑道旁・眾人簇擁起鬨',
      camera: 'push-in',
      atmosphere: 'sun-dust',
      focusX: 50,
      focusY: 22
    },
    AK_S02: {
      id: 'AK_S02',
      image: './assets/scenes/ak_s02.jpg',
      label: '週五 15:15｜暑期安親班教室・後排改圖竊笑',
      camera: 'push-in',
      atmosphere: 'classroom-dust',
      focusX: 58,
      focusY: 24
    },
    AK_S17: {
      id: 'AK_S17',
      image: './assets/scenes/ak_s17.jpg',
      label: '週五 15:50｜安親班教室・發放開學作業檢核表',
      camera: 'subtle-drift',
      atmosphere: 'classroom-dust',
      focusX: 54,
      focusY: 22
    },
    AK_S03: {
      id: 'AK_S03',
      image: './assets/scenes/ak_s03.jpg',
      label: '週五 16:05｜安親班下課走道・搭肩約喝冷飲',
      camera: 'pan-left',
      atmosphere: 'dusk-dust',
      focusX: 48,
      focusY: 22
    },
    AK_S04: {
      id: 'AK_S04',
      image: './assets/scenes/ak_s04.jpg',
      label: '週五 16:25｜補習班外騎樓與巷口超商・梗圖外流',
      camera: 'push-in',
      atmosphere: 'dusk-dust',
      focusX: 48,
      focusY: 22
    },
    AK_S05: {
      id: 'AK_S05',
      image: './assets/scenes/ak_s05.jpg',
      label: '週五 21:30｜阿凱家中書桌檯燈下・移出遊戲戰隊',
      camera: 'tight-close',
      atmosphere: 'lamp-motes',
      focusX: 48,
      focusY: 24
    },
    AK_S18: {
      id: 'AK_S18',
      image: './assets/scenes/ak_s18.jpg',
      label: '週五 22:15｜阿凱臥室檯燈轉暗・小美私訊套話',
      camera: 'tight-close',
      atmosphere: 'lamp-motes',
      focusX: 48,
      focusY: 26
    },
    AK_S06: {
      id: 'AK_S06',
      image: './assets/scenes/ak_s06.jpg',
      label: '週六 01:35｜夏夜黑暗臥室・凌晨洗版冷藍光',
      camera: 'tight-close',
      atmosphere: 'midnight-blue',
      focusX: 50,
      focusY: 26
    },
    AK_S07: {
      id: 'AK_S07',
      image: './assets/scenes/ak_s07.jpg',
      label: '週一 08:30｜安親班入口騎樓走廊・偷拍背影',
      camera: 'push-in',
      atmosphere: 'cold-haze',
      focusX: 54,
      focusY: 22
    },
    AK_S08: {
      id: 'AK_S08',
      image: './assets/scenes/ak_s08.jpg',
      label: '週一 10:25｜安親班電腦區・暑期線上專題留言板',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      focusX: 50,
      focusY: 22
    },
    AK_S09: {
      id: 'AK_S09',
      image: './assets/scenes/ak_s09.jpg',
      label: '週一 12:15｜安親班午休・併桌便當與孤單角落',
      camera: 'pan-right',
      atmosphere: 'classroom-dust',
      focusX: 48,
      focusY: 24
    },
    AK_S10: {
      id: 'AK_S10',
      image: './assets/scenes/ak_s10.jpg',
      label: '週一 12:35｜安親班外樹蔭長椅・匿名版破百讚點名',
      camera: 'tight-close',
      atmosphere: 'sun-dust',
      focusX: 48,
      focusY: 22
    },
    AK_S11: {
      id: 'AK_S11',
      image: './assets/scenes/ak_s11.jpg',
      label: '週一 12:40｜安親班大樓偏僻水泥樓梯間轉角',
      camera: 'push-in',
      atmosphere: 'cold-haze',
      focusX: 46,
      focusY: 22
    },
    AK_S12: {
      id: 'AK_S12',
      image: './assets/scenes/ak_s12.jpg',
      label: '週一 15:10｜安親班外騎樓休息時間・投票與錄影挑釁',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      focusX: 96,
      focusY: 22
    },
    AK_S19: {
      id: 'AK_S19',
      image: './assets/scenes/ak_s19.jpg',
      label: '週一 15:30｜安親班騎樓放學前・導師傳喚返校日約談',
      camera: 'tight-close',
      atmosphere: 'dusk-dust',
      focusX: 48,
      focusY: 22
    },
    AK_S13: {
      id: 'AK_S13',
      image: './assets/scenes/ak_s13.jpg',
      label: '週二 09:20｜暑假返校日・導師辦公室門外辯解',
      camera: 'subtle-drift',
      atmosphere: 'cold-haze',
      focusX: 50,
      focusY: 22
    },
    AK_S20: {
      id: 'AK_S20',
      image: './assets/scenes/ak_s20.jpg',
      label: '週二 10:05｜返校日下課・辦公室門口脫口「抓耙子」',
      camera: 'push-in',
      atmosphere: 'cold-haze',
      focusX: 48,
      focusY: 22
    },
    AK_S14: {
      id: 'AK_S14',
      image: './assets/scenes/ak_s14.jpg',
      label: '週二 16:40｜返校日後黃昏・空教室裡的 27 人群與已讀 0',
      camera: 'pull-back',
      atmosphere: 'dusk-dust',
      focusX: 48,
      focusY: 24
    },
    AK_S21: {
      id: 'AK_S21',
      image: './assets/scenes/ak_s21.jpg',
      label: '週二 16:55｜返校日後空教室門邊・窺見孤影與私訊反噬',
      camera: 'tight-close',
      atmosphere: 'dusk-dust',
      focusX: 48,
      focusY: 24
    },
    AK_S15: {
      id: 'AK_S15',
      image: './assets/scenes/ak_s15.jpg',
      label: '週二 17:20｜住家旁黃昏空籃球場・開學前夜餘波',
      camera: 'pull-back',
      atmosphere: 'twilight-wind',
      focusX: 48,
      focusY: 24
    },
    AK_S22: {
      id: 'AK_S22',
      image: './assets/scenes/ak_s22.jpg',
      label: '週二 17:35｜自家透天厝巷口與家門前・終點判定',
      camera: 'tight-close',
      atmosphere: 'twilight-wind',
      focusX: 48,
      focusY: 24
    },
    AK_S23: {
      id: 'AK_S23',
      image: './assets/scenes/ak_s23.jpg',
      label: '週五 14:28｜操場跑道旁・被公開制止後的惱羞反擊',
      camera: 'push-in',
      atmosphere: 'sun-dust',
      focusX: 50,
      focusY: 22
    },
    AK_S24: {
      id: 'AK_S24',
      image: './assets/scenes/ak_s24.jpg',
      label: '週一 12:30｜安親班午休趴睡・望見小宇埋臉落淚',
      camera: 'subtle-drift',
      atmosphere: 'classroom-dust',
      focusX: 48,
      focusY: 24
    }
  };

  const CHAPTERS = {
    day1: {
      tag: 'ACT I · DAY 01',
      title: '第一日：週五・烈日球場與裂縫的開端',
      subtitle: '離暑假結束只剩五天，你以為發進班群的只是一張逗笑大家的梗圖'
    },
    night1: {
      tag: 'ACT II · NIGHT 01',
      title: '第一夜：週五晚間・檯燈下放不下的面子',
      subtitle: '打完球的起鬨散去後，電扇嗡嗡作響的房間裡只剩不肯認錯的逞強'
    },
    day2: {
      tag: 'ACT III · DAY 02',
      title: '第二日：週六凌晨・夏夜藍光與失控公審',
      subtitle: '當斷章取義的截圖與匿名恐嚇洗版，連你都開始害怕開學前會鬧出大事'
    },
    day3: {
      tag: 'ACT IV · DAY 03',
      title: '第三日：週一・暑期安親班停不下的雪球',
      subtitle: '笑話長出了自己的腳，從群組走進安親班走廊、電腦區與匿名版'
    },
    day4: {
      tag: 'ACT V · DAY 04',
      title: '第四日：週二暑假返校日・導師排解與放逐',
      subtitle: '你靠一句「只是暑假開玩笑」躲過處分，卻親手在開學前築起冷牆'
    },
    day5: {
      tag: 'FINALE · DAY 05',
      title: '第五日終幕：週二黃昏・開學前夜的重量',
      subtitle: '明天就要正式開學，留在雲端與心底的東西，比你以為的重得多'
    }
  };

  const FLAG_META = {
    escalatedMeme: {
      label: '加碼改圖擴散',
      desc: '為了維持笑點與人氣，持續推波助瀾或放任更多改圖與投票流出。'
    },
    blamedVictim: {
      label: '倒打一耙怪被害者',
      desc: '面對小宇的抗議或委屈，選擇貼上「玻璃心、開不起玩笑」標籤來合理化自己。'
    },
    usedXiaomei: {
      label: '默許套話反咬',
      desc: '配合或默許小美把斷章取義的私訊丟進暑假群，把焦點轉移成小宇是「雙面人」。'
    },
    triedToHide: {
      label: '心虛刪證失敗',
      desc: '曾試圖收回訊息或刪除舊圖自保，卻發現圖片早已被同學轉存外流。'
    },
    pushedInRealLife: {
      label: '現實起鬨升級',
      desc: '將網路綽號帶入安親班走廊偷拍、踢空瓶或錄影剪輯，讓傷害徹底現實化。'
    },
    liedToTeacher: {
      label: '返校日推卸說謊',
      desc: '在班級導師面前堅稱「只是暑假打球開玩笑」，用形式道歉掩蓋真實傷害。'
    },
    triedToStop: {
      label: '遲疑踩下煞車',
      desc: '過程中曾閃過強烈愧疚並試著降溫或收手，卻受限於面子與群體慣性太晚行動。'
    }
  };

  const NODES = {
    node_01: {
      id: 'node_01',
      code: 'Node 01',
      chapter: 'day1',
      emotion: 'cocky',
      innerWhisper: '這張抓拍也太有梗了吧！發上暑假群大家一定笑翻，又不是真的要害他。',
      title: '烈日跑道邊的那張神截圖',
      time: '週五 14:20',
      location: '暑假開放國小操場・跑道與看台',
      scene: 'AK_S01',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員・剛發送',
        time: '14:20',
        readCount: 19,
        messages: [
          {
            sender: '阿凱（自己）',
            isSelf: true,
            type: 'meme',
            filename: '六二地板清潔工・跪求原諒哥.jpg',
            caption: '剛剛校園打球摔倒抓拍＋紅字梗圖',
            time: '14:19'
          },
          {
            sender: '阿凱（自己）',
            isSelf: true,
            text: '笑死，暑假回學校打球這摔倒姿勢也太標準了吧！',
            time: '14:19'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '哈哈哈地板擦得超乾淨！阿凱這張P得太神了吧！',
            time: '14:20'
          }
        ],
        systemNote: '身旁阿傑笑到拍手・遠方看台上的小宇臉色一僵'
      },
      monologueLines: [
        '暑假約回國小操場打球，我把小宇摔倒的醜照 P 上「六二地板清潔工」丟進班群，已讀瞬間飆到十九，阿傑在旁邊笑到彎腰。',
        '餘光瞥見看台上的小宇低頭僵住，我心裡微微一頓——應該沒那麼嚴重吧？大家放暑假開個玩笑而已。'
      ],
      choices: [
        {
          key: 'A',
          text: '看他沒回話，心想「他應該也覺得好笑」，繼續跟阿傑擊掌大笑等群組起鬨。',
          delta: { guilt: 1, ego: 3, footprint: 1 },
          setFlags: { escalatedMeme: true },
          toast: '群組裡的笑聲讓你更加確定這只是好玩的梗',
          feedback: '你把那絲怪異感甩出腦袋。不到兩分鐘，小宇傳來一個「哭笑不得」貼圖——你鬆了一口氣，卻沒細想那背後是不是勉強。',
          next: 'node_02a'
        },
        {
          key: 'B',
          text: '搶先在群組補一句「開玩笑的啦別太認真」，假裝大方其實先封住他的嘴。',
          delta: { guilt: 2, ego: 4, footprint: 1 },
          setFlags: { blamedVictim: true },
          toast: '你先幫自己鋪好了「只是開玩笑」的退路',
          feedback: '話剛送出，小宇果然打字回覆「不好笑，請把照片刪掉」。全班頓時靜了一秒，你臉上一熱，頓覺超沒面子。',
          next: 'node_02b'
        },
        {
          key: 'C',
          text: '見小宇僵住了，手指猶豫著長按圖片想點「收回」，卻被阿傑抓著手臂笑說「別刪啦」。',
          delta: { guilt: 3, ego: 2, footprint: 1 },
          setFlags: { triedToStop: true },
          toast: '在阿傑的起鬨下，你把手從「收回」鍵移開了',
          feedback: '你怕現在收回會被阿傑笑膽小，手指終究縮了回來。就在猶豫的十秒裡，已經有好幾個同學存圖進相簿。',
          next: 'node_02b'
        },
        {
          key: 'D',
          text: '看到小宇往球場邊走過來，故意轉身跟大家勾肩搭背大笑，假裝沒看見他。',
          delta: { guilt: 3, ego: 3, footprint: 0 },
          setFlags: { escalatedMeme: true },
          toast: '你用背影躲開了小宇想求你刪照的眼神',
          feedback: '你聽見他的腳步聲在兩步外停了下來，心裡莫名發虛，卻硬是把笑聲放大蓋過去，直到他默默轉身退回看台。',
          next: 'node_02a'
        }
      ]
    },

    node_02a: {
      id: 'node_02a',
      code: 'Node 02A',
      emotion: 'cocky',
      innerWhisper: '你看吧，連班長小美都說好玩，他本人都發笑臉了，肯定沒事的！',
      title: '被起鬨推著走的「貼圖包」',
      time: '週五 14:28',
      location: '國小操場跑道邊',
      scene: 'AK_S16',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '14:28',
        readCount: 24,
        messages: [
          {
            sender: '阿凱（自己）',
            isSelf: true,
            text: '你看本人都笑了，大家快收藏當貼圖包！',
            time: '14:26'
          },
          {
            sender: '小美',
            avatar: '美',
            color: '#ec4899',
            text: '欸這張做成貼圖，以後每天早安都能用欸 XD',
            time: '14:27'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '阿凱你等下去安親班再多改幾張啦，大家都在等！',
            time: '14:28'
          }
        ],
        systemNote: '連班長都笑著圍過來・你覺得自己成了全班最有梗的人'
      },
      monologueLines: [
        '連班長小美都湊過來說「每天早安都能用」，我心裡最後一點不安瞬間散了，阿傑還在旁起鬨要我多改幾張。',
        '被全班捧成焦點的感覺太上癮了，彷彿只要繼續當最敢玩的人，就永遠不會被排擠。'
      ],
      choices: [
        {
          key: 'A',
          text: '得意地回「等一下去安親班幫大家做掃地機器人系列！」，順勢接下起鬨。',
          delta: { guilt: 1, ego: 4, footprint: 1 },
          setFlags: { escalatedMeme: true },
          toast: '為了維持人氣，你親口答應加碼更多改圖（數位足跡 +1）',
          feedback: '群組立刻刷出一排「笑死期待」，你沒發現自己已經把一場意外推向了連續攻擊。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '嘴上打哈哈「看心情啦」，其實覺得差不多夠了，沒打算再自己動手P圖。',
          delta: { guilt: 2, ego: 1, footprint: 0 },
          toast: '就算你停手，旁邊早已有人把原圖存下來自己改了',
          feedback: '你以為只要不再發就會冷卻，卻沒注意阿傑已低頭把你的照片裁進新模板。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '在群組發一句「小宇你真的不會介意吧哈哈」，想聽他親口說沒差來讓自己安心。',
          delta: { guilt: 3, ego: 2, footprint: 1 },
          toast: '在 24 個已讀面前，你逼得小宇只能回「隨便你們啦」',
          feedback: '你對阿傑聳肩說「你看他說沒差」，心底卻清楚那四個字一點都不像開心。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '把剛才發的原圖悄悄收回，只留下文字，假裝一切只是無傷大雅的聊天。',
          delta: { guilt: 3, ego: -2, footprint: 0 },
          setFlags: { triedToHide: true, triedToStop: true },
          toast: '系統顯示「阿凱已收回訊息」，但圖早已被多人存進相簿',
          feedback: '阿傑笑著晃晃手機說「太慢啦我早就存好了」。原來收回鍵根本追不上轉存的速度。',
          next: 'node_03'
        }
      ]
    },

    node_02b: {
      id: 'node_02b',
      code: 'Node 02B',
      emotion: 'defensive',
      innerWhisper: '他竟然在全班暑假群直接叫我刪掉？害我在大家面前超沒面子！',
      title: '被公開制止後的惱羞與反擊',
      time: '週五 14:28',
      location: '國小操場跑道邊',
      scene: 'AK_S23',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '14:28',
        readCount: 24,
        messages: [
          {
            sender: '小宇',
            avatar: '宇',
            color: '#64748b',
            text: '不好笑，請把照片刪掉。',
            time: '14:25'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '哇咧，小宇突然這麼兇喔？大家打球不都這樣玩嗎？',
            time: '14:26'
          },
          {
            sender: '小美',
            avatar: '美',
            color: '#ec4899',
            text: '好啦別生氣了啦，氣氛都被你弄僵了。',
            time: '14:27'
          }
        ],
        systemNote: '全班都在看你怎麼接招・你的耳朵瞬間發燙'
      },
      monologueLines: [
        '小宇那句「不好笑，請把照片刪掉」讓我耳朵瞬間發燙——要是現在乖乖認錯，全班豈不是覺得我超糗？',
        '幸好阿傑和小美搶先幫腔怪他弄僵氣氛。手上的面子像燙手炭火，讓我怎麼都拉不下臉低頭。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻回嗆：「開個玩笑而已這麼認真？玻璃心碎滿地喔？」把尷尬全推回他身上。',
          delta: { guilt: 2, ego: 4, footprint: 1 },
          setFlags: { blamedVictim: true, escalatedMeme: true },
          toast: '你親手替小宇貼上了「玻璃心」標籤（數位足跡 +1）',
          feedback: '阿傑馬上大笑按讚，局面又回到你掌控之下。你保住了面子，卻刻意沒看看台上他低下去的頭。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '補一句「大家都在玩梗圖，就你最特別喔」，讓全班一起覺得是小宇難相處。',
          delta: { guilt: 2, ego: 3, footprint: 1 },
          setFlags: { blamedVictim: true },
          toast: '群體風向徹底倒向孤立小宇',
          feedback: '沒有人再幫小宇說話了。你把手機塞進口袋，卻隱隱覺得笑聲變得有點尖銳。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '心虛地小聲對阿傑說「算了啦別吵了」，按了收回卻沒在群組向小宇道歉。',
          delta: { guilt: 3, ego: -2, footprint: 0 },
          setFlags: { triedToHide: true, triedToStop: true },
          toast: '原圖已收回，但阿傑與小美的截圖早已流出',
          feedback: '群組氣氛依然緊繃，而你連私訊跟他說一聲不好意思的勇氣都沒有。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '在群組發一個大大的白眼貼圖就關掉螢幕，假裝根本不把他的抗議放在眼裡。',
          delta: { guilt: 3, ego: 3, footprint: 1 },
          setFlags: { blamedVictim: true },
          toast: '你用冷嘲把小宇的求助壓回了谷底',
          feedback: '那張白眼貼圖引來一排竊笑，遠方看台上的小宇默默把手機扣在膝蓋上。',
          next: 'node_03'
        }
      ]
    },

    node_03: {
      id: 'node_03',
      code: 'Node 03',
      emotion: 'cocky',
      innerWhisper: '冷氣好涼，阿傑改的掃地機器人也太誇張了吧……欸他居然私訊我了。',
      title: '安親班後排的「掃地機器人」改圖',
      time: '週五 15:15',
      location: '暑期安親班教室・後排座位',
      scene: 'AK_S02',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員・已讀 26',
        time: '15:15',
        readCount: 26,
        messages: [
          {
            sender: '地板清潔隊長（阿傑）',
            avatar: '傑',
            color: '#f97316',
            type: 'meme',
            filename: '掃地機器人小宇_3連發.jpg',
            caption: '把小宇摔倒照 P 在掃地機器人上連發三張',
            time: '15:13'
          },
          {
            sender: '小宇（私訊你）',
            avatar: '宇',
            color: '#64748b',
            text: '阿凱拜託你叫大家不要再傳了，我真的很難過，好不好？',
            time: '15:15'
          }
        ],
        systemNote: '阿傑正探頭笑著看你的手機螢幕・林老師在前方講解作業'
      },
      monologueLines: [
        '打完球趕到暑期安親班，群組立刻跳出三張「掃地機器人小宇」新改圖，前排的小宇盯著手機肩膀越縮越低。',
        '螢幕突然跳出小宇卑微的私訊求我喊停，阿傑正好湊過來看見，壞笑著問我：「他真的來求饒囉？」'
      ],
      choices: [
        {
          key: 'A',
          text: '當著阿傑的面把小宇私訊截圖，冷笑說「裝什麼可憐」打算等下笑給小團體看。',
          delta: { guilt: 2, ego: 3, footprint: 2 },
          setFlags: { escalatedMeme: true, blamedVictim: true },
          toast: '連小宇私下的求饒都成了你們的新笑料（數位足跡 +2）',
          feedback: '阿傑笑得拍了你手臂一下，你卻不敢抬頭看斜前方小宇幾乎快哭出來的側臉。',
          next: 'node_04'
        },
        {
          key: 'B',
          text: '快速把通知滑掉已讀不回，對阿傑聳肩說「沒事啦，他自己愛小題大作」。',
          delta: { guilt: 3, ego: 2, footprint: 0 },
          setFlags: { blamedVictim: true },
          toast: '你的「已讀不回」讓小宇徹底陷入無助',
          feedback: '明明是自己起頭的照片，此刻你卻選擇把門關上，假裝什麼都沒聽見。',
          next: 'node_04'
        },
        {
          key: 'C',
          text: '小聲對阿傑說「欸三張夠了啦，林老師在看，別再發了」，卻沒有回小宇私訊。',
          delta: { guilt: 2, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '阿傑收了手機，但那三張改圖已經在 26 支手機裡躺好了',
          feedback: '你以為勸退阿傑就算盡力了，可斜前方那句已讀沒回的求助依然刺在螢幕上。',
          next: 'node_04'
        },
        {
          key: 'D',
          text: '在抽屜下偷回小宇一句「又不是我改的，你去跟阿傑講啦」，把責任往旁邊推。',
          delta: { guilt: 3, ego: 1, footprint: 1 },
          setFlags: { liedToTeacher: true },
          toast: '你試圖切割自己，卻忘了原圖正是從你手裡發出去的',
          feedback: '回覆送出後，小宇看著螢幕沉默了整整三分鐘，再也沒有傳來任何一個字。',
          next: 'node_04'
        }
      ]
    },

    node_04: {
      id: 'node_04',
      code: 'Node 04',
      emotion: 'defensive',
      innerWhisper: '他手舉起來了！不會是要趁領暑假作業檢核表直接跟林老師告狀吧？',
      title: '作業檢核表與那記警告眼神',
      time: '週五 15:50',
      location: '暑期安親班教室・發放檢核表',
      scene: 'AK_S17',
      sfx: 'ambient-tense',
      phone: {
        mode: 'dm',
        headerTitle: '私訊：阿翔',
        headerSub: '剛剛發送・已讀',
        time: '15:50',
        messages: [
          {
            sender: '阿凱（自己）',
            isSelf: true,
            text: '欸阿翔，等下別當抓耙子跟林老師亂講喔，大家開玩笑而已。',
            time: '15:49'
          },
          {
            sender: '現場動態',
            type: 'system',
            text: '林老師正逐排發放「開學前暑假作業總檢核表」，小宇的右手舉到一半停在半空。',
            time: '15:50'
          }
        ],
        systemNote: '你緊盯著小宇猶豫的手・只要他開口，全家都會知道'
      },
      monologueLines: [
        '林老師走下講台發放「開學前暑假作業總檢核表」，我竟看見前排的小宇嘴唇發抖、右手緩緩舉了起來。',
        '心臟猛地漏跳一拍——要是他現在當著林老師的面告狀，通知我爸媽就完蛋了！'
      ],
      choices: [
        {
          key: 'A',
          text: '死死瞪著小宇的側臉並故意咳了一聲，用眼神警告他「敢講你就試試看」。',
          delta: { guilt: 3, ego: 3, footprint: 0 },
          setFlags: { pushedInRealLife: true, blamedVictim: true },
          toast: '小宇對上你冰冷的眼神，舉到一半的手瞬間縮了回去',
          feedback: '林老師問「有問題嗎？」，小宇低頭小聲說「沒事」。你長舒一口氣，卻沒發現自己剛才的眼神有多像真正的惡霸。',
          next: 'node_05'
        },
        {
          key: 'B',
          text: '同時在群組發一句「誰去當抓耙子就是全班公敵喔」，讓想幫腔的同學都不敢出聲。',
          delta: { guilt: 3, ego: 4, footprint: 1 },
          setFlags: { escalatedMeme: true, pushedInRealLife: true },
          toast: '「抓耙子」三個字徹底封住了小宇與阿翔的嘴（數位足跡 +1）',
          feedback: '小宇看見跳出的預覽通知，手立刻垂落回桌上。你也注意到阿翔緊張地低頭假裝寫檢核表。',
          next: 'node_05'
        },
        {
          key: 'C',
          text: '緊張得手心冒汗、緊盯著桌面不敢看他，心裡暗暗祈禱他不要舉手。',
          delta: { guilt: 3, ego: 0, footprint: 0 },
          toast: '小宇最終還是自己縮回了手，你逃過了一劫',
          feedback: '老師走過去後，你才發現自己連筆都快握不住——明明說是玩笑，為什麼你會怕老師知道怕成這樣？',
          next: 'node_05'
        },
        {
          key: 'D',
          text: '心頭一軟想趁下課悄悄找他說算了，卻又怕阿傑看到笑自己認慫，僵在位子沒動。',
          delta: { guilt: 4, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你又一次把歉意吞回了喉嚨裡',
          feedback: '直到安親班下課鐘響，你都沒能對他吐出半個字。',
          next: 'node_05'
        }
      ]
    },

    node_05: {
      id: 'node_05',
      code: 'Node 05',
      emotion: 'cocky',
      innerWhisper: '阿翔怎麼一直回頭看小宇？我得把阿翔拉緊一點，不能讓他倒戈。',
      title: '安親班走道上的拉攏與孤立',
      time: '週五 16:05',
      location: '安親班下課走道・鞋櫃旁',
      scene: 'AK_S03',
      sfx: 'bell',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '頭貼風潮擴散',
        time: '16:05',
        readCount: 26,
        messages: [
          {
            sender: '系統通知',
            type: 'system',
            text: '班上又有 2 位同學把大頭貼換成了小宇摔倒的剪影圖。',
            time: '16:03'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '走啦阿凱、阿翔，巷口買冷飲！別理後面那個慢吞吞的！',
            time: '16:05'
          }
        ],
        systemNote: '同學們湧出走道刻意繞開小宇・阿翔腳步有些遲疑'
      },
      monologueLines: [
        '安親班下課湧出鞋櫃走道，又有兩名同學把頭貼換成小宇的摔倒剪影，大家經過他身邊都刻意繞開。',
        '我笑著伸手搭上阿翔的肩膀邀他去買冷飲，卻感覺他肩膀僵了一下、眼神忍不住往落單的小宇飄去。'
      ],
      choices: [
        {
          key: 'A',
          text: '用力摟緊阿翔肩膀大聲說「走啦喝飲料，幹嘛理一個玻璃心」，當場逼阿翔選邊站。',
          delta: { guilt: 2, ego: 3, footprint: 0 },
          setFlags: { pushedInRealLife: true, blamedVictim: true },
          toast: '阿翔猶豫了兩秒，還是低頭跟著你快步離開了',
          feedback: '你成功拉住了阿翔，卻也從玻璃門反光裡看見小宇一個人站在鞋櫃前孤零零的身影。',
          next: 'node_06'
        },
        {
          key: 'B',
          text: '笑著對換頭貼的同學比個讚，裝作沒看見後頭小宇落寞的眼神直接走出玻璃門。',
          delta: { guilt: 2, ego: 2, footprint: 1 },
          setFlags: { escalatedMeme: true },
          toast: '你的默許與稱讚讓換頭貼的跟風越演越烈（數位足跡 +1）',
          feedback: '身旁一片嘻笑聲，你卻覺得午後斜陽曬得背脊發燙，說不上哪裡不對勁。',
          next: 'node_06'
        },
        {
          key: 'C',
          text: '放開搭在阿翔肩上的手，低聲說「你要等他就去吧，我先去巷口」，自己快步走開。',
          delta: { guilt: 2, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你第一次沒有逼身邊的朋友一起孤立小宇',
          feedback: '走出玻璃門後你沒敢回頭，心裡既怕阿翔真的跑去陪他，又莫名覺得這樣好像比較好。',
          next: 'node_06'
        },
        {
          key: 'D',
          text: '跟阿傑使個眼色故意提高音量聊今晚要打的排位賽，讓小宇清楚聽見沒邀他。',
          delta: { guilt: 3, ego: 3, footprint: 0 },
          setFlags: { pushedInRealLife: true },
          toast: '故意忽略的聲音，比直接罵人更讓小宇難堪',
          feedback: '你瞄到小宇握緊了書包背帶快步往反方向走，心裡短暫湧起一絲說不出口的愧疚。',
          next: 'node_06'
        }
      ]
    },

    node_06: {
      id: 'node_06',
      code: 'Node 06',
      emotion: 'panic',
      innerWhisper: '連別班的都在看那張圖大笑……怎麼已經傳到學校匿名靠北版去了？！',
      title: '超商騎樓下失控的跨班外流',
      time: '週五 16:25',
      location: '補習班外騎樓與巷口便利商店',
      scene: 'AK_S04',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '私訊：四班陳同學',
        headerSub: '剛傳來截圖連結',
        time: '16:25',
        messages: [
          {
            sender: '四班陳同學',
            avatar: '陳',
            color: '#6366f1',
            text: '欸阿凱，你們班那個地板清潔工梗圖已經傳到四、五年級暑期群，還被貼上學校匿名靠北版了耶！聽說是你們拍的？',
            time: '16:24'
          }
        ],
        systemNote: '騎樓不遠處，幾個別班學生正指著手機大笑「就是二班那個地板王」'
      },
      monologueLines: [
        '剛從巷口超商買完冷飲踏出騎樓，就聽見不遠處幾個他班學生指著手機狂笑「就是二班那個地板王」。',
        '手機同時跳出四班同學的私訊——那張圖竟然已經外流到別年級暑期群，還上了學校匿名靠北版！我握著冰飲料的手瞬間發冷。'
      ],
      choices: [
        {
          key: 'A',
          text: '硬撐著面子回四班同學「哈哈對啊我拍的超好笑吧」，假裝一點都不在意後果。',
          delta: { guilt: 2, ego: 3, footprint: 2 },
          setFlags: { escalatedMeme: true },
          toast: '你親口向外班承認了照片來源（數位足跡 +2）',
          feedback: '回覆送出後對方立刻截圖轉傳，你的名字從此刻起正式跟這場跨班霸凌綁在了一起。',
          next: 'node_07'
        },
        {
          key: 'B',
          text: '心頭一驚，急忙回訊否認「哪有，是別人傳進群組的，不要亂講是我啦」。',
          delta: { guilt: 4, ego: -1, footprint: 1 },
          setFlags: { triedToHide: true, liedToTeacher: true },
          toast: '你開始第一次說謊切割，心裡越來越發毛',
          feedback: '雖然對方回了「喔好吧」，但你知道整個六年二班二十八個人都親眼看過最初發圖的是誰。',
          next: 'node_07'
        },
        {
          key: 'C',
          text: '氣急敗壞在六年二班暑假群罵「是誰把圖亂轉出去還貼靠北版的？快刪掉！」。',
          delta: { guilt: 3, ego: -3, footprint: 1 },
          setFlags: { triedToStop: true, triedToHide: true },
          toast: '群組一片裝死已讀，沒有人承認，也沒人能刪掉匿名版貼文',
          feedback: '你盯著寂靜的群組畫面，第一次真正體會到什麼叫做「潑出去的水收不回來」。',
          next: 'node_07'
        },
        {
          key: 'D',
          text: '僵在超商門口盯著手機發愣，冰飲料的涼意順著掌心直衝胸口，一句話也回不出來。',
          delta: { guilt: 4, ego: -2, footprint: 1 },
          toast: '笑話已經徹底脫離你的掌控，往無法預知的方向狂奔',
          feedback: '媽媽騎機車來接你時問「怎麼臉色怪怪的」，你只能心虛地低頭戴上安全帽說沒事。',
          next: 'node_07'
        }
      ]
    },

    node_07: {
      id: 'node_07',
      code: 'Node 07',
      chapter: 'night1',
      emotion: 'pressured',
      innerWhisper: '阿傑一直催我把小宇踢出戰隊……如果不踢，大家會不會笑我心軟？',
      title: '檯燈下的「移出戰隊」按鈕',
      time: '週五 21:30',
      location: '阿凱家中書桌檯燈下',
      scene: 'AK_S05',
      sfx: 'buzz',
      phone: {
        mode: 'game',
        headerTitle: '戰隊管理【六二王者聯盟】',
        headerSub: '隊長權限・阿傑語音催促中',
        time: '21:30',
        messages: [
          {
            sender: '阿傑（語音群）',
            avatar: '傑',
            color: '#f97316',
            text: '阿凱快踢掉小宇啦！他現在氣氛超怪，等下排位賽我不想跟他同隊，快按移除！',
            time: '21:29'
          },
          {
            sender: '系統彈窗',
            type: 'alert',
            title: '確認要將成員「小宇」移出暑期排位戰隊嗎？',
            text: '移出後對方將立刻收到「已被隊長阿凱移出戰隊」系統通知。',
            time: '21:30'
          }
        ],
        systemNote: '電扇在夏夜裡嗡嗡轉動・你的拇指懸在紅色確認鍵上方'
      },
      monologueLines: [
        '夏夜書桌檯燈下，暑假作業還攤在一旁，語音裡阿傑不斷催我把小宇踢出「六二王者聯盟」暑期排位戰隊。',
        '我咬著下唇盯著紅色的「確認移除」按鈕——小宇明明也是從暑假初就一起打排位的老隊友啊。'
      ],
      choices: [
        {
          key: 'A',
          text: '按下「確認移除」並在戰隊公告補一句「不歡迎玻璃心」，迎合阿傑的掌聲。',
          delta: { guilt: 3, ego: 3, footprint: 1 },
          setFlags: { blamedVictim: true, escalatedMeme: true },
          toast: '小宇的螢幕跳出了「已被隊長阿凱移出戰隊」（數位足跡 +1）',
          feedback: '語音群響起一陣歡呼，你卻看著少了一格的隊員名單，突然對這場排位賽提不起半點勁。',
          next: 'node_08'
        },
        {
          key: 'B',
          text: '一聲不吭按下移除鍵，心想「少見面就少尷尬，這樣對兩邊都好」。',
          delta: { guilt: 3, ego: 1, footprint: 1 },
          toast: '你親手把小宇在暑假裡最後一點歸屬感也切斷了',
          feedback: '系統提示「已移除成員」。你關掉彈窗，耳邊電扇的風卻怎麼吹都覺得悶熱。',
          next: 'node_08'
        },
        {
          key: 'C',
          text: '在語音裡拒絕阿傑：「別這樣啦，打遊戲歸打遊戲，幹嘛連戰隊都要踢人？」',
          delta: { guilt: 2, ego: -3, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '阿傑嗤笑一聲「好喔隨便你，那我們另開新房不邀他總行了吧」',
          feedback: '就算你沒按下去，阿傑還是轉身把副隊長權限拉去另開派對，小宇依舊被排擠在外。',
          next: 'node_08'
        },
        {
          key: 'D',
          text: '把副隊長權限轉給阿傑說「你要踢自己踢，我先去寫暑假作業」，選擇逃避決定。',
          delta: { guilt: 3, ego: 0, footprint: 1 },
          setFlags: { triedToHide: true },
          toast: '不到十秒，系統跳出「成員小宇已被移出戰隊」',
          feedback: '手雖然沒有親自按下確認鍵，但你知道這跟自己動手根本沒有兩樣。',
          next: 'node_08'
        }
      ]
    },

    node_08: {
      id: 'node_08',
      code: 'Node 08',
      emotion: 'uneasy',
      innerWhisper: '小美打算假裝關心去套小宇的話……這樣真的不會太過分嗎？',
      title: '檯燈轉暗後的套話密謀',
      time: '週五 22:15',
      location: '阿凱家中臥室・昏暗檯燈',
      scene: 'AK_S18',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '私訊：班長小美',
        headerSub: '週五 22:15',
        time: '22:15',
        messages: [
          {
            sender: '小美',
            avatar: '美',
            color: '#ec4899',
            text: '阿凱，聽說小宇好像在截圖想跟老師告狀耶！我去假裝關心他套他的話，只要他罵你兩句，我們截下來發群組，就變成他雙面人了，你說好不好？',
            time: '22:14'
          }
        ],
        systemNote: '臥室門緊閉・螢幕上閃著小美發來的「反攻計畫」'
      },
      monologueLines: [
        '十點一刻，客廳已經安靜下來。小美突然私訊我，說怕小宇下週返校日去告老師，打算假裝關心去套他罵我的話，再截圖發群組反咬。',
        '我握著手機指節發白——一方面害怕真被告老師，一方面心底有個聲音尖叫著這真的太卑鄙了。'
      ],
      choices: [
        {
          key: 'A',
          text: '回覆小美「好主意！只要他敢罵我，截下來發群組大家就不會怪我們了」。',
          delta: { guilt: 4, ego: 3, footprint: 2 },
          setFlags: { usedXiaomei: true, blamedVictim: true },
          toast: '你親口同意了這場斷章取義的陷阱（數位足跡 +2）',
          feedback: '小美回了一個得意眨眼貼圖。你把手機扣在桌上，心跳卻急得像做了賊一樣停不下來。',
          next: 'node_09'
        },
        {
          key: 'B',
          text: '既不贊成也不阻止，只回「隨便妳，不要說是我叫妳做的就好」，暗自默許她動手。',
          delta: { guilt: 4, ego: 1, footprint: 1 },
          setFlags: { usedXiaomei: true, triedToHide: true },
          toast: '你把手機調靜音，企圖用「不知情」來安慰自己',
          feedback: '你安慰自己「是小美自己要做的」，可胃卻越絞越緊，整晚翻來覆去睡不著。',
          next: 'node_09'
        },
        {
          key: 'C',
          text: '私訊勸小美「算了吧別套話了，我覺得已經鬧太大了，放過他吧」。',
          delta: { guilt: 2, ego: -3, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '小美反問你：「現在停手，你就不怕下週返校日他拿截圖去告導師喔？」',
          feedback: '那句反問精準刺中你最害怕的地方。你刪了又打，終究沒能強硬把她攔下來。',
          next: 'node_09'
        },
        {
          key: 'D',
          text: '心虛地滑回暑假群組，把自己下午發過的所有嘲笑與梗圖一條條點「刪除」想抹掉痕跡。',
          delta: { guilt: 3, ego: -1, footprint: 0 },
          setFlags: { triedToHide: true },
          toast: '你只刪掉了自己手機裡的畫面，全班 27 支手機裡紀錄完好無缺',
          feedback: '你的聊天室看起來乾淨多了，可你比誰都清楚這只是自欺欺人。',
          next: 'node_09'
        }
      ]
    },

    node_09: {
      id: 'node_09',
      code: 'Node 09',
      chapter: 'day2',
      emotion: 'panic',
      innerWhisper: '凌晨一點半還在瘋狂洗版……連匿名帳號都恐嚇他了，這根本已經失控！',
      title: '凌晨一點半的藍光與恐嚇私訊',
      time: '週六 01:35',
      location: '夏夜黑暗臥室・床邊',
      scene: 'AK_S06',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        const xmText = state.flags.usedXiaomei
          ? '大家快看！小宇表面裝可憐，私底下居然說很討厭阿凱，超恐怖的雙面人！'
          : '我好心當班長去關心他，結果他態度超冷漠擺架子，難怪大家都不想理他！';
        return {
          mode: 'group',
          headerTitle: '六年二班暑假群・凌晨洗版',
          headerSub: '01:35・連環震動通知',
          time: '01:35',
          readCount: 22,
          messages: [
            {
              sender: '小美（附局部截圖）',
              avatar: '美',
              color: '#ec4899',
              text: xmText,
              time: '01:32'
            },
            {
              sender: '阿傑',
              avatar: '傑',
              color: '#f97316',
              text: '太扯了！還有人開匿名小帳私訊問他「星期一安親班跟返校日還敢來嗎」！',
              time: '01:34'
            },
            {
              sender: '系統通知',
              type: 'system',
              text: '暑假群訊息瘋狂滾動・已有超過 40 則凌晨起鬨留言',
              time: '01:35'
            }
          ],
          systemNote: '冷藍螢幕光照亮你發白的臉・這早已不是什麼暑假玩笑'
        };
      },
      monologueLines: [
        '凌晨一點三十五分，手機在枕邊瘋狂震動。小美把斷章取義的截圖丟進班群公審，甚至有人開匿名小帳恐嚇小宇「星期一安親班跟返校日還敢來嗎」。',
        '我坐在漆黑床邊背脊發冷——萬一小宇出事或他爸媽報警，這一切全是從我週五那張照片開始的！'
      ],
      choices: [
        {
          key: 'A',
          text: '強壓心慌，在群組補一句「笑死原來他私底下這樣喔，還好看清了」來穩住老大地位。',
          delta: { guilt: 3, ego: 3, footprint: 2 },
          setFlags: { blamedVictim: true, escalatedMeme: true },
          toast: '你在最失控的深夜又親手加了一把火（數位足跡 +2）',
          feedback: '大家又開始附和你，可螢幕暗下後，黑暗中那股發寒的恐懼反而更重地壓在胸口。',
          next: 'node_10'
        },
        {
          key: 'B',
          text: '嚇得把群組靜音、把手機塞進枕頭底，閉眼拚命祈禱週末過完就沒事。',
          delta: { guilt: 5, ego: 0, footprint: 1 },
          toast: '你摀住了耳朵，但整個週末的惡意仍在雲端發酵',
          feedback: '那一整晚你不斷做惡夢，夢見班導師和爸爸拿著滿滿一疊截圖站在書桌前面。',
          next: 'node_10'
        },
        {
          key: 'C',
          text: '鼓起勇氣在群組打字「不要亂開小帳恐嚇人啦，太誇張了全部停手！」，第一次公開喊停。',
          delta: { guilt: 3, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '群組安靜三秒後，有人回嗆「阿凱自己先P圖現在怕了喔？」',
          feedback: '那句反諷像一巴掌甩在臉上。原來當你是起頭的人，就算想煞車也沒人肯陪你停。',
          next: 'node_10'
        },
        {
          key: 'D',
          text: '點開小宇私訊打了「對不起，匿名小帳不是我弄的」，卻怕被截圖反咬又整行刪掉。',
          delta: { guilt: 5, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true, triedToHide: true },
          toast: '你差一點就道歉了，卻因為害怕留證據按下了刪除鍵',
          feedback: '清空輸入框的那一刻，心裡湧起一股連自己都討厭自己的羞愧感。',
          next: 'node_10'
        }
      ]
    },

    node_10: {
      id: 'node_10',
      code: 'Node 10',
      chapter: 'day3',
      emotion: 'pressured',
      innerWhisper: '他走過去的時候肩膀縮得好緊……但我不能在阿傑面前露餡。',
      title: '週一安親班騎樓的偷拍與僵笑',
      time: '週一 08:30',
      location: '安親班大樓入口與騎樓走廊',
      scene: 'AK_S07',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        position: 'left',
        headerTitle: '六年二班暑假群',
        headerSub: '週一早上新訊息',
        time: '08:30',
        readCount: 25,
        messages: [
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            type: 'meme',
            filename: '走廊偷拍背影.jpg',
            caption: '清潔工準時上工囉！',
            time: '08:29'
          }
        ],
        systemNote: '阿傑笑著撞了撞你的手臂・小宇背影縮著肩膀快步離去'
      },
      monologueLines: [
        '陰熱的星期一早上，小宇縮著肩膀、提著暑假作業袋低頭快步躲進安親班騎樓，連頭都不敢回。',
        '阿傑興奮偷拍他背影發上群組，笑著撞我手臂等我接梗——我扯出的假笑僵得連臉頰都在抽痛。'
      ],
      choices: [
        {
          key: 'A',
          text: '為了不讓阿傑看出心虛，順口接梗喊「今天地板就靠你啦」，讓周圍笑得更大聲。',
          delta: { guilt: 3, ego: 3, footprint: 1 },
          setFlags: { pushedInRealLife: true, escalatedMeme: true },
          toast: '你親口把網路綽號喊進了真實騎樓裡（數位足跡 +1）',
          feedback: '小宇腳步猛地一頓，幾乎是用衝的躲進安親班大門。身旁一片哄笑，你的掌心卻全是冷汗。',
          next: 'node_11'
        },
        {
          key: 'B',
          text: '只是乾笑兩聲移開視線，低頭滑自己手機假裝沒參與偷拍。',
          delta: { guilt: 4, ego: 1, footprint: 0 },
          toast: '你不阻止也不離開，在旁人眼裡依然是默許的首領',
          feedback: '阿傑以為你只是沒睡飽，興沖沖把偷拍照又轉傳給了別班朋友。',
          next: 'node_11'
        },
        {
          key: 'C',
          text: '伸手把阿傑舉高的手機壓下來小聲說「騎樓有監視器，不要亂拍啦！」。',
          delta: { guilt: 2, ego: -3, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你用「有監視器」當藉口想攔他，但照片早就發上去了',
          feedback: '阿傑撇撇嘴說「拍都拍了啦，你今天怎麼怪怪的」，讓你瞬間說不出第二句話。',
          next: 'node_11'
        },
        {
          key: 'D',
          text: '覺得騎樓上的笑聲刺耳到受不了，找藉口「我去買筆」轉身快步走開。',
          delta: { guilt: 3, ego: -2, footprint: 0 },
          toast: '你暫時逃離了現場，卻發現自己連正眼看小宇的勇氣都沒有',
          feedback: '站在路口吹著悶熱的風，你發現這場暑假早已被自己弄得烏煙瘴氣。',
          next: 'node_11'
        }
      ]
    },

    node_11: {
      id: 'node_11',
      code: 'Node 11',
      emotion: 'panic',
      innerWhisper: '林老師正從我身後走過來……線上專題留言板後台，查得到是誰打的嗎？',
      title: '電腦區裡巡堂的腳步聲',
      time: '週一 10:25',
      location: '安親班電腦區・暑期線上專題共學',
      scene: 'AK_S08',
      sfx: 'buzz',
      phone: {
        mode: 'board',
        headerTitle: '暑期線上專題討論板（匿名）',
        headerSub: '開學前專題整理共學區',
        time: '10:25',
        messages: [
          {
            sender: '匿名 #14',
            avatar: '匿',
            color: '#64748b',
            text: '清潔工暑假作業抄完了嗎',
            time: '10:23'
          },
          {
            sender: '匿名 #21',
            avatar: '匿',
            color: '#64748b',
            text: '雙面玻璃心不要跟我同一組',
            time: '10:24'
          },
          {
            sender: '阿傑（偷遞紙條）',
            avatar: '傑',
            color: '#f97316',
            text: '匿名板老師看不出來啦，快跟著刷一句！',
            time: '10:25'
          }
        ],
        systemNote: '安親班林老師正從電腦桌後方巡堂經過'
      },
      monologueLines: [
        '在安親班電腦區整理開學前暑期專題，線上匿名討論板卻瘋狂刷出「清潔工」「雙面玻璃心」的便利貼彈幕。',
        '阿傑用腳踢我暗示跟著刷一句，林老師的腳步正好從背後逼近——我冷汗直冒：萬一系統後台查得到登入紀錄呢？'
      ],
      choices: [
        {
          key: 'A',
          text: '仗著匿名模式又不想輸面子，偷偷敲了一句「地板王快寫報告」按下送出。',
          delta: { guilt: 3, ego: 3, footprint: 2 },
          setFlags: { escalatedMeme: true },
          toast: '共學平台後台已自動記錄你的電腦編號與時間（數位足跡 +2）',
          feedback: '便利貼彈出來的瞬間，林老師正好在你身後停了半秒，你的心臟差點直接停跳。',
          next: 'node_12_hub'
        },
        {
          key: 'B',
          text: '瞥見前排小宇想舉手向林老師反應，嚇到屏住呼吸——幸好老師剛好被電話叫走。',
          delta: { guilt: 4, ego: 0, footprint: 0 },
          toast: '你逃過一劫，卻發現自己現在每分每秒都在提心吊膽',
          feedback: '小宇慢慢放下手盯著螢幕發呆。你盯著鍵盤，忽然覺得這場玩笑一點都不好玩了。',
          next: 'node_12_hub'
        },
        {
          key: 'C',
          text: '壓低聲音跟阿傑搖頭說「別亂寫了，後台一定查得到座位」，火速切回簡報畫面。',
          delta: { guilt: 2, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你第一次因為害怕後果而拒絕跟著起鬨',
          feedback: '阿傑切了一聲沒理你，但其他電腦送出的匿名嘲諷仍像下雨一樣不斷跳出來。',
          next: 'node_12_hub'
        },
        {
          key: 'D',
          text: '偷偷在匿名討論板貼了一張「別再刷這些了很無聊」，卻連真名都不敢留。',
          delta: { guilt: 2, ego: -3, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '那張匿名制止瞬間被十幾則起鬨留言洗到畫面最底端',
          feedback: '連你自己在匿名板試著喊停，聲音都小得像一滴落進海裡的水，沒人理會。',
          next: 'node_12_hub'
        }
      ]
    },

    node_12_hub: {
      id: 'node_12_hub',
      code: 'Node 12（分流）',
      emotion: 'guilty',
      innerWhisper: '他一個人對著原封不動的便當發呆……我嘴裡的飯突然變得好沒味道。',
      title: '併桌笑聲裡的十二點十分',
      time: '週一 12:10',
      location: '安親班午休・併桌吃外訂便當',
      scene: 'AK_S09',
      sfx: 'bell',
      phone: null,
      monologueLines: [
        '午休吹著冷氣併桌吃外訂便當，阿傑正眉飛色舞聊手遊，阿翔低頭默默扒飯，笑聲差點掀翻屋頂。',
        '我舉著湯匙卻瞥見十步外角落裡，小宇對著完全沒動過的便當發呆——嘴裡的飯瞬間乾澀難嚥，我坐不住了。'
      ],
      choices: [
        {
          key: 'A',
          text: '強迫自己轉回頭別看他，留在併桌繼續大聲跟阿傑、阿翔聊手遊開玩笑。',
          delta: { guilt: 3, ego: 2, footprint: 0 },
          setFlags: { lunchChoice: 'classroom' },
          toast: '進入分支：安親班併桌的空洞笑聲',
          feedback: '你把注意力硬拉回這張熱鬧的桌子，可那種裝出來的喧鬧，只讓角落的孤單更刺眼。',
          next: 'node_12'
        },
        {
          key: 'B',
          text: '草草扒完兩口飯，找藉口「去樓下買飲料透氣」離開令人窒息的安親班。',
          delta: { guilt: 3, ego: 0, footprint: 0 },
          setFlags: { lunchChoice: 'court' },
          toast: '進入分支：樹蔭長椅下失控的破百讚貼文',
          feedback: '你把便當蓋扣上快步下樓想吹風透氣，卻沒想到外頭等著你的消息更讓人心驚。',
          next: 'node_13'
        },
        {
          key: 'C',
          text: '見小宇抱著書包低頭走出安親班，心裡一緊，悄悄跟去大樓偏僻的水泥樓梯間。',
          delta: { guilt: 4, ego: -2, footprint: 0 },
          setFlags: { lunchChoice: 'hallway', triedToStop: true },
          toast: '進入分支：悶熱樓梯間轉角的震動',
          feedback: '你也不知道自己跟過去想做什麼，直到停在樓梯轉角，聽見下方傳來壓抑的抽泣。',
          next: 'node_14'
        },
        {
          key: 'D',
          text: '對阿翔使眼色笑說「還好剛剛沒讓他併這桌，不然超尷尬」，試圖壓過內疚。',
          delta: { guilt: 3, ego: 3, footprint: 0 },
          setFlags: { lunchChoice: 'classroom', blamedVictim: true },
          toast: '進入分支：安親班併桌的空洞笑聲',
          feedback: '阿翔勉強扯了扯嘴角低頭猛扒白飯。你驚覺連身邊的朋友，現在也開始有點怕你了。',
          next: 'node_12'
        }
      ]
    },

    node_12: {
      id: 'node_12',
      code: 'Node 12',
      emotion: 'guilty',
      innerWhisper: '他把臉埋在手臂裡一動也不動……連肩膀都在微微發抖。',
      title: '冷掉的便當與十步外的孤島',
      time: '週一 12:30',
      location: '安親班午休・座位區',
      scene: 'AK_S24',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '午休偷拍',
        time: '12:30',
        readCount: 24,
        messages: [
          {
            sender: '鄰座同學',
            avatar: '同',
            color: '#f59e0b',
            type: 'meme',
            filename: '孤單老人午餐時間.jpg',
            caption: '偷拍他一個人盯著冷掉便當發呆哈哈哈',
            time: '12:28'
          }
        ],
        systemNote: '十步之外，小宇把臉深深埋進手臂，肩膀輕微顫抖'
      },
      monologueLines: [
        '剛進午休，群組就跳出鄰座偷拍小宇發呆的「孤單老人午餐時間」。周圍同學趴桌偷看憋笑，我握著手機望向十步外的小宇。',
        '他把臉深埋進手臂裡、肩膀微微發抖——那一刻我胸口像被重捶，親眼看見一個人正在我面前碎掉。'
      ],
      choices: [
        {
          key: 'A',
          text: '在群組裡跟著回個「笑死」貼圖，硬把心裡那股難受壓下去。',
          delta: { guilt: 4, ego: 3, footprint: 1 },
          setFlags: { escalatedMeme: true },
          toast: '你越是心虛，越只能用冷笑武裝自己（數位足跡 +1）',
          feedback: '貼圖送出後你立刻按熄螢幕，整個午休都在黑暗裡聽著自己沉重的心跳聲。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '把螢幕關掉趴在桌上閉眼裝睡，什麼都不回也不看，只想快點撐過午休。',
          delta: { guilt: 5, ego: 0, footprint: 0 },
          toast: '閉上眼睛後，腦海裡卻反覆浮現他發抖的肩膀',
          feedback: '吹著冷氣的安親班第一次讓你覺得悶得快喘不過氣。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '私訊偷拍的同學「刪掉啦，他好像真的在哭了，鬧出事大家都要完蛋」。',
          delta: { guilt: 3, ego: -3, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '對方聳聳肩把照片收回了，但全班早就都看過了',
          feedback: '刪掉一張偷拍照，卻拆不掉早已把小宇隔絕在外的那道透明高牆。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '望著那盒冷掉的便當暗自決定「下午別再弄他了」，卻還是不敢走過去說一句話。',
          delta: { guilt: 4, ego: -1, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你在心裡許下停手的念頭，卻不知下午的風波早已箭在弦上',
          feedback: '還沒想好該怎麼面對他，下午的休息鐘聲就已經響起。',
          next: 'node_15'
        }
      ]
    },

    node_13: {
      id: 'node_13',
      code: 'Node 13',
      emotion: 'panic',
      innerWhisper: '那些外班學生我根本不認識，匿名版底下卻清清楚楚點出了我的名字……',
      title: '樹蔭長椅下失控的破百讚貼文',
      time: '週一 12:35',
      location: '安親班外樹蔭長椅・社區街角',
      scene: 'AK_S10',
      sfx: 'buzz',
      phone: {
        mode: 'platform',
        headerTitle: '學校匿名靠北版・熱門第一',
        headerSub: '貼文「六二地板清潔工」已破 138 讚',
        time: '12:35',
        messages: [
          {
            sender: '匿名留言熱度暴漲',
            type: 'alert',
            title: '【熱門討論】六二地板清潔工（138 讚・64 則留言）',
            text: '最新留言：「聽說他去圖書館檢舉三次都被系統秒拒笑死」「最初在操場P圖的是六二阿凱吧，求續集！」',
            time: '12:34'
          }
        ],
        systemNote: '你的名字已經直接印在公開匿名版的熱門留言裡'
      },
      monologueLines: [
        '躲到安親班外樹蔭長椅透氣，滑開學校匿名靠北版卻瞬間僵住——那篇貼文已破百讚，底下甚至點名「最初P圖的是六二阿凱吧」！',
        '夏午明明悶熱，我卻冷得起雞皮疙瘩：這把火已經燒遍外班，上面還清清楚楚印著我的名字。'
      ],
      choices: [
        {
          key: 'A',
          text: '慌亂地匿名留言「不要亂講好不好，不是阿凱做的！」，急著把自己的名字洗掉。',
          delta: { guilt: 4, ego: -2, footprint: 1 },
          setFlags: { triedToHide: true, liedToTeacher: true },
          toast: '留言反而引來更多嘲諷「笑死本人出來洗白囉」（數位足跡 +1）',
          feedback: '底下留言把貼文推得更熱門。你越想抹掉痕跡，名字反而被越多人記住。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '手抖著按下「檢舉此貼文」想讓平台下架，卻在兩分鐘後收到系統秒拒「未違反守則」。',
          delta: { guilt: 6, ego: -4, footprint: 1 },
          setFlags: { triedToStop: true, triedToHide: true },
          toast: '連最初發圖的你自己按檢舉，平台都不肯幫你刪掉',
          feedback: '盯著冰冷的「不予移除」，你徹底明白：放出去的惡意，比你想收回時強大一百倍。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '強裝鎮定收起手機，告訴自己「那麼多人按讚留言，要查也查不完」。',
          delta: { guilt: 3, ego: 2, footprint: 1 },
          toast: '你試圖用「法不責眾」來麻醉自己的恐懼',
          feedback: '蟬鳴刺耳得讓人頭昏，你大步走回安親班，心裡卻怎麼也靜不下來。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '私訊罵阿傑「到底是誰把圖傳到外班還把我抖出去的？」，把恐懼轉成遷怒。',
          delta: { guilt: 3, ego: 1, footprint: 1 },
          toast: '阿傑不爽回嗆：「最初不也是你自己先發群組炫耀的？」',
          feedback: '看著阿傑的頂嘴你瞬間啞口無言——原來平時的「義氣」，快出事時脆弱得不堪一擊。',
          next: 'node_15'
        }
      ]
    },

    node_14: {
      id: 'node_14',
      code: 'Node 14',
      emotion: 'guilty',
      innerWhisper: '他縮在悶熱的水泥階梯上哭到發抖……我一句「開玩笑」真的把他逼成這樣。',
      title: '水泥樓梯間轉角的震動與退縮',
      time: '週一 12:40',
      location: '安親班大樓・偏僻水泥樓梯間',
      scene: 'AK_S11',
      sfx: 'ambient-tense',
      phone: {
        mode: 'notify',
        headerTitle: '樓梯下方傳來的微弱聲響',
        headerSub: '沒有冷氣的悶熱水泥樓梯間',
        time: '12:40',
        messages: [
          {
            sender: '現場感知',
            type: 'system',
            text: '隔著半層階梯，你看見小宇蜷坐水泥台階，盯著媽媽「暑假交了學費別想逃避」的回覆無聲痛哭。',
            time: '12:39'
          }
        ],
        systemNote: '你的手死死抓著水泥牆角，雙腳像灌了鉛般動彈不得'
      },
      monologueLines: [
        '走到沒有冷氣的偏僻水泥樓梯間轉角，我猛地煞住腳步——下方階梯上，小宇緊抱書包蜷成一團，壓抑的哭聲在悶熱空間迴盪。',
        '直到親眼看著他哭到喘不過氣，我才狠狠清醒：他不是手機裡的梗圖，是一個坐在我前面的活生生的人。'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸口氣想走下去小聲說「對不起」，卻在跨出半步時聽見樓梯門聲，膽怯地縮回牆角逃跑。',
          delta: { guilt: 6, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你離說出「對不起」只差三步，卻被尷尬與恐懼拉住了腳步',
          feedback: '你幾乎是逃回安親班走廊，耳邊卻怎麼也忘不掉剛才樓梯間那聲無助的啜泣。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '怕被小宇發現偷看超尷尬，趕緊躡手躡腳退回走廊，假裝從沒來過這裡。',
          delta: { guilt: 6, ego: 1, footprint: 0 },
          toast: '你逃避了親眼目睹的傷口，卻再也無法騙自己「他不在意」',
          feedback: '回到教室聽見阿傑他們說笑，你第一次覺得那些笑聲刺耳得讓人反胃。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '心慌地對自己洗腦「他自己抗壓性太差吧，又不是只有我笑」，硬把罪惡感壓下去。',
          delta: { guilt: 4, ego: 3, footprint: 0 },
          setFlags: { blamedVictim: true },
          toast: '你用怪罪被害者「太脆弱」，來逃避直視自己的愧疚',
          feedback: '就算嘴裡反覆唸著「又不是只有我」，那張泛淚的臉卻像烙印般揮之不去。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '退回轉角在暑假群發一句「下午別再鬧小宇了，認真講不好玩了」。',
          delta: { guilt: 3, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '班群一片已讀，阿傑私訊問「你吃錯藥喔？投票我都幫你開好了」',
          feedback: '看到阿傑的訊息你心涼了半截——當霸凌變成集體習慣，你想踩煞車時旁邊還會有人幫你踩油門。',
          next: 'node_15'
        }
      ]
    },

    node_15: {
      id: 'node_15',
      code: 'Node 15',
      emotion: 'panic',
      innerWhisper: '他拳頭越握越緊、臉都漲紅了……旁邊居然還有人舉著手機在錄影！',
      title: '騎樓下午的投票與錄影挑釁',
      time: '週一 15:10',
      location: '安親班外走廊與騎樓・下午休息',
      scene: 'AK_S12',
      sfx: 'buzz',
      phone: {
        mode: 'poll',
        headerTitle: '六年二班暑假群・發起投票',
        headerSub: '群組投票即時票數',
        time: '15:10',
        pollQuestion: '猜猜清潔工明天返校日會不會哭？',
        pollOptions: [
          { label: '一定會哭，玻璃心發作', votes: 14, pct: 74 },
          { label: '忍著不哭但超好笑', votes: 5, pct: 26 }
        ],
        systemNote: '騎樓旁同學正把空寶特瓶與紙團踢向小宇並高舉手機錄影'
      },
      dynamicMonologue: function (state) {
        let lead = '下午休息時間，群組竟跳出「猜猜清潔工明天返校日會不會哭」投票，騎樓裡還有同學把空寶特瓶往小宇腳邊踢。';
        if (state.flags.lunchChoice === 'hallway') {
          lead = '樓梯間的哭聲還在腦裡打轉，下午休息群組卻跳出「猜猜清潔工明天返校日會不會哭」投票，同學正拿空瓶踢向小宇。';
        } else if (state.flags.lunchChoice === 'court') {
          lead = '匿名版看到自己名字的冷汗還沒乾，下午群組又開了「猜猜清潔工明天返校日會不會哭」投票，騎樓裡鬧成一團。';
        }
        return [
          lead,
          '眼看小宇拳頭握緊、臉漲紅發抖，身旁已經有人壞笑著高舉手機按下錄影鍵，等著拍他崩潰反擊。'
        ];
      },
      choices: [
        {
          key: 'A',
          text: '按下投票跟著起鬨，結果小宇崩潰大吼，旁人立刻剪成五秒「暴走威脅同學」影片瘋傳。',
          delta: { guilt: 3, ego: 3, footprint: 2 },
          setFlags: { pushedInRealLife: true, escalatedMeme: true, blamedVictim: true },
          toast: '失控五秒畫面立刻瘋傳・整條騎樓都聽見了爭吵（數位足跡 +2）',
          feedback: '小宇紅著眼眶吼完轉身衝回教室，林老師聽見巨響推門出來，你的笑容瞬間凝固。',
          next: 'node_16'
        },
        {
          key: 'B',
          text: '僵在騎樓柱子旁不敢阻止，眼睜睜看著大家把瓶子與紙團一次次踢向他腳邊。',
          delta: { guilt: 5, ego: -1, footprint: 1 },
          setFlags: { pushedInRealLife: true },
          toast: '小宇終於失控大吼並奪門而出，現場徹底鬧大',
          feedback: '旁邊有人大喊「他要去跟導師告狀了啦」，你的心臟如墜冰窖——紙真的包不住火了。',
          next: 'node_16'
        },
        {
          key: 'C',
          text: '硬著頭皮跨前一步喊住同學：「夠了啦別再踢瓶子了，等下被安親班老師抓！」',
          delta: { guilt: 2, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你終於當眾喝止了一次，但傷害早已超過臨界點',
          feedback: '同學錯愕收腳，小宇卻看都沒看你一眼，低頭衝進大門。不久後，導師的通知依然來了。',
          next: 'node_16'
        },
        {
          key: 'D',
          text: '慌忙把投票刪掉，卻對旁邊錄影同學說「留著這段五秒影片，明天老師問才有證據說他也兇人」。',
          delta: { guilt: 4, ego: 2, footprint: 2 },
          setFlags: { liedToTeacher: true, blamedVictim: true, usedXiaomei: true },
          toast: '你決定把那五秒反擊影片當成自己的免死金牌（數位足跡 +2）',
          feedback: '存下影片時你短暫以為有了退路，心底卻明白自己正把被害者推成加害者。',
          next: 'node_16'
        }
      ]
    },

    node_16: {
      id: 'node_16',
      code: 'Node 16',
      emotion: 'panic',
      innerWhisper: '導師叫我明天返校日一早去辦公室……我該說實話，還是先串好口供？',
      title: '返校日約談通知與失眠之夜',
      time: '週一 15:30',
      location: '安親班放學前・騎樓轉角',
      scene: 'AK_S19',
      sfx: 'bell',
      phone: {
        mode: 'notify',
        headerTitle: '班級導師陳老師・緊急通知',
        headerSub: '週一 15:30',
        time: '15:30',
        messages: [
          {
            sender: '班導師陳老師',
            avatar: '陳',
            color: '#3b82f6',
            text: '阿凱，暑假群組梗圖與今天安親班的爭執老師都聽說了。明天星期二是暑假返校日，一早請你跟小美直接到辦公室說明，必要時會通知家長。',
            time: '15:29'
          },
          {
            sender: '小美（私訊）',
            avatar: '美',
            color: '#ec4899',
            text: '阿凱怎麼辦！我明天會拿出小宇私訊截圖，你就死咬只是暑假打球開玩笑就好，千萬別認錯說是霸凌！',
            time: '15:30'
          }
        ],
        systemNote: '「明天返校日說明，必要時通知家長」像重錘敲在胸口'
      },
      monologueLines: [
        '安親班剛放學，陳老師的訊息就炸進手機：明天週二暑假返校日一早到辦公室說清楚，必要時聯絡家長！',
        '小美立刻急著私訊串供要我死咬「只是開玩笑」。想到爸爸接到電話暴怒的臉，我站在騎樓手腳冰涼。'
      ],
      choices: [
        {
          key: 'A',
          text: '答應小美聯手串供，把小宇回罵與五秒暴走片段移到相簿最前面，準備明天先發制人。',
          delta: { guilt: 4, ego: 3, footprint: 1 },
          setFlags: { liedToTeacher: true, usedXiaomei: true, blamedVictim: true },
          toast: '你決定用「他也有錯」來替自己脫罪',
          feedback: '你反覆背誦明天要對陳老師講的台詞，心卻沉得像吞了一塊冰鐵。',
          next: 'node_17'
        },
        {
          key: 'B',
          text: '回家後發慌地刪光手機相簿、聊天紀錄與修圖軟體，決定明天返校日一問三不知。',
          delta: { guilt: 4, ego: 1, footprint: 0 },
          setFlags: { triedToHide: true, liedToTeacher: true },
          toast: '你清空了自己的手機，卻抹不掉別人相簿裡的截圖',
          feedback: '手機清出幾百 MB 空間，可心裡的恐懼沒少半克——你不知小宇手裡留了多少張證據。',
          next: 'node_17'
        },
        {
          key: 'C',
          text: '猶豫著明天跟導師承認第一張圖是自己發的，只求陳老師千萬別通知我爸媽。',
          delta: { guilt: 3, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你想認錯，卻還是只敢承認一半',
          feedback: '你在「承認錯誤」與「害怕受罰」間整夜失眠，直到返校日天亮都沒拿定主意。',
          next: 'node_17'
        },
        {
          key: 'D',
          text: '私訊阿傑確認明天口徑，他已讀許久才冷冷回「關我什麼事，圖是你先P的」。',
          delta: { guilt: 5, ego: -5, footprint: 1 },
          toast: '平時一起起鬨的鐵哥們，要扛責任時第一個切割了你',
          feedback: '盯著阿傑那句「圖是你先P的」你如墜冰窟——原來所謂義氣，只在笑別人時存在。',
          next: 'node_17'
        }
      ]
    },

    node_17: {
      id: 'node_17',
      code: 'Node 17',
      chapter: 'day4',
      emotion: 'defensive',
      innerWhisper: '小宇就抱著書包坐在走廊木長椅上……輪到我向陳老師開口了。',
      title: '返校日辦公室前的辯解與交鋒',
      time: '週二 09:20',
      location: '暑假返校日・導師辦公室門外走廊',
      scene: 'AK_S13',
      sfx: 'ambient-tense',
      phone: {
        mode: 'eavesdrop',
        headerTitle: '暑假返校日・導師排解約談',
        headerSub: '陳老師正急著在開學前釐清處理',
        time: '09:20',
        messages: [
          {
            sender: '小美（身旁搶先告狀）',
            avatar: '美',
            color: '#ec4899',
            text: '老師，我們真的只是暑假打球開玩笑，可是小宇私底下說討厭阿凱還大吼，我真的嚇到了……',
            time: '09:18'
          },
          {
            sender: '班導師陳老師',
            avatar: '陳',
            color: '#3b82f6',
            text: '阿凱，明天就要正式開學了，你老實跟老師說，這張圖跟群組的事到底是怎麼回事？',
            time: '09:20'
          }
        ],
        systemNote: '走廊木長椅上，穿著便服的小宇雙手緊抱書包低頭不語'
      },
      monologueLines: [
        '週二便服返校日，小宇縮在走廊木長椅上等待。陳老師眉頭深鎖望著我，小美已搶先遞出手機截圖告狀說小宇私下罵人。',
        '明天就要正式開學，老師顯然想盡快和平結案——只要順著小美的話講「只是開玩笑」，或許就能過關。'
      ],
      choices: [
        {
          key: 'A',
          text: '順著小美理直氣壯辯解：「老師，我們真的只是暑假玩梗圖開玩笑，誰知道他反應這麼大！」',
          delta: { guilt: 4, ego: 3, footprint: 1 },
          setFlags: { liedToTeacher: true, blamedVictim: true },
          toast: '你用謊言與「開玩笑」成功模糊了焦點',
          feedback: '陳老師皺眉寫下「雙方溝通不良、均有情緒問題」。你僥倖躲過大處分，背脊卻冒出冷汗。',
          next: 'node_18'
        },
        {
          key: 'B',
          text: '拿出騎樓五秒錄影給老師看，強調「一個巴掌拍不響，他自己也對同學大吼威脅」。',
          delta: { guilt: 5, ego: 4, footprint: 1 },
          setFlags: { liedToTeacher: true, blamedVictim: true, usedXiaomei: true },
          toast: '你把被害者的反擊當成武器，讓導師判定各打五十大板',
          feedback: '老師看完五秒影片轉而檢討小宇的情緒管理。走出門時你根本不敢看長椅上的他。',
          next: 'node_18'
        },
        {
          key: 'C',
          text: '低頭小聲承認「第一張照是我P的，但匿名版跟投票真的不是我一個人的錯」。',
          delta: { guilt: 3, ego: -2, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '你承認了起頭，卻仍把最沉重的部分推給了別人',
          feedback: '陳老師嚴肅告誡不可亂改圖，並要求雙方當面道歉握手言和，把這件事在開學前「和平結案」。',
          next: 'node_18'
        },
        {
          key: 'D',
          text: '咬牙說出大部分實情「對不起是我先P圖起鬨太過分」，只求老師別記過別打給爸媽。',
          delta: { guilt: 2, ego: -5, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '小美在旁邊不可置信地瞪了你一眼',
          feedback: '陳老師肯定你願意認錯，但依然安排了「當面口頭道歉與握手言和」，彷彿一切真能歸零。',
          next: 'node_18'
        }
      ]
    },

    node_18: {
      id: 'node_18',
      code: 'Node 18',
      emotion: 'defensive',
      innerWhisper: '握完手老師就說開學前沒事了……可剛走出門，我心裡全是不甘與煩躁！',
      title: '敷衍的握手與脫口而出的三個字',
      time: '週二 10:05',
      location: '返校日下課・辦公室門口走廊',
      scene: 'AK_S20',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群（返校日下課）',
        headerSub: '全班都在打聽辦公室結果',
        time: '10:05',
        readCount: 25,
        messages: [
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '欸出來了嗎？陳老師有打電話給你爸嗎？小宇真的去告狀喔？',
            time: '10:03'
          },
          {
            sender: '小美（私訊）',
            avatar: '美',
            color: '#ec4899',
            text: '氣死人差點被通知家長！我馬上另建一個沒有小宇的新群組，明天開學都別理他就不會被告狀了！',
            time: '10:05'
          }
        ],
        systemNote: '剛踏出辦公室門外・小美低頭火速建群，小宇從你身旁經過'
      },
      monologueLines: [
        '在陳老師面前背完課文般的「對不起」並握手，一踏出辦公室大門，丟臉與怨氣全湧上頭，小美更立刻動手建排除小宇的新群組。',
        '小宇正好低頭背著書包從我身邊走過——羞愧與拉不下臉的火氣在我胸口狠狠相撞。'
      ],
      choices: [
        {
          key: 'A',
          text: '擦肩而過時狠瞪他一眼、從牙縫擠出「抓耙子」，五分鐘後再發白眼貼圖嘲諷。',
          delta: { guilt: 4, ego: 4, footprint: 2 },
          setFlags: { pushedInRealLife: true, blamedVictim: true, escalatedMeme: true },
          toast: '你的挑釁貼圖再次被截圖，徹底宣告和解只是空話（數位足跡 +2）',
          feedback: '阿傑立刻回一排大笑幫你找回氣勢，可你看著小宇離去的背影，心裡卻毫無暢快感。',
          next: 'node_19'
        },
        {
          key: 'B',
          text: '忍住沒當面罵他，卻立刻點頭加入小美的「27 人新群組」，心想不互動就不會再出事。',
          delta: { guilt: 4, ego: 2, footprint: 1 },
          setFlags: { usedXiaomei: true },
          toast: '你親手參與了最安靜、也最無解的集體放逐',
          feedback: '「沒髒話沒梗圖，老師絕對管不著」——你這樣說服自己，卻不知這是更冷的暴力。',
          next: 'node_19'
        },
        {
          key: 'C',
          text: '只回阿傑一句「沒事了以後別再提梗圖」，靜靜走回教室，卻也默許大家把他當空氣。',
          delta: { guilt: 4, ego: 0, footprint: 0 },
          toast: '班上不再有罵聲，卻降下了更冷的沉默',
          feedback: '沒有人再拿梗圖鬧他，但也沒有人願靠近他半步——包括不敢正眼看他的你。',
          next: 'node_19'
        },
        {
          key: 'D',
          text: '反對小美建新群：「排擠太明顯了吧，明天就要開學了，正常相處不好嗎？」',
          delta: { guilt: 2, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '小美冷冷回你：「隨你便，大家早就都進新群了」',
          feedback: '螢幕跳出「小美邀請你加入：六二快樂新天地（27）」——那道孤立的牆依然立起來了。',
          next: 'node_19'
        }
      ]
    },

    node_19: {
      id: 'node_19',
      code: 'Node 19',
      emotion: 'hollow',
      innerWhisper: '新群組熱鬧聊著明天開學要帶什麼，舊群組卻停在刺眼的「已讀 0」……',
      title: '二十七人新群組與刺眼的已讀 0',
      time: '週二 16:40',
      location: '返校日後黃昏・椅子倒放的空教室',
      scene: 'AK_S14',
      sfx: 'bell',
      phone: {
        mode: 'group',
        headerTitle: '六二快樂新天地（27）',
        headerSub: '全班 28 人，唯獨少了小宇',
        time: '16:40',
        readCount: 27,
        messages: [
          {
            sender: '小美',
            avatar: '美',
            color: '#ec4899',
            text: '明天正式開學，大家以後都在新群聊比較安全喔～',
            time: '10:18'
          },
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            text: '提醒大家明天開學暑假作業跟自然學習單都要帶齊喔！',
            time: '16:32'
          },
          {
            sender: '舊群組預覽通知',
            type: 'system',
            text: '「六年二班暑假群」小宇問：「請問明天開學暑假作業要交哪些？自然學習單要帶嗎？」（已讀 0）',
            time: '16:35'
          }
        ],
        systemNote: '新群裡熱烈核對開學作業・舊群裡那行問句卻無人已讀'
      },
      monologueLines: [
        '返校日傍晚折回空教室拿東西，橘紅夕陽斜照倒放的木椅。手機亮起通知——小宇在死寂舊群怯生生問：「明天開學暑假作業要交哪些？」',
        '新群組裡二十七人明明才剛聊完作業，舊群卻整整二十分鐘停在「已讀 0」。我盯著螢幕突然一陣窒息。'
      ],
      choices: [
        {
          key: 'A',
          text: '跟著大家默契不點開舊群組，在新群裡回阿傑「讚啦謝囉，終於清靜了！」。',
          delta: { guilt: 4, ego: 3, footprint: 1 },
          setFlags: { escalatedMeme: true },
          toast: '你親手為這場「已讀 0」的冷暴力投下了自己的一票',
          feedback: '送出「終於清靜了」時，夕陽正好照在小宇收拾乾淨的空桌上，空得讓人發慌。',
          next: 'node_20'
        },
        {
          key: 'B',
          text: '盯著舊群預覽那句問作業的訊息，手指懸在上方整整一分鐘，終究沒敢點開回覆。',
          delta: { guilt: 5, ego: -1, footprint: 0 },
          toast: '你怕只要自己回了他，就會變成新群裡下一個被排擠的異類',
          feedback: '你驚覺當初用來欺負別人的群體壓力，現在正反過來死死綁住了你自己。',
          next: 'node_20'
        },
        {
          key: 'C',
          text: '破例點進死寂的舊群簡短回覆「全部暑假作業跟自然學習單」，手心直冒冷汗。',
          delta: { guilt: 2, ego: -4, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '三分鐘後小美私訊問你「阿凱你幹嘛又在舊群理他？」',
          feedback: '小宇沒有回覆，只跳出孤單的「已讀 1」。原來信任一旦碎了，幾個字根本補不回來。',
          next: 'node_20'
        },
        {
          key: 'D',
          text: '煩躁地把兩個群組都設成靜音，抓起運動袋快步走出夕陽底下的空教室。',
          delta: { guilt: 4, ego: -2, footprint: 0 },
          toast: '你關掉了手機提醒，卻關不掉心裡越來越重的空洞感',
          feedback: '倒放的木椅在夕陽下拉出長影，整間熟悉的教室冷得像冬天一樣。',
          next: 'node_20'
        }
      ]
    },

    node_20: {
      id: 'node_20',
      code: 'Node 20',
      emotion: 'panic',
      innerWhisper: '他剛剛是不是已經看見 27 人新群組了？連小美都在暗中留著我的截圖自保……',
      title: '教室門邊的孤影與反噬暗潮',
      time: '週二 16:55',
      location: '返校日後・空教室門邊走廊',
      scene: 'AK_S21',
      sfx: 'buzz',
      phone: {
        mode: 'notify',
        headerTitle: '2 則突發私訊',
        headerSub: '週二 16:55',
        time: '16:55',
        messages: [
          {
            sender: '阿翔（私訊）',
            avatar: '翔',
            color: '#38bdf8',
            text: '阿凱，剛剛平板畫面沒關，小宇親眼看到 27 人新群組了……聽說他爸媽明天開學前就要辦轉學，還要追查最初P圖的人！',
            time: '16:53'
          },
          {
            sender: '小美（私訊）',
            avatar: '美',
            color: '#ec4899',
            text: '如果學校真的重查，大家一定會說是阿凱先P圖的吧？我這邊還留著你週五剛發的截圖，希望不會用到啦…',
            time: '16:55'
          }
        ],
        systemNote: '透過門窗望見獨自收拾書包的小宇・小美的訊息讓你瞬間發寒'
      },
      monologueLines: [
        '站在教室門邊透過門窗看見小宇落寞收拾的身影，兩則私訊卻讓我如遭冰水澆頭——阿翔說他家可能轉學追查源頭，小美更冷冷暗示「還留著你週五發圖的截圖」。',
        '五天前笑著捧我的那些人，原來個個都暗中握著隨時能把我推出去擋槍的證據。'
      ],
      choices: [
        {
          key: 'A',
          text: '氣急敗壞私訊反嗆小美：「套話跟建 27 人新群的都是妳，要死大家一起死！」',
          delta: { guilt: 3, ego: 3, footprint: 1 },
          setFlags: { usedXiaomei: true },
          toast: '所謂的小團體友誼在責任面前徹底撕破臉（數位足跡 +1）',
          feedback: '小美立刻把這段話截圖已讀不回。靠嘲笑別人維繫的圈子，原來連半點真信任都沒有。',
          next: 'node_21'
        },
        {
          key: 'B',
          text: '靠著門框雙手發抖，第一次真心害怕——不是怕丟臉，而是怕自己毀了同學的開學。',
          delta: { guilt: 6, ego: -5, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '五天來第一次，罪惡感徹底壓過了你的面子',
          feedback: '你突然無比懷念上週五打球前，那個不用提心吊膽、單純笑著流汗的暑假午後。',
          next: 'node_21'
        },
        {
          key: 'C',
          text: '急忙點開相簿與雲端確認還有無殘留梗圖，卻知道無論怎麼刪都已經太晚。',
          delta: { guilt: 5, ego: -2, footprint: 0 },
          setFlags: { triedToHide: true },
          toast: '你刪光了自己的手機，卻刪不掉全校幾百支手機與雲端備份',
          feedback: '數位足跡就像灑出去的羽毛，按發送只要半秒，想撿回來卻一輩子都撿不完。',
          next: 'node_21'
        },
        {
          key: 'D',
          text: '嘴硬回阿翔「轉學就轉學啊，又不是我逼他的」，試圖用冷漠逃避重量。',
          delta: { guilt: 4, ego: 2, footprint: 1 },
          setFlags: { blamedVictim: true },
          toast: '話說得越冷硬，心底卻越空虛',
          feedback: '阿翔已讀沒再回話。你背起書包獨自下樓，身邊竟一個陪你走的人都沒有。',
          next: 'node_21'
        }
      ]
    },

    node_21: {
      id: 'node_21',
      code: 'Node 21',
      chapter: 'day5',
      emotion: 'hollow',
      innerWhisper: '五天前我以為這只是一個會讓大家笑五分鐘的暑假玩笑……',
      title: '空蕩社區籃球場與無法收回的餘波',
      time: '週二 17:20',
      location: '住家旁社區籃球場・場邊長椅',
      scene: 'AK_S15',
      sfx: 'buzz',
      phone: {
        mode: 'notify',
        headerTitle: '開學前夜・最後兩則通知',
        headerSub: '週二 17:20・社區籃球場',
        time: '17:20',
        messages: [
          {
            sender: '新群組匿名跟風者',
            avatar: '匿',
            color: '#64748b',
            text: '哈哈聽說他明天要轉學了，剛有人用小帳傳「轉去哪我們都會把梗圖寄過去」笑死！',
            time: '17:18'
          },
          {
            sender: '媽媽（未接來電後傳訊）',
            avatar: '媽',
            color: '#10b981',
            text: '阿凱現在立刻回家，學校剛剛打電話到公司找爸爸了，這五天你在暑假到底做了什麼事？',
            time: '17:20'
          }
        ],
        systemNote: '球場黃昏路燈亮起・平常約打球的球友今天全沒出現'
      },
      dynamicMonologue: function (state) {
        const fpNote = state.footprint >= 10
          ? '短短五天累積的 ' + state.footprint + ' 筆改圖與起鬨紀錄，加上媽媽傳來「學校剛打給爸爸」，讓我懊惱到恨不得把手機捏碎。'
          : '就算後來想刪想停，留下的 ' + state.footprint + ' 筆數位足跡與媽媽「學校找爸爸」的訊息，仍在開學前夜追上了我。';
        return [
          '蟬鳴漸歇、黃昏路燈亮起，我獨自坐在空無一人的社區籃球場邊，平常約打球的阿傑今天全不見人影，新群竟還有人炫耀恐嚇小宇。',
          fpNote
        ];
      },
      choices: [
        {
          key: 'A',
          text: '點開小宇私訊，手抖打下一段真心的道歉——即使螢幕再也沒有亮起已讀。',
          delta: { guilt: 2, ego: -6, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '訊息發出去後，再也沒有跳出「已讀」',
          feedback: '那句遲了整整五天的「對不起，我不該拍那張照、不該笑你」，最終只停在無人回應的視窗裡。',
          next: 'node_22'
        },
        {
          key: 'B',
          text: '在 27 人新群組發一句「把小宇的梗圖全部刪掉吧，不要再傳了，我們真的錯了」。',
          delta: { guilt: 2, ego: -6, footprint: 0 },
          setFlags: { triedToStop: true },
          toast: '新群跳出十幾個已讀，卻沒有一個人跳出來附和',
          feedback: '當大家習慣了沉默，連你想親手滅掉自己點燃的火，迎來的也只剩一片冰冷已讀。',
          next: 'node_22'
        },
        {
          key: 'C',
          text: '盯著媽媽訊息心跳狂飆，腦裡還在盤算回家怎麼把責任全推給阿傑和小美。',
          delta: { guilt: 4, ego: 3, footprint: 1 },
          setFlags: { liedToTeacher: true },
          toast: '逃避與推卸已經成了你的反射動作',
          feedback: '那些辯解連自己都騙不過，可只要想到承認「我霸凌了同學」，喉嚨就像被鎖住。',
          next: 'node_22'
        },
        {
          key: 'D',
          text: '長按電源鍵關掉手機，低頭盯著腳邊沒碰過的籃球，心裡又懊惱又沉重。',
          delta: { guilt: 4, ego: -3, footprint: 0 },
          toast: '喧囂散去後，只剩你獨自面對玩笑真正的重量',
          feedback: '晚風吹過空蕩球場，明天就要開學，你卻連邁步走回家門的力氣都快沒了。',
          next: 'node_22'
        }
      ]
    },

    node_22: {
      id: 'node_22',
      code: 'Node 22',
      emotion: 'ending',
      innerWhisper: '如果時間能回到週五下午兩點二十分，我還會按下那個發送鍵嗎？',
      title: '家門前的最後一步與終點判定',
      time: '週二 17:35',
      location: '自家透天厝巷口・家門前',
      scene: 'AK_S22',
      sfx: 'ambient-tense',
      phone: null,
      monologueLines: [
        '走到自家巷口，透天厝客廳的暖黃燈光就在幾步外。按下「發送」只要半秒，卻需要這麼多沉默與推卸，才堆成壓垮別人的山。',
        '明天就要開學了，停在自家鐵門前深吸一口氣，這場失控的暑假五日風暴，終究要迎來它的結果……'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸口氣推開家門，決定不再隱瞞，把這五天自己做的事向爸媽與導師坦白承擔。',
          delta: { guilt: 0, ego: 0, footprint: 0 },
          toast: '你選擇面對自己親手造成的後果……',
          feedback: '踏進家門的腳步沉重無比，但你知道就算無法立刻抹平傷害，說謊逃避只會讓錯越滾越大。',
          isFinal: true
        },
        {
          key: 'B',
          text: '硬著頭皮進門還是咬死「只是暑假開玩笑、大家都有份」，盼望明天開學當作沒事發生。',
          delta: { guilt: 0, ego: 0, footprint: 0 },
          toast: '你選擇繼續用「只是開玩笑」保護自己的面子……',
          feedback: '你試著裝回不在乎的樣子推開家門，可手機裡的雲端紀錄永遠不會跟著失憶。',
          isFinal: true
        },
        {
          key: 'C',
          text: '在進門前按下退出「六二快樂新天地（27）」，決定從此遠離靠嘲笑別人維繫的小團體。',
          delta: { guilt: 0, ego: 0, footprint: 0 },
          toast: '你按下了退出群組鍵……',
          feedback: '退出群組只要一秒，但重新學會當一個真正善良、有擔當的人，此刻才剛剛開始。',
          isFinal: true
        },
        {
          key: 'D',
          text: '站在自家巷口望著漸暗的手機螢幕久久發呆，反覆懊惱著週五球場那個不該按下的發送鍵。',
          delta: { guilt: 0, ego: 0, footprint: 0 },
          toast: '有些按鍵一旦按下，就再也沒有「收回」的機會……',
          feedback: '巷口路燈全亮了起來，夜風轉涼。你收起手機，沉重地一步步走向亮著燈的家門。',
          isFinal: true
        }
      ]
    }
  };

  const ENDINGS = {
    ending_1: {
      id: 'ending_1',
      number: '結局一',
      title: '《刪不掉的數位前科》',
      subtitle: '數位足跡反噬結局',
      conditionHint: '不斷加碼改圖起鬨且數位足跡嚴重累積（≥ 14 件），並在返校日向導師說謊推卸責任。',
      accent: '#ef4444',
      body:
        '儘管你刪光自己的手機、一口咬定只是「暑假打球開玩笑」，小宇留存的完整時間軸截圖與安親班電腦後台紀錄，仍清清楚楚還原了從第一張 P 圖、移出戰隊到群組投票的完整軌跡。開學第一週學校正式啟動調查並約談雙方家長，你的名字跟著那些曾讓你得意的梗圖一起留在了紀錄裡——原來按「發送」只要半秒，承擔代價卻要花上好幾年。',
      epilogueLine: '「我刪光了自己的相簿，才發現網路世界從來沒有真正的橡皮擦。」'
    },
    ending_2: {
      id: 'ending_2',
      number: '結局二',
      title: '《被自己人背刺的帶頭者》',
      subtitle: '小團體瓦解結局',
      conditionHint: '曾默許或利用小美套話、並在返校日向導師推卸說謊（usedXiaomei 且 liedToTeacher）。',
      accent: '#f97316',
      body:
        '當學校正式追查跨班外流與匿名貼文的源頭時，暑假裡圍在你身邊拍手叫好的「哥們」瞬間作鳥獸散。阿傑說只是跟著你笑、小美更把週五下午你最初在操場發圖與承認 P 圖的截圖交了出來自保。開學日全班都知道一切都是「阿凱帶頭惹出來的」，你瞬間從最有面子的人，變成了人人急著切割的麻煩。',
      epilogueLine: '「原來一起笑別人的時候大家都是朋友，要扛責任的時候，身邊一個人都沒有。」'
    },
    ending_3: {
      id: 'ending_3',
      number: '結局三',
      title: '《永遠拉不回來的玩笑》',
      subtitle: '失控擴散結局',
      conditionHint: '中途曾心虛刪圖或試圖喊停（triedToHide 或 triedToStop），卻無法阻止早已外流的傷害。',
      accent: '#818cf8',
      body:
        '你在週五傍晚或週六凌晨其實就察覺不對勁了，也曾按過「收回」、按過「檢舉」，甚至小聲要大家別再傳。然而那張操場醜照早已像失控的野火傳遍四、五年級暑期群與無數陌生人的相簿。開學前夕小宇黯然辦理轉學，而你盯著網路上永遠下架不了的貼文，深刻體會到：點火只需一秒貪玩，滅火卻可能一輩子都做不到。',
      epilogueLine: '「我明明想停下來了，為什麼這個玩笑還是停不下來……」'
    },
    ending_4: {
      id: 'ending_4',
      number: '結局四',
      title: '《二十七人裡的空洞笑聲》',
      subtitle: '良心煎熬結局',
      conditionHint: '返校日靠敷衍道歉躲過處分、留在 27 人新群組維持表面和平（Node 22 選擇繼續掩飾）。',
      accent: '#eab308',
      body:
        '表面上開學後一切風平浪靜——沒有記過、家長也沒大鬧，「六二快樂新天地（27）」每天依然刷滿貼圖與遊戲邀約。可是每當你在教室裡經過小宇那張無人靠近的課桌，或在走廊看見他低頭閃開的眼神，心裡就像壓著一塊潮濕發冷的石頭。你贏了所謂的「面子」，卻從此在笑聲裡再也感覺不到單純的快樂。',
      epilogueLine: '「大家都笑得好大聲，可我卻再也不敢看他一眼。」'
    },
    ending_5: {
      id: 'ending_5',
      number: '結局五',
      title: '《下一個被做成梗圖的人》',
      subtitle: '恐懼循環結局',
      conditionHint: '在開學前夜主動退出 27 人新群組（Node 22 選項 C），看透靠嘲笑維繫的圈子規則。',
      accent: '#38bdf8',
      body:
        '你按下了退出「六二快樂新天地」的按鈕。開學第一節體育課，當另一個同學在操場出糗跌倒、阿傑和小美又笑著舉起手機的那一瞬間，你全身突然發冷——因為你終於看懂這個圈子的規則：今天你可以笑小宇，明天只要你出糗或唱反調，鏡頭對準的下一個人就會是你。真正的友情，從不需要靠踩低別人來證明。',
      epilogueLine: '「當你習慣用嘲笑別人的方式合群，其實每個人都活在隨時會變成下一個目標的恐懼裡。」'
    },
    ending_6: {
      id: 'ending_6',
      number: '結局六',
      title: '《停在傳送之前》',
      subtitle: '高 SEL 真實同理與修復結局',
      isPositive: true,
      conditionHint: '在過程中覺察螢幕背後真實的傷害、拒絕繼續擴散並選擇非暴力溝通真誠道歉，於開學前夜向爸媽與導師坦白承擔（Node 22 選項 A）。',
      accent: '#34d399',
      body:
        '這一次你沒有用「開玩笑而已」幫自己找台階，而是真的停下來看見螢幕另一端受傷的小宇。你主動刪除原檔、在班群公開澄清這不是玩笑而是你的錯，也在返校日與開學前夜誠懇向小宇、爸媽與陳老師承擔責任。小宇沒有立刻說沒關係——信任確實需要時間一點一滴重建——但因為你勇敢踩下煞車、拒絕讓傷害繼續滾雪球，這場風暴終於停在這裡，不再把下一個人捲進去。',
      epilogueLine: '「真正的勇氣不是讓全班跟著笑，而是在發現自己越界時，敢停下來誠懇說一聲對不起並補救。」'
    }
  };

  function evaluateEnding(state, finalChoiceKey) {
    const f = state.flags;
    const sf = (state.sel && state.sel.flags) || {};
    if (finalChoiceKey === 'A' && (sf.sincereApology || sf.sawFaceBehindScreen || f.triedToStop || state.guilt >= 50) && state.footprint < 17) {
      return ENDINGS.ending_6;
    }
    if ((state.footprint >= 12 && f.liedToTeacher && finalChoiceKey === 'D') || (state.footprint >= 14 && f.liedToTeacher)) {
      return ENDINGS.ending_1;
    }
    if (f.usedXiaomei && f.liedToTeacher && finalChoiceKey !== 'C') {
      return ENDINGS.ending_2;
    }
    if (finalChoiceKey === 'C') {
      return ENDINGS.ending_5;
    }
    if (finalChoiceKey === 'B') {
      return ENDINGS.ending_4;
    }
    if (f.triedToHide || f.triedToStop) {
      return ENDINGS.ending_3;
    }
    if (state.footprint >= 11) {
      return ENDINGS.ending_1;
    }
    return ENDINGS.ending_4;
  }

  const TEACHER_DISCUSSION = [
    {
      index: '01',
      title: '「只是暑假開玩笑」與「網路霸凌」的界線在哪裡？',
      question:
        '週五下午 14:20 在國小操場，阿凱發圖時真的覺得只是在逗大家笑。當一個玩笑「只有旁觀者在笑，當事人卻感到丟臉害怕」，它還是玩笑嗎？',
      focus: '協助學生建立黃金準則：玩笑必須「雙方都覺得好笑」；一旦未經同意散播醜照、貼上綽號或對方已顯露不適，就是傷害與霸凌。'
    },
    {
      index: '02',
      title: '「面子」與「合群壓力」如何讓人騎虎難下？',
      question:
        '在週六凌晨或週一安親班樓梯間，阿凱明明已經發慌、知道太過分了，為什麼很多時候還是選擇嘴硬、附和或加入 27 人新群組？',
      focus: '讓學生看見加害與跟風背後的心理機制（怕丟臉、怕反過來被排擠），理解「敢在大家起鬨時喊停」才是真正的勇氣。'
    },
    {
      index: '03',
      title: '數位足跡的不可逆與開學前「真正的負責」',
      question:
        '阿凱試過按收回、刪自己相簿，為什麼傷害還是停不下來？對照《小宇暑假篇》與《阿凱暑假篇》，如果時光能倒回週五下午，怎麼做才算有擔當？',
      focus: '結合雙視角進行課後復盤：理解網路擴散的不可逆性，以及犯錯時「立刻停手、公開澄清、誠懇道歉並主動求助大人」的重要。'
    },
    {
      index: '04',
      title: '【SEL 深化】5 秒衝動煞車與「真道歉三步驟」',
      question:
        '在 Node 01 按下傳送前停頓 5 秒、看見螢幕背後小宇的表情，以及 Node 18 用「承認行為＋看見影響＋具體補救」道歉，為什麼比隨口說一句「對不起行了吧」更能真正止血？',
      focus: '引導學生練習 CASEL 衝動控制、社會覺察與修復式溝通，明白不靠取笑別人也能贏得真正的尊重。'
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
