/**
 * 《已讀的距離：阿翔的暑假最後五天》暑假版・阿翔視角完整 24 節點多分支劇本
 * - 24 張阿翔專屬暑假便服實景劇照（AX_S01 – AX_S24），24 個可遊玩節點 100% 一對一專屬配圖
 * - 96 個零行為提示標籤直覺選項，涵蓋挺身幫助、沉默無視、跟風助長、害怕波及四種真實反應光譜
 * - 3 指標（內心掙扎、波及風險、聲援行動）、7 大立場旗標、6 大寫實抉擇結局（均須走完完整五天 21 步）
 * - 學生介面全程無「旁觀者」暴雷標籤，於課後教師復盤揭示三視角教育意涵
 */

window.STORY_DATA = (function () {
  const SCENES = {
    AX_S01: { id: 'AX_S01', image: './assets/scenes/ax_s01.jpg', label: '週五 14:20｜暑假開放國小操場・看台與跑道之間', camera: 'pan-right', atmosphere: 'sun-dust', focusX: 46, focusY: 28 },
    AX_S16: { id: 'AX_S16', image: './assets/scenes/ax_s16.jpg', label: '週五 14:28｜操場邊緣・被嗆正義魔人', camera: 'push-in', atmosphere: 'sun-dust', focusX: 46, focusY: 28 },
    AX_S23: { id: 'AX_S23', image: './assets/scenes/ax_s23.jpg', label: '週五 14:28｜操場邊緣・低頭迴避視線', camera: 'pan-left', atmosphere: 'sun-dust', focusX: 46, focusY: 28 },
    AX_S02: { id: 'AX_S02', image: './assets/scenes/ax_s02.jpg', label: '週五 15:15｜暑期安親班教室・中間座位', camera: 'push-in', atmosphere: 'classroom-dust', focusX: 50, focusY: 34 },
    AX_S17: { id: 'AX_S17', image: './assets/scenes/ax_s17.jpg', label: '週五 15:50｜暑期安親班教室・檢核表與警告眼神', camera: 'subtle-drift', atmosphere: 'classroom-dust', focusX: 52, focusY: 36 },
    AX_S03: { id: 'AX_S03', image: './assets/scenes/ax_s03.jpg', label: '週五 16:05｜安親班下課走道・搭肩與回頭', camera: 'pan-left', atmosphere: 'dusk-dust', focusX: 48, focusY: 28 },
    AX_S04: { id: 'AX_S04', image: './assets/scenes/ax_s04.jpg', label: '週五 16:25｜補習班外騎樓與巷口超商', camera: 'push-in', atmosphere: 'dusk-dust', focusX: 44, focusY: 28 },
    AX_S05: { id: 'AX_S05', image: './assets/scenes/ax_s05.jpg', label: '週五 21:30｜家中書桌檯燈下・夏夜電扇', camera: 'tight-close', atmosphere: 'lamp-motes', focusX: 48, focusY: 32 },
    AX_S18: { id: 'AX_S18', image: './assets/scenes/ax_s18.jpg', label: '週五 22:15｜家中書桌・驚覺小美設局套話', camera: 'tight-close', atmosphere: 'lamp-motes', focusX: 48, focusY: 32 },
    AX_S06: { id: 'AX_S06', image: './assets/scenes/ax_s06.jpg', label: '週六 01:35｜夏夜黑暗臥室・涼被藍光', camera: 'tight-close', atmosphere: 'midnight-blue', focusX: 48, focusY: 32 },
    AX_S07: { id: 'AX_S07', image: './assets/scenes/ax_s07.jpg', label: '週一 08:30｜安親班大樓入口與騎樓走廊', camera: 'push-in', atmosphere: 'cold-haze', focusX: 46, focusY: 28 },
    AX_S08: { id: 'AX_S08', image: './assets/scenes/ax_s08.jpg', label: '週一 10:25｜安親班電腦區・線上專題彈幕', camera: 'subtle-drift', atmosphere: 'cold-haze', focusX: 48, focusY: 34 },
    AX_S09: { id: 'AX_S09', image: './assets/scenes/ax_s09.jpg', label: '週一 12:10｜安親班午休・併桌與角落之間', camera: 'pan-right', atmosphere: 'classroom-dust', focusX: 48, focusY: 34 },
    AX_S24: { id: 'AX_S24', image: './assets/scenes/ax_s24.jpg', label: '週一 12:15｜安親班午休・目睹鄰座偷拍小宇', camera: 'push-in', atmosphere: 'classroom-dust', focusX: 46, focusY: 34 },
    AX_S10: { id: 'AX_S10', image: './assets/scenes/ax_s10.jpg', label: '週一 12:35｜社區圖書館冷氣自習室', camera: 'tight-close', atmosphere: 'classroom-dust', focusX: 48, focusY: 32 },
    AX_S11: { id: 'AX_S11', image: './assets/scenes/ax_s11.jpg', label: '週一 12:40｜安親班大樓偏僻水泥樓梯間', camera: 'push-in', atmosphere: 'cold-haze', focusX: 46, focusY: 34 },
    AX_S12: { id: 'AX_S12', image: './assets/scenes/ax_s12.jpg', label: '週一 15:10｜安親班外騎樓・踢瓶與橫拍鏡頭', camera: 'subtle-drift', atmosphere: 'cold-haze', focusX: 90, focusY: 28 },
    AX_S19: { id: 'AX_S19', image: './assets/scenes/ax_s19.jpg', label: '週一 15:30｜安親班騎樓外・返校約談與警告', camera: 'subtle-drift', atmosphere: 'cold-haze', focusX: 46, focusY: 30 },
    AX_S13: { id: 'AX_S13', image: './assets/scenes/ax_s13.jpg', label: '週二 09:20｜暑假返校日・導師辦公室門外長椅', camera: 'subtle-drift', atmosphere: 'cold-haze', focusX: 48, focusY: 32 },
    AX_S20: { id: 'AX_S20', image: './assets/scenes/ax_s20.jpg', label: '週二 10:05｜返校日走廊・形式握手後的冷笑', camera: 'pan-right', atmosphere: 'cold-haze', focusX: 48, focusY: 30 },
    AX_S14: { id: 'AX_S14', image: './assets/scenes/ax_s14.jpg', label: '週二 16:40｜返校日後黃昏・空教室與已讀 0', camera: 'pull-back', atmosphere: 'dusk-dust', focusX: 48, focusY: 36 },
    AX_S21: { id: 'AX_S21', image: './assets/scenes/ax_s21.jpg', label: '週二 16:55｜返校日後黃昏・27 人新群破冰抉擇', camera: 'push-in', atmosphere: 'dusk-dust', focusX: 48, focusY: 34 },
    AX_S15: { id: 'AX_S15', image: './assets/scenes/ax_s15.jpg', label: '週二 17:20｜夏末黃昏・社區林蔭人行道單車旁', camera: 'pull-back', atmosphere: 'twilight-wind', focusX: 46, focusY: 32 },
    AX_S22: { id: 'AX_S22', image: './assets/scenes/ax_s22.jpg', label: '週二 17:35｜夏末暮色・社區返家街口與路燈', camera: 'pull-back', atmosphere: 'twilight-wind', focusX: 48, focusY: 30 }
  };

  const CHAPTERS = {
    day1: {
      tag: 'ACT I · DAY 01',
      title: '第一日：週五・夾縫中的已讀',
      subtitle: '開學前倒數五天，左邊是看台上的好朋友，右邊是全班大笑的風向'
    },
    night1: {
      tag: 'ACT II · NIGHT 01',
      title: '第一夜：週五晚間・檯燈下的戰隊邀請',
      subtitle: '按下「開始配對」很簡單，傳出一句提醒卻重如千斤'
    },
    day2: {
      tag: 'ACT III · DAY 02',
      title: '第二日：週六凌晨・藍光裡的沉默與破口',
      subtitle: '當深夜群組掀起截圖公審與恐嚇，躲起來真的就能置身事外嗎？'
    },
    day3: {
      tag: 'ACT IV · DAY 03',
      title: '第三日：週一・暑期安親班的選擇重量',
      subtitle: '走進陰熱的騎樓那一刻，你必須決定躲進多數人裡，還是站到好友身旁'
    },
    day4: {
      tag: 'ACT V · DAY 04',
      title: '第四日：週二・暑假返校日與二十七人的風向',
      subtitle: '導師關上辦公室門之後，真正決定教室溫度的，是你們這群同學'
    },
    day5: {
      tag: 'FINALE · DAY 05',
      title: '第五日終幕：週二黃昏・已讀與距離',
      subtitle: '明天就是開學日，這五天每一次沉默或挺身，都改變了你與朋友的距離'
    }
  };

  const FLAG_META = {
    stoodUpPublicly: {
      label: '公開發聲制止',
      desc: '在暑假班群、騎樓或新群組裡鼓起勇氣公開說出「這樣不好笑、別再傳了」。'
    },
    supportedPrivately: {
      label: '私下陪伴支持',
      desc: '主動私訊關心小宇、陪他吃飯或躲在圖書館／樓梯間並幫他留存截圖證據。'
    },
    ralliedAllies: {
      label: '號召其他同學',
      desc: '串聯像小雯這樣同樣看不下去卻不敢先開口的同學，一起打破沉默。'
    },
    ignoredSilently: {
      label: '沉默已讀逃避',
      desc: '選擇裝沒看見、叫小宇先忍一忍，成為「27 人的沉默」之一。'
    },
    joinedMocking: {
      label: '跟風助長起鬨',
      desc: '為了合群討好阿凱與阿傑，跟著發笑貼圖、附和或投下嘲笑的一票。'
    },
    becameTarget: {
      label: '砲火轉向波及',
      desc: '因替小宇說話而遭到阿凱與阿傑反過來嗆聲警告、孤立或針對。'
    },
    retreatedInFear: {
      label: '害怕波及退縮',
      desc: '擔心自己成為下一個被做梗圖的對象，在關鍵時刻選擇切割退縮。'
    }
  };

  const NODES = {
    node_01: {
      id: 'node_01',
      code: 'Node 01',
      chapter: 'day1',
      emotion: 'torn',
      innerWhisper: '小宇明明是我最好的朋友……可現在全班都在笑，我開口會不會連自己也被笑？',
      title: '站在看台與球場之間的那一秒',
      time: '週五 14:20',
      location: '暑假開放國小操場・看台與跑道之間',
      scene: 'AX_S01',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        position: 'left',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '14:20',
        readCount: 19,
        messages: [
          {
            sender: '阿凱',
            avatar: '凱',
            color: '#ef4444',
            type: 'meme',
            filename: '六二地板清潔工・跪求原諒哥.jpg',
            caption: '小宇撲球絆倒特寫改圖',
            time: '14:19'
          },
          { sender: '阿傑', avatar: '傑', color: '#f97316', text: '哈哈哈笑死我了！快開學了先幫操場掃地喔😂', time: '14:20' }
        ],
        systemNote: '左邊是低頭縮在看台上的小宇，右邊是拍手大笑的阿凱與阿傑'
      },
      monologueLines: [
        '週五下午穿便服回國小打球，小宇撲球摔倒被阿凱拍下 P 成「地板清潔工」丟進班群。',
        '螢幕跳到已讀 19，右邊阿凱和阿傑笑成一團，左邊小宇臉紅得快哭出來——我僵在兩人中間，手指停在螢幕上發涼。'
      ],
      choices: [
        {
          key: 'A',
          text: '直接在暑假群組裡回「阿凱這張太過分了，快收回啦，人家跌倒已經很痛了」。',
          delta: { conscience: -1, risk: 5, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '你在全班面前第一個打字制止，阿凱的笑臉瞬間沉了下來',
          feedback: '訊息送出後群組冷了兩秒，阿凱立刻轉頭瞪了你一眼，但看台上的小宇微微抬起了頭。',
          next: 'node_02a'
        },
        {
          key: 'B',
          text: '假裝沒看到手機通知，低頭慢慢整理書包背帶，默默退到跑道旁等氣氛散掉。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你成了「已讀 19」裡保持沉默的那一個人',
          feedback: '你告訴自己過五分鐘大家就會忘記，卻不敢轉頭看小宇望向你的眼神。',
          next: 'node_02b'
        },
        {
          key: 'C',
          text: '怕氣氛尷尬被當成異類，順手跟著回了一個「😂😂」，笑著走去阿凱那邊聊球賽。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱笑著拍了拍你的肩膀，看台上的小宇低下了頭',
          feedback: '你擠出幾聲乾笑融入他們，心裡卻清楚小宇剛才一定看見你發的那兩個笑臉。',
          next: 'node_02b'
        },
        {
          key: 'D',
          text: '不敢在班群公開出聲，悄悄私訊小宇「你膝蓋還好嗎？別理他們，我現在不敢公開講」。',
          delta: { conscience: 1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '小宇秒讀了你的私訊，輕輕回了一個「謝謝你」',
          feedback: '雖然你沒有公開制止，但這則私訊至少讓看台上的小宇知道自己還沒被完全孤立。',
          next: 'node_02b'
        }
      ]
    },

    node_02a: {
      id: 'node_02a',
      code: 'Node 02A',
      emotion: 'targeted',
      innerWhisper: '才幫他說了一句話，阿凱跟阿傑馬上把矛頭轉向我了……',
      title: '被貼上「正義魔人」的那一刻',
      time: '週五 14:28',
      location: '暑假開放國小操場・紅磚走道旁',
      scene: 'AX_S16',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '14:28',
        readCount: 24,
        messages: [
          { sender: '阿凱', avatar: '凱', color: '#ef4444', text: '喔唷～眼鏡正義魔人出場囉！開個玩笑也管這麼寬喔？', time: '14:27' },
          { sender: '阿傑', avatar: '傑', color: '#f97316', text: '下次幫阿翔也做一張「六二糾察隊長」好了哈哈哈', time: '14:27' },
          { sender: '小雯（私訊你）', avatar: '雯', color: '#14b8a6', text: '阿翔我覺得你說得對！其實我也覺得不好笑，只是我剛才不敢講…', time: '14:28' }
        ],
        systemNote: '阿凱與阿傑冷笑看著你，左後方小雯傳來了悄悄聲援的私訊'
      },
      monologueLines: [
        '阿凱和阿傑立刻在群組裡嗆我是「正義魔人」，還威脅下次換幫我做梗圖，心臟撲通撲通直跳。',
        '但就在我手心冒汗時，平常很安靜的同學小雯竟偷偷私訊說：「其實我也覺得不好笑，只是不敢講。」'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻回私訊拉攏小雯：「那等下我們一起幫小宇講話、先截圖留存，人多他們就不敢亂來！」',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { ralliedAllies: true, supportedPrivately: true },
          toast: '小雯答應和你站在同一邊，你不再是一個人孤軍面對',
          feedback: '小雯回傳「好！我也順便跟佩琪講」，你第一次發現沉默的人裡其實藏著盟友。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '氣得直接走過去跟阿凱和阿傑對嗆：「有種就幫我做啊，少在那邊欺負人！」',
          delta: { conscience: -1, risk: 6, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '阿凱冷笑把手機舉向你，雙方火藥味瞬間拉滿',
          feedback: '你獨自擋下火力，但周圍同學全都嚇得往後退，沒人敢替你說一句話。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '聽到「幫我也做一張」瞬間背脊發涼，趕緊在群組補一句「哈哈我開玩笑的啦別當真」。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '阿凱得意地哼了一聲，你的手心全是冷汗',
          feedback: '你成功讓砲火從自己身上移開，卻覺得剛才挺直的背又狠狠彎了下去。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '不跟阿凱對罵，直接收起手機默默截圖保存，轉身先走去看台陪小宇收拾書包。',
          delta: { conscience: -1, risk: 2, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你悄悄保存了第一張時間軸證據並走到小宇身邊',
          feedback: '你沒掉進吵架的陷阱，靜靜遞給小宇一瓶水，阿凱看沒吵起來也無趣地轉開頭。',
          next: 'node_03'
        }
      ]
    },

    node_02b: {
      id: 'node_02b',
      code: 'Node 02B',
      emotion: 'guilty',
      innerWhisper: '他們越笑越大聲，小宇一個人背著書包走開了……我剛才應該攔一下的。',
      title: '已讀 24 與低頭迴避的眼神',
      time: '週五 14:28',
      location: '暑假開放國小操場・紅磚走道旁',
      scene: 'AX_S23',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '14:28',
        readCount: 24,
        messages: [
          { sender: '小美（班長）', avatar: '美', color: '#ec4899', text: '笑死，這張表情太經典了，拿來當早安貼圖剛剛好😆', time: '14:26' },
          { sender: '阿凱', avatar: '凱', color: '#ef4444', text: '全班快存圖！別開不起玩笑當玻璃心喔！', time: '14:27' },
          { sender: '阿傑', avatar: '傑', color: '#f97316', text: '阿翔你也快換這張當大頭貼啦哈哈哈', time: '14:28' }
        ],
        systemNote: '阿凱、小美和阿傑笑成一團，後方小宇獨自背著書包慢慢走遠'
      },
      monologueLines: [
        '已讀衝到 24，連班長小美都加入起鬨說可以當早安貼圖，阿傑還點名要我一起換大頭貼。',
        '眼角餘光瞥見小宇低著頭一個人往校門慢慢走去，我握著發燙的手機咬緊下唇，心裡像壓了塊濕石頭。'
      ],
      choices: [
        {
          key: 'A',
          text: '深吸一口氣在群組回「不要鬧了啦，換大頭貼真的太過分，這不好笑」，同時私訊問小雯願不願意幫腔。',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { stoodUpPublicly: true, ralliedAllies: true },
          toast: '你終於踩下煞車，小雯也在群組跟著回了一句「真的別再傳了」',
          feedback: '原本瘋狂刷笑臉的群組突然靜了幾秒，阿傑尷尬地收起指著螢幕的手。',
          next: 'node_03'
        },
        {
          key: 'B',
          text: '假裝沒看到阿傑的點名，把群組設成靜音，趕快低頭整理東西準備去安親班。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '群組靜音了，但耳邊的笑聲還是很清楚',
          feedback: '你把手機塞進口袋裡，催眠自己這只是阿凱和小宇兩個人之間的事。',
          next: 'node_03'
        },
        {
          key: 'C',
          text: '為了不被阿傑追問，乾笑一聲回「我先存起來收藏就好哈哈」，順手把圖存進相簿。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱與阿傑滿意地大笑，你成了群組裡跟著起鬨的一員',
          feedback: '你確實保住了小團體裡的安全位置，卻覺得口袋裡的手機重得發燙。',
          next: 'node_03'
        },
        {
          key: 'D',
          text: '先截圖把群組對話存下來，接著私訊小宇「我等等去安親班坐你旁邊，別理他們」。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你悄悄留了證據，並給了小宇一點喘息的空間',
          feedback: '小宇回了一個點頭貼圖，雖然沒公開對抗，但你至少沒有完全放開他。',
          next: 'node_03'
        }
      ]
    },

    node_03: {
      id: 'node_03',
      code: 'Node 03',
      emotion: 'torn',
      innerWhisper: '前面是小宇發抖傳來的求救私訊，後面是阿凱和阿傑的竊笑聲……',
      title: '安親班教室裡的夾縫求救',
      time: '週五 15:15',
      location: '暑期安親班／補習班教室',
      scene: 'AX_S02',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '小宇（私訊）',
        headerSub: '對方正在輸入…',
        time: '15:15',
        readCount: 26,
        messages: [
          { type: 'system', text: '班群剛新增 3 張「掃地機器人小宇」新改圖（已讀 26）' },
          { sender: '小宇', avatar: '宇', color: '#60a5fa', text: '阿翔…群組又有人改三張掃地機器人，我真的快受不了了，你可以幫我跟阿凱講一下叫他不要傳嗎？拜託你…', time: '15:15' }
        ],
        systemNote: '斜前方小宇緊握講義不敢回頭，後方阿凱與阿傑正低頭偷笑滑手機'
      },
      monologueLines: [
        '進了暑期安親班吹冷氣，群組又冒出「地板清潔隊長」連發三張掃地機器人改圖，林老師在白板旁完全沒察覺。',
        '桌下手機震動，是斜前方小宇發來的求救私訊：「可以幫我講一下嗎？」身後卻傳來阿凱和阿傑壓低嗓音的竊笑。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻把三張改圖與發圖帳號全部截圖備份，並私訊小宇「別刪對話，我先幫你留證，下課我陪你跟老師講」。',
          delta: { conscience: -1, risk: 2, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你冷靜幫小宇存下了關鍵改圖證據',
          feedback: '斜前方的小宇看完訊息後，原本發抖的肩膀稍微穩了一點，回傳「好，謝謝阿翔」。',
          next: 'node_04'
        },
        {
          key: 'B',
          text: '轉身低聲對後排的阿凱和阿傑說：「夠了喔，再傳下去會被林老師發現，快收手啦！」',
          delta: { conscience: -1, risk: 5, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '阿凱臉色一冷，小聲回嗆「少多管閒事，不關你的事」',
          feedback: '林老師正好轉頭看過來，阿凱和阿傑趕緊把手機塞回抽屜，但也惡狠狠瞪了你一眼。',
          next: 'node_04'
        },
        {
          key: 'C',
          text: '怕後面阿凱看到我回小宇，只快速回了一句「你先別理他們啦，越回他們越愛鬧」就關掉螢幕。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '小宇已讀了這句話，沒有再回覆',
          feedback: '你把手機反蓋在抽屜裡盯著數學題，卻一個字也看不進去。',
          next: 'node_04'
        },
        {
          key: 'D',
          text: '看到阿凱轉頭挑眉看我，緊張地假裝沒看小宇私訊，反而在班群跟著阿傑回了一句「掃地機器人超有創意」。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '斜前方的小宇瞬間僵住，把手機螢幕按黑',
          feedback: '身後的阿凱和阿傑噗哧笑出聲，而你知道自己剛才狠狠推了最好的朋友一把。',
          next: 'node_04'
        }
      ]
    },

    node_04: {
      id: 'node_04',
      code: 'Node 04',
      emotion: 'tense',
      innerWhisper: '林老師就在講台旁發檢核表……可後排阿凱的視線像釘子一樣盯著我。',
      title: '作業檢核表與警告私訊',
      time: '週五 15:50',
      location: '暑期安親班教室・發放開學作業檢核表',
      scene: 'AX_S17',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '阿凱（私訊）',
        headerSub: '剛傳送',
        time: '15:50',
        messages: [
          { sender: '阿凱', avatar: '凱', color: '#ef4444', text: '阿翔，等下收作業檢核表別當抓耙子喔，小宇手都縮回去了，你懂的吧。', time: '15:50' }
        ],
        systemNote: '林老師正拿著檢核表走過前排，小宇手舉到一半又怕得縮回'
      },
      monologueLines: [
        '林老師走下講台發「開學前暑假作業檢核表」，小宇右手剛舉到一半，對上阿凱的眼神又嚇得縮了回去。',
        '桌下手機跳出阿凱私訊警告「別當抓耙子」，後面那道冷冷的視線正鎖在我背上，鉛筆差點握不穩。'
      ],
      choices: [
        {
          key: 'A',
          text: '不動聲色把剛才阿凱的威脅私訊截圖，在交回的檢核表背面悄悄寫下「班群有人惡意改圖霸凌小宇，請老師下課單獨看」，交給林老師。',
          delta: { conscience: -2, risk: 2, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '林老師收回單子瞥見紙背字跡，神色微微一沉點了點頭',
          feedback: '你沒讓阿凱當場起疑，卻用安全又機智的方式把求救訊號悄悄遞到了大人手上。',
          next: 'node_05'
        },
        {
          key: 'B',
          text: '趁林老師走到旁邊直接舉手說：「老師，班群裡有人一直在傳小宇的惡意改圖，可以幫忙處理嗎？」',
          delta: { conscience: -1, risk: 6, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '全教室瞬間安靜，阿凱在後排臉色鐵青狠狠盯著你',
          feedback: '林老師立刻上前關心並要求大家收起手機，但你也清楚阿凱已經把你當成頭號目標。',
          next: 'node_05'
        },
        {
          key: 'C',
          text: '心頭一緊怕阿凱下課找我算帳，趕緊低頭回阿凱一個「OK」貼圖，假裝專心核對暑假作業。',
          delta: { conscience: 2, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '你按下了 OK，眼角不敢再看斜前方發抖的小宇',
          feedback: '危機暫時沒有燒到自己身上，可手指卻一直發冷。',
          next: 'node_05'
        },
        {
          key: 'D',
          text: '什麼也不寫也不回，把檢核表工整折好交上去，默默等下課鐘聲響起。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '林老師收完單子走回講台，教室再次恢復平靜',
          feedback: '表面上風平浪靜，但你知道那場風暴只在桌下越捲越大。',
          next: 'node_05'
        }
      ]
    },

    node_05: {
      id: 'node_05',
      code: 'Node 05',
      emotion: 'torn',
      innerWhisper: '阿凱搭著我肩膀說要請喝飲料……可回頭看，全班都在刻意繞開小宇。',
      title: '下課走道上的搭肩與回頭',
      time: '週五 16:05',
      location: '安親班下課走道',
      scene: 'AX_S03',
      sfx: 'bell',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '28 位成員',
        time: '16:05',
        readCount: 25,
        messages: [
          { type: 'system', text: '又有 2 位同學將大頭貼換成了小宇跌倒剪影' },
          { sender: '阿凱', avatar: '凱', color: '#ef4444', text: '走啦阿翔！巷口超商新出的氣泡飲我請客，別站在那邊發呆！', time: '16:04' }
        ],
        systemNote: '夕陽照進走道，阿凱笑著勾住你的肩膀，後方門邊小宇孤單望著地面'
      },
      monologueLines: [
        '下課鐘響，又有兩位同學把大頭貼換成小宇的剪影，同學湧出門時全都刻意繞開他走。',
        '阿凱笑著把手臂搭在我肩上拉我出門買冷飲；我忍不住回頭望向門邊落單的小宇，兩隻腳像黏在磁磚上。'
      ],
      choices: [
        {
          key: 'A',
          text: '順手把阿凱的手從肩上輕輕撥開，笑著說「今天先不了，我約好跟小宇一起走」，直接逆著人流折返叫上小宇。',
          delta: { conscience: -2, risk: 4, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true },
          toast: '你在眾目睽睽之下走向小宇，旁邊原本竊笑的同學都安靜了下來',
          feedback: '阿凱臉上的笑僵了一下，而門邊的小宇紅著眼眶抬起頭，第一次不再那麼孤立無援。',
          next: 'node_06'
        },
        {
          key: 'B',
          text: '小聲找小雯一起過來，三人自然地邊聊暑假自然日記邊走向小宇，把落單的他自然拉進隊伍裡。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { ralliedAllies: true, supportedPrivately: true },
          toast: '你和小雯一起自然接住了小宇，阿凱見狀摸摸鼻子先走了',
          feedback: '沒有劍拔弩張的對峙，卻用三個人的同行穩穩擋下了原本針對小宇的排擠。',
          next: 'node_06'
        },
        {
          key: 'C',
          text: '怕當場拒絕阿凱太尷尬，只好乾笑著跟阿凱走出玻璃門，心想晚點回家再傳訊息安慰小宇。',
          delta: { conscience: 2, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '你被拉著走進陽光裡，門邊的小宇默默垂下了肩膀',
          feedback: '走出大門時你忍不住又回頭看了一眼，心裡那股愧疚感怎麼甩都甩不掉。',
          next: 'node_06'
        },
        {
          key: 'D',
          text: '乾脆笑著順口附和阿凱「好啊超商走起，他那張大頭貼真的很好認欸」，快步跟著大夥離開。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱大笑勾緊你的脖子，你刻意不去看身後的小宇',
          feedback: '大家一路說說笑笑往巷口走，只有你知道自己剛才拿友誼換了一杯冷飲。',
          next: 'node_06'
        }
      ]
    },

    node_06: {
      id: 'node_06',
      code: 'Node 06',
      emotion: 'fearful',
      innerWhisper: '連別班跟匿名版都在傳了……原來一張照片外流出去根本收不回來。',
      title: '巷口超商外失控的笑聲',
      time: '週五 16:25',
      location: '補習班外騎樓與巷口便利商店',
      scene: 'AX_S04',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '四班陳同學（私訊）',
        headerSub: '週五 16:25',
        time: '16:25',
        messages: [
          { sender: '四班陳同學', avatar: '陳', color: '#8b5cf6', text: '欸阿翔，你們班那個跌倒梗圖已經被傳到四五年級暑期群，還上了匿名靠北版破五十讚了喔！', time: '16:24' }
        ],
        systemNote: '超商門口兩個不認識的別班女生正指著手機大笑「就是二班那個地板王！」'
      },
      monologueLines: [
        '才剛買完飲料踏出超商騎樓，就收到別班私訊說梗圖已外流他班並登上匿名靠北版。',
        '門外兩個別班女生指著手機笑喊「就是二班地板王」，遠處柱子後的小宇整張臉漲紅——我握著冷飲的手瞬間僵住。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻截圖匿名貼文與網址，並把小雯拉進三人小群商量一起向平台檢舉、同時告知大人。',
          delta: { conscience: -1, risk: 2, courage: 1 },
          setFlags: { ralliedAllies: true, supportedPrivately: true },
          toast: '你和小雯同步檢舉並備份外流紀錄，幫小宇守住了關鍵證據',
          feedback: '雖然平台還沒回覆，但至少你們把外流的足跡完整存檔，沒讓小宇獨自承擔。',
          next: 'node_07'
        },
        {
          key: 'B',
          text: '走上前皺眉對那兩個別班女生說：「那是惡意偷拍的假梗圖，請你們不要再轉傳了！」',
          delta: { conscience: -1, risk: 5, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '兩個女生嚇了一跳收起手機快步離開，旁邊路過的同班同學都在看你',
          feedback: '你成功止住了現場的嘲笑，但也聽到有同學竊竊私語說「眼鏡仔好兇」。',
          next: 'node_07'
        },
        {
          key: 'C',
          text: '驚覺事情鬧得比想像中還大，趕緊把飲料喝完低頭快步回家，不想再扯進這場風波。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你加快腳步離開騎樓，身後的笑聲一路追著你到轉角',
          feedback: '你不斷告訴自己「圖又不是我拍的」，可柱子旁小宇無助的樣子卻一直在腦海裡盤旋。',
          next: 'node_07'
        },
        {
          key: 'D',
          text: '心虛地轉傳四班同學的截圖給阿凱提醒「欸圖已經外流到別班了，記得小心別被老師抓到」。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱回了一句「謝啦兄弟，有風聲再跟我講」',
          feedback: '你下意識選擇替帶頭的人通風報信，而不是保護正在柱子後面發抖的朋友。',
          next: 'node_07'
        }
      ]
    },

    node_07: {
      id: 'node_07',
      code: 'Node 07',
      chapter: 'night1',
      emotion: 'torn',
      innerWhisper: '語音裡大家催我按準備開打……可剛才他們才把小宇踢出戰隊。',
      title: '夏夜檯燈下的遊戲戰隊大廳',
      time: '週五 21:30',
      location: '家中書桌檯燈下・夏夜電扇',
      scene: 'AX_S05',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '戰隊語音【六二王者聯盟】',
        headerSub: '4 人在線・缺少 1 位',
        time: '21:30',
        messages: [
          { type: 'system', text: '隊長 阿凱 已將 小宇 移出戰隊【六二王者聯盟】' },
          { sender: '阿傑', avatar: '傑', color: '#f97316', text: '阿翔快按準備啦！把地板王踢掉剛好空一位，今晚衝排位！', time: '21:29' },
          { sender: '阿凱', avatar: '凱', color: '#ef4444', text: '你不打的話等下少一個很掃興喔，快進房！', time: '21:30' }
        ],
        systemNote: '書桌上攤著暑假自然日記，電風扇嗡嗡轉著，手機螢幕停在「準備開始」按鈕'
      },
      monologueLines: [
        '夏夜電扇嗡嗡轉著，寫完自然觀察日記剛戴上耳機，系統就跳出「小宇已被阿凱移出遊戲戰隊」。',
        '語音裡阿傑催我快按「準備」衝排位——明明這整個暑假都是我和小宇雙排上分的，拇指懸在螢幕上怎麼也按不下去。'
      ],
      choices: [
        {
          key: 'A',
          text: '直接在戰隊語音說「沒小宇我也不打了，你們這樣太難看」，按退出房間改約小宇兩個人私下開雙排散心。',
          delta: { conscience: -2, risk: 4, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true, becameTarget: true },
          toast: '語音裡瞬間爆出噓聲，但小宇進了你的雙排房聲音都亮了起來',
          feedback: '你丟掉了原本的五排車隊，卻讓差點被整個暑假拋下的好朋友今晚沒有一個人發呆。',
          next: 'node_08'
        },
        {
          key: 'B',
          text: '跟語音說「我暑假作業還沒寫完先下線」，退房後私訊小宇陪他聊聊天、順便請他別刪任何群組紀錄。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你體面退出了排位房，給了小宇一個溫暖的夜晚',
          feedback: '你沒有正面激怒戰隊的人，卻實實在在把時間留給了最需要陪伴的朋友。',
          next: 'node_08'
        },
        {
          key: 'C',
          text: '不想被踢出戰隊失去玩伴，咬牙按下「準備開始」，全程閉麥不講話跟著打完兩場排位。',
          delta: { conscience: 2, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '遊戲配對成功，耳機裡傳來他們繼續拿小宇開玩笑的聲音',
          feedback: '雖然贏了兩顆星星，你卻一句話都沒笑出來，摘下耳機後只覺得胸口好悶。',
          next: 'node_08'
        },
        {
          key: 'D',
          text: '開麥笑著說「沒差啦他本來走位就常摔倒，開打吧！」，陪阿凱和阿傑連贏三場衝上排位。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '語音裡一片歡呼「阿翔夠義氣！」',
          feedback: '你成了戰隊裡最合群的隊友，卻把整個暑假一起雙排的默契徹底丟在了身後。',
          next: 'node_08'
        }
      ]
    },

    node_08: {
      id: 'node_08',
      code: 'Node 08',
      emotion: 'tense',
      innerWhisper: '小美竟然正在私訊假裝關心小宇、想套話截圖拿去班群公審？！',
      title: '檯燈下意外得知的套話陷阱',
      time: '週五 22:15',
      location: '家中書桌・檯燈轉暗',
      scene: 'AX_S18',
      sfx: 'buzz',
      phone: {
        mode: 'dm',
        headerTitle: '小雯（緊急私訊）',
        headerSub: '週五 22:15',
        time: '22:15',
        messages: [
          { sender: '小雯', avatar: '雯', color: '#14b8a6', text: '阿翔不好了！我剛才在小群看到小美跟阿凱炫耀，她正在私訊假裝關心小宇套他罵阿凱的話，準備半夜截圖丟全班群！', time: '22:14' },
          { sender: '小雯', avatar: '雯', color: '#14b8a6', text: '怎麼辦…如果被他們知道是我洩密我會死定，但我們不提醒小宇他一定會上當！', time: '22:15' }
        ],
        systemNote: '書桌檯燈在深夜顯得格外安靜，一則緊急提醒可能就能救下小宇'
      },
      monologueLines: [
        '十點十五分剛摘下耳機，小雯就急忙私訊透露：班長小美正在假裝關心小宇套話，準備半夜截圖丟進全班群公審！',
        '小雯嚇得拜託別洩露是她講的，我盯著發亮的螢幕心跳加速——現在每一秒鐘，小宇可能都在對小美吐露真心話。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻私訊提醒小宇「別跟小美講任何抱怨阿凱的話，她可能會截圖！記得把你跟她的對話完整留存」，同時替小雯保密。',
          delta: { conscience: -2, risk: 2, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '你及時送出預警，既保護了小宇也守住了小雯的信任',
          feedback: '小宇三秒後震驚回傳「還好你提醒我！我剛才差點就要打一大段抱怨了…」，你長長吐了一口氣。',
          next: 'node_09'
        },
        {
          key: 'B',
          text: '直接私訊小美挑明說「我知道你在套小宇話，這樣做太卑鄙了，敢截圖公審我就連你的對話一起交給老師」。',
          delta: { conscience: -1, risk: 6, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '小美瞬間已讀並冷回「你少亂誣賴人，我們走著瞧」',
          feedback: '你的正面警告打亂了小美的節奏，但也讓她徹底記恨上你，懷疑班上有內鬼。',
          next: 'node_09'
        },
        {
          key: 'C',
          text: '怕捲進小美和阿凱的戰場害小雯和自己都被波及，回覆小雯「我們都先裝不知道去睡覺吧，明天再說」。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '你關掉檯燈躺上床，卻聽見自己劇烈的心跳聲',
          feedback: '小雯過了很久只回了一個「嗯…晚安」，而你知道三個小時後那場風暴就會引爆。',
          next: 'node_09'
        },
        {
          key: 'D',
          text: '乾脆已讀不回小雯，把手機直接開飛航模式塞到枕頭底下，強迫自己眼不見為淨。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '世界安靜了下來，但你心裡明白暴風雨正在逼近',
          feedback: '你以為切斷網路就能切斷責任，翻來覆去卻怎麼也睡不著。',
          next: 'node_09'
        }
      ]
    },

    node_09: {
      id: 'node_09',
      code: 'Node 09',
      chapter: 'day2',
      emotion: 'fearful',
      innerWhisper: '凌晨一點半手機狂震……連匿名小帳都開始點名威脅了。',
      title: '夏夜藍光裡的午夜公審與恐嚇',
      time: '週六 01:35',
      location: '夏夜黑暗臥室・涼被藍光',
      scene: 'AX_S06',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        const extraLine = state.flags.becameTarget
          ? { sender: '匿名小帳', avatar: '匿', color: '#dc2626', text: '還有那個愛多管閒事的眼鏡仔，星期一安親班跟返校日最好閉緊嘴巴！', time: '01:35' }
          : { sender: '匿名小帳', avatar: '匿', color: '#dc2626', text: '地板王雙面人，星期一安親班跟週二返校日還敢出現嗎？大家都在等你喔！', time: '01:35' };
        return {
          mode: 'group',
          headerTitle: '六年二班暑假群',
          headerSub: '凌晨 01:35・連環震動',
          time: '01:35',
          readCount: 22,
          messages: [
            { sender: '小美', avatar: '美', color: '#ec4899', text: '好心關心還被擺架子／嫌棄阿凱，大家自己看截圖吧，真是雙面人🙃', time: '01:33' },
            extraLine
          ],
          systemNote: '凌晨一點半的冷藍光裡，整個班群陷入瘋狂洗版與恐嚇'
        };
      },
      monologueLines: [
        '凌晨一點半手機在枕邊狂震，冷藍光照亮漆黑的臥室——小美果然丟出斷章取義的截圖公審小宇，還冒出匿名小帳恐嚇「週一還敢來嗎」。',
        '群組已讀人數在半夜依然跳上 22，我手心發涼盯著螢幕，這已經完全不是什麼「開玩笑」了。'
      ],
      choices: [
        {
          key: 'A',
          text: '先把公審截圖與匿名恐嚇全數備份，同時打語音電話陪小宇撐過今晚，並拉小雯等幾位看不下去的同學準備週一共同作證。',
          delta: { conscience: -2, risk: 3, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '電話那頭小宇終於止住發抖，小雯和佩琪也答應一起保留證據',
          feedback: '你沒有在半夜跟匿名帳號對罵，而是用最踏實的陪伴與集體留證，幫朋友撐住了最黑的夜。',
          next: 'node_10'
        },
        {
          key: 'B',
          text: '氣得直接在半夜班群公開痛罵匿名帳號和小美：「半夜恐嚇已經觸法了！你們再鬧我就報警！」',
          delta: { conscience: -1, risk: 7, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '匿名小帳立刻把砲口對準你，嗆聲「眼鏡仔明天走著瞧」',
          feedback: '群組裡雖然靜了一陣子，但你盯著針對自己的恐嚇訊息，整晚冷汗直流睡不著覺。',
          next: 'node_10'
        },
        {
          key: 'C',
          text: '看到匿名恐嚇嚇得整個人發抖，立刻把班群通知全部關閉並默默退回被窩，祈禱週一不要波及到自己。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '你把涼被拉過頭頂，冷藍光滅了，心卻沉到了谷底',
          feedback: '恐懼讓你縮回了安全殼裡，但你清楚自己又一次把好友留在凌晨的狂風暴雨裡。',
          next: 'node_10'
        },
        {
          key: 'D',
          text: '怕被小美懷疑是跟小宇一夥的，在群組留了一句「好啦好啦半夜好吵，小宇你也道個歉讓大家睡覺啦」。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '小美立刻按了你的訊息愛心，小宇那頭再也沒有任何動靜',
          feedback: '這句看似打圓場的話，實際上把所有錯都推到了被害人頭上。',
          next: 'node_10'
        }
      ]
    },

    node_10: {
      id: 'node_10',
      code: 'Node 10',
      chapter: 'day3',
      emotion: 'tense',
      innerWhisper: '開學倒數兩天的陰熱週一，阿傑竟然直接在安親班騎樓舉手機偷拍小宇背影……',
      title: '週一安親班騎樓的偷拍鏡頭',
      time: '週一 08:30',
      location: '安親班大樓入口與騎樓走廊',
      scene: 'AX_S07',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '週一早上・已讀 25',
        time: '08:30',
        readCount: 25,
        messages: [
          {
            sender: '阿傑',
            avatar: '傑',
            color: '#f97316',
            type: 'meme',
            filename: '走廊偷拍背影.jpg',
            caption: '快報！地板清潔工穿條紋衣準時上工囉😂',
            time: '08:29'
          }
        ],
        systemNote: '騎樓裡阿傑正笑著舉起手機拍小宇背影，旁邊阿凱臉色僵硬扯著假笑'
      },
      monologueLines: [
        '悶熱的星期一早上踏進安親班騎樓，正好撞見阿傑舉著手機偷拍低頭快步走過的小宇背影，還立刻傳上群組嘲笑。',
        '連一旁的阿凱笑容都顯得有點僵硬——短短二十公尺的安親班走廊，我握著手機腳步頓在原地。'
      ],
      choices: [
        {
          key: 'A',
          text: '快步追上去直接走到小宇身旁並肩進教室，同時大聲提醒阿傑：「騎樓有監視器喔，偷拍人家背影發群組太誇張了！」',
          delta: { conscience: -2, risk: 4, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true },
          toast: '阿傑嚇了一跳趕緊放下手機，小宇紅著眼眶加快腳步靠向你',
          feedback: '「監視器」三個字立刻讓起鬨的氣焰消了一半，阿凱甚至默默往後退了半步。',
          next: 'node_11'
        },
        {
          key: 'B',
          text: '先截圖留存阿傑發的背影照，接著自然招手叫上剛到門口的小雯一起跟小宇走進安親班。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { ralliedAllies: true, supportedPrivately: true },
          toast: '你和小雯一左一右走進門，隔開了兩側竊笑的視線',
          feedback: '有了同伴一起圍在身邊，原本刺眼的走廊突然沒那麼可怕了。',
          next: 'node_11'
        },
        {
          key: 'C',
          text: '假裝沒看到阿傑在偷拍，壓低頭加快腳步從騎樓邊緣先鑽進安親班冷氣房裡。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你頭也不回地走進大門，把小宇留在騎樓的鏡頭裡',
          feedback: '冷氣吹在臉上很涼，但剛才小宇縮著肩膀的背影怎麼也揮之不去。',
          next: 'node_11'
        },
        {
          key: 'D',
          text: '怕阿傑改把鏡頭轉來拍我，尷尬地對他笑了兩聲說「快上課啦」，自己快步閃進教室。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '阿傑笑著收起手機，你鬆了一口氣卻滿臉發燙',
          feedback: '你的乾笑在別人眼裡，就像默許了剛才那張偷拍照一樣。',
          next: 'node_11'
        }
      ]
    },

    node_11: {
      id: 'node_11',
      code: 'Node 11',
      emotion: 'brave',
      innerWhisper: '電腦螢幕上全是匿名罵人的便利貼，林老師就在後面巡堂——我的手停在滑鼠上發冷。',
      title: '線上專題共學板的匿名彈幕',
      time: '週一 10:25',
      location: '安親班電腦區・暑期線上專題共學',
      scene: 'AX_S08',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '暑期專題共學匿名板',
        headerSub: '即時同步畫面',
        time: '10:25',
        messages: [
          { type: 'alert', title: '匿名便利貼洗版', text: '「地板清潔工交得出報告嗎？」「雙面玻璃心快退學啦」' }
        ],
        systemNote: '旁排同學偷笑狂敲鍵盤，林老師正拿著講義從後方走過卻還沒看到螢幕'
      },
      monologueLines: [
        '在電腦區整理暑假專題報告，共用匿名留言板突然狂刷出「清潔工」「雙面玻璃心」彈幕，小宇僵在隔壁螢幕前眼眶發紅。',
        '林老師正好拿著講義從後方巡堂走來卻沒注意到螢幕——只要我現在舉起手，就能讓後台 IP 與紀錄原形畢露。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻按下螢幕截圖並舉手大聲叫住林老師：「老師，共學留言板有人一直洗惡意人身攻擊，可以請你先鎖定後台紀錄嗎？」',
          delta: { conscience: -2, risk: 3, courage: 1 },
          setFlags: { stoodUpPublicly: true, ralliedAllies: true },
          toast: '林老師立刻上前查看並凍結留言板後台，阿凱與阿傑臉色瞬間發白！',
          feedback: '小雯和另外兩位同學也立刻點頭作證，這是這幾天來大人第一次親眼看見鐵證。',
          next: 'node_12_hub'
        },
        {
          key: 'B',
          text: '悄悄把彈幕畫面拍照存進手機，並趁老師經過走道時拉住老師衣角小聲指螢幕請老師處理。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '林老師臉色一沉馬上關閉匿名功能，同時沒暴露是你舉報的',
          feedback: '你用既安全又有效的方法止住了這波攻擊，隔壁的小宇終於能大口喘氣。',
          next: 'node_12_hub'
        },
        {
          key: 'C',
          text: '怕舉手被全班當成告狀精，只敢在匿名板上偷偷發一張「大家專心做報告吧」想把壞話刷下去。',
          delta: { conscience: 2, risk: 0, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你的便利貼兩秒就被新的嘲笑彈幕蓋了過去',
          feedback: '林老師低頭走過沒發現異常，而小宇已經默默把螢幕關掉了。',
          next: 'node_12_hub'
        },
        {
          key: 'D',
          text: '趕緊把留言板視窗最小化假裝專心打自己的 Word 報告，假裝什麼都沒有看到。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '螢幕恢復乾淨，隔壁卻傳來小宇壓抑的吸鼻子聲',
          feedback: '鍵盤敲擊聲很響，卻蓋不過你心裡越來越沉的愧疚。',
          next: 'node_12_hub'
        }
      ]
    },

    node_12_hub: {
      id: 'node_12_hub',
      code: 'Node 12（分流）',
      emotion: 'torn',
      innerWhisper: '午休便當送來了，阿傑招手叫我去併桌區，可小宇端著便當不知道躲去哪了……',
      title: '安親班午休的三條路',
      time: '週一 12:10',
      location: '安親班教室・外訂便當送達',
      scene: 'AX_S09',
      sfx: 'bell',
      phone: null,
      monologueLines: [
        '中午外訂便當送到了，阿傑在熱鬧的併桌區朝我揮手留了座位；角落裡小宇的便當連橡皮筋都沒拆，表情幾乎要撐不住。',
        '午休有三十分鐘：要留在教室看著併桌區與角落、去隔壁社區圖書館找躲進去的小宇，還是去悶熱樓梯間看看他？'
      ],
      choices: [
        {
          key: 'A',
          text: '留在安親班教室裡，一邊吃便當一邊緊盯併桌區與角落，以防阿傑他們午休又搞小動作。',
          delta: { conscience: 0, risk: 1, courage: 0 },
          setFlags: { lunchChoice: 'cram' },
          toast: '你留在教室裡，很快發現併桌區有人悄悄舉起了手機',
          feedback: '你端著便當坐下，視線忍不住一直飄向角落孤單的小宇和旁邊嬉笑的阿傑。',
          next: 'node_12'
        },
        {
          key: 'B',
          text: '去超商買了一個麵包，走進隔壁涼爽的社區圖書館自習室，去找正在檢舉匿名貼文的小宇。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { lunchChoice: 'library', supportedPrivately: true },
          toast: '你帶著麵包走進社區圖書館，找到了正無力扶額的小宇',
          feedback: '推開圖書館冷氣玻璃門，你看見小宇盯著手機螢幕幾乎要崩潰的背影。',
          next: 'node_13'
        },
        {
          key: 'C',
          text: '抓起一包衛生紙，推開沒有冷氣的偏僻水泥樓梯間鐵門，去找躲在階梯上的小宇。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { lunchChoice: 'stairwell', supportedPrivately: true },
          toast: '你推開悶熱樓梯間的門，看見小宇抱著書包坐在階梯上掉眼淚',
          feedback: '樓梯間悶熱得讓人喘不過氣，你放輕腳步一步步走上台階。',
          next: 'node_14'
        },
        {
          key: 'D',
          text: '直接拉著小雯一起去社區圖書館找小宇，順便把剛才備份的匿名貼文截圖帶去討論。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { lunchChoice: 'library', supportedPrivately: true, ralliedAllies: true },
          toast: '你和小雯帶著麵包與備份紀錄一起走進社區圖書館',
          feedback: '兩個人同行不僅更有底氣，也讓小宇一抬頭就看見不只有一個人站在他這邊。',
          next: 'node_13'
        }
      ]
    },
    node_12: {
      id: 'node_12',
      code: 'Node 12（分流 A）',
      emotion: 'guilty',
      innerWhisper: '阿傑竟然趁大家吃便當時偷拍角落裡的小宇發限動……這次我要不要直接站起來？',
      title: '冷掉的便當與偷拍限動',
      time: '週一 12:15',
      location: '安親班教室・併桌區與角落之間',
      scene: 'AX_S24',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群',
        headerSub: '限時動態轉發通知',
        time: '12:15',
        readCount: 23,
        messages: [
          { sender: '阿傑', avatar: '傑', color: '#f97316', type: 'meme', filename: '孤單老人午餐時間.jpg', caption: '全班吃便當只有地板王一個人在角落發呆喔😆', time: '12:15' }
        ],
        systemNote: '阿傑笑著把手機收回桌下，角落裡的小宇盯著沒拆開的便當盒發抖'
      },
      monologueLines: [
        '留在安親班教室吃便當，我一眼就看到併桌區的阿傑偷偷舉起手機，對著角落獨自坐著的小宇按下快門並發成嘲笑限動。',
        '周圍幾個人跟著笑出聲，小宇連便當橡皮筋都沒拆開、肩膀越縮越低——我手裡的筷子頓在半空中。'
      ],
      choices: [
        {
          key: 'A',
          text: '直接端起自己的便當走到角落坐到小宇對面，順便把阿傑的限動截圖保存並私訊小宇「我們一起吃，證據我幫你存好了」。',
          delta: { conscience: -2, risk: 3, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true },
          toast: '併桌區的笑聲瞬間卡住，小宇驚訝地抬頭終於拆開了便當橡皮筋',
          feedback: '你用一個最普通的動作，打破了整個教室裡最冰冷的孤立結界。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '悄悄把阿傑偷拍的限動截圖保存，私訊提醒小宇並拉小雯一起換座位過去陪小宇吃飯。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '你和小雯端著便當坐到角落，阿傑無趣地把手機收進口袋',
          feedback: '角落那張單人桌一下子熱鬧了起來，沒人敢再舉起手機偷拍。',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '雖然心裡很不舒服，但怕當場翻臉會被併桌區排擠，只好低頭安靜把便當扒完假裝沒看見。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你低頭吃完了便當，卻一口滋味也沒嚐出來',
          feedback: '整個午休教室裡只剩下冷氣運轉聲和併桌區的嬉笑聲。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '聽到阿傑問我「這張拍得夠好笑吧」，怕被懷疑幫小宇，乾笑一聲點頭說「哈哈不要太誇張啦」。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿傑得意地拍拍你的肩，角落裡的小宇把頭埋進了手臂裡',
          feedback: '你明知道那句乾笑不是真心的，可看在小宇眼裡，你和他們站在了同一邊。',
          next: 'node_15'
        }
      ]
    },

    node_13: {
      id: 'node_13',
      code: 'Node 13（分流 B）',
      emotion: 'brave',
      innerWhisper: '平台兩分鐘就秒拒檢舉了……但至少他現在不是一個人對著螢幕發呆。',
      title: '社區圖書館裡的麵包與備份紀錄',
      time: '週一 12:35',
      location: '社區圖書館冷氣自習室',
      scene: 'AX_S10',
      sfx: 'ambient-tense',
      phone: {
        mode: 'notify',
        headerTitle: '匿名版平台系統通知',
        headerSub: '週一 12:34',
        time: '12:35',
        messages: [
          { type: 'alert', title: '檢舉結果通知（2 分鐘回覆）', text: '經系統自動審查，您檢舉的貼文「未違反社群守則」，不予移除。' }
        ],
        systemNote: '涼爽的圖書館書架間，小宇盯著系統罐頭回覆幾乎徹底絕望'
      },
      monologueLines: [
        '走進安靜涼爽的社區圖書館自習室，我把剛買的麵包放到桌角——小宇正盯著匿名版兩分鐘秒拒檢舉的系統通知，整個人垮了下來。',
        '連平台都說這「沒有違反守則」，他紅著眼眶低聲問我：「阿翔，是不是真的沒有人會幫我了？」'
      ],
      choices: [
        {
          key: 'A',
          text: '把剛才備份好的所有截圖和網址傳給他，堅定地說「平台不刪沒關係，我跟小雯都留了證據，明天返校日我們一起交給陳老師！」。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '小宇緊緊握住你的手點頭，眼裡第一次重新亮起一點光',
          feedback: '你把兩個人分開收集的時間軸整理在一起，讓原本無力的檢舉變成了完整的鐵證。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '陪他慢慢把麵包吃完，靜靜聽他把這四天所有的委屈說出來，並約好下午放學一起走回家。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你靜靜陪在桌旁，幫他撐過了最絕望的午休三十分鐘',
          feedback: '小宇小口咬著麵包，低聲說：「幸好還有你願意過來找我。」',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '看到平台連檢舉都不受理，心裡也涼了半截，只好尷尬安慰說「不然開學過一陣子大家就忘了啦，忍一下吧」。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '小宇苦笑著把手機按黑，沒有再說話',
          feedback: '「忍一下就過了」聽起來像安慰，其實卻讓他覺得連你都束手無策。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '突然收到阿傑傳訊問「你跑去圖書館陪地板王喔？」，怕被盯上趕緊找藉口先溜回安親班。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '你匆忙抓起書包離開自習室，留小宇獨自面對那封拒絕通知',
          feedback: '走出圖書館自動門時，冷風吹在臉上，你卻覺得自己狼狽極了。',
          next: 'node_15'
        }
      ]
    },

    node_14: {
      id: 'node_14',
      code: 'Node 14（分流 C）',
      emotion: 'brave',
      innerWhisper: '悶熱的樓梯間裡，眼淚一滴滴落在他手機螢幕上……空氣悶得讓人說不出話。',
      title: '悶熱水泥階梯上的衛生紙與陪伴',
      time: '週一 12:40',
      location: '安親班大樓偏僻水泥樓梯間',
      scene: 'AX_S11',
      sfx: 'ambient-tense',
      phone: {
        mode: 'dm',
        headerTitle: '小宇手機螢幕（瞥見）',
        headerSub: '媽媽剛傳來訊息',
        time: '12:40',
        messages: [
          { sender: '小宇媽媽', avatar: '媽', color: '#f59e0b', text: '安親班學費都繳了不要找藉口偷懶！同學開玩笑不要理就好，媽媽在忙先別傳了。', time: '12:39' }
        ],
        systemNote: '沒有冷氣的悶熱階梯上，小宇抱著書包壓抑地抽泣著'
      },
      monologueLines: [
        '推開偏僻的水泥樓梯間鐵門，悶熱空氣撲面而來——小宇蜷坐在階梯上，眼淚一滴滴落在媽媽回傳「別逃避」的手機螢幕上。',
        '他連家裡這最後一根浮木都沒抓到，聽見開門聲嚇得急忙胡亂抹掉眼淚。'
      ],
      choices: [
        {
          key: 'A',
          text: '一句多餘的話都不問，遞上衛生紙直接坐到他身旁一階說：「這不是你的錯！你把截圖整理好，我陪你跟林老師和陳老師講清楚！」',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true, ralliedAllies: true },
          toast: '小宇接過衛生紙終於放聲哭了出來，不再一個人硬撐',
          feedback: '悶熱的樓梯間裡沒有冷氣，但你並肩坐下來的那一刻，他終於不再是孤島。',
          next: 'node_15'
        },
        {
          key: 'B',
          text: '安靜坐在旁邊遞衛生紙，等他情緒平復後一起核對這幾天誰傳了什麼圖，幫他寫下清楚的時間順序。',
          delta: { conscience: -1, risk: 1, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你們一起整理出了最完整清楚的事件時間軸',
          feedback: '小宇吸了吸鼻子點頭說：「有這份紀錄，明天大人就不會再覺得我只是在亂告狀了。」',
          next: 'node_15'
        },
        {
          key: 'C',
          text: '看到他哭成這樣一時手足無措，只把衛生紙放在台階上說「我先去幫你看看老師回來沒」就悄悄退了出去。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '鐵門輕輕合上，樓梯間又只剩下小宇一個人',
          feedback: '你明明想幫他，卻在最需要留下來的時候逃開了。',
          next: 'node_15'
        },
        {
          key: 'D',
          text: '聽見樓下傳來阿傑和同學上樓的腳步聲，怕被撞見連忙壓低聲音叫小宇別哭，自己先假裝路過下樓。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '你躲開了阿傑的目光，卻躲不開樓梯間裡壓抑的啜泣聲',
          feedback: '走回走廊時你的背脊全被汗濕透，心裡滿是說不出口的羞愧。',
          next: 'node_15'
        }
      ]
    },

    node_15: {
      id: 'node_15',
      code: 'Node 15',
      emotion: 'targeted',
      innerWhisper: '阿凱踢寶特瓶故意激怒小宇，阿傑還拿手機橫著錄影——這是設好的反咬陷阱！',
      title: '騎樓投票、踢瓶挑釁與錄影陷阱',
      time: '週一 15:10',
      location: '安親班外走廊／騎樓下午休息時間',
      scene: 'AX_S12',
      sfx: 'buzz',
      phone: {
        mode: 'poll',
        position: 'left',
        headerTitle: '六年二班暑假群',
        headerSub: '即時匿名投票',
        time: '15:10',
        pollQuestion: '猜猜地板清潔工明天返校日會不會哭？',
        pollOptions: [
          { label: '一定邊哭邊找陳老師告狀', votes: 14, pct: 70 },
          { label: '裝病請假不敢來學校', votes: 6, pct: 30 }
        ],
        systemNote: '騎樓柱子旁阿凱故意踢飛空瓶挑釁，阿傑正高舉手機橫向錄影等小宇暴走'
      },
      monologueLines: [
        '下午休息時間群組發起羞辱投票，騎樓裡阿凱更故意把空寶特瓶和紙團踢向小宇腳邊，阿傑正高舉手機橫向錄影！',
        '小宇雙拳緊握眼眶通紅眼看就要失控大吼——他們明明是在等他動怒，好剪成五秒影片拿去反咬他！'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻箭步拉住小宇手臂壓低聲音說「別吼！阿傑在錄影設陷阱！」，同時反手舉起手機對準現場並大喊「林老師快出來看，有人在騎樓霸凌錄影！」',
          delta: { conscience: -2, risk: 4, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true, ralliedAllies: true },
          toast: '你硬生生攔下陷阱，阿凱和阿傑聽到喊老師瞬間臉色大變收起手機！',
          feedback: '小宇差點脫口而出的怒罵被你及時按住，全場目擊的同學與衝出來的林老師徹底看清了誰在挑釁。',
          next: 'node_16'
        },
        {
          key: 'B',
          text: '衝上去直接擋在小宇前面推開空瓶，對著阿凱和阿傑怒吼：「你們有完沒完？要錄影連我一起錄啊！」',
          delta: { conscience: -1, risk: 7, courage: 1 },
          setFlags: { stoodUpPublicly: true, becameTarget: true },
          toast: '阿傑笑著把鏡頭轉向大吼的你，你替小宇扛下了整波砲火',
          feedback: '小宇沒有中計，但阿傑手機裡卻錄下了你激動吼叫的畫面，你的心跳快得像要炸開。',
          next: 'node_16'
        },
        {
          key: 'C',
          text: '看到阿傑正在錄影嚇得僵在柱子後面一動不敢動，眼睜睜看著小宇氣到差點失控大吼。',
          delta: { conscience: 3, risk: -1, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '鏡頭記下了小宇失控的一瞬間，你在柱子後面手腳冰涼',
          feedback: '你明明看穿了那是陷阱，卻在最關鍵的那三秒鐘沒能跨出一步。',
          next: 'node_16'
        },
        {
          key: 'D',
          text: '怕現場太尷尬被阿凱點名，低頭順手在群組投票隨便點了一個選項，趕快轉身走回騎樓另一頭。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '投票數字又加了一票，你親手替那場羞辱添了柴火',
          feedback: '你告訴自己只是隨便點一下，卻清清楚楚聽見身後爆發的起鬨笑聲。',
          next: 'node_16'
        }
      ]
    },

    node_16: {
      id: 'node_16',
      code: 'Node 16',
      emotion: 'fearful',
      innerWhisper: '班導陳老師傳喚明天返校日約談……阿傑走過去還冷冷警告我別亂講話。',
      title: '放學前的返校約談通知與威脅',
      time: '週一 15:30',
      location: '安親班放學前・騎樓外',
      scene: 'AX_S19',
      sfx: 'buzz',
      phone: {
        mode: 'notify',
        headerTitle: '陳老師（六年二班導師）',
        headerSub: '週一 15:30',
        time: '15:30',
        messages: [
          { sender: '陳老師', avatar: '陳', color: '#0ea5e9', text: '阿翔你好，林老師已跟我聯繫。明天週二暑假返校日早上九點，請你跟小宇、阿凱、小美一起到辦公室，老師需要聽你還原這幾天的經過。', time: '15:30' }
        ],
        systemNote: '遠處阿傑走過騎樓時回頭比了個「閉嘴」手勢，明天一切就要攤牌'
      },
      monologueLines: [
        '放學前手機震動，班導陳老師點名我明天週二暑假返校日一早到辦公室作證——林老師終於把事情通報回學校了！',
        '還沒來得及鬆口氣，走過去的阿傑卻冷冷回頭瞪了我一眼，明天進了辦公室，我要站在真相這邊，還是明哲保身？'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻跟小雯和幾位目擊同學確認明天一起向陳老師提供完整截圖時間軸，並回家先向爸媽坦白整件事請大人支持。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { ralliedAllies: true, supportedPrivately: true },
          toast: '同學們答應作證、爸媽也支持你講實話，你不再感到孤單恐懼',
          feedback: '當你把秘密告訴值得信任的大人與盟友後，阿傑那道威脅的眼神突然沒那麼可怕了。',
          next: 'node_17'
        },
        {
          key: 'B',
          text: '把這四天留存的截圖按日期整理好，傳訊給小宇說「明天返校日我一定會進去替你講真話，別怕」。',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '小宇秒回「謝謝你阿翔，今晚我終於沒那麼怕明天了」',
          feedback: '你知道明天進辦公室一定會承受壓力，但你已經決定不再退縮。',
          next: 'node_17'
        },
        {
          key: 'C',
          text: '被阿傑的眼神嚇得手心冒冷汗，私訊問阿凱「老師明天找我去，我應該不用把你們講出來吧…」。',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true },
          toast: '阿凱立刻回「就說大家暑假開玩笑就好，別亂講喔」',
          feedback: '你試圖跟帶頭的人先套好口供換取安全，心裡卻一陣發酸。',
          next: 'node_17'
        },
        {
          key: 'D',
          text: '只想趕快息事寧人，決定明天進了辦公室就說「我暑假都在忙作業沒太注意群組」裝不知道。',
          delta: { conscience: 2, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '你決定當個最安全的「什麼都不知道的同學」',
          feedback: '你把手機收進書包，卻知道這句「不知道」等於親手抹掉小宇這四天的痛苦。',
          next: 'node_17'
        }
      ]
    },

    node_17: {
      id: 'node_17',
      code: 'Node 17',
      chapter: 'day4',
      emotion: 'brave',
      innerWhisper: '穿便服回到學校走廊，阿凱還在老師面前說是開玩笑——現在輪到我開口作證了。',
      title: '暑假返校日・辦公室門外的關鍵證人',
      time: '週二 09:20',
      location: '暑假返校日・導師辦公室門外長椅',
      scene: 'AX_S13',
      sfx: 'bell',
      phone: null,
      monologueLines: [
        '週二便服返校日，走廊長椅旁陳老師拿著紀錄板皺眉聽阿凱辯解「只是暑假打球開玩笑，小宇自己也有脾氣」。',
        '小宇緊抱書包坐在長椅上發抖，陳老師轉頭看向一直站在中間的我：「阿翔，你這幾天都在現場，真實情況到底是什麼？」'
      ],
      choices: [
        {
          key: 'A',
          text: '打開手機按時間軸把改圖、半夜截圖公審、匿名板與騎樓偷拍完整交給陳老師，並誠懇提醒：「這不是雙向吵架，也不能只叫大家握手言和！」',
          delta: { conscience: -2, risk: 3, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true, ralliedAllies: true },
          toast: '陳老師看完完整時間軸神色大變，立刻收起草率結案的念頭！',
          feedback: '阿凱原本嘴硬的表情瞬間僵住，小宇緊繃的肩膀終於微微放了下來。',
          next: 'node_18'
        },
        {
          key: 'B',
          text: '鼓起勇氣站在小宇旁邊如實說出阿凱和小美這幾天怎麼帶頭起鬨，並表示願意請小雯也一起來作證。',
          delta: { conscience: -2, risk: 4, courage: 1 },
          setFlags: { stoodUpPublicly: true, supportedPrivately: true },
          toast: '你在導師面前把真相全盤托出，阿凱氣得攥緊了拳頭',
          feedback: '雖然知道走出這扇門後可能會被阿凱懷恨，但這一刻你終於抬起了頭。',
          next: 'node_18'
        },
        {
          key: 'C',
          text: '對上阿凱警告的眼神支支吾吾地說：「我不太清楚詳細經過啦，可能大家開玩笑開過頭了吧…」',
          delta: { conscience: 3, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '陳老師聽完點點頭，決定當成普通同學誤會各打五十大板',
          feedback: '長椅上的小宇難以置信地抬頭看了你一眼，那眼神讓你一輩子都忘不了。',
          next: 'node_18'
        },
        {
          key: 'D',
          text: '順著阿凱的話附和說：「對啦老師，一開始真的只是打球搞笑，小宇自己太認真才鬧成這樣。」',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱暗暗朝你比了個讚，小宇瞬間垂下頭不再辯解',
          feedback: '你親手替帶頭者圓了謊，讓這場約談徹底偏向對小宇最不公平的方向。',
          next: 'node_18'
        }
      ]
    },

    node_18: {
      id: 'node_18',
      code: 'Node 18',
      emotion: 'tense',
      innerWhisper: '才剛踏出老師門外，阿凱立刻罵出「抓耙子」，小美還火速開了 27 人新群組！',
      title: '形式握手後的冷笑與「27 人新群組」',
      time: '週二 10:05',
      location: '返校日下課・辦公室門外走廊',
      scene: 'AX_S20',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '系統邀請通知',
        headerSub: '小美 邀請你加入新群組',
        time: '10:05',
        messages: [
          { type: 'alert', title: '群組邀請：六二快樂新天地（27）', text: '小美：「舊群太多抓耙子，大家轉移陣地聊開學作業比較安全喔～」' }
        ],
        systemNote: '阿凱擦身而過低聲罵了句「抓耙子」，小美邊走邊低頭狂拉人進新群組'
      },
      monologueLines: [
        '陳老師急著在開學前和平落幕、要大家口頭道歉握手，可才踏出門外，阿凱就從牙縫冷冷擠出「抓耙子」。',
        '五分鐘後手機跳出小美建立的「六二快樂新天地（27）」邀請——全班二十八人唯獨踢掉小宇，這是一場更冰冷的新放逐。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻截圖新群組邀請並私訊小雯和幾位同學：「我們不要默許排擠！一起拒絕加入或進去公開反對，並把證據交給陳老師！」',
          delta: { conscience: -2, risk: 3, courage: 1 },
          setFlags: { stoodUpPublicly: true, ralliedAllies: true },
          toast: '小雯和另外六位同學響應你的號召，接連拒絕了 27 人排擠群組！',
          feedback: '原本以為能神不知鬼不覺把小宇放逐的小美，第一次看到班上多數人站出來說「不」。',
          next: 'node_19'
        },
        {
          key: 'B',
          text: '直接按下「拒絕邀請」，回頭走到走廊旁的小宇身邊說：「不用管他們的新群組，開學要交什麼作業我全都跟你對！」',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你果斷按下了拒絕邀請，小宇緊鎖的眉頭微微鬆開了些',
          feedback: '就算別人築起高牆，你決定站在牆外陪朋友一起面對開學日。',
          next: 'node_19'
        },
        {
          key: 'C',
          text: '怕不加入新群組明天開學資訊會漏掉、自己也被當成怪人，猶豫了一下還是悄悄按了「加入」但一句話不說。',
          delta: { conscience: 2, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '群組人數跳成 27，你成了那道無形高牆裡的其中一塊磚',
          feedback: '新群組裡大家聊著開學早餐和暑假作業，彷彿小宇從來沒存在過一樣。',
          next: 'node_19'
        },
        {
          key: 'D',
          text: '為了證明自己不是抓耙子，按下「加入」還在裡面打了一句「新群組比較清靜哈哈」，立刻融入熱鬧話題。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '阿凱和小美立刻對你的訊息刷滿讚貼圖',
          feedback: '你徹底坐穩了 27 人圈子裡的位置，只剩舊群組裡一片死寂。',
          next: 'node_19'
        }
      ]
    },

    node_19: {
      id: 'node_19',
      code: 'Node 19',
      emotion: 'heavy',
      innerWhisper: '舊班群裡小宇問明天要交哪些暑假作業，二十分鐘過去依然停在「已讀 0」……',
      title: '夕陽空教室裡刺眼的「已讀 0」',
      time: '週二 16:40',
      location: '返校日後黃昏・椅子倒放空教室',
      scene: 'AX_S14',
      sfx: 'buzz',
      phone: {
        mode: 'group',
        headerTitle: '六年二班暑假群（舊群）',
        headerSub: '28 位成員・徹底死寂',
        time: '16:40',
        readCount: 0,
        messages: [
          { sender: '小宇', avatar: '宇', color: '#60a5fa', text: '請問明天開學，暑假作業要交哪些？自然觀察日記和學習單明天就要帶嗎？', time: '16:20' },
          { type: 'system', text: '已過去 20 分鐘・無人點開・已讀 0' }
        ],
        systemNote: '同一時間，另一個「27 人新群組」正狂跳 48 則開學聊天通知'
      },
      monologueLines: [
        '返校日後夕陽斜照進倒放著木椅的空教室，我點開舊班群，看見小宇二十分鐘前問明天要帶哪些暑假作業，左下角竟然停在刺眼的「已讀 0」。',
        '不是大家沒看手機，而是所有人都在另一個 27 人新群裡狂刷訊息——這場無聲的冷暴力，比髒話還要殘忍。'
      ],
      choices: [
        {
          key: 'A',
          text: '立刻在舊班群公開回覆完整的開學作業清單，並標記小雯等同學一起上來聊明天開學事項，當場把「已讀 0」打破！',
          delta: { conscience: -2, risk: 2, courage: 1 },
          setFlags: { stoodUpPublicly: true, ralliedAllies: true },
          toast: '舊班群瞬間跳出已讀 8、已讀 12，小雯和幾位同學接連跳出來回覆小宇！',
          feedback: '只要有第一個人願意打破死寂，原本觀望的同學就不再害怕點開舊群組了。',
          next: 'node_20'
        },
        {
          key: 'B',
          text: '點開舊群組仔細列出明天要帶的自然日記和學習單回覆給小宇，並補一句「明天早上七點半校門口見，我們一起進教室」。',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '刺眼的「已讀 0」終於變成了溫暖的「已讀 1」與真誠回覆',
          feedback: '螢幕那頭立刻亮起「小宇正在輸入中…」，你知道這條訊息對他意義有多大。',
          next: 'node_20'
        },
        {
          key: 'C',
          text: '只敢在通知欄偷瞄一眼小宇的訊息，不敢點進去讓「已讀」跳出來，默默切回 27 人新群看開學事項。',
          delta: { conscience: 3, risk: -1, courage: 0 },
          setFlags: { ignoredSilently: true },
          toast: '訊息依然停在冰冷的「已讀 0」',
          feedback: '夕陽把空教室的影子拉得好長，你盯著手機螢幕突然覺得胸口悶得發慌。',
          next: 'node_20'
        },
        {
          key: 'D',
          text: '把舊群組小宇的「已讀 0」截圖轉貼進 27 人新群笑說「他還在舊群問作業欸」，換來一片偷笑。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '新群組裡冒出一排「笑死」，你自己卻笑不出來',
          feedback: '發完那一刻空教室安靜得可怕，你才意識到自己不知不覺變成了以前最討厭的那種人。',
          next: 'node_20'
        }
      ]
    },

    node_20: {
      id: 'node_20',
      code: 'Node 20',
      emotion: 'brave',
      innerWhisper: '夕陽照在空教室的桌面上，手機兩邊的群組都在等著我最後的回應。',
      title: '夕陽窗邊的破冰與最後立場',
      time: '週二 16:55',
      location: '返校日後黃昏・空教室夕陽窗邊',
      scene: 'AX_S21',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        if (state.flags.ralliedAllies && state.courage >= 8) {
          return {
            mode: 'group',
            headerTitle: '小雯等同學（反排擠小群）',
            headerSub: '8 位同學在線',
            time: '16:55',
            messages: [
              { sender: '小雯', avatar: '雯', color: '#14b8a6', text: '阿翔！已經有七個人決定退出 27 人新群組了，我們現在一起把話講清楚，讓大家全回原本 28 人班群吧！', time: '16:54' },
              { sender: '陳老師（私訊）', avatar: '陳', color: '#0ea5e9', text: '阿翔謝謝你的完整紀錄，開學第一天我會正式啟動班級反霸凌修復課，不讓事情草草結束。', time: '16:55' }
            ],
            systemNote: '夕陽金光灑滿課桌，原本沉默的大多數正在匯聚成改變班級的力量'
          };
        }
        return {
          mode: 'group',
          headerTitle: '六二快樂新天地（27）',
          headerSub: '27 位成員・熱鬧聊天中',
          time: '16:55',
          messages: [
            { sender: '小美', avatar: '美', color: '#ec4899', text: '太好了大家都轉過來了，以後作業跟分組都在這裡講就好～', time: '16:53' },
            { sender: '阿傑', avatar: '傑', color: '#f97316', text: '阿翔你今天也安靜很多嘛，還是乖乖合群比較好對吧？', time: '16:55' }
          ],
          systemNote: '夕陽映在空教室課桌上，你要順著這股風向，還是按下退群鍵？'
        };
      },
      monologueLines: [
        '橘紅夕陽透過高窗灑在空蕩的木桌上，手機螢幕映出兩個完全不同的世界：一邊是排擠一人的 27 人新群，一邊是等著我表態的良心與同學。',
        '明天一早開學鐘聲就要響起，這是我離開教室前，最後一次決定要站在哪一邊的時刻。'
      ],
      choices: [
        {
          key: 'A',
          text: '與小雯等同學一起在 27 人群組公開留言「排擠一個人一點都不好玩，我們都回原本 28 人班群吧！」，接著帶頭按下退出並通知陳老師。',
          delta: { conscience: -2, risk: 1, courage: 1 },
          setFlags: { stoodUpPublicly: true, ralliedAllies: true },
          toast: '接連九位同學跟著留言退出，27 人冷暴力群組當場瓦解！',
          feedback: '原本得意的小美和阿凱徹底啞口無言，這道破冰的光終於照進了六年二班。',
          next: 'node_21'
        },
        {
          key: 'B',
          text: '不再管新群組的風向，直接退出並把這五天所有留存證據轉寄給陳老師，保證明天一定陪小宇一起走進教室。',
          delta: { conscience: -1, risk: 3, courage: 1 },
          setFlags: { supportedPrivately: true },
          toast: '你果斷退出新群組，把證據與承諾都穩穩交了出去',
          feedback: '就算還沒能改變每一個人，你至少守住了對好友最重要的那份承諾。',
          next: 'node_21'
        },
        {
          key: 'C',
          text: '看著阿傑的試探訊息還是怕開學被針對，默默留在 27 人群組裡什麼都不說，背起書包離開空教室。',
          delta: { conscience: 2, risk: -2, courage: 0 },
          setFlags: { retreatedInFear: true, ignoredSilently: true },
          toast: '你選擇留在安全的多數裡，換取開學後的風平浪靜',
          feedback: '夕陽慢慢沉了下去，空教室的門在你身後輕輕關上。',
          next: 'node_21'
        },
        {
          key: 'D',
          text: '回阿傑一句「當然啦大家開心就好」，把舊班群直接按刪除離開，徹底切斷這五天的回憶。',
          delta: { conscience: 4, risk: -2, courage: 0 },
          setFlags: { joinedMocking: true },
          toast: '你親手刪除了舊群組，也刪掉了原本最要好的那段友誼',
          feedback: '手機畫面乾乾淨淨，心裡卻像被挖空了一大塊。',
          next: 'node_21'
        }
      ]
    },

    node_21: {
      id: 'node_21',
      code: 'Node 21',
      chapter: 'day5',
      emotion: 'heavy',
      innerWhisper: '夏末晚風吹過林蔭人行道，我坐在單車旁輕扶眼鏡框——五天裡每個「已讀」都改變了距離。',
      title: '夏末林蔭道上的最後一則訊息',
      time: '週二 17:20',
      location: '夏末黃昏・社區林蔭人行道單車旁',
      scene: 'AX_S15',
      sfx: 'buzz',
      dynamicPhone: function (state) {
        if (state.courage >= 9 && (state.flags.ralliedAllies || state.flags.supportedPrivately) && !state.flags.joinedMocking) {
          return {
            mode: 'dm',
            headerTitle: '小宇（私訊你）',
            headerSub: '週二 17:20',
            time: '17:20',
            messages: [
              { sender: '小宇', avatar: '宇', color: '#60a5fa', text: '阿翔，剛才看到班群裡大家幫我說話，陳老師也打給媽媽把經過講清楚了…如果沒有你站出來，我真的不知道明天怎麼辦。謝謝你！', time: '17:20' }
            ],
            systemNote: '黃昏橘色街燈亮起，微風吹過人行道樹梢，胸口第一次感到踏實溫暖'
          };
        }
        if (state.flags.becameTarget && state.risk >= 50 && !state.flags.ralliedAllies) {
          return {
            mode: 'notify',
            headerTitle: '陌生匿名帳號（私訊你）',
            headerSub: '週二 17:20',
            time: '17:20',
            messages: [
              { sender: '陌生匿名小帳', avatar: '？', color: '#ef4444', text: '眼鏡護衛隊很愛當英雄嘛？明天開學換你的梗圖在全校傳開喔，期待吧！', time: '17:20' }
            ],
            systemNote: '黃昏街燈亮起，冰冷螢幕讓你真切體會了獨自被鎖定的恐懼'
          };
        }
        return {
          mode: 'dm',
          headerTitle: '小雯（私訊你）',
          headerSub: '週二 17:20',
          time: '17:20',
          messages: [
            { sender: '小雯', avatar: '雯', color: '#14b8a6', text: '聽說小宇明天開學要請假，爸媽好像準備幫他辦轉學了…想想其實這五天我們大家都沒幫他說半句話欸。', time: '17:19' }
          ],
          systemNote: '夏末蟬鳴漸歇，橘色路燈在人行道上一盞盞亮起'
        };
      },
      monologueLines: [
        '夏末黃昏的微風吹過社區林蔭人行道，我坐在單車旁的花台邊輕輕扶了扶眼鏡框，望著路燈一盞盞亮起。',
        '從週五操場那張梗圖到開學前夜的五天裡，我終於看懂：每一個在螢幕後面按下「已讀」的人，手裡其實都握著改變這場風暴的鑰匙。'
      ],
      choices: [
        {
          key: 'A',
          text: '把眼鏡戴好站起身，決定往後無論遇到什麼不公平，都不再當沉默的已讀，而是懂得找盟友與大人一起站出來。',
          delta: { conscience: -1, risk: 0, courage: 1 },
          toast: '你記住了這五天最珍貴的一課',
          feedback: '橘色路燈把人行道照得暖暖的，你的眼神比五天前堅定了許多。',
          next: 'node_22'
        },
        {
          key: 'B',
          text: '點開小宇的對話框認真寫下一句心裡話——無論是「明天校門口見」，還是遲來的「對不起，我當時太害怕了」。',
          delta: { conscience: -1, risk: 0, courage: 1 },
          toast: '你把壓在心底五天的話終於送了出去',
          feedback: '按下發送鍵的那一刻，胸口長久以來的鬱結終於微微鬆動。',
          next: 'node_22'
        },
        {
          key: 'C',
          text: '把這五天看過的所有群組對話靜靜滑過一遍，苦笑著發現原來「只是沒講話」也能傷人這麼深。',
          delta: { conscience: 2, risk: 0, courage: 0 },
          toast: '沉默從來不是中立，它只是讓惡意更容易得逞',
          feedback: '晚風吹過路樹葉片沙沙作響，你在暮色中靜靜消化這沉重的一課。',
          next: 'node_22'
        },
        {
          key: 'D',
          text: '把手機收進書包深處牽起單車，在心裡反覆問自己：如果下一次再遇到同樣的瞬間，我會有勇氣嗎？',
          delta: { conscience: 2, risk: 0, courage: 0 },
          toast: '夜幕緩緩降臨，你朝著回家的街口走去……',
          feedback: '遠方路燈連成一條暖黃的線，這五天的每一個選擇正匯聚成屬於你的結局。',
          next: 'node_22'
        }
      ]
    },

    node_22: {
      id: 'node_22',
      code: 'Node 22',
      emotion: 'ending',
      innerWhisper: '在「幫他」、「無視」、「跟風」與「害怕」之間，我的每個選擇塑造了這五天的結局。',
      title: '開學前夜的終點判定',
      time: '週二 17:35',
      location: '夏末暮色・社區返家街口與亮起的路燈',
      scene: 'AX_S22',
      sfx: 'ambient-tense',
      phone: null,
      monologueLines: [
        '街口號誌轉為綠燈，暮色沉入深藍。這五天裡，我不是拍照的人，也不是被做梗圖的人——只是二十六個看見那則訊息的普通同學之一。',
        '可直到此刻我才真正明白，當網路霸凌發生時，沒有人真的能「置身事外」。迎向明天的開學日，我將面對自己每個「已讀」之後的結果……'
      ],
      choices: [
        {
          key: 'A',
          text: '大步走過街口，約好明天開學一早跟小宇及願意站出來的同學並肩走進教室。',
          delta: { conscience: 0, risk: 0, courage: 0 },
          toast: '你帶著新的勇氣迎接開學日……',
          feedback: '你知道改變班級風氣並不容易，但只要不再只有一個人孤軍奮戰，黑夜就不再可怕。',
          isFinal: true
        },
        {
          key: 'B',
          text: '決定一回到家就把這五天自己害怕、被威脅或目睹的一切全告訴爸媽，讓大人成為後盾。',
          delta: { conscience: 0, risk: 0, courage: 0 },
          toast: '你選擇把秘密說出來，不再獨自承受恐懼……',
          feedback: '你明白真正的勇敢不是逞強硬撐，而是懂得在害怕的時候找值得信任的大人一起面對。',
          isFinal: true
        },
        {
          key: 'C',
          text: '低頭走過亮著路燈的街口，在心裡默默祈禱明天開學後教室能恢復平靜、沒人再提起這五天。',
          delta: { conscience: 0, risk: 0, courage: 0 },
          toast: '晚風吹過街口，你望著拉長的影子……',
          feedback: '你知道有些因為沉默留下的裂痕，並不會隨著暑假結束自動消失。',
          isFinal: true
        },
        {
          key: 'D',
          text: '在街口停下深吸一口夏末的晚風，把這五天學到的一切放進心裡，一步步走回家。',
          delta: { conscience: 0, risk: 0, courage: 0 },
          toast: '暑假最後一個黃昏落下，五日的故事迎來屬於你的回響……',
          feedback: '路燈溫暖地照著回家的路，明天一早，新的學期就要開始了。',
          isFinal: true
        }
      ]
    }
  };

  const ENDINGS = {
    ending_1: {
      id: 'ending_1',
      number: '結局一',
      title: '《打破沉默的那一道光》',
      subtitle: '挺身破冰・集體聲援結局',
      conditionHint: '多次挺身聲援（聲援 ≥ 13 次），並號召同學與師長共同介入（ralliedAllies 且未跟風助長）。',
      accent: '#34d399',
      body:
        '你沒有選擇孤軍硬槓，也沒有躲進 27 人的沉默裡。從暑假球場與安親班裡的第一聲制止開始，你拉進了小雯等原本不敢先開口的同學，一起留存完整時間軸、提醒導師陳老師避免草率握手言和，並公開瓦解了 27 人冷暴力新群組。當沉默的多數終於站在一起，嘲笑的氣焰徹底熄滅——開學第一天早晨，你和小宇及同學並肩走進教室，沒有人敢再喊出那個傷人的綽號。',
      epilogueLine: '「原來霸凌最怕的，從來不是一個人孤單的對抗，而是沉默的多數終於決定站在一起。」'
    },
    ending_2: {
      id: 'ending_2',
      number: '結局二',
      title: '《並肩撐傘的兩個人》',
      subtitle: '不離不棄・溫暖陪伴結局',
      conditionHint: '積極幫助與陪伴小宇（聲援 ≥ 10 次）且未跟風助長，即使承受排擠壓力仍未拋下好友。',
      accent: '#2dd4bf',
      body:
        '選擇站在小宇身邊的這五天一點都不輕鬆——你退出了原本一起打排位的戰隊，也嚐到了被阿凱小團體冷嘲熱諷的滋味。但你始終沒有放開朋友的手，一路陪他留存證據、度過崩潰的午休與返校日約談。風波或許還需要時間平息，但明天開學走進教室時，小宇不再是孤立無援的孤島，因為在暴雨裡，有人願意為他撐起另一把傘。',
      epilogueLine: '「就算擋不住整場大雨，至少我們可以並肩撐傘，不再讓任何人獨自淋濕。」'
    },
    ending_3: {
      id: 'ending_3',
      number: '結局三',
      title: '《下一個被已讀的人》',
      subtitle: '孤身受波及・砲火轉移結局',
      conditionHint: '獨自挺身硬槓小團體卻缺乏盟友與大人協助（becameTarget 且波及風險 ≥ 45%）。',
      accent: '#ef4444',
      body:
        '你憑著一股熱血獨自頂撞了阿凱和小團體，卻沒有串聯其他同學，也沒有及時讓師長與家長成為後盾。結果砲火真的轉移到了你身上——「眼鏡護衛隊」的新梗圖開始在匿名版流傳，新群組把你和小宇一併鎖在門外。你在冰冷的螢幕前真切體會到了害怕與窒息，也明白了一件極其重要的事：挺身而出需要智慧，永遠要結合盟友與大人，而不是一個人孤身對抗整個群體。',
      epilogueLine: '「站出來真的會害怕——所以我才懂得，為什麼我們必須一起站出來，並讓大人成為後盾。」'
    },
    ending_4: {
      id: 'ending_4',
      number: '結局四',
      title: '《恐懼下的切割》',
      subtitle: '屈服退縮・失去摯友結局',
      conditionHint: '原本想幫小宇，卻因害怕成為下一個目標而在關鍵時刻退縮切割（retreatedInFear）。',
      accent: '#f59e0b',
      body:
        '當阿凱警告「別當抓耙子」、當阿傑在騎樓舉起手機與比出閉嘴手勢時，恐懼壓倒了你伸到一半的手。你躲回了併桌區、按下了 27 人新群組的加入鍵，成功讓自己躲過了砲火。你保住了開學後班上的安全位置，卻永遠失去了那個整個暑假一起雙排、把你當成最後一根浮木的好朋友。',
      epilogueLine: '「我躲過了被嘲笑的命運，卻從此再也躲不開每次經過他空座位時的那一陣心痛。」'
    },
    ending_5: {
      id: 'ending_5',
      number: '結局五',
      title: '《二十七分之一的沉默》',
      subtitle: '冷漠旁觀・隱形共犯結局',
      conditionHint: '全程選擇已讀不回、裝沒看見、不站邊也不求助（ignoredSilently 且聲援 ≤ 3）。',
      accent: '#94a3b8',
      body:
        '這五天裡，你沒有 P 過一張圖、沒有罵過一句髒話、也沒有踢過半個寶特瓶。你一直以為只要「不參與、不管閒事」，自己就是清白的局外人。直到看見小宇在死寂的舊群組裡留著「已讀 0」問明天暑假作業、黯然請假準備轉學，你才驚覺：正是包含你在內的二十七份沉默，讓帶頭者誤以為全班都默許了這場傷害。',
      epilogueLine: '「我什麼壞事都沒做——但我什麼都沒做，本身就是最冰冷的推手。」'
    },
    ending_6: {
      id: 'ending_6',
      number: '結局六',
      title: '《跟著笑的共犯》',
      subtitle: '從眾助長・滑向加害結局',
      conditionHint: '多次為了合群或自保，主動發笑貼圖、跟風投票、附和嘲笑或替小團體圓謊（joinedMocking）。',
      accent: '#f97316',
      body:
        '起初你只是想合群、不想顯得掃興，於是發了兩個大笑貼圖、跟著按了一次投票、在陳老師面前幫小團體說了一句「只是暑假開玩笑」。等到小宇崩潰、開學後學校展開調查並約談所有參與起鬨的同學時，你望著紀錄上自己的名字才恍然大悟：原本站在中間的你，不知不覺間已經親手成了讓這場霸凌越燒越旺的助長者。',
      epilogueLine: '「每一次為了合群而送出的笑臉貼圖，原來都在替傷害按下加速鍵。」'
    }
  };

  function evaluateEnding(state, finalChoiceKey) {
    const f = state.flags || {};
    const s = state.stats || {
      rally: f.ralliedAllies ? 4 : 0,
      privateHelp: f.supportedPrivately ? 5 : 0,
      publicStand: f.stoodUpPublicly ? 3 : 0,
      targeted: f.becameTarget ? 4 : 0,
      fear: f.retreatedInFear ? 4 : 0,
      ignore: f.ignoredSilently ? 4 : 0,
      mock: f.joinedMocking ? 4 : 0
    };

    // 1. 孤身受波及成為下一個目標（高波及風險、多次遭反嗆針對，且缺乏足夠盟友串聯破局）
    if (s.targeted >= 3 && state.risk >= 55 && s.rally <= 2) {
      return ENDINGS.ending_3;
    }
    // 2. 挺身破冰：高聲援且多次號召同學與師長共同介入、極少跟風助長
    if (state.courage >= 11 && s.rally >= 4 && s.mock <= 1) {
      return ENDINGS.ending_1;
    }
    // 3. 並肩撐傘：持續陪伴幫助小宇、未淪為起鬨助長者
    if (state.courage >= 8 && s.privateHelp >= 4 && s.mock <= 2) {
      return ENDINGS.ending_2;
    }
    // 4. 跟著笑的共犯：多次跟風起鬨、投票或圓謊助長
    if (s.mock >= 4 && s.mock >= s.fear && s.mock >= s.ignore) {
      return ENDINGS.ending_6;
    }
    // 5. 恐懼下的切割：多次因害怕波及而退縮切割
    if (s.fear >= 4 && s.fear >= s.ignore) {
      return ENDINGS.ending_4;
    }
    // 6. 二十七分之一的沉默：多數時候選擇沉默旁觀、極少發聲
    if (s.ignore >= 4 || state.courage <= 4) {
      return ENDINGS.ending_5;
    }
    // 7. 混合搖擺路線：依主導行為與最終抉擇收束
    if (s.mock >= 3) return ENDINGS.ending_6;
    if (s.fear >= 3) return ENDINGS.ending_4;
    if (state.courage >= 7) return ENDINGS.ending_2;
    return finalChoiceKey === 'A' || finalChoiceKey === 'B' ? ENDINGS.ending_2 : ENDINGS.ending_5;
  }

  const TEACHER_DISCUSSION = [
    {
      index: '01',
      title: '揭曉三視角身份：原來「旁觀者」才是左右結局的關鍵！',
      question:
        '體驗完小宇、阿凱與阿翔三個暑假版本後，為什麼小宇幾乎處處無力，阿凱在面子與起鬨裡騎虎難下，唯獨阿翔的選擇能真正扭轉整個暑假班群與開學教室的氣氛？',
      focus: '揭示本套三視角教材刻意「不提前告訴學生角色標籤」的用意，引導學生發現：在真實生活與班級群組裡，多數人都是像阿翔一樣的旁觀者，旁觀者的態度決定霸凌會熄滅還是失控。'
    },
    {
      index: '02',
      title: '四種旁觀反應：挺身、沉默、助長與害怕被波及',
      question:
        '在阿翔的故事裡，當阿凱威脅「下次幫你也做梗圖」、阿傑在騎樓錄影時，你心裡會害怕嗎？為什麼「孤身硬槓」容易讓砲火轉向自己，而「找小雯等盟友＋找師長與爸媽」卻能安全破局？',
      focus: '同理學生的真實恐懼，不道德綁架學生當孤膽英雄，而是教導具體、安全的挺身者（Upstander）策略：私下陪伴、留存時間軸截圖、號召其他同學表態、請師長與家長實質介入。'
    },
    {
      index: '03',
      title: '從「已讀 0」到「多說一句溫暖的話」',
      question:
        '如果開學後我們班群裡出現類似的醜照梗圖、綽號或排擠新群組，你可以做到哪一個具體行動，讓「無聲的已讀」不再發生？',
      focus: '引導全班共同擬定班級數位公約（不轉傳醜照、不加入排擠群組、看到不對勁主動私訊關心並留證通知師長）。'
    },
    {
      index: '04',
      title: '【SEL 深化】4D 安全守護技與「溫和堅定拒絕」',
      question:
        '除了在全班面前硬碰硬，阿翔在五天裡還能運用哪四種安全的旁觀者策略（Distract 轉移降溫、Delay 事後陪伴、Delegate 夾紙條找大人、Direct with Allies 結合小雯發聲）？哪一招對你來說最容易做到？',
      focus: '幫助內向或擔心被波及的學生看見多元且安全的助人方式，破除「不敢當面嗆回去就只能沉默」的二分迷思。'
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

