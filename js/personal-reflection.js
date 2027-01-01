/**
 * 《六年二班・暑假最後五天》個人化反思模組（「回望這五天」）＋ 教師專用討論題綱面板
 *
 * 共用於 SEL 版（LearningAnalytics）與統一版（UnifiedAnalytics），無任何 SEL 耦合：
 *  1. 學生結局頁：呈現「你猶豫最久的一瞬間」＋ 4 道第一人稱深度反思問題（零劇透、零角色標籤）
 *     ＋ 每題 3 顆「句型開頭按鈕」＋ 本機自動暫存 ＋ 一鍵送出雲端資料庫。
 *  2. 教師總覽（密碼保護內）：集中收納原本的教師版課後引導討論題綱（小宇／阿凱／阿翔）
 *     與「匿名投影學生反思牆」。
 */

window.PersonalReflection = (function () {
  const QUESTIONS = {
    xiaoyu: [
      {
        key: 'q1',
        layer: '情緒錨點',
        question: '這五天裡，從「已讀 19」一直到「已讀 0」，哪一個畫面讓你覺得最孤單、最委屈？如果那時候有人坐在你旁邊，你最希望他先對你說什麼？',
        starters: ['最讓我覺得孤單的畫面是…', '我希望旁邊的人可以先跟我說…', '看到「已讀 0」的那一秒我覺得…'],
        placeholder: '照你真實的感覺寫 1～2 句就好，不用寫很多…'
      },
      {
        key: 'q2',
        layer: '信任與困惑',
        question: '面對小美私訊說「絕對會幫你保密」，還有週二老師急著要大家握手言和——當時你敢不敢相信大人或同學？為什麼「明明沒做錯，卻好像只能忍著」這麼讓人無力？',
        starters: ['面對小美的私訊，我當下覺得…', '我最猶豫要不要相信的是…', '讓人覺得無力的原因是…'],
        placeholder: '寫寫你當時覺得最難相信或最糾結的地方…'
      },
      {
        key: 'q3',
        layer: '自我覺察',
        question: '回頭看自己這五天做過的選擇，哪一個決定最讓你後悔？哪一個決定讓你慶幸自己守住了什麼？（沒有標準答案，照真實感覺寫就好）',
        starters: ['我有點後悔剛才選了…因為…', '我慶幸自己沒有放棄…', '如果可以重選一次，我想試試…'],
        placeholder: '沒有對錯，寫出你最真實的回想就好…'
      },
      {
        key: 'q4',
        layer: '微行動連結',
        question: '如果真實生活裡，你自己或朋友突然被放進「沒人回、都在笑」的群組裡，你願意第一個傳給哪一位信任的人？（可以是朋友、家人或老師）',
        starters: ['我第一個想找的是…因為…', '我會先跟對方說：…', '除了截圖留著，我也會試著…'],
        placeholder: '想想看你現實中真的做得到的一個小動作…'
      }
    ],
    akai: [
      {
        key: 'q1',
        layer: '動機誠實檢核',
        question: '週五下午按下「傳送」那一秒，老實說——你當時是「真的想傷害小宇」，還是只是覺得「這樣大家會覺得我很好笑、很罩」？',
        starters: ['老實說，我當時只是想…', '看到阿傑跟大家都在笑，我覺得…', '我那時候其實沒有想到…'],
        placeholder: '不需要裝乖，寫出當下最真實的念頭就好…'
      },
      {
        key: 'q2',
        layer: '轉折點回望',
        question: '在這五天裡，哪一個瞬間你第一次突然覺得「好像有點笑不出來了」？既然已經覺得怪怪的，當時是什麼拉住你，讓你沒辦法立刻喊停？',
        starters: ['我第一次笑不出來是在…', '當時拉住我不敢喊停的是…', '其實我心裡最怕的是…'],
        placeholder: '回想你開始覺得「有點超過」的那個畫面…'
      },
      {
        key: 'q3',
        layer: '責任與面子',
        question: '後來你想刪照片、按收回，甚至想說「隨便啦我道歉行了吧」，卻發現事情停不下來。「為了面子硬撐」和「承認自己做錯了」，哪一個當下比較丟臉？過了開學後呢？',
        starters: ['當下我覺得比較丟臉的是…', '但如果時間拉長到開學後…', '原來一句「開玩笑」最難收回的是…'],
        placeholder: '試著比較一下「當下」和「開學後」的感覺…'
      },
      {
        key: 'q4',
        layer: '微行動連結',
        question: '如果時光倒回週五 14:20，或者下次群組裡有人起鬨要貼同學醜照，哪一句短短的話（不用很兇），可以幫大家一起踩煞車？',
        starters: ['我可以輕鬆但清楚地說：…', '我不會跟著笑，我會先…', '如果是我不小心先傳了，我會…'],
        placeholder: '寫一句你平時真的說得出口的話…'
      }
    ],
    axiang: [
      {
        key: 'q1',
        layer: '真實恐懼辨識',
        question: '當群組裡大家都在笑、還有人說「下次換幫你做梗圖」的時候，你有沒有那一秒也想過「算了，不要管好了」？你當時最怕失去什麼？',
        starters: ['老實說，我那一秒有想過…', '我當時最怕的是…', '看到「下次換你」的時候我覺得…'],
        placeholder: '承認自己會害怕很正常，照真實感覺寫就好…'
      },
      {
        key: 'q2',
        layer: '沉默的重量',
        question: '在「沒說話、已讀沒回」的那幾個瞬間，你覺得自己算「沒參加」，還是其實無意中也幫了某個結果一把？當時站在看台或走道上的你，眼睛其實看見了誰？',
        starters: ['我覺得已讀沒回其實…', '當時我眼睛其實有看見小宇…', '站在中間那種感覺像是…'],
        placeholder: '寫寫你對「沒有說話」這件事的感受…'
      },
      {
        key: 'q3',
        layer: '勇氣與安全界線',
        question: '你發現硬碰硬嗆回去可能會讓自己也變成目標，而完全不理會良心又過不去。在這兩種之間，你剛剛選了什麼方式？有沒有更安全、又不會讓同學完全孤單的做法？',
        starters: ['我剛剛選的是…因為…', '我覺得比較安全又幫得上忙的做法是…', '如果找小雯或大人一起…'],
        placeholder: '不需要當孤單英雄，想想看更安全的方法…'
      },
      {
        key: 'q4',
        layer: '微行動連結',
        question: '想像開學後我們班群裡真的出現類似情況，即使你不方便在群組裡大聲講，你有沒有辦法私底下做哪一件「小小卻很溫暖」的事？',
        starters: ['我可以私訊問對方：…', '在安親班或走廊上，我可以…', '除了陪他說話，我還能幫忙…'],
        placeholder: '寫一件你真的做得到的小小行動…'
      }
    ]
  };

  // 教師專用（已移入密碼保護「教師總覽」內，避免學生端破梗）
  const TEACHER_GUIDE = {
    xiaoyu: {
      label: '小宇篇',
      subtitle: '被霸凌者視角・《無聲的已讀》',
      items: [
        {
          index: '01',
          title: '為什麼「只靠自己做對」還是好難？',
          question: '在小宇的暑假最後五天裡，就算他忍住怒氣、完整留存截圖證據（結局二），為什麼仍可能被全班拉進「27 人新群組」變成透明空氣？需要多出哪兩個關鍵力量，才能真正走向《開學前亮起的微光》（結局六）？',
          focus: '引導學生發現：被害者冷靜留證固然重要，但真正能扭轉局勢的，是「旁觀者願意打破沉默作證」與「家長、師長不草率結案的實質介入」。'
        },
        {
          index: '02',
          title: '暑假期間的「手機孤島」與數位足跡',
          question: '當網路霸凌發生在暑假、安親班與凌晨臥室裡，沒有上課鐘聲與走廊巡堂時，小宇面對「已讀 19」到「已讀 0」的焦慮有什麼不同？為什麼一句「開玩笑而已」會滾雪球到跨班外流？',
          focus: '貼近台灣小學生暑假使用手機的真實情境，討論截圖斷章取義、匿名留言板與冷暴力分群的傷害本質。'
        },
        {
          index: '03',
          title: '返校日的「形式化道歉」vs.「真正的修復」',
          question: '為什麼週二返校日門外急著要求「說聲對不起、握手言和」，反而讓阿凱五分鐘後罵出「抓耙子」並觸發 27 人排擠群組？如果是你，你希望老師和爸媽怎麼接住遭遇網路霸凌的孩子？',
          focus: '反思「少滑手機就沒事」、「各打五十大板」與「表面和解」的二次傷害，練習具體可行的求助與同理回應方式。'
        }
      ]
    },
    akai: {
      label: '阿凱篇',
      subtitle: '霸凌起頭者視角・《玩笑的重量》',
      items: [
        {
          index: '01',
          title: '「只是暑假開玩笑」與「網路霸凌」的界線在哪裡？',
          question: '週五下午 14:20 在國小操場，阿凱發圖時真的覺得只是在逗大家笑。當一個玩笑「只有旁觀者在笑，當事人卻感到丟臉害怕」，它還是玩笑嗎？',
          focus: '協助學生建立黃金準則：玩笑必須「雙方都覺得好笑」；一旦未經同意散播醜照、貼上綽號或對方已顯露不適，就是傷害與霸凌。'
        },
        {
          index: '02',
          title: '「面子」與「合群壓力」如何讓人騎虎難下？',
          question: '在週六凌晨或週一安親班樓梯間，阿凱明明已經發慌、知道太過分了，為什麼很多時候還是選擇嘴硬、附和或加入 27 人新群組？',
          focus: '讓學生看見加害與跟風背後的心理機制（怕丟臉、怕反過來被排擠），理解「敢在大家起鬨時喊停」才是真正的勇氣。'
        },
        {
          index: '03',
          title: '數位足跡的不可逆與開學前「真正的負責」',
          question: '阿凱試過按收回、刪自己相簿，為什麼傷害還是停不下來？對照《小宇暑假篇》與《阿凱暑假篇》，如果時光能倒回週五下午，怎麼做才算有擔當？',
          focus: '結合雙視角進行課後復盤：理解網路擴散的不可逆性，以及犯錯時「立刻停手、公開澄清、誠懇道歉並主動求助大人」的重要。'
        }
      ]
    },
    axiang: {
      label: '阿翔篇',
      subtitle: '旁觀者視角・《已讀的距離》',
      items: [
        {
          index: '01',
          title: '揭曉三視角身份：原來「旁觀者」才是左右結局的關鍵！',
          question: '體驗完小宇、阿凱與阿翔三個暑假版本後，為什麼小宇幾乎處處無力，阿凱在面子與起鬨裡騎虎難下，唯獨阿翔的選擇能真正扭轉整個暑假班群與開學教室的氣氛？',
          focus: '揭示本套三視角教材刻意「不提前告訴學生角色標籤」的用意，引導學生發現：在真實生活與班級群組裡，多數人都是像阿翔一樣的旁觀者，旁觀者的態度決定霸凌會熄滅還是失控。'
        },
        {
          index: '02',
          title: '四種旁觀反應：挺身、沉默、助長與害怕被波及',
          question: '在阿翔的故事裡，當阿凱威脅「下次幫你也做梗圖」、阿傑在騎樓錄影時，你心裡會害怕嗎？為什麼「孤身硬槓」容易讓砲火轉向自己，而「找小雯等盟友＋找師長與爸媽」卻能安全破局？',
          focus: '同理學生的真實恐懼，不道德綁架學生當孤膽英雄，而是教導具體、安全的挺身者策略：私下陪伴、留存時間軸截圖、號召其他同學表態、請師長與家長實質介入。'
        },
        {
          index: '03',
          title: '從「已讀 0」到「多說一句溫暖的話」',
          question: '如果開學後我們班群裡出現類似的醜照梗圖、綽號或排擠新群組，你可以做到哪一個具體行動，讓「無聲的已讀」不再發生？',
          focus: '引導全班共同擬定班級數位公約（不轉傳醜照、不加入排擠群組、看到不對勁主動私訊關心並留證通知師長）。'
        }
      ]
    }
  };

  function getAnalytics() {
    return window.LearningAnalytics || window.UnifiedAnalytics || null;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDraftKey(perspective) {
    const api = getAnalytics();
    const cur = api && api.getCurrentStudent ? api.getCurrentStudent() : null;
    const uid = (cur && cur.uid) ? cur.uid : 'anon';
    const ed = window.LearningAnalytics ? 'sel' : 'uni';
    return 'pr_draft_' + ed + '_' + uid + '_' + perspective;
  }

  function loadDraft(perspective) {
    try {
      const raw = localStorage.getItem(getDraftKey(perspective));
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveDraft(perspective, draft) {
    try {
      localStorage.setItem(getDraftKey(perspective), JSON.stringify(draft || {}));
    } catch (e) {}
  }

  /**
   * 從目前學生的作答紀錄中，自動抓出該視角「思考時間最久（最猶豫）」的一幕
   */
  function findMostHesitantDecision(perspective) {
    const api = getAnalytics();
    if (!api || !api.getCurrentStudent || !api.getAllRecords) return null;
    const cur = api.getCurrentStudent();
    if (!cur || !cur.uid || cur.isTeacherPreview) return null;
    const all = api.getAllRecords();
    const rec = all && all[cur.uid];
    if (!rec || !Array.isArray(rec.decisionLogs)) return null;

    const logs = rec.decisionLogs.filter(function (d) {
      return d && d.perspective === perspective && Number(d.thinkTimeSec) > 0;
    });
    if (logs.length === 0) return null;

    let best = logs[0];
    for (let i = 1; i < logs.length; i++) {
      if (Number(logs[i].thinkTimeSec) > Number(best.thinkTimeSec)) {
        best = logs[i];
      }
    }
    return best;
  }

  /**
   * 渲染學生結局頁的「回望這五天（我的反思）」面板
   */
  function renderStudentReflectionTab(container, perspective, opts) {
    if (!container) return;
    const qs = QUESTIONS[perspective] || QUESTIONS.xiaoyu;
    const draft = loadDraft(perspective);
    const hesitant = findMostHesitantDecision(perspective);
    const charName = perspective === 'akai' ? '阿凱' : (perspective === 'axiang' ? '阿翔' : '小宇');
    const hasPledgeWidget = !!(window.EmpathyFX && typeof window.EmpathyFX.renderPledgeTab === 'function');

    const hesitantHtml = hesitant
      ? '<div class="pr-hesitant-card">' +
          '<div class="pr-hesitant-kicker">' +
            '<span>⏱️ 系統幫你記住了｜你猶豫最久的一瞬間</span>' +
            '<span class="pr-hesitant-time">思考了 ' + Number(hesitant.thinkTimeSec).toFixed(1) + ' 秒</span>' +
          '</div>' +
          '<div class="pr-hesitant-title">' + escapeHtml((hesitant.nodeCode || hesitant.nodeId || '') + '｜' + (hesitant.nodeTitle || '')) + '</div>' +
          '<div class="pr-hesitant-choice">你最後選了 <strong>' + escapeHtml(hesitant.choiceKey || '') + '</strong>：' + escapeHtml(hesitant.choiceText || '') + '</div>' +
          '<div class="pr-hesitant-prompt">這一幕讓你停下來想了好一會兒——當時心裡是不是同時有兩種聲音在拉扯呢？</div>' +
        '</div>'
      : '<div class="pr-hesitant-card">' +
          '<div class="pr-hesitant-kicker"><span>⏱️ 回望這五天的心跳時刻</span></div>' +
          '<div class="pr-hesitant-prompt">閉上眼想一下：這五天裡，哪一幕最讓你停頓、最不想按下選擇鍵？帶著那個感覺回答下面四個小問題吧。</div>' +
        '</div>';

    const qCardsHtml = qs.map(function (q, idx) {
      const val = draft[q.key] || '';
      const chipsHtml = q.starters.map(function (st) {
        return '<button type="button" class="pr-starter-btn" data-target="' + q.key + '" data-starter="' + escapeHtml(st) + '">＋ ' + escapeHtml(st) + '</button>';
      }).join('');
      return (
        '<div class="pr-q-card">' +
          '<div class="pr-q-head">' +
            '<span class="pr-layer-badge">0' + (idx + 1) + ' · ' + escapeHtml(q.layer) + '</span>' +
          '</div>' +
          '<div class="pr-q-text">' + escapeHtml(q.question) + '</div>' +
          '<div class="pr-starters">' +
            '<span class="pr-starters-label">句型開頭：</span>' +
            chipsHtml +
          '</div>' +
          '<textarea id="pr-input-' + q.key + '" class="pr-textarea" data-qkey="' + q.key + '" maxlength="400" placeholder="' + escapeHtml(q.placeholder) + '">' + escapeHtml(val) + '</textarea>' +
        '</div>'
      );
    }).join('');

    const api = getAnalytics();
    const isTeacher = !!(api && api.isTeacherPreview && api.isTeacherPreview());

    container.innerHTML =
      '<div class="pr-wrap">' +
        '<p class="pr-intro">這四題<strong>沒有標準答案</strong>，也不是考試。請照你剛剛走完這五天最真實的感覺寫下 1～2 句就好；點擊「句型開頭」可以幫你更快開始。送出後會同步存給老師（課堂投影討論時會<strong>匿名顯示</strong>）。</p>' +
        hesitantHtml +
        qCardsHtml +
        '<div class="pr-footer-bar">' +
          '<div id="pr-status" class="pr-status">' + (draft._submittedAt ? '✓ 你已於 ' + escapeHtml(new Date(draft._submittedAt).toLocaleTimeString('zh-TW')) + ' 送出過反思，修改後可再次送出更新。' : '草稿會自動儲存在這台裝置，不用怕不小心關掉。') + '</div>' +
          '<button type="button" id="btn-pr-submit" class="pr-submit-btn">' + (isTeacher ? '💾 教師預覽暫存（不寫入雲端）' : '☁️ 送出我的反思給老師') + '</button>' +
        '</div>' +
        (hasPledgeWidget
          ? '<div class="pr-pledge-divider">' +
              '<div class="pr-pledge-section-head">' +
                '<div class="pr-pledge-section-title">💌 寫給' + charName + '的一句話</div>' +
                '<div class="pr-pledge-section-sub">把你剛剛的想法化成一句短短的話，做一張可以留存下來的微光行動卡。</div>' +
              '</div>' +
              '<div id="pr-pledge-embed"></div>' +
            '</div>'
          : '') +
      '</div>';

    if (hasPledgeWidget) {
      const pledgeHost = container.querySelector('#pr-pledge-embed');
      if (pledgeHost) {
        window.EmpathyFX.renderPledgeTab(pledgeHost, {
          perspective: perspective,
          endingTitle: (opts && opts.endingTitle) ? opts.endingTitle : ''
        });
        if (window.SelEngine && typeof window.SelEngine.enhancePledgeTab === 'function') {
          window.SelEngine.enhancePledgeTab(pledgeHost);
        }
      }
    }

    const statusEl = container.querySelector('#pr-status');
    const submitBtn = container.querySelector('#btn-pr-submit');

    function collectCurrentAnswers() {
      const next = Object.assign({}, loadDraft(perspective));
      qs.forEach(function (q) {
        const ta = container.querySelector('#pr-input-' + q.key);
        if (ta) next[q.key] = ta.value;
      });
      return next;
    }

    container.querySelectorAll('.pr-textarea').forEach(function (ta) {
      ta.addEventListener('input', function () {
        saveDraft(perspective, collectCurrentAnswers());
      });
    });

    container.querySelectorAll('.pr-starter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-target');
        const starter = btn.getAttribute('data-starter') || '';
        const ta = container.querySelector('#pr-input-' + key);
        if (!ta) return;
        const cleanStarter = starter.replace(/…$/, '');
        const cur = ta.value.trim();
        if (!cur) {
          ta.value = cleanStarter;
        } else if (cur.indexOf(cleanStarter) === -1) {
          ta.value = cur + '\n' + cleanStarter;
        }
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
        saveDraft(perspective, collectCurrentAnswers());
      });
    });

    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        const ans = collectCurrentAnswers();
        const nonEmpty = qs.filter(function (q) { return String(ans[q.key] || '').trim().length > 0; });
        if (nonEmpty.length === 0) {
          if (statusEl) {
            statusEl.className = 'pr-status warn';
            statusEl.textContent = '請至少在其中一題寫下一個想法（或點上面的句型開頭按鈕開始）喔！';
          }
          return;
        }

        ans._submittedAt = new Date().toISOString();
        saveDraft(perspective, ans);

        const summaryParts = nonEmpty.map(function (q) {
          return q.key.toUpperCase() + '：' + String(ans[q.key]).trim().replace(/\s+/g, ' ');
        });
        const summary = summaryParts.join('｜').slice(0, 390);
        const payload = {
          perspective: perspective,
          q1: String(ans.q1 || '').trim(),
          q2: String(ans.q2 || '').trim(),
          q3: String(ans.q3 || '').trim(),
          q4: String(ans.q4 || '').trim(),
          hesitantNodeId: hesitant ? (hesitant.nodeId || '') : '',
          hesitantNodeCode: hesitant ? (hesitant.nodeCode || '') : '',
          hesitantNodeTitle: hesitant ? (hesitant.nodeTitle || '') : '',
          hesitantThinkSec: hesitant ? Number(hesitant.thinkTimeSec) : null,
          hesitantChoiceKey: hesitant ? (hesitant.choiceKey || '') : '',
          hesitantChoiceText: hesitant ? (hesitant.choiceText || '') : '',
          submittedAt: ans._submittedAt
        };

        if (api && typeof api.recordInteraction === 'function') {
          api.recordInteraction(perspective, 'ending_reflection', 'personal_reflection_saved', summary, payload);
        }

        if (statusEl) {
          statusEl.className = 'pr-status saved';
          statusEl.textContent = isTeacher
            ? '✓ 教師預覽已暫存本機（不會混入學生雲端數據）。'
            : '✓ 謝謝你誠實寫下想法！反思已自動同步至雲端資料庫。';
        }
        submitBtn.textContent = '✓ 已送出反思（可繼續修改）';
        setTimeout(function () {
          submitBtn.textContent = isTeacher ? '💾 教師預覽暫存（不寫入雲端）' : '☁️ 更新並重新送出反思';
        }, 2600);
      });
    }
  }

  /**
   * 渲染教師專用「課後引導討論題綱」（僅放在密碼保護的教師總覽與教師面板中）
   */
  function renderTeacherGuidePanel(container, initialPerspective) {
    if (!container) return;
    let activeKey = (initialPerspective && TEACHER_GUIDE[initialPerspective]) ? initialPerspective : 'xiaoyu';

    function draw() {
      const g = TEACHER_GUIDE[activeKey];
      const tabsHtml = ['xiaoyu', 'akai', 'axiang'].map(function (k) {
        return '<button type="button" class="pr-guide-tab' + (k === activeKey ? ' active' : '') + '" data-gkey="' + k + '">' + TEACHER_GUIDE[k].label + '</button>';
      }).join('');
      const itemsHtml = g.items.map(function (it) {
        return (
          '<div class="pr-guide-item">' +
            '<div class="pr-guide-item-title">討論題綱 ' + it.index + '｜' + escapeHtml(it.title) + '</div>' +
            '<div class="pr-guide-item-q">' + escapeHtml(it.question) + '</div>' +
            '<div class="pr-guide-item-focus"><strong>教學引導重點：</strong>' + escapeHtml(it.focus) + '</div>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<div class="pr-teacher-guide">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<div>' +
              '<div style="font-size:13.5px;font-weight:800;color:#ddd6fe;">🎓 教師專用：原版課後教學引導討論題綱（已從學生端移入保護）</div>' +
              '<div style="font-size:11.6px;color:#94a3b8;margin-top:2px;">此區塊包含角色定位與教學重點，僅供教師於密碼驗證後投影帶討論。</div>' +
            '</div>' +
            '<div class="pr-guide-tabs">' + tabsHtml + '</div>' +
          '</div>' +
          '<div style="font-size:12px;color:#c4b5fd;font-weight:700;">' + escapeHtml(g.subtitle) + '</div>' +
          itemsHtml +
        '</div>';

      container.querySelectorAll('.pr-guide-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeKey = btn.getAttribute('data-gkey');
          draw();
        });
      });
    }

    draw();
  }

  /**
   * 章節內教師面板開啟教師版題綱獨立彈窗
   */
  function openTeacherGuideModal(initialPerspective) {
    let backdrop = document.getElementById('pr-teacher-guide-modal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'pr-teacher-guide-modal';
      backdrop.className = 'pr-modal-backdrop hidden';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML =
        '<div class="pr-modal-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
            '<strong style="font-size:16px;color:#ddd6fe;">教師專用討論題綱（投影版）</strong>' +
            '<button type="button" id="btn-pr-guide-close" class="hud-btn">✕ 關閉</button>' +
          '</div>' +
          '<div id="pr-guide-modal-body"></div>' +
        '</div>';
      document.body.appendChild(backdrop);
      backdrop.querySelector('#btn-pr-guide-close').addEventListener('click', function () {
        backdrop.classList.add('hidden');
      });
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    }
    renderTeacherGuidePanel(backdrop.querySelector('#pr-guide-modal-body'), initialPerspective);
    backdrop.classList.remove('hidden');
  }

  /**
   * 教師總覽雲端頁籤內：匿名投影學生個人反思牆
   */
  function renderAnonymousReflectionWall(container, interactions) {
    if (!container) return;
    const refs = (interactions || []).filter(function (it) {
      return it && it.action_type === 'personal_reflection_saved';
    });
    if (refs.length === 0) {
      container.innerHTML = '';
      return;
    }

    function povName(p) {
      return p === 'xiaoyu' ? '小宇篇' : (p === 'akai' ? '阿凱篇' : (p === 'axiang' ? '阿翔篇' : p));
    }

    const cards = refs.slice(0, 30).map(function (it) {
      const pl = (it.payload && typeof it.payload === 'object') ? it.payload : {};
      const lines = [];
      ['q1', 'q2', 'q3', 'q4'].forEach(function (k, idx) {
        if (pl[k] && String(pl[k]).trim()) {
          lines.push('<div><strong style="color:#7dd3fc;">Q' + (idx + 1) + '：</strong>' + escapeHtml(pl[k]) + '</div>');
        }
      });
      const bodyHtml = lines.length > 0 ? lines.join('') : '<div>' + escapeHtml(it.detail || '') + '</div>';
      const hesBadge = pl.hesitantNodeCode
        ? '<span>⏱️ ' + escapeHtml(pl.hesitantNodeCode) + ' (' + escapeHtml(pl.hesitantThinkSec) + 's)</span>'
        : '<span>匿名心聲</span>';
      return (
        '<div class="pr-wall-card">' +
          '<div class="pr-wall-meta"><span>' + escapeHtml(povName(it.perspective)) + '</span>' + hesBadge + '</div>' +
          bodyHtml +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="pr-wall-box">' +
        '<div style="font-size:12.5px;font-weight:800;color:#6ee7b7;">🪞 匿名投影：學生「回望這五天」心聲牆（共 ' + refs.length + ' 份，已隱藏姓名供課堂投影）</div>' +
        '<div class="pr-wall-grid">' + cards + '</div>' +
      '</div>';
  }

  return {
    QUESTIONS: QUESTIONS,
    TEACHER_GUIDE: TEACHER_GUIDE,
    findMostHesitantDecision: findMostHesitantDecision,
    renderStudentReflectionTab: renderStudentReflectionTab,
    renderTeacherGuidePanel: renderTeacherGuidePanel,
    openTeacherGuideModal: openTeacherGuideModal,
    renderAnonymousReflectionWall: renderAnonymousReflectionWall
  };
})();
