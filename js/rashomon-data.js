/**
 * 《六年二班・暑假最後五天》羅生門「跨視角記憶迴響」共用資料與進度工具
 * - 同時供統一入口首頁（index.html）與三個獨立章節（xiaoyu / akai / axiang）載入
 * - 嚴格無暴雷：學生端絕不顯示「霸凌者／被霸凌者／旁觀者」標籤，且他者視角須於實際探索或完成後才解鎖
 */

window.RashomonData = (function () {
  const TEACHER_DEMO_KEY = 'sel_summer_rashomon_teacher_demo_v1';

  const CHARACTERS = {
    xiaoyu: {
      id: 'xiaoyu',
      name: '小宇',
      seat: '六年二班・12 號',
      chapterTitle: '《無聲的已讀》',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.18)',
      saveKey: 'sel_summer_xiaoyu_save_v1',
      unlockKey: 'sel_summer_xiaoyu_endings_v1',
      exploreKey: 'sel_summer_xiaoyu_explored_v1',
      pledgeKey: 'sel_summer_xiaoyu_pledge_v1',
      cover: 'xiaoyu/assets/scenes/xy_s01.jpg'
    },
    akai: {
      id: 'akai',
      name: '阿凱',
      seat: '六年二班・07 號',
      chapterTitle: '《玩笑的重量》',
      accent: '#fbbf24',
      accentSoft: 'rgba(251, 191, 36, 0.18)',
      saveKey: 'sel_summer_akai_save_v1',
      unlockKey: 'sel_summer_akai_endings_v1',
      exploreKey: 'sel_summer_akai_explored_v1',
      pledgeKey: 'sel_summer_akai_pledge_v1',
      cover: 'akai/assets/scenes/ak_s01.jpg'
    },
    axiang: {
      id: 'axiang',
      name: '阿翔',
      seat: '六年二班・19 號',
      chapterTitle: '《已讀的距離》',
      accent: '#2dd4bf',
      accentSoft: 'rgba(45, 212, 191, 0.18)',
      saveKey: 'sel_summer_axiang_save_v1',
      unlockKey: 'sel_summer_axiang_endings_v1',
      exploreKey: 'sel_summer_axiang_explored_v1',
      pledgeKey: 'sel_summer_axiang_pledge_v1',
      cover: 'axiang/assets/scenes/ax_s01.jpg'
    }
  };

  // 七大三人同一秒交會的羅生門現場（圖片與 VoAI 口語路徑皆以專案根目錄為基準，跨層自動補 prefix）
  const MOMENTS = [
    {
      nodeId: 'node_01',
      timeLabel: 'DAY 01 · 週五 14:20',
      location: '暑假開放國小操場・跑道與看台',
      title: '快門按下與「已讀 19」的那一秒',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s01.jpg',
          audio: 'xiaoyu/assets/voices/xy_n01.mp3',
          spokenLine: '「阿凱……那張照片可以刪掉嗎？我真的覺得很不舒服……」',
          innerTruth: '烈日曬得手心發涼——大家以為我只是不好意思，其實我看著不斷往上跳的已讀數字，連把「我不喜歡」四個字傳出去都在發抖。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s01.jpg',
          audio: 'akai/assets/voices/ak_n01.mp3',
          spokenLine: '「哈哈哈！小宇你這張也太有梗了吧！開個玩笑而已，幹嘛那麼認真啦！」',
          innerTruth: '阿傑在旁邊笑到拍我肩膀、群組狂刷哈哈大笑，我覺得自己好像成了全場焦點——當時我根本沒去看小宇低下去的眼神。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s01.jpg',
          audio: 'axiang/assets/voices/ax_n01.mp3',
          spokenLine: '「欸、阿凱……大家都在看耶……這樣……會不會有點太過分了？」',
          innerTruth: '我站在看台跟跑道正中間，左邊是快哭出來的朋友，右邊是笑成一團的同學；打好的勸阻字句，卻因為害怕下一個被改圖的是我，又全刪掉了。'
        }
      }
    },
    {
      nodeId: 'node_04',
      timeLabel: 'DAY 01 · 週五 15:40',
      location: '安親班教室・作業檢核表',
      title: '舉到一半的手與桌後的眼神',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s17.jpg',
          audio: 'xiaoyu/assets/voices/xy_n04.mp3',
          spokenLine: '「林老師……我……沒、沒事，對不起，我再看一下檢核表就好。」',
          innerTruth: '林老師就站在我桌旁，我好想把手機遞出去求救；可身後那句壓低聲音的警告一傳來，我舉到一半的手像灌了鉛一樣掉回桌面。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s17.jpg',
          audio: 'akai/assets/voices/ak_n04.mp3',
          spokenLine: '「喂，你手給我放下來喔。要是敢跟林老師亂講，明天全班都知道你是抓耙子。」',
          innerTruth: '看到小宇舉手的瞬間我背脊一涼——如果被林老師查手機、通知家長就完蛋了！為了不讓事情鬧大，我竟然用更兇的話去壓住他。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s17.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '我從斜後方清清楚楚看見小宇舉起又放下的右手，也收到群組裡暗指別多管閒事的貼圖——我假裝專心低頭看檢核表，心口卻悶得發緊。'
        }
      }
    },
    {
      nodeId: 'node_08',
      timeLabel: 'DAY 02 · 週六 22:30',
      location: '夏夜書桌檯燈下・私訊視窗',
      title: '「絕對保密」背後的三場失眠',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s18.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '一整天沒有人替我說話，看到班長私訊問「你還好嗎？我絕對幫你保密」，我就像溺水抓到浮木一樣，好想把心裡的委屈全說出來。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s18.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '小美傳來截圖說正在幫大家「探聽小宇到底有沒有要告狀」——其實我心裡開始發毛了，卻又怕退縮會被大家說膽小。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s18.jpg',
          audio: 'axiang/assets/voices/ax_n08.mp3',
          spokenLine: '「什麼？小美現在正在套小宇的話、準備半夜截圖丟班群？我該不該立刻告訴他？」',
          innerTruth: '得知小美正要截圖公審的那一秒，我整個人從書桌前彈起來——小雯叫我別洩露出去，但再晚一分鐘，小宇的真心話就會變成半夜的新笑柄。'
        }
      }
    },
    {
      nodeId: 'node_09',
      timeLabel: 'DAY 02 · 週日凌晨 01:35',
      location: '關燈的夏夜房間・冷藍螢幕光',
      title: '停不下來的凌晨公審與失控匿名帳',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s06.jpg',
          audio: 'xiaoyu/assets/voices/xy_n09.mp3',
          spokenLine: '「凌晨一點半了……為什麼還不放過我？星期一我真的還要去安親班嗎？」',
          innerTruth: '電風扇在黑夜裡一圈圈擺頭，螢幕藍光亮得眼睛發痛。我把自己關在房間裡、已經是暑假了，為什麼傷害還是能穿過門縫找到我？'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s06.jpg',
          audio: 'akai/assets/voices/ak_n09.mp3',
          spokenLine: '「等等……這誰開的匿名帳號啊？怎麼連恐嚇都出來了，這不是我發的啊！」',
          innerTruth: '凌晨一點半看見陌生匿名帳號刷出恐嚇留言，我握著手機的手第一次真正發抖——火是我點起來的，現在卻早就超出我能控制的範圍。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s06.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '半夜手機震動不停，群組裡的匿名帳號連「誰幫他說話就一起倒楣」都罵出來了。我在被窩裡看著螢幕，第一次覺得沉默也會讓人喘不過氣。'
        }
      }
    },
    {
      nodeId: 'node_14',
      timeLabel: 'DAY 03 · 週一 12:25',
      location: '安親班後側・悶熱水泥樓梯間',
      title: '同一座樓梯間裡的哭聲、門縫與衛生紙',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s11.jpg',
          audio: 'xiaoyu/assets/voices/xy_n14.mp3',
          spokenLine: '「媽……我沒有在逃避……我真的……快撐不住了……」',
          innerTruth: '我以為躲到沒人的水泥階梯就不會被任何人拍到了，卻連傳一則「我好累」給媽媽都怕被罵逃避，只能縮成一團把聲音死死摀住。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s11.jpg',
          audio: 'akai/assets/voices/ak_n14.mp3',
          spokenLine: '「他……他真的躲在樓梯間哭成這樣……我以為……真的只是開玩笑而已……」',
          innerTruth: '原本只是路過樓梯口，卻透過門縫看見縮在台階上顫抖的小宇。那一刻腦袋「嗡」地一聲空白——原來那些梗圖，真的把一個人壓垮成這樣。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s11.jpg',
          audio: 'axiang/assets/voices/ax_n14.mp3',
          spokenLine: '「小宇，衛生紙給你擦一下……別再看手機了，你不是一個人，我在這裡。」',
          innerTruth: '聽見門後壓抑的抽氣聲，我沒有轉身走開。遞出衛生紙的那一秒，我才知道原來不需要很會吵架，只要肯坐下來陪他，就能接住一個人。'
        }
      }
    },
    {
      nodeId: 'node_15',
      timeLabel: 'DAY 03 · 週一 16:40',
      location: '安親班樓下・午後悶熱騎樓',
      title: '踢瓶挑釁與高舉的錄影鏡頭',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s12.jpg',
          audio: 'xiaoyu/assets/voices/xy_n15.mp3',
          spokenLine: '「夠了沒有！不要再踢了！你為什麼一直拍我？把手機放下！」',
          innerTruth: '忍了整整四天，寶特瓶踢過來、鏡頭又對著我的臉狂拍，理智那根弦終於斷了——我當時完全沒想到，他們正等著截下我失控的那五秒。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s12.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '阿傑一邊踢瓶子一邊高舉手機錄影，周圍同學全圍上來看熱鬧。我知道這已經太超過了，可是當全場都在看我反應時，我卻像被釘在原地。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s12.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '我一眼就看出那是故意激怒小宇的錄影陷阱！一旦小宇動手，前面四天的霸凌就會被剪掉、反過來變成「小宇愛生氣亂推人」。'
        }
      }
    },
    {
      nodeId: 'node_19',
      timeLabel: 'DAY 04 · 週二 17:10',
      location: '暑假返校日黃昏・夕陽空教室',
      title: '27 人新群組與刺眼的「已讀 0」',
      perspectives: {
        xiaoyu: {
          scene: 'xiaoyu/assets/scenes/xy_s14.jpg',
          audio: 'xiaoyu/assets/voices/xy_n19.mp3',
          spokenLine: '「都過二十分鐘了……明明有二十七個人……怎麼連一個已讀都沒有……」',
          innerTruth: '教室裡只剩牆上時鐘的滴答聲。原來比起被罵、被笑，更讓人徹底心寒的，是全班像約好了一樣把你變成空氣——連一個已讀都不肯給。'
        },
        akai: {
          scene: 'akai/assets/scenes/ak_s14.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '手機跳出「六二快樂新天地（27）」的新群組，裡面獨獨少了小宇。大家還在熱鬧討論開學，我盯著那個剛好少 1 人的數字，胃部一陣發緊。'
        },
        axiang: {
          scene: 'axiang/assets/scenes/ax_s14.jpg',
          audio: null,
          spokenLine: null,
          innerTruth: '一邊是 27 人新群組叮咚作響，一邊是原本班群裡小宇二十分鐘前問作業的「已讀 0」。隔著走廊窗戶，我其實知道只要有一個人先回覆，那道冷牆就會出現裂縫。'
        }
      }
    }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function isTeacherDemoEnabled() {
    try {
      return localStorage.getItem(TEACHER_DEMO_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setTeacherDemoEnabled(flag) {
    try {
      localStorage.setItem(TEACHER_DEMO_KEY, flag ? '1' : '0');
    } catch (e) {}
  }

  function getCharacterStatus(charId) {
    const cfg = CHARACTERS[charId];
    if (!cfg) return { endingsCount: 0, exploredNodes: [], currentNodeId: null, hasSave: false, completed: false };
    const endings = readJson(cfg.unlockKey, []);
    const explored = readJson(cfg.exploreKey, { nodes: [], choices: {} });
    const save = readJson(cfg.saveKey, null);
    const endingsCount = Array.isArray(endings) ? endings.length : 0;
    const exploredNodes = explored && Array.isArray(explored.nodes) ? explored.nodes : [];
    return {
      endingsCount: endingsCount,
      exploredNodes: exploredNodes,
      currentNodeId: save && save.currentNodeId ? save.currentNodeId : null,
      hasSave: !!(save && save.currentNodeId),
      completed: endingsCount > 0
    };
  }

  /**
   * 判斷某位角色的某個交會節點是否已解鎖可顯示於「羅生門記憶迴響」
   * 條件（三擇一即解鎖，兼顧零暴雷與即時跨視角驚喜）：
   *  1) 教師開啟「羅生門教學全顯模式」
   *  2) 玩家已通關該角色至少 1 個結局
   *  3) 玩家已在該角色實際探索過該交會節點
   */
  function isPerspectiveMomentUnlocked(charId, nodeId) {
    if (isTeacherDemoEnabled()) return true;
    const st = getCharacterStatus(charId);
    if (st.completed) return true;
    return st.exploredNodes.indexOf(nodeId) !== -1;
  }

  function getMomentByNodeId(nodeId) {
    for (let i = 0; i < MOMENTS.length; i++) {
      if (MOMENTS[i].nodeId === nodeId) return MOMENTS[i];
    }
    return null;
  }

  function getSummaryStats() {
    const ids = ['xiaoyu', 'akai', 'axiang'];
    let completedChars = 0;
    let totalEndings = 0;
    let unlockedFragments = 0;
    const totalFragments = MOMENTS.length * 3;
    const byChar = {};

    ids.forEach(function (cid) {
      const st = getCharacterStatus(cid);
      byChar[cid] = st;
      if (st.completed) completedChars++;
      totalEndings += st.endingsCount;
    });

    MOMENTS.forEach(function (m) {
      ids.forEach(function (cid) {
        if (isPerspectiveMomentUnlocked(cid, m.nodeId)) unlockedFragments++;
      });
    });

    return {
      completedChars: completedChars,
      totalEndings: totalEndings,
      unlockedFragments: unlockedFragments,
      totalFragments: totalFragments,
      teacherDemo: isTeacherDemoEnabled(),
      byChar: byChar
    };
  }

  function clearAllStorage() {
    const keys = [TEACHER_DEMO_KEY];
    Object.keys(CHARACTERS).forEach(function (cid) {
      const c = CHARACTERS[cid];
      keys.push(c.saveKey, c.unlockKey, c.exploreKey, c.pledgeKey);
    });
    keys.forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  return {
    CHARACTERS: CHARACTERS,
    MOMENTS: MOMENTS,
    TEACHER_DEMO_KEY: TEACHER_DEMO_KEY,
    isTeacherDemoEnabled: isTeacherDemoEnabled,
    setTeacherDemoEnabled: setTeacherDemoEnabled,
    getCharacterStatus: getCharacterStatus,
    isPerspectiveMomentUnlocked: isPerspectiveMomentUnlocked,
    getMomentByNodeId: getMomentByNodeId,
    getSummaryStats: getSummaryStats,
    clearAllStorage: clearAllStorage
  };
})();
