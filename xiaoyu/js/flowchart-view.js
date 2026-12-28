/**
 * 《六年二班・暑假最後五天》互動劇情分支圖引擎（FLOWCHART // 互動劇情分支圖）
 * - 自動解析 window.STORY_DATA 24 節點、96 抉擇與 6 大結局，繪製橫向藍圖網格與平滑 SVG 貝茲曲線
 * - 支援三種探索狀態：本次路徑（發光實線）、曾探索（已解鎖實線）、未解鎖（??? 虛線卡片）
 * - 支援滑鼠拖曳平移、章節快捷跳轉、點擊任意節點／分支檢視底部詳細資訊、教師一鍵全展開
 */

window.FlowchartView = (function () {
  const CHAPTER_LABELS = {
    day1: '第一日',
    night1: '第一夜',
    day2: '第二日',
    day3: '第三日',
    day4: '第四日',
    day5: '終幕'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function truncate(str, maxLen) {
    const s = String(str || '').trim();
    return s.length > maxLen ? s.slice(0, maxLen) + '…' : s;
  }

  function getChapterTagForNode(DATA, nodeId) {
    let cur = 'day1';
    for (let i = 0; i < DATA.NODE_ORDER.length; i++) {
      const id = DATA.NODE_ORDER[i];
      const n = DATA.NODES[id];
      if (n && n.chapter) cur = n.chapter;
      if (id === nodeId) break;
    }
    return { key: cur, label: CHAPTER_LABELS[cur] || '劇情' };
  }

  function formatDeltaSummary(delta, choice) {
    if (!delta && !choice.clearEvidence) return '';
    const d = delta || {};
    const parts = [];
    if (d.helplessness) parts.push('無助 ' + (d.helplessness > 0 ? '+' : '') + d.helplessness + '%');
    if (d.disappointment) parts.push('失望 ' + (d.disappointment > 0 ? '+' : '') + d.disappointment + '%');
    if (choice.clearEvidence) parts.push('證據歸零');
    else if (d.evidence) parts.push('截圖證據 +' + d.evidence);
    if (d.guilt) parts.push('罪惡感 ' + (d.guilt > 0 ? '+' : '') + d.guilt + '%');
    if (d.ego) parts.push('面子壓力 ' + (d.ego > 0 ? '+' : '') + d.ego + '%');
    if (d.footprint) parts.push('數位足跡 +' + d.footprint);
    if (d.conscience) parts.push('內心掙扎 ' + (d.conscience > 0 ? '+' : '') + d.conscience + '%');
    if (d.risk) parts.push('波及風險 ' + (d.risk > 0 ? '+' : '') + d.risk + '%');
    if (d.courage) parts.push('聲援行動 +' + d.courage);
    return parts.join(' · ');
  }

  /**
   * 建構固定 24 節點拓樸欄位（所有三篇暑假版共用一致的 24 節點＋6 結局結構）
   * - 單節點列後接 4 張堆疊選項卡（如示意圖）；平行分支列（02A/02B、12/13/14）於節點卡內嵌 4 顆可點擊選項徽章以維持緊湊高度
   */
  function buildTopology(DATA) {
    const columns = [];

    function pushSingleNodeWithChoices(nodeId) {
      const node = DATA.NODES[nodeId];
      if (!node) return;
      const chTag = getChapterTagForNode(DATA, nodeId);
      columns.push({
        type: 'nodes',
        chapterKey: chTag.key,
        items: [{ kind: 'node', id: nodeId, node: node, chapterLabel: chTag.label, inlineChoices: false }]
      });
      columns.push({
        type: 'choices',
        chapterKey: chTag.key,
        parentNodeId: nodeId,
        items: (node.choices || []).map(function (ch) {
          return {
            kind: 'choice',
            id: nodeId + ':' + ch.key,
            nodeId: nodeId,
            choice: ch,
            chapterLabel: chTag.label
          };
        })
      });
    }

    function pushParallelNodes(nodeIds) {
      const firstTag = getChapterTagForNode(DATA, nodeIds[0]);
      columns.push({
        type: 'branch-nodes',
        chapterKey: firstTag.key,
        items: nodeIds
          .filter(function (id) { return !!DATA.NODES[id]; })
          .map(function (id) {
            const tag = getChapterTagForNode(DATA, id);
            return { kind: 'node', id: id, node: DATA.NODES[id], chapterLabel: tag.label, inlineChoices: true };
          })
      });
    }

    pushSingleNodeWithChoices('node_01');
    pushParallelNodes(['node_02a', 'node_02b']);

    ['node_03', 'node_04', 'node_05', 'node_06', 'node_07', 'node_08', 'node_09', 'node_10', 'node_11', 'node_12_hub']
      .forEach(pushSingleNodeWithChoices);

    pushParallelNodes(['node_12', 'node_13', 'node_14']);

    ['node_15', 'node_16', 'node_17', 'node_18', 'node_19', 'node_20', 'node_21', 'node_22']
      .forEach(pushSingleNodeWithChoices);

    const endingIds = Object.keys(DATA.ENDINGS);
    columns.push({
      type: 'endings',
      chapterKey: 'day5',
      items: endingIds.map(function (eid) {
        return { kind: 'ending', id: eid, ending: DATA.ENDINGS[eid], chapterLabel: '終幕結局' };
      })
    });

    return columns;
  }

  /**
   * 渲染互動劇情分支圖到指定容器
   * @param {HTMLElement} container
   * @param {Object} opts
   *   - data: window.STORY_DATA
   *   - state: 當前遊戲 state（含 history）
   *   - explored: { nodes: string[], choices: string[] }
   *   - unlockedEndings: string[]
   *   - currentEndingId: string | null
   *   - themeAccent: string
   *   - onJumpNode: function(nodeId) (可選)
   */
  function render(container, opts) {
    if (!container || !opts || !opts.data) return;
    const DATA = opts.data;
    const state = opts.state || { history: [] };
    const explored = opts.explored || { nodes: [], choices: [] };
    const unlockedEndings = Array.isArray(opts.unlockedEndings) ? opts.unlockedEndings : [];
    const currentEndingId = opts.currentEndingId || null;

    let teacherRevealAll = !!opts.revealAll;

    // 從 state.history 還原「本次路徑」經過的節點與選項
    const currentNodes = {};
    const currentChoices = {};
    const codeToId = {};
    DATA.NODE_ORDER.forEach(function (id) {
      const n = DATA.NODES[id];
      if (n) codeToId[n.code] = id;
    });
    (state.history || []).forEach(function (h) {
      const nid = codeToId[h.nodeCode];
      if (nid) {
        currentNodes[nid] = true;
        if (h.choiceKey && h.choiceKey !== '-') {
          currentChoices[nid + ':' + h.choiceKey] = true;
        }
      }
    });

    const expNodes = {};
    (explored.nodes || []).forEach(function (id) { expNodes[id] = true; });
    Object.keys(currentNodes).forEach(function (id) { expNodes[id] = true; });

    const expChoices = {};
    (explored.choices || []).forEach(function (k) { expChoices[k] = true; });
    Object.keys(currentChoices).forEach(function (k) { expChoices[k] = true; });

    const expEndings = {};
    unlockedEndings.forEach(function (eid) { expEndings[eid] = true; });
    if (currentEndingId) expEndings[currentEndingId] = true;

    const totalNodes = DATA.NODE_ORDER.length;
    let totalChoices = 0;
    DATA.NODE_ORDER.forEach(function (id) {
      if (DATA.NODES[id] && Array.isArray(DATA.NODES[id].choices)) {
        totalChoices += DATA.NODES[id].choices.length;
      }
    });
    const totalEndings = Object.keys(DATA.ENDINGS).length;
    const totalDiscoverable = totalNodes + totalChoices + totalEndings;
    const discoveredCount =
      Object.keys(expNodes).length + Object.keys(expChoices).length + Object.keys(expEndings).length;
    const progressPct = Math.min(100, Math.round((discoveredCount / Math.max(1, totalDiscoverable)) * 100));

    const columns = buildTopology(DATA);

    // 計算座標幾何
    const NODE_W = 204;
    const BRANCH_NODE_W = 228;
    const CHOICE_W = 196;
    const ENDING_W = 216;
    const COL_GAP = 56;
    const PAD_X = 30;
    const PAD_Y = 26;
    const CANVAS_H = 492;

    const itemRects = {}; // key -> { x, y, w, h, cx, cy, status, meta }
    const chapterAnchorX = {};
    let curX = PAD_X;

    columns.forEach(function (col) {
      if (typeof chapterAnchorX[col.chapterKey] === 'undefined') {
        chapterAnchorX[col.chapterKey] = Math.max(0, curX - 24);
      }

      const colW =
        col.type === 'choices'
          ? CHOICE_W
          : col.type === 'branch-nodes'
          ? BRANCH_NODE_W
          : col.type === 'endings'
          ? ENDING_W
          : NODE_W;

      const count = col.items.length;
      const cardH =
        col.type === 'endings'
          ? 64
          : col.type === 'branch-nodes'
          ? count >= 3
            ? 122
            : 132
          : col.type === 'choices'
          ? 86
          : 92;

      const gapY =
        col.type === 'endings'
          ? 12
          : col.type === 'branch-nodes'
          ? 24
          : 18;

      const groupH = count * cardH + Math.max(0, count - 1) * gapY;
      const startY = Math.max(PAD_Y, Math.round((CANVAS_H - groupH) / 2));

      col.items.forEach(function (item, idx) {
        const y = startY + idx * (cardH + gapY);
        itemRects[item.id] = {
          x: curX,
          y: y,
          w: colW,
          h: cardH,
          cx: curX + colW / 2,
          cy: y + cardH / 2,
          colType: col.type,
          item: item
        };
      });

      curX += colW + COL_GAP;
    });

    const totalW = curX - COL_GAP + PAD_X;

    function getStatus(item) {
      if (item.kind === 'node') {
        if (currentNodes[item.id]) return 'current';
        if (expNodes[item.id] || teacherRevealAll) return 'explored';
        return 'locked';
      }
      if (item.kind === 'choice') {
        if (currentChoices[item.id]) return 'current';
        if (expChoices[item.id] || teacherRevealAll) return 'explored';
        return 'locked';
      }
      if (item.kind === 'ending') {
        if (item.id === currentEndingId) return 'current';
        if (expEndings[item.id] || teacherRevealAll) return 'explored';
        return 'locked';
      }
      return 'locked';
    }

    function buildEdges() {
      const edges = [];
      function addEdge(fromKey, toKey, stateLevel) {
        const a = itemRects[fromKey];
        const b = itemRects[toKey];
        if (!a || !b) return;
        edges.push({
          x1: a.x + a.w,
          y1: a.cy,
          x2: b.x,
          y2: b.cy,
          level: stateLevel
        });
      }

      // 1. 單節點 -> 4 選項 -> 目標節點
      columns.forEach(function (col) {
        if (col.type === 'choices') {
          const pId = col.parentNodeId;
          col.items.forEach(function (chItem) {
            const chKey = chItem.id;
            const st = getStatus(chItem);
            addEdge(pId, chKey, st);

            if (chItem.choice.isFinal) {
              Object.keys(DATA.ENDINGS).forEach(function (eid) {
                const isCur = currentChoices[chKey] && eid === currentEndingId;
                const isExp = (expChoices[chKey] && expEndings[eid]) || teacherRevealAll;
                addEdge(chKey, eid, isCur ? 'current' : isExp ? 'explored' : 'locked');
              });
            } else if (chItem.choice.next && itemRects[chItem.choice.next]) {
              const targetId = chItem.choice.next;
              const isCur = currentChoices[chKey] && currentNodes[targetId];
              const isExp = (expChoices[chKey] && expNodes[targetId]) || teacherRevealAll;
              addEdge(chKey, targetId, isCur ? 'current' : isExp ? 'explored' : 'locked');
            }
          });
        } else if (col.type === 'branch-nodes') {
          // 平行分支節點直接連到下一匯流節點
          col.items.forEach(function (nItem) {
            const seenNext = {};
            (nItem.node.choices || []).forEach(function (ch) {
              if (!ch.next || seenNext[ch.next] || !itemRects[ch.next]) return;
              seenNext[ch.next] = true;
              const isCur = currentNodes[nItem.id] && currentNodes[ch.next];
              const isExp = (expNodes[nItem.id] && expNodes[ch.next]) || teacherRevealAll;
              addEdge(nItem.id, ch.next, isCur ? 'current' : isExp ? 'explored' : 'locked');
            });
          });
        }
      });

      return edges;
    }

    function drawTree() {
      const edges = buildEdges();
      // 先畫 locked、再畫 explored、最後畫 current 確保本次路徑發光線永遠在最上層
      const orderMap = { locked: 0, explored: 1, current: 2 };
      edges.sort(function (a, b) { return orderMap[a.level] - orderMap[b.level]; });

      const pathsHtml = edges
        .map(function (e) {
          const dx = Math.max(26, (e.x2 - e.x1) * 0.52);
          const d =
            'M ' + e.x1.toFixed(1) + ' ' + e.y1.toFixed(1) +
            ' C ' + (e.x1 + dx).toFixed(1) + ' ' + e.y1.toFixed(1) +
            ', ' + (e.x2 - dx).toFixed(1) + ' ' + e.y2.toFixed(1) +
            ', ' + e.x2.toFixed(1) + ' ' + e.y2.toFixed(1);
          return '<path class="fc-edge fc-edge-' + e.level + '" d="' + d + '" />';
        })
        .join('');

      const cardsHtml = Object.keys(itemRects)
        .map(function (key) {
          const r = itemRects[key];
          const item = r.item;
          const status = getStatus(item);
          const isUnlocked = status !== 'locked';
          const badgeText =
            status === 'current'
              ? '● 本次路徑'
              : status === 'explored'
              ? '◇ 已解鎖'
              : '未探索';

          let bodyHtml = '';
          if (item.kind === 'node') {
            const titleText = isUnlocked ? item.node.title : '???';
            const subCode = item.chapterLabel + ' · ' + item.node.code;
            let inlineHtml = '';
            if (item.inlineChoices) {
              inlineHtml =
                '<div class="fc-inline-choices">' +
                (item.node.choices || [])
                  .map(function (ch) {
                    const ck = item.id + ':' + ch.key;
                    const cSt = currentChoices[ck]
                      ? 'current'
                      : expChoices[ck] || teacherRevealAll
                      ? 'explored'
                      : 'locked';
                    return (
                      '<button type="button" class="fc-mini-chip fc-mini-' + cSt + '" data-fc-key="' + escapeHtml(ck) + '" title="' +
                      (cSt === 'locked' ? '未探索分支' : escapeHtml(ch.text)) + '">' +
                      (cSt === 'locked' ? ch.key + ' ?' : ch.key + ' ✓') +
                      '</button>'
                    );
                  })
                  .join('') +
                '</div>';
            }
            bodyHtml =
              '<div class="fc-card-top"><span class="fc-card-kicker">' + escapeHtml(subCode) + '</span><span class="fc-card-badge">' + badgeText + '</span></div>' +
              '<div class="fc-card-title">' + escapeHtml(truncate(titleText, 24)) + '</div>' +
              inlineHtml;
          } else if (item.kind === 'choice') {
            const titleText = isUnlocked ? truncate(item.choice.text, 22) : '???';
            bodyHtml =
              '<div class="fc-card-top"><span class="fc-card-kicker">' + escapeHtml(item.chapterLabel) + ' · 選項 ' + escapeHtml(item.choice.key) + '</span><span class="fc-card-badge">' + badgeText + '</span></div>' +
              '<div class="fc-card-title fc-card-choice-title">' + escapeHtml(titleText) + '</div>';
          } else if (item.kind === 'ending') {
            const titleText = isUnlocked ? item.ending.title : '《？？？》';
            bodyHtml =
              '<div class="fc-card-top"><span class="fc-card-kicker">' + escapeHtml(item.ending.number) + '</span><span class="fc-card-badge">' + (status === 'current' ? '● 本次結局' : badgeText) + '</span></div>' +
              '<div class="fc-card-title">' + escapeHtml(titleText) + '</div>';
          }

          return (
            '<div class="fc-card fc-kind-' + item.kind + ' fc-state-' + status + '" data-fc-key="' + escapeHtml(key) + '" ' +
            'style="left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;" tabindex="0" role="button">' +
            bodyHtml +
            '</div>'
          );
        })
        .join('');

      const dayButtonsHtml = [
        { key: 'day1', label: '第一日・週五' },
        { key: 'night1', label: '第一夜・書桌' },
        { key: 'day2', label: '第二日・凌晨' },
        { key: 'day3', label: '第三日・週一' },
        { key: 'day4', label: '第四日・返校日' },
        { key: 'day5', label: '終幕與 6 結局' }
      ]
        .map(function (d) {
          return '<button type="button" class="fc-day-jump" data-day-x="' + (chapterAnchorX[d.key] || 0) + '">' + d.label + '</button>';
        })
        .join('');

      container.innerHTML =
        '<div class="fc-shell">' +
          '<div class="fc-header">' +
            '<div class="fc-header-left">' +
              '<div class="fc-eyebrow"><span class="fc-eyebrow-dot"></span>FLOWCHART // 互動劇情分支圖</div>' +
              '<div class="fc-title-row">' +
                '<h3 class="fc-heading">劇情流程圖</h3>' +
                '<span class="fc-progress-text">探索進度 <strong>' + progressPct + '%</strong>（' + discoveredCount + '/' + totalDiscoverable + '）・已解鎖 <strong>' + Object.keys(expEndings).length + '/' + totalEndings + '</strong> 結局</span>' +
              '</div>' +
            '</div>' +
            '<div class="fc-header-right">' +
              '<div class="fc-legend">' +
                '<span class="fc-leg-item"><i class="fc-dot current"></i>本次路徑</span>' +
                '<span class="fc-leg-item"><i class="fc-dot explored"></i>曾探索</span>' +
                '<span class="fc-leg-item"><i class="fc-dot locked"></i>??? 未解鎖</span>' +
              '</div>' +
              '<button type="button" id="fc-btn-reveal-all" class="hud-btn ' + (teacherRevealAll ? 'active' : '') + '">' +
                (teacherRevealAll ? '恢復探索迷霧' : '教師模式：全部展開') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="fc-day-bar">' +
            '<span class="fc-day-bar-label">章節快跳（支援按住滑鼠拖曳捲動）：</span>' +
            dayButtonsHtml +
          '</div>' +
          '<div class="fc-viewport" id="fc-viewport">' +
            '<div class="fc-canvas" style="width:' + totalW + 'px;height:' + CANVAS_H + 'px;">' +
              '<svg class="fc-svg" width="' + totalW + '" height="' + CANVAS_H + '" viewBox="0 0 ' + totalW + ' ' + CANVAS_H + '">' +
                pathsHtml +
              '</svg>' +
              cardsHtml +
            '</div>' +
          '</div>' +
          '<div class="fc-inspector" id="fc-inspector"></div>' +
        '</div>';

      const viewport = container.querySelector('#fc-viewport');
      const inspector = container.querySelector('#fc-inspector');
      const btnReveal = container.querySelector('#fc-btn-reveal-all');

      if (btnReveal) {
        btnReveal.addEventListener('click', function () {
          teacherRevealAll = !teacherRevealAll;
          drawTree();
        });
      }

      container.querySelectorAll('.fc-day-jump').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const targetX = Number(btn.getAttribute('data-day-x')) || 0;
          viewport.scrollTo({ left: targetX, behavior: 'smooth' });
        });
      });

      // 滑鼠按住拖曳橫向捲動（使用 pointer capture 避免重複註冊 window listener）
      let isDragging = false;
      let startX = 0;
      let startScroll = 0;
      viewport.addEventListener('mousedown', function (e) {
        if (e.target.closest('.fc-mini-chip')) return;
        isDragging = true;
        startX = e.pageX - viewport.offsetLeft;
        startScroll = viewport.scrollLeft;
        viewport.classList.add('dragging');
      });
      function endDrag() {
        isDragging = false;
        if (viewport) viewport.classList.remove('dragging');
      }
      viewport.addEventListener('mouseup', endDrag);
      viewport.addEventListener('mouseleave', endDrag);
      viewport.addEventListener('mousemove', function (e) {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - viewport.offsetLeft;
        viewport.scrollLeft = startScroll - (x - startX) * 1.2;
      });

      function showInspector(key) {
        container.querySelectorAll('.fc-card.selected, .fc-mini-chip.selected').forEach(function (n) {
          n.classList.remove('selected');
        });
        const activeEl = container.querySelector('[data-fc-key="' + key + '"]');
        if (activeEl) activeEl.classList.add('selected');

        // 判斷是節點、選項還是結局
        if (key.indexOf(':') !== -1) {
          const parts = key.split(':');
          const nid = parts[0];
          const cKey = parts[1];
          const node = DATA.NODES[nid];
          const ch = node && (node.choices || []).find(function (c) { return c.key === cKey; });
          const chTag = getChapterTagForNode(DATA, nid);
          const unlocked = !!currentChoices[key] || !!expChoices[key] || teacherRevealAll;
          if (!unlocked || !ch) {
            inspector.innerHTML =
              '<div class="fc-insp-kicker">' + escapeHtml(chTag.label) + ' // 未解鎖抉擇分支</div>' +
              '<div class="fc-insp-title">？？？尚未探索的選擇</div>' +
              '<div class="fc-insp-desc">你尚未在 ' + escapeHtml(node ? node.code : '') + ' 嘗試過這個選項。重新體驗並做出不同決定，即可點亮此分支路徑與後果。</div>';
            return;
          }
          const deltaStr = formatDeltaSummary(ch.delta, ch);
          const fbText = typeof ch.dynamicFeedback === 'function' ? ch.dynamicFeedback(state) : ch.feedback;
          inspector.innerHTML =
            '<div class="fc-insp-top">' +
              '<div>' +
                '<div class="fc-insp-kicker">' + escapeHtml(chTag.label) + ' // ' + escapeHtml(node.code) + ' 抉擇 [' + escapeHtml(ch.key) + ']' + (currentChoices[key] ? ' · 本次選擇' : ' · 曾探索') + '</div>' +
                '<div class="fc-insp-title">' + escapeHtml(ch.text) + '</div>' +
              '</div>' +
              (deltaStr ? '<span class="fc-insp-delta">' + escapeHtml(deltaStr) + '</span>' : '') +
            '</div>' +
            '<div class="fc-insp-desc">' + escapeHtml(fbText || ch.toast || '') + '</div>';
          return;
        }

        if (DATA.ENDINGS[key]) {
          const end = DATA.ENDINGS[key];
          const unlocked = key === currentEndingId || !!expEndings[key] || teacherRevealAll;
          if (!unlocked) {
            inspector.innerHTML =
              '<div class="fc-insp-kicker">終幕結局 // ' + escapeHtml(end.number) + ' · 未解鎖</div>' +
              '<div class="fc-insp-title">《？？？》</div>' +
              '<div class="fc-insp-desc">解鎖線索：' + escapeHtml(end.conditionHint) + '</div>';
            return;
          }
          inspector.innerHTML =
            '<div class="fc-insp-kicker">終幕結局 // ' + escapeHtml(end.number) + '・' + escapeHtml(end.subtitle) + (key === currentEndingId ? ' · 本次達成' : '') + '</div>' +
            '<div class="fc-insp-title">' + escapeHtml(end.title) + '</div>' +
            '<div class="fc-insp-desc">' + escapeHtml(end.body) + '</div>';
          return;
        }

        if (DATA.NODES[key]) {
          const node = DATA.NODES[key];
          const chTag = getChapterTagForNode(DATA, key);
          const unlocked = !!currentNodes[key] || !!expNodes[key] || teacherRevealAll;
          if (!unlocked) {
            inspector.innerHTML =
              '<div class="fc-insp-kicker">' + escapeHtml(chTag.label) + ' // 未解鎖劇情節點</div>' +
              '<div class="fc-insp-title">？？？尚未抵達此場景</div>' +
              '<div class="fc-insp-desc">在前一個分流節點選擇其他方向，即可探索這段隱藏劇情分支。</div>';
            return;
          }
          const mono =
            typeof node.dynamicMonologue === 'function'
              ? node.dynamicMonologue(state).join('')
              : Array.isArray(node.monologueLines)
              ? node.monologueLines.join('')
              : (node.monologue || '');
          const jumpHtml =
            typeof opts.onJumpNode === 'function'
              ? '<button type="button" class="hud-btn fc-jump-btn" data-jump-node="' + escapeHtml(key) + '">↺ 從此節點重新抉擇</button>'
              : '';
          inspector.innerHTML =
            '<div class="fc-insp-top">' +
              '<div>' +
                '<div class="fc-insp-kicker">' + escapeHtml(chTag.label) + ' // 關鍵抉擇點 · ' + escapeHtml(node.code) + ' · ' + escapeHtml(node.time) + '｜' + escapeHtml(node.location) + '</div>' +
                '<div class="fc-insp-title">' + escapeHtml(node.title) + '</div>' +
              '</div>' +
              jumpHtml +
            '</div>' +
            '<div class="fc-insp-desc">' + escapeHtml(mono) + '</div>';

          const jBtn = inspector.querySelector('.fc-jump-btn');
          if (jBtn && typeof opts.onJumpNode === 'function') {
            jBtn.addEventListener('click', function () {
              opts.onJumpNode(key);
            });
          }
        }
      }

      container.querySelectorAll('.fc-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
          const mini = e.target.closest('.fc-mini-chip');
          if (mini) {
            e.stopPropagation();
            showInspector(mini.getAttribute('data-fc-key'));
            return;
          }
          showInspector(card.getAttribute('data-fc-key'));
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showInspector(card.getAttribute('data-fc-key'));
          }
        });
      });

      // 預設聚焦：若本次達成結局則預選本次結局或 node_01，並捲動到起點讓玩家一目了然
      showInspector(currentEndingId && expEndings[currentEndingId] ? 'node_01' : 'node_01');
    }

    drawTree();
  }

  return {
    render
  };
})();
