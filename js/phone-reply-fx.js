/**
 * 《六年二班・暑假最後五天》手機畫面即時連動模組（PhoneReplyFX）
 * - 按下 ABCD 選項後，右側手機面板立即同步跑出該選項對應的訊息氣泡、貼圖、跨對象私訊卡、
 *   截圖閃光、收回訊息、設為靜音、飛航模式、關機黑屏、投票 +1 或「打了又刪」動畫
 * - 零 SEL／零雲端依賴，SEL 版與統一版完全共用
 */

window.PhoneReplyFX = (function () {
  let timers = [];
  let tempOpened = false;

  const REPLIES = {
    // =========================================================================
    // 小宇篇（xiaoyu）
    // =========================================================================
    xiaoyu: {
      node_01: {
        A: [{ type: 'self', sticker: '😅😂', text: '哈哈我幫大家掃跑道啦', status: '已傳送', delay: 180 }],
        B: [{ type: 'self', text: '阿凱這張很醜，我沒答應你拍，可以收回嗎？', status: '已傳送', delay: 200 }],
        C: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已將梗圖、對話與時間截圖存進相簿', delay: 220 }]
      },
      node_02a: {
        A: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖起鬨對話', delay: 180 },
          { type: 'overlay', kind: 'mute', text: '🔕 已將「六年二班暑假群」設為靜音', delay: 420 }
        ],
        B: [{ type: 'self', text: '不要拿去當群組頭貼啦。', status: '已傳送', delay: 200 }],
        C: [{ type: 'self', text: '你們全部都很幼稚，好無聊！', status: '已傳送', delay: 160 }]
      },
      node_02b: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖阿凱、阿傑與小美對話', delay: 200 }],
        B: [
          { type: 'self', text: '換成你跌倒被 P 圖會開心嗎？', status: '已傳送', delay: 150 },
          { type: 'self', text: '憑什麼叫我別敏感！', status: '已傳送', delay: 520 }
        ],
        C: [
          { type: 'system', text: '↩ 你已收回一則訊息', delay: 180 },
          { type: 'self', text: '抱歉我剛才語氣不好，沒事了。', status: '已傳送', delay: 560 }
        ],
        D: [{ type: 'overlay', kind: 'mute', text: '🔕 已將「六年二班暑假群」設為靜音', delay: 200 }]
      },
      node_03: {
        A: [{ type: 'dm', target: '私訊・阿翔', text: '他們一直改圖我真的很難受，可以幫我跟大家說別再傳嗎？', tag: '已傳送', delay: 200 }],
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已備份三張改圖與發文帳號', delay: 200 }],
        C: [{ type: 'dm', target: '私訊・阿凱', text: '不要再改圖了好不好？明天我請你喝飲料，算我拜託你。', tag: '已傳送', delay: 200 }]
      },
      node_04: {
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖阿凱的警告私訊存證', delay: 180 }],
        D: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖阿凱的警告私訊', delay: 180 }]
      },
      node_05: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖兩位同學的新頭貼', delay: 200 }]
      },
      node_06: {
        A: [{ type: 'self', text: '謝謝你！可以幫我把外流群組跟匿名貼文的網址、截圖傳給我存檔嗎？', status: '已傳送', delay: 200 }],
        D: [{ type: 'system', text: '🚩 已送出匿名版貼文檢舉申請', delay: 240 }]
      },
      node_08: {
        A: [{ type: 'self', text: '老實說我真的很討厭阿凱，他一直欺負人！', status: '已傳送', delay: 200 }],
        B: [
          { type: 'self', text: '我沒討厭誰，只希望醜照別再被亂改跟外傳。', status: '已傳送', delay: 200 },
          { type: 'overlay', kind: 'screenshot', delay: 620 },
          { type: 'system', tone: 'evidence', text: '📸 已同步截圖小美的試探私訊', delay: 680 }
        ],
        C: [
          { type: 'system', text: '未回覆・已讀不回', delay: 160 },
          { type: 'overlay', kind: 'screenshot', delay: 360 },
          { type: 'system', tone: 'evidence', text: '📸 已截圖小美的試探私訊', delay: 420 }
        ],
        D: [{ type: 'self', text: '我不討厭阿凱啦，只是怕大家不理我，妳可以幫我說好話嗎？', status: '已傳送', delay: 200 }]
      },
      node_09: {
        A: [
          { type: 'system', tone: 'danger', text: '🚪 你已退出「六年二班暑假群」', delay: 180 },
          { type: 'system', tone: 'danger', text: '🗑️ 相簿截圖與聊天紀錄已全部清空', delay: 560 }
        ],
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已備份套話原對話、公審與匿名恐嚇', delay: 200 }],
        C: [{ type: 'self', text: '你們不要太過分！憑什麼亂剪對話公審我？有種當面講清楚！', status: '已傳送', delay: 180 }],
        D: [{ type: 'dm', target: '私訊・小美／阿凱', text: '對不起都是我的錯，別再傳了，星期一我請大家吃東西。', tag: '已傳送', delay: 200 }]
      },
      node_10: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖偷拍背影照留存', delay: 200 }]
      },
      node_11: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖匿名辱罵留言紀錄', delay: 180 }],
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已用電腦截圖＋手機翻拍存證', delay: 180 }],
        C: [{ type: 'note', text: '有種別匿名！躲在鍵盤後面算什麼！', delay: 200 }],
        D: [{ type: 'overlay', kind: 'poweroff', icon: '🖥️', title: '已關閉討論板視窗', sub: '雙手握拳放在膝蓋上盯著空白螢幕', delay: 200 }]
      },
      node_12_hub: {
        D: [{ type: 'showTemp', header: '私訊・阿翔', items: [{ type: 'self', text: '阿翔，午休要不要一起去圖書館查資料？', status: '已傳送', delay: 220 }] }]
      },
      node_12: {
        A: [{ type: 'self', text: '還好有你，限動截圖可以傳給我一起存檔嗎？', status: '已傳送', delay: 200 }],
        B: [{ type: 'self', text: '謝謝，但別捲進來免得阿凱找你麻煩。', status: '已傳送', delay: 200 }]
      },
      node_13: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖平台「拒絕刪除」通知', delay: 200 }],
        B: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖系統通知', delay: 180 },
          { type: 'dm', target: '私訊・阿翔', text: '我自己處理就好，你別靠太近。', tag: '已傳送', delay: 480 }
        ],
        C: [{ type: 'self', text: '（匿名小帳）亂貼別人照片的等著被記過！', status: '已留言', delay: 200 }]
      },
      node_14: {
        C: [{ type: 'self', text: '我不是逃避，我是被同學網路霸凌了，晚上回家給你看截圖。', status: '已傳送', delay: 200 }],
        D: [{ type: 'overlay', kind: 'mute', text: '🔕 已將「媽媽」對話設為靜音', delay: 200 }]
      },
      node_16: {
        B: [
          { type: 'self', text: '謝謝陳老師。', status: '已傳送', delay: 160 },
          { type: 'dm', target: '私訊・阿翔', text: '明天返校日，你願意幫老師說出實情嗎？', tag: '已傳送', delay: 500 }
        ],
        C: [{ type: 'self', text: '老師其實真的沒什麼大事，不用麻煩了。', status: '已傳送', delay: 200 }],
        D: [{ type: 'overlay', kind: 'airplane', icon: '✈️', title: '飛航模式已開啟', sub: '已中斷所有通知與網路連線', delay: 200 }]
      },
      node_18: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖報復性暗諷與時間', delay: 200 }]
      },
      node_19: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截下「已讀 0」畫面', delay: 200 }],
        B: [
          { type: 'self', text: '不好意思我自己再查聯絡簿就好。', status: '已傳送', delay: 180 },
          { type: 'system', text: '↩ 你已收回先前的作業提問', delay: 540 }
        ],
        C: [{ type: 'dm', target: '私訊・阿翔', text: '明天開學要帶哪些作業？班上到底發生什麼事？', tag: '已傳送', delay: 200 }]
      },
      node_20: {
        D: [{ type: 'dm', target: '私訊・阿翔／媽媽', text: '我剛剛看到同學平板上的 27 人新群組了……', tag: '已傳送', delay: 220 }]
      },
      node_21: {
        A: [{ type: 'overlay', kind: 'poweroff', icon: '⏻', title: '正在關機…', sub: '螢幕變黑，手機被塞進書包最底層', delay: 200 }],
        D: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已將最後的匿名恐嚇截圖存檔', delay: 200 }]
      },
      node_22: {
        D: [{
          type: 'showTemp',
          header: '開學前夜・訊息已傳送',
          items: [
            { type: 'dm', target: '媽媽／陳老師', text: '已整理傳送這五天的完整截圖紀錄，請求正式處理。', tag: '已傳送', delay: 180 },
            { type: 'dm', target: '私訊・阿翔', text: '好，明天開學一起走。', tag: '已傳送', delay: 560 }
          ]
        }]
      }
    },

    // =========================================================================
    // 阿凱篇（akai）
    // =========================================================================
    akai: {
      node_01: {
        B: [{ type: 'self', text: '開玩笑啦別認真', status: '已傳送', delay: 180 }],
        C: [{ type: 'system', text: '長按圖片出現「收回」…（被阿傑拉住手臂沒按下去）', delay: 200 }]
      },
      node_02a: {
        A: [{ type: 'self', text: '去安親班幫大家做掃地機器人系列！', status: '已傳送', delay: 180 }],
        B: [{ type: 'self', text: '看心情啦', status: '已傳送', delay: 180 }],
        C: [{ type: 'self', text: '小宇你不會介意吧哈哈', status: '已傳送', delay: 180 }],
        D: [{ type: 'system', text: '↩ 你已收回原圖，僅保留文字訊息', delay: 200 }]
      },
      node_02b: {
        A: [{ type: 'self', text: '開玩笑這麼認真？玻璃心喔？', status: '已傳送', delay: 180 }],
        B: [{ type: 'self', text: '大家都在玩梗圖，就你最特別喔', status: '已傳送', delay: 180 }],
        C: [{ type: 'system', text: '↩ 你已收回圖片（未發送道歉）', delay: 200 }],
        D: [{ type: 'self', sticker: '🙄', text: '（大大的白眼貼圖）', status: '已傳送', delay: 180 }]
      },
      node_03: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'danger', text: '📸 已截圖小宇的求情私訊', delay: 200 }],
        B: [{ type: 'system', text: '已滑掉通知（已讀不回）', delay: 180 }],
        D: [{ type: 'dm', target: '私訊・小宇', text: '不是我改的，你去找阿傑講啦', tag: '已傳送', delay: 200 }]
      },
      node_04: {
        B: [{ type: 'dm', target: '六年二班暑假群', text: '誰當抓耙子就是公敵', warn: true, tag: '已發送', delay: 200 }]
      },
      node_06: {
        A: [{ type: 'self', text: '對啊我拍的超好笑', status: '已傳送', delay: 180 }],
        B: [{ type: 'self', text: '不是我，是別人傳進來的，別亂講！', status: '已傳送', delay: 180 }],
        C: [{ type: 'dm', target: '六年二班暑假群', text: '是誰把圖轉出去還貼匿名版的？快點刪掉！', warn: true, tag: '已發送', delay: 200 }]
      },
      node_07: {
        A: [
          { type: 'system', tone: 'danger', text: '🎮 已將「小宇」移出【六二王者聯盟】', delay: 180 },
          { type: 'system', text: '📢 戰隊公告更新：「不歡迎玻璃心」', delay: 520 }
        ],
        B: [{ type: 'system', tone: 'danger', text: '🎮 已將「小宇」移出【六二王者聯盟】', delay: 200 }],
        D: [{ type: 'system', text: '🔑 已將副隊長權限轉移給「阿傑」', delay: 200 }]
      },
      node_08: {
        A: [{ type: 'self', text: '好主意！他敢罵我，截圖發群組大家就不會怪我們', status: '已傳送', delay: 200 }],
        B: [{ type: 'self', text: '隨便妳，別說是我叫妳做的', status: '已傳送', delay: 200 }],
        C: [{ type: 'self', text: '算了別套話了，已經鬧很大了，我們放過他吧', status: '已傳送', delay: 200 }],
        D: [
          { type: 'system', text: '🗑️ 已刪除 1 則嘲笑訊息…', delay: 150 },
          { type: 'system', text: '🗑️ 已刪除 1 張梗圖…', delay: 420 },
          { type: 'system', text: '🗑️ 已刪除其他 2 則回覆…', delay: 690 }
        ]
      },
      node_09: {
        A: [{ type: 'self', text: '笑死原來他私底下這樣', status: '已傳送', delay: 180 }],
        B: [{ type: 'overlay', kind: 'mute', text: '🔕 已將群組設為靜音並塞到枕頭下', delay: 200 }],
        C: [{ type: 'self', text: '別開匿名帳號恐嚇啦，太誇張全部停手！', status: '已傳送', delay: 200 }],
        D: [{ type: 'draftThenDelete', target: '私訊・小宇（草稿）', text: '對不起，匿名帳號不是我', delay: 180 }]
      },
      node_10: {
        A: [{ type: 'self', text: '今天地板靠你啦', status: '已傳送', delay: 180 }]
      },
      node_11: {
        A: [{ type: 'note', text: '地板王快寫報告', delay: 200 }],
        D: [{ type: 'note', calm: true, text: '別再刷這些了很無聊', delay: 200 }]
      },
      node_12: {
        A: [{ type: 'self', sticker: '😆', text: '笑死', status: '已傳送', delay: 180 }],
        B: [{ type: 'overlay', kind: 'poweroff', icon: '😴', title: '已關閉螢幕', sub: '趴在桌上閉眼裝睡', delay: 200 }],
        C: [{ type: 'dm', target: '私訊・偷拍同學', text: '快刪掉啦他好像在哭，鬧出事大家都會很慘。', tag: '已傳送', delay: 200 }]
      },
      node_13: {
        A: [{ type: 'self', text: '（匿名留言）別亂講，不是阿凱做的！', status: '已留言', delay: 180 }],
        B: [
          { type: 'system', text: '🚩 已送出檢舉申請…', delay: 160 },
          { type: 'system', tone: 'danger', text: '系統回覆：經審查「未違反守則」，不予移除', delay: 680 }
        ],
        D: [{ type: 'dm', target: '私訊・阿傑', text: '誰把圖傳到外班還抖出我？', warn: true, tag: '已傳送', delay: 200 }]
      },
      node_14: {
        D: [{ type: 'dm', target: '六年二班暑假群', text: '下午別再鬧小宇了，認真講真的不好玩', tag: '已發送', delay: 200 }]
      },
      node_15: {
        A: [{ type: 'pollVote', label: '你已送出投票（跟隨起鬨 +1）', delay: 200 }],
        D: [
          { type: 'system', text: '↩ 已撤回投票內容', delay: 160 },
          { type: 'dm', target: '私訊・錄影同學', text: '留著五秒片，明天好說他也兇人。', warn: true, tag: '已傳送', delay: 480 }
        ]
      },
      node_16: {
        A: [{ type: 'dm', target: '私訊・班長小美', text: '好，明天口徑一致說「只是開玩笑」。', warn: true, tag: '已傳送', delay: 200 }],
        B: [{ type: 'system', tone: 'danger', text: '🗑️ 已清空相簿、聊天紀錄與修圖軟體', delay: 220 }],
        D: [
          { type: 'dm', target: '私訊・阿傑', text: '明天返校日我們怎麼講？', tag: '已讀', delay: 160 },
          { type: 'peer', sender: '阿傑', avatar: '傑', color: '#f59e0b', text: '關我什麼事，圖你先 P 的。', delay: 680 }
        ]
      },
      node_18: {
        A: [{ type: 'self', sticker: '🙄', text: '（白眼貼圖）', status: '已傳送', delay: 180 }],
        B: [{ type: 'system', text: '✓ 已加入「六二快樂新天地（27）」', delay: 200 }]
      },
      node_19: {
        A: [{ type: 'self', text: '終於清靜了！', status: '已傳送', delay: 180 }],
        C: [{ type: 'dm', target: '六年二班暑假群（舊群）', text: '全部作業跟自然單', tag: '已傳送', delay: 200 }],
        D: [{ type: 'overlay', kind: 'mute', text: '🔕 已將兩個群組同時設為靜音', delay: 200 }]
      },
      node_20: {
        A: [{ type: 'dm', target: '私訊・班長小美', text: '套話和建新群的都是妳，要死一起死！', warn: true, tag: '已傳送', delay: 200 }],
        D: [{ type: 'dm', target: '私訊・阿翔', text: '轉學就轉學，又不是我逼的', tag: '已傳送', delay: 200 }]
      },
      node_21: {
        A: [{ type: 'dm', target: '私訊・小宇', text: '對不起……這五天是我太過分了。', tag: '未讀', unread: true, delay: 220 }],
        B: [{ type: 'dm', target: '六二快樂新天地（27）', text: '把梗圖全刪了吧，別再傳了，我們真的錯了。', tag: '已發送', delay: 200 }],
        D: [{ type: 'overlay', kind: 'poweroff', icon: '⏻', title: '正在關機…', sub: '低頭盯著腳邊的籃球', delay: 200 }]
      },
      node_22: {
        C: [{ type: 'showTemp', header: '群組設定', items: [{ type: 'system', text: '🚪 你已退出「六二快樂新天地（27）」', delay: 220 }] }]
      }
    },

    // =========================================================================
    // 阿翔篇（axiang）
    // =========================================================================
    axiang: {
      node_01: {
        A: [{ type: 'self', text: '阿凱這張太過分了，快收回啦，人家跌倒已經很痛了。', status: '已傳送', delay: 200 }],
        C: [{ type: 'self', sticker: '😂😂', text: '（跟風貼圖）', status: '已傳送', delay: 160 }],
        D: [{ type: 'dm', target: '私訊・小宇', text: '你膝蓋還好嗎？我現在還不敢公開講。', tag: '已傳送', delay: 200 }]
      },
      node_02a: {
        A: [{ type: 'dm', target: '私訊・小雯', text: '我們一起幫小宇講話、先截圖留存，人多他們就不敢亂來！', tag: '已傳送', delay: 200 }],
        C: [{ type: 'self', text: '哈哈我開玩笑的啦別當真', status: '已傳送', delay: 180 }],
        D: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已默默截圖保存對話', delay: 200 }]
      },
      node_02b: {
        A: [
          { type: 'self', text: '不要鬧了啦，換大頭貼太過分真的不好笑', status: '已傳送', delay: 180 },
          { type: 'dm', target: '私訊・小雯', text: '妳願意一起幫小宇講句話嗎？', tag: '已傳送', delay: 540 }
        ],
        B: [{ type: 'overlay', kind: 'mute', text: '🔕 已將群組設為靜音', delay: 200 }],
        C: [{ type: 'self', text: '我先收藏起來就好哈哈', status: '已傳送', delay: 180 }],
        D: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖群組對話', delay: 180 },
          { type: 'dm', target: '私訊・小宇', text: '等下去安親班我坐你旁邊，別理他們。', tag: '已傳送', delay: 480 }
        ]
      },
      node_03: {
        A: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖三張改圖與帳號', delay: 160 },
          { type: 'self', text: '別刪對話，下課我陪你跟老師講。', status: '已傳送', delay: 460 }
        ],
        C: [{ type: 'self', text: '先別理他們啦，越回越愛鬧', status: '已傳送', delay: 180 }],
        D: [{ type: 'dm', target: '六年二班暑假群', text: '掃地機器人超有創意', warn: true, tag: '已發送', delay: 200 }]
      },
      node_04: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖阿凱的警告私訊', delay: 180 }],
        C: [{ type: 'self', sticker: '👌', text: 'OK', status: '已傳送', delay: 160 }]
      },
      node_06: {
        A: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖匿名貼文與網址', delay: 180 },
          { type: 'dm', target: '三人小群（含小雯）', text: '我們一起向平台檢舉並通知大人！', tag: '已建立', delay: 500 }
        ],
        D: [{ type: 'dm', target: '私訊・阿凱', text: '圖已經傳到別班了，小心別被老師抓到。', warn: true, tag: '已轉傳', delay: 200 }]
      },
      node_07: {
        A: [{ type: 'system', text: '🎧 你已退出【六二王者聯盟】語音房間', delay: 200 }],
        B: [
          { type: 'system', text: '🎧 已下線並退出語音房間', delay: 160 },
          { type: 'dm', target: '私訊・小宇', text: '別難過，記得群組紀錄千萬別刪喔。', tag: '已傳送', delay: 500 }
        ]
      },
      node_08: {
        A: [{ type: 'dm', target: '私訊・小宇', text: '別跟小美抱怨阿凱，記得把對話完整留存！', tag: '已傳送', delay: 200 }],
        B: [{ type: 'dm', target: '私訊・班長小美', text: '我知道妳在套話，敢截圖公審我就連妳對話交給老師。', warn: true, tag: '已傳送', delay: 200 }],
        C: [{ type: 'self', text: '我們先裝不知道去睡覺，明天再說吧。', status: '已傳送', delay: 180 }],
        D: [{ type: 'overlay', kind: 'airplane', icon: '✈️', title: '飛航模式已開啟', sub: '手機已塞進枕頭下', delay: 200 }]
      },
      node_09: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已備份公審與匿名恐嚇訊息', delay: 200 }],
        B: [{ type: 'self', text: '恐嚇已經違法了，再鬧我就去報警！', status: '已傳送', delay: 180 }],
        C: [{ type: 'overlay', kind: 'mute', text: '🔕 已關閉群組所有通知', delay: 200 }],
        D: [{ type: 'self', text: '半夜好吵，小宇你也道個歉讓大家睡啦。', status: '已傳送', delay: 180 }]
      },
      node_10: {
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖留存偷拍背影照', delay: 200 }]
      },
      node_11: {
        A: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已截圖惡意洗版紀錄', delay: 180 }],
        B: [{ type: 'overlay', kind: 'screenshot' }, { type: 'system', tone: 'evidence', text: '📸 已悄悄拍照存證', delay: 180 }],
        C: [{ type: 'note', calm: true, text: '大家專心做報告吧', delay: 200 }]
      },
      node_12: {
        A: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖阿傑偷拍限動', delay: 160 },
          { type: 'dm', target: '私訊・小宇', text: '我們一起吃，證據我幫你存好了。', tag: '已傳送', delay: 480 }
        ],
        B: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖阿傑偷拍限動', delay: 160 },
          { type: 'dm', target: '私訊・小宇', text: '別理他們，我拉小雯一起過去陪你吃。', tag: '已傳送', delay: 480 }
        ]
      },
      node_13: {
        A: [{ type: 'dm', target: '私訊・小宇', text: '已傳送所有備份截圖：「平台不刪沒關係，明天一起交給老師！」', tag: '已傳送', delay: 200 }]
      },
      node_15: {
        D: [{ type: 'pollVote', label: '你已隨便點選投票（+1）', delay: 200 }]
      },
      node_16: {
        B: [{ type: 'dm', target: '私訊・小宇', text: '明天返校日我一定會幫你講真話，別怕。', tag: '已傳送', delay: 200 }],
        C: [{ type: 'dm', target: '私訊・阿凱', text: '明天我應該不用把你們講出來吧…', tag: '已傳送', delay: 200 }]
      },
      node_18: {
        A: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'system', tone: 'evidence', text: '📸 已截圖排擠新群組邀請', delay: 160 },
          { type: 'dm', target: '私訊・小雯', text: '別默許排擠！一起拒絕或公開反對，把證據交給老師！', tag: '已傳送', delay: 480 }
        ],
        B: [{ type: 'system', text: '✕ 你已拒絕「六二快樂新天地（27）」邀請', delay: 200 }],
        C: [{ type: 'system', text: '✓ 你已加入「六二快樂新天地（27）」', delay: 200 }],
        D: [
          { type: 'system', text: '✓ 你已加入「六二快樂新天地（27）」', delay: 160 },
          { type: 'self', text: '新群組比較清靜哈哈', status: '已傳送', delay: 500 }
        ]
      },
      node_19: {
        A: [
          { type: 'self', text: '明天要交暑假作業、自然日記跟學習單！@小雯 大家進來聊吧～', status: '已傳送', delay: 200 },
          { type: 'system', tone: 'evidence', text: '✓ 已打破「已讀 0」（已讀 4）', delay: 620 }
        ],
        B: [{ type: 'self', text: '明天要帶自然日記跟學習單喔，明天七點半校門口見。', status: '已傳送', delay: 200 }],
        D: [
          { type: 'overlay', kind: 'screenshot' },
          { type: 'dm', target: '六二快樂新天地（27）', text: '他還在舊群問作業欸 😂', warn: true, tag: '已轉貼', delay: 420 }
        ]
      },
      node_20: {
        A: [
          { type: 'self', text: '排擠一點都不好玩，回原本 28 人群吧！', status: '已傳送', delay: 180 },
          { type: 'system', text: '🚪 你已帶頭退出「六二快樂新天地（27）」', delay: 560 }
        ],
        B: [
          { type: 'system', text: '🚪 你已退出「六二快樂新天地（27）」', delay: 160 },
          { type: 'dm', target: '私訊・陳老師', text: '已將這五天留存的所有截圖證據寄給您。', tag: '已傳送', delay: 500 }
        ],
        D: [
          { type: 'self', text: '當然啦大家開心就好', status: '已傳送', delay: 160 },
          { type: 'system', tone: 'danger', text: '🚪 已刪除並離開舊班群', delay: 520 }
        ]
      },
      node_21: {
        B: [{ type: 'dm', target: '私訊・小宇', text: '明天校門口見／對不起當時我太害怕。', tag: '已傳送', delay: 220 }]
      }
    }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function schedule(fn, delay) {
    const id = setTimeout(fn, delay || 0);
    timers.push(id);
  }

  function scrollBottom(body) {
    if (!body) return;
    try {
      body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
    } catch (e) {
      body.scrollTop = body.scrollHeight;
    }
  }

  function clear() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers = [];
    const panel = document.getElementById('phone-stage-panel');
    if (panel) {
      panel.classList.remove('prfx-active-pulse');
      panel.querySelectorAll('.prfx-phone-flash, .prfx-phone-overlay').forEach(function (n) { n.remove(); });
      if (tempOpened) {
        panel.classList.add('phone-hidden');
        tempOpened = false;
      }
    }
    const body = document.getElementById('phone-body');
    if (body) {
      body.querySelectorAll('.prfx-injected').forEach(function (n) { n.remove(); });
    }
  }

  function pulsePhonePanel(panel) {
    if (!panel) return;
    panel.classList.remove('prfx-active-pulse');
    void panel.offsetWidth;
    panel.classList.add('prfx-active-pulse');
  }

  function renderAction(action, panel, body) {
    if (action.type === 'showTemp') {
      panel.classList.remove('phone-hidden');
      tempOpened = true;
      const titleEl = document.getElementById('phone-title');
      const subEl = document.getElementById('phone-sub');
      if (titleEl) titleEl.textContent = action.header || '即時訊息';
      if (subEl) subEl.textContent = '';
      body.innerHTML = '';
      const banner = document.createElement('div');
      banner.className = 'prfx-temp-mode-banner prfx-injected';
      banner.textContent = '手機即時動作';
      body.appendChild(banner);
      pulsePhonePanel(panel);
      (action.items || []).forEach(function (sub) {
        schedule(function () { renderAction(sub, panel, body); }, sub.delay || 160);
      });
      return;
    }

    if (action.type === 'overlay') {
      if (action.kind === 'screenshot') {
        const fl = document.createElement('div');
        fl.className = 'prfx-phone-flash';
        panel.appendChild(fl);
        setTimeout(function () { fl.remove(); }, 420);
        return;
      }
      panel.querySelectorAll('.prfx-phone-overlay').forEach(function (n) { n.remove(); });
      const ov = document.createElement('div');
      ov.className = 'prfx-phone-overlay prfx-overlay-' + action.kind;
      if (action.kind === 'mute') {
        ov.textContent = action.text || '🔕 已設為靜音';
      } else {
        ov.innerHTML =
          '<div class="prfx-overlay-icon">' + escapeHtml(action.icon || '📱') + '</div>' +
          '<div class="prfx-overlay-title">' + escapeHtml(action.title || '') + '</div>' +
          '<div class="prfx-overlay-sub">' + escapeHtml(action.sub || '') + '</div>';
      }
      panel.appendChild(ov);
      return;
    }

    if (action.type === 'pollVote') {
      const card = body.querySelector('.poll-card');
      if (card) {
        const pill = document.createElement('div');
        pill.className = 'chat-system-pill prfx-sys-pill prfx-pop prfx-injected';
        pill.style.marginTop = '8px';
        pill.textContent = '📊 ' + (action.label || '已送出投票');
        card.appendChild(pill);
      } else {
        const pill = document.createElement('div');
        pill.className = 'chat-system-pill prfx-sys-pill prfx-pop prfx-injected';
        pill.textContent = '📊 ' + (action.label || '已送出投票');
        body.appendChild(pill);
      }
      scrollBottom(body);
      return;
    }

    if (action.type === 'system') {
      const pill = document.createElement('div');
      let cls = 'chat-system-pill prfx-sys-pill prfx-pop prfx-injected';
      if (action.tone === 'evidence') cls += ' prfx-sys-evidence';
      if (action.tone === 'danger') cls += ' prfx-sys-danger';
      pill.className = cls;
      pill.textContent = action.text;
      body.appendChild(pill);
      scrollBottom(body);
      return;
    }

    if (action.type === 'dm') {
      const card = document.createElement('div');
      card.className = 'prfx-dm-card prfx-pop prfx-injected' + (action.warn ? ' prfx-dm-warn' : '');
      card.innerHTML =
        '<div class="prfx-dm-head">' +
          '<span>📨 ' + escapeHtml(action.target || '私訊') + '</span>' +
          '<span class="prfx-dm-tag">' + escapeHtml(action.tag || '已傳送') + '</span>' +
        '</div>' +
        '<div class="prfx-dm-body">' + escapeHtml(action.text || '') + '</div>';
      body.appendChild(card);
      scrollBottom(body);
      return;
    }

    if (action.type === 'note') {
      const note = document.createElement('div');
      note.className = 'prfx-note-card prfx-pop prfx-injected' + (action.calm ? ' prfx-note-calm' : '');
      note.textContent = action.text || '';
      body.appendChild(note);
      scrollBottom(body);
      return;
    }

    if (action.type === 'draftThenDelete') {
      const box = document.createElement('div');
      box.className = 'prfx-draft-box prfx-pop prfx-injected';
      box.innerHTML =
        '<div class="prfx-draft-label">⌨️ ' + escapeHtml(action.target || '草稿') + '</div>' +
        '<div class="prfx-draft-text">' + escapeHtml(action.text || '') + '</div>';
      body.appendChild(box);
      scrollBottom(body);
      schedule(function () {
        const lbl = box.querySelector('.prfx-draft-label');
        const txt = box.querySelector('.prfx-draft-text');
        if (lbl) lbl.textContent = '已整句刪除・未送出';
        if (txt) txt.classList.add('is-deleted');
      }, 950);
      return;
    }

    if (action.type === 'peer') {
      const row = document.createElement('div');
      row.className = 'chat-row prfx-pop prfx-injected';
      row.innerHTML =
        '<div class="chat-avatar" style="background:' + escapeHtml(action.color || '#64748b') + ';">' +
          escapeHtml(action.avatar || '匿') +
        '</div>' +
        '<div class="chat-content">' +
          '<div class="chat-sender">' + escapeHtml(action.sender || '') + '</div>' +
          '<div class="chat-bubble">' + escapeHtml(action.text || '') + '</div>' +
          '<div class="chat-time">剛剛</div>' +
        '</div>';
      body.appendChild(row);
      scrollBottom(body);
      return;
    }

    if (action.type === 'self') {
      const row = document.createElement('div');
      row.className = 'chat-row self prfx-pop prfx-injected';
      const inner = action.sticker
        ? '<div class="chat-bubble prfx-sticker-bubble"><span class="prfx-sticker-emoji">' + escapeHtml(action.sticker) + '</span><span class="prfx-sticker-caption">' + escapeHtml(action.text || '') + '</span></div>'
        : '<div class="chat-bubble prfx-self-bubble">' + escapeHtml(action.text || '') + '</div>';
      const stCls = action.status === '未讀' ? 'prfx-status-line prfx-status-unread' : 'prfx-status-line';
      row.innerHTML =
        '<div class="chat-content">' +
          inner +
          '<div class="chat-time"><span class="' + stCls + '">' + escapeHtml(action.status || '已傳送') + '・剛剛</span></div>' +
        '</div>';
      body.appendChild(row);
      scrollBottom(body);
    }
  }

  function trigger(perspective, nodeId, choiceKey) {
    clear();
    const spec = REPLIES[perspective] && REPLIES[perspective][nodeId] && REPLIES[perspective][nodeId][choiceKey];
    if (!spec || !spec.length) return false;

    const panel = document.getElementById('phone-stage-panel');
    const body = document.getElementById('phone-body');
    if (!panel || !body) return false;

    const isTemp = spec[0] && spec[0].type === 'showTemp';
    if (!isTemp && panel.classList.contains('phone-hidden')) {
      // 若手機面板目前收合（且非無手機節點），不強硬搶出，僅於已開啟時播放連動
      return false;
    }

    // 隱藏原本的打字猶豫輸入框草稿區與「對方正在輸入中…」列，讓送出效果更逼真
    panel.querySelectorAll('.draft-composer, .efx-draft-box').forEach(function (el) {
      el.style.opacity = '0.35';
    });
    body.querySelectorAll('.chat-typing-row').forEach(function (el) {
      el.classList.add('hidden');
      el.style.display = 'none';
    });

    if (!isTemp) pulsePhonePanel(panel);

    spec.forEach(function (action) {
      const d = typeof action.delay === 'number' ? action.delay : 160;
      schedule(function () {
        renderAction(action, panel, body);
      }, d);
    });

    return true;
  }

  function getCoverageStats() {
    const stats = {};
    Object.keys(REPLIES).forEach(function (p) {
      const nodes = Object.keys(REPLIES[p]);
      let choices = 0;
      nodes.forEach(function (nid) { choices += Object.keys(REPLIES[p][nid]).length; });
      stats[p] = { nodes: nodes.length, choices: choices };
    });
    return stats;
  }

  return {
    trigger: trigger,
    clear: clear,
    getCoverageStats: getCoverageStats
  };
})();
