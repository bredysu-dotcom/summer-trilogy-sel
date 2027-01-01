/**
 * 《六年二班・暑假最後五天（SEL 融入版）》學生登入、Supabase 雲端同步與學習歷程分析引擎
 *
 * 核心能力：
 *  1. 學生登入介面（班級、學號、姓名）＋ 學號姓名防誤覆蓋核對 ＋ 跨電腦雲端進度自動還原 ＋ 教師預覽模式。
 *  2. 雙軌儲存架構：本機 localStorage 即時備援 ＋ Supabase PostgreSQL 雲端資料庫即時自動寫入（含斷線補送佇列）。
 *  3. 完整追蹤三視角（xiaoyu / akai / axiang）體驗歷程：
 *     - 每次體驗場次（learning_sessions）與首次／最新結局（perspective_summaries）
 *     - 每題決策選項、0.1 秒精度思考時間、心理指標與 CASEL 五向度變化（decision_logs）
 *     - 全部 SEL 體感微互動（sel_interactions）與質性反思、情緒日記、STOP 承諾卡（student_reflections）
 *  4. 教師雲端學習分析中心：密碼驗證即時查詢全班／全校雲端資料庫、依班級篩選、KPI 卡片、最猶豫節點排行，
 *     並提供 4 種 Excel UTF-8 BOM CSV / JSON 一鍵匯出，亦保留本機備援檢視。
 */

window.LearningAnalytics = (function () {
  // Supabase 專案公開連線設定（僅使用 Publishable Key，原始資料表皆受 RLS 與 REVOKE 保護）
  const SUPABASE_URL = 'https://nqthnxyggsvmybojkeof.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fDWtK_P6fdrx0tulaWFXPg_dHm00jIy';

  const CURRENT_STUDENT_KEY = 'sel_summer_current_student_v1';
  const ALL_RECORDS_KEY = 'sel_summer_analytics_records_v1';
  const CLOUD_QUEUE_KEY = 'sel_summer_cloud_queue_v1';
  const TEACHER_PASS_SESSION_KEY = 'sel_summer_teacher_pass_v1';
  const PERSPECTIVE_ACCESS_KEY = 'sel_summer_perspective_access_v1';

  const PROGRESS_KEYS = [
    'sel_summer_xiaoyu_save_v1', 'sel_summer_xiaoyu_endings_v1', 'sel_summer_xiaoyu_explored_v1', 'sel_summer_xiaoyu_pledge_v1',
    'sel_summer_akai_save_v1',   'sel_summer_akai_endings_v1',   'sel_summer_akai_explored_v1',   'sel_summer_akai_pledge_v1',
    'sel_summer_axiang_save_v1', 'sel_summer_axiang_endings_v1', 'sel_summer_axiang_explored_v1', 'sel_summer_axiang_pledge_v1'
  ];

  let activeNodeEnterMs = 0;
  let activeSessionId = null;
  let activePerspective = null;
  let activeStepOrder = 0;
  let loginListeners = [];
  let accessListeners = [];
  let cloudSyncState = 'idle'; // idle | syncing | synced | offline
  let flushInProgress = false;
  let cloudWriteChain = Promise.resolve();
  let lastCloudTeacherData = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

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

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function makeStudentUid(className, studentId) {
    return String(className || '').trim().toLowerCase() + '::' + String(studentId || '').trim().toLowerCase();
  }

  function getCurrentStudent() {
    return readJson(CURRENT_STUDENT_KEY, null);
  }

  function isLoggedIn() {
    const cur = getCurrentStudent();
    return !!(cur && cur.uid);
  }

  function isTeacherPreview() {
    const cur = getCurrentStudent();
    return !!(cur && cur.isTeacherPreview);
  }

  function isTeacherAuthorized() {
    return isTeacherPreview() || !!getSavedTeacherPass();
  }

  function getAllRecords() {
    const map = readJson(ALL_RECORDS_KEY, {});
    return (map && typeof map === 'object' && !Array.isArray(map)) ? map : {};
  }

  function saveAllRecords(map) {
    writeJson(ALL_RECORDS_KEY, map);
  }

  function collectCurrentProgressSnapshot() {
    const snap = {};
    PROGRESS_KEYS.forEach(function (k) {
      try {
        const v = localStorage.getItem(k);
        if (v !== null) snap[k] = v;
      } catch (e) {}
    });
    return snap;
  }

  function applyProgressSnapshotToLocal(snap) {
    if (!snap || typeof snap !== 'object') return false;
    let restoredAny = false;
    PROGRESS_KEYS.forEach(function (k) {
      if (typeof snap[k] === 'string' && snap[k].length > 0) {
        try {
          localStorage.setItem(k, snap[k]);
          restoredAny = true;
        } catch (e) {}
      }
    });
    return restoredAny;
  }

  // =========================================================================
  // Supabase REST RPC 輕量客戶端（零外部 CDN 依賴，支援斷線補送佇列）
  // =========================================================================

  function setCloudState(st) {
    cloudSyncState = st;
    const dot = document.getElementById('la-cloud-dot');
    if (dot) {
      dot.className = 'la-cloud-dot ' + st;
      dot.title = st === 'synced'
        ? '已同步至 Supabase 雲端資料庫'
        : (st === 'syncing' ? '正在同步至雲端…' : (st === 'offline' ? '離線本機備援中（恢復連線後自動補傳）' : '雲端就緒'));
    }
  }

  async function callSupabaseRpc(fnName, params, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs || 9000) : null;
    try {
      const bodyStr = JSON.stringify(params || {});
      const resp = await fetch(SUPABASE_URL + '/rest/v1/rpc/' + fnName, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_PUBLISHABLE_KEY
        },
        body: bodyStr,
        keepalive: bodyStr.length < 55000,
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (!resp.ok) {
        const errText = await resp.text().catch(function () { return ''; });
        return { _networkOk: false, status: resp.status, error: errText || ('HTTP ' + resp.status) };
      }
      const data = await resp.json();
      return { _networkOk: true, data: data };
    } catch (e) {
      if (timer) clearTimeout(timer);
      return { _networkOk: false, error: e && e.message ? e.message : 'NETWORK_ERROR' };
    }
  }

  function enqueueCloudEvent(fnName, params) {
    const q = readJson(CLOUD_QUEUE_KEY, []);
    if (!Array.isArray(q)) return;
    q.push({ fn: fnName, params: params, queuedAt: nowIso() });
    if (q.length > 300) q.splice(0, q.length - 300);
    writeJson(CLOUD_QUEUE_KEY, q);
  }

  async function flushCloudQueue() {
    if (flushInProgress) return;
    const q = readJson(CLOUD_QUEUE_KEY, []);
    if (!Array.isArray(q) || q.length === 0) return;

    flushInProgress = true;
    setCloudState('syncing');
    const remaining = [];
    let failed = false;

    for (let i = 0; i < q.length; i++) {
      if (failed) {
        remaining.push(q[i]);
        continue;
      }
      const item = q[i];
      const res = await callSupabaseRpc(item.fn, item.params, 8000);
      if (!res._networkOk) {
        failed = true;
        remaining.push(item);
      }
    }

    writeJson(CLOUD_QUEUE_KEY, remaining);
    flushInProgress = false;
    setCloudState(remaining.length === 0 ? 'synced' : 'offline');
  }

  function sendCloudEvent(fnName, params) {
    const cur = getCurrentStudent();
    if (!cur || cur.isTeacherPreview) return;
    if (!cur.cloudStudentId || !cur.cloudSyncKey) {
      // 若當時離線登入，嘗試背景補登入後再補送
      attemptLazyCloudBind(cur).then(function (bound) {
        if (bound && bound.cloudStudentId && bound.cloudSyncKey) {
          const merged = Object.assign({}, params, {
            p_student_id: bound.cloudStudentId,
            p_sync_key: bound.cloudSyncKey
          });
          dispatchRpcWithQueue(fnName, merged);
        }
      });
      return;
    }
    const merged = Object.assign({}, params, {
      p_student_id: cur.cloudStudentId,
      p_sync_key: cur.cloudSyncKey
    });
    dispatchRpcWithQueue(fnName, merged);
  }

  function dispatchRpcWithQueue(fnName, params) {
    setCloudState('syncing');
    cloudWriteChain = cloudWriteChain.then(function () {
      return callSupabaseRpc(fnName, params, 8500).then(function (res) {
        if (res._networkOk && res.data && res.data.ok !== false) {
          setCloudState('synced');
          const q = readJson(CLOUD_QUEUE_KEY, []);
          if (Array.isArray(q) && q.length > 0) flushCloudQueue();
        } else if (!res._networkOk) {
          enqueueCloudEvent(fnName, params);
          setCloudState('offline');
        }
      });
    }).catch(function () {});
  }

  async function attemptLazyCloudBind(studentObj) {
    if (!studentObj || studentObj.isTeacherPreview) return null;
    const res = await callSupabaseRpc('rpc_student_login', {
      p_class_name: studentObj.className,
      p_student_no: studentObj.studentId,
      p_student_name: studentObj.studentName,
      p_device_info: (navigator.userAgent || '').slice(0, 180)
    }, 6500);
    if (res._networkOk && res.data && res.data.ok) {
      studentObj.cloudStudentId = res.data.student_id;
      studentObj.cloudSyncKey = res.data.sync_key;
      writeJson(CURRENT_STUDENT_KEY, studentObj);
      setCloudState('synced');
      return studentObj;
    }
    return null;
  }

  // =========================================================================
  // 本機學生紀錄與共用電腦進度隔離
  // =========================================================================

  function ensureStudentRecord(student) {
    if (!student || !student.uid || student.isTeacherPreview) return null;
    const all = getAllRecords();
    if (!all[student.uid]) {
      all[student.uid] = {
        uid: student.uid,
        className: student.className,
        studentId: student.studentId,
        studentName: student.studentName,
        firstLoginAt: nowIso(),
        lastActiveAt: nowIso(),
        perspectives: {
          xiaoyu: { startedCount: 0, completed: false, latestEndingId: '', latestEndingTitle: '', unlockedEndings: [], totalDurationSec: 0, latestSelScores: null, diary: null, pledge: '' },
          akai:   { startedCount: 0, completed: false, latestEndingId: '', latestEndingTitle: '', unlockedEndings: [], totalDurationSec: 0, latestSelScores: null, diary: null, pledge: '' },
          axiang: { startedCount: 0, completed: false, latestEndingId: '', latestEndingTitle: '', unlockedEndings: [], totalDurationSec: 0, latestSelScores: null, diary: null, pledge: '', used4D: null }
        },
        decisionLogs: [],
        interactionLogs: [],
        sessions: []
      };
    } else {
      all[student.uid].className = student.className;
      all[student.uid].studentId = student.studentId;
      all[student.uid].studentName = student.studentName;
      all[student.uid].lastActiveAt = nowIso();
    }
    saveAllRecords(all);
    return all[student.uid];
  }

  function updateCurrentStudentRecord(mutator) {
    const cur = getCurrentStudent();
    if (!cur || !cur.uid || cur.isTeacherPreview) return null;
    const all = getAllRecords();
    if (!all[cur.uid]) ensureStudentRecord(cur);
    const freshAll = getAllRecords();
    const rec = freshAll[cur.uid];
    if (!rec) return null;
    rec.lastActiveAt = nowIso();
    mutator(rec);
    saveAllRecords(freshAll);
    return rec;
  }

  function swapStudentProgressSnapshot(prevUid, nextUid) {
    if (prevUid === nextUid) return;
    const vaultKey = 'sel_summer_student_vault_v1';
    const vault = readJson(vaultKey, {});

    if (prevUid && prevUid !== '__teacher__') {
      vault[prevUid] = collectCurrentProgressSnapshot();
    }

    PROGRESS_KEYS.forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });

    if (nextUid && vault[nextUid]) {
      applyProgressSnapshotToLocal(vault[nextUid]);
    }

    writeJson(vaultKey, vault);
  }

  /**
   * 同步版登入（供自動化測試或離線直接呼叫）
   */
  function loginStudent(className, studentId, studentName, cloudMeta) {
    const c = String(className || '').trim();
    const id = String(studentId || '').trim();
    const n = String(studentName || '').trim();
    if (!c || !id || !n) return { ok: false, error: '請完整填寫班級、學號與姓名。' };

    const prev = getCurrentStudent();
    const uid = makeStudentUid(c, id);
    swapStudentProgressSnapshot(prev ? prev.uid : null, uid);
    // 切換為學生時，自動清除教師驗證狀態與教學全顯模式，避免下一位學生繼承教師權限
    setSavedTeacherPass('');
    if (window.RashomonData && typeof window.RashomonData.setTeacherDemoEnabled === 'function') {
      window.RashomonData.setTeacherDemoEnabled(false);
    }

    let restoredFromCloud = false;
    if (cloudMeta && cloudMeta.progress_snapshot && typeof cloudMeta.progress_snapshot === 'object') {
      restoredFromCloud = applyProgressSnapshotToLocal(cloudMeta.progress_snapshot);
    }

    const studentObj = {
      uid: uid,
      className: c,
      studentId: id,
      studentName: n,
      isTeacherPreview: false,
      loggedInAt: nowIso(),
      cloudStudentId: cloudMeta ? cloudMeta.student_id : null,
      cloudSyncKey: cloudMeta ? cloudMeta.sync_key : null
    };
    writeJson(CURRENT_STUDENT_KEY, studentObj);
    ensureStudentRecord(studentObj);
    setCloudState(studentObj.cloudStudentId ? 'synced' : 'offline');
    notifyLoginChange(studentObj);
    return { ok: true, student: studentObj, restoredFromCloud: restoredFromCloud };
  }

  /**
   * 雲端優先登入（會先向 Supabase 核對班級＋學號＋姓名，並自動還原跨電腦進度）
   */
  async function loginStudentCloud(className, studentId, studentName) {
    const c = String(className || '').trim();
    const id = String(studentId || '').trim();
    const n = String(studentName || '').trim();
    if (!c || !id || !n) return { ok: false, error: '請完整填寫班級、學號與姓名。' };

    setCloudState('syncing');
    const res = await callSupabaseRpc('rpc_student_login', {
      p_class_name: c,
      p_student_no: id,
      p_student_name: n,
      p_device_info: (navigator.userAgent || '').slice(0, 180)
    }, 9000);

    if (res._networkOk && res.data) {
      if (res.data.ok === false) {
        setCloudState('idle');
        return { ok: false, code: res.data.code || 'LOGIN_REJECTED', error: res.data.error || '登入核對失敗，請重新確認資料。' };
      }
      const localRes = loginStudent(c, id, n, res.data);
      // 將本機已有但雲端沒有的進度快照推回雲端（或保留雲端快照）
      if (!localRes.restoredFromCloud) {
        const localSnap = collectCurrentProgressSnapshot();
        if (Object.keys(localSnap).length > 0) {
          sendCloudEvent('rpc_save_progress_snapshot', { p_snapshot_json: localSnap });
        }
      }
      flushCloudQueue();
      return Object.assign({}, localRes, { cloudConnected: true, isNewCloudStudent: !!res.data.is_new });
    }

    // 離線或校網暫時不穩時，降級為本機登入，不中斷上課！
    const fallbackRes = loginStudent(c, id, n, null);
    setCloudState('offline');
    return Object.assign({}, fallbackRes, { cloudConnected: false });
  }

  function loginTeacherPreview() {
    const prev = getCurrentStudent();
    swapStudentProgressSnapshot(prev ? prev.uid : null, '__teacher__');
    const teacherObj = {
      uid: '__teacher__',
      className: '教師預覽',
      studentId: 'TEACHER',
      studentName: '教師示範模式',
      isTeacherPreview: true,
      loggedInAt: nowIso()
    };
    writeJson(CURRENT_STUDENT_KEY, teacherObj);
    setCloudState('idle');
    notifyLoginChange(teacherObj);
    return teacherObj;
  }

  function logoutStudent() {
    const prev = getCurrentStudent();
    if (prev && prev.uid) {
      swapStudentProgressSnapshot(prev.uid, null);
    }
    try { localStorage.removeItem(CURRENT_STUDENT_KEY); } catch (e) {}
    notifyLoginChange(null);
  }

  function onLoginChange(fn) {
    if (typeof fn === 'function') loginListeners.push(fn);
  }

  function notifyLoginChange(student) {
    renderStudentBadge();
    refreshChapterAccessGuard();
    loginListeners.forEach(function (fn) {
      try { fn(student); } catch (e) {}
    });
  }

  // =========================================================================
  // 教師端三視角個別開放控制（雲端同步 ＋ 章節防直連鎖定）
  // =========================================================================

  function normalizeAccess(raw) {
    const src = (raw && typeof raw === 'object') ? raw : {};
    return {
      xiaoyu: src.xiaoyu !== false,
      akai: src.akai !== false,
      axiang: src.axiang !== false,
      updated_at: src.updated_at || null
    };
  }

  function getPerspectiveAccessCached() {
    return normalizeAccess(readJson(PERSPECTIVE_ACCESS_KEY, null));
  }

  function savePerspectiveAccessCache(acc) {
    const clean = normalizeAccess(acc);
    writeJson(PERSPECTIVE_ACCESS_KEY, clean);
    return clean;
  }

  function onPerspectiveAccessChange(fn) {
    if (typeof fn === 'function') accessListeners.push(fn);
  }

  function notifyAccessChange(acc) {
    refreshChapterAccessGuard(acc);
    accessListeners.forEach(function (fn) {
      try { fn(acc); } catch (e) {}
    });
  }

  async function fetchPerspectiveAccess() {
    const res = await callSupabaseRpc('rpc_get_perspective_access', {}, 7000);
    if (res._networkOk && res.data && res.data.ok) {
      const clean = savePerspectiveAccessCache(res.data);
      notifyAccessChange(clean);
      return clean;
    }
    const cached = getPerspectiveAccessCached();
    notifyAccessChange(cached);
    return cached;
  }

  async function savePerspectiveAccess(nextAccess) {
    const pass = getSavedTeacherPass();
    if (!pass) {
      return { ok: false, error: '請先通過教師密碼驗證。' };
    }
    const clean = normalizeAccess(nextAccess);
    const res = await callSupabaseRpc('rpc_set_perspective_access', {
      p_passcode: pass,
      p_xiaoyu: clean.xiaoyu,
      p_akai: clean.akai,
      p_axiang: clean.axiang
    }, 9000);
    if (!res._networkOk) {
      return { ok: false, error: '無法連線至 Supabase 雲端資料庫，請檢查網路連線。' };
    }
    if (res.data && res.data.ok) {
      const saved = savePerspectiveAccessCache(res.data);
      notifyAccessChange(saved);
      return { ok: true, access: saved };
    }
    return { ok: false, error: (res.data && res.data.error) || '儲存設定失敗。' };
  }

  function detectCurrentChapterFromPath() {
    const path = String((window.location && window.location.pathname) || '').toLowerCase();
    if (/\/xiaoyu(\/|$)/.test(path)) return 'xiaoyu';
    if (/\/akai(\/|$)/.test(path)) return 'akai';
    if (/\/axiang(\/|$)/.test(path)) return 'axiang';
    return null;
  }

  function refreshChapterAccessGuard(accessObj) {
    const chapter = detectCurrentChapterFromPath();
    if (!chapter) return;
    const acc = accessObj ? normalizeAccess(accessObj) : getPerspectiveAccessCached();
    const isBlocked = !acc[chapter] && !isTeacherAuthorized();

    let lockOverlay = document.getElementById('la-chapter-lock-backdrop');
    if (!isBlocked) {
      if (lockOverlay) lockOverlay.classList.add('hidden');
      return;
    }

    if (!lockOverlay) {
      lockOverlay = document.createElement('div');
      lockOverlay.id = 'la-chapter-lock-backdrop';
      lockOverlay.className = 'la-modal-backdrop la-chapter-lock';
      lockOverlay.setAttribute('role', 'dialog');
      lockOverlay.setAttribute('aria-modal', 'true');
      lockOverlay.innerHTML =
        '<div class="la-login-card" style="text-align:center;border-color:rgba(251,191,36,0.45);">' +
          '<div style="font-size:42px;line-height:1;">🔒</div>' +
          '<h2 class="la-login-title" style="font-size:20px;">老師目前尚未開放此視角</h2>' +
          '<p class="la-login-desc">為了配合課堂進度，老師暫時鎖定了這個視角。請先返回首頁體驗目前開放的視角，等待老師通知後再進入喔！</p>' +
          '<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">' +
            '<a href="../index.html" class="la-submit-btn" style="text-decoration:none;display:block;text-align:center;">← 返回三視角選擇首頁</a>' +
            '<button type="button" id="btn-la-lock-teacher" class="la-link-btn" style="margin-top:2px;">👩‍🏫 教師密碼解鎖預覽</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(lockOverlay);

      const tBtn = lockOverlay.querySelector('#btn-la-lock-teacher');
      if (tBtn) {
        tBtn.addEventListener('click', function () {
          requireTeacherPasscode(function () {
            loginTeacherPreview();
            lockOverlay.classList.add('hidden');
            showCloudToast('👩‍🏫 已驗證教師身分，可自由預覽已鎖定視角。');
          });
        });
      }
    }
    lockOverlay.classList.remove('hidden');
  }

  /**
   * 渲染「教師總覽」內的三視角個別開放控制面板
   */
  function renderPerspectiveControlPanel(container) {
    if (!container) return;
    const acc = getPerspectiveAccessCached();
    const items = [
      { key: 'xiaoyu', name: '小宇篇', subtitle: '《無聲的已讀》', accent: '#38bdf8' },
      { key: 'akai',   name: '阿凱篇', subtitle: '《玩笑的重量》', accent: '#fbbf24' },
      { key: 'axiang', name: '阿翔篇', subtitle: '《已讀的距離》', accent: '#2dd4bf' }
    ];

    container.innerHTML =
      '<div class="la-access-box">' +
        '<div class="la-analytics-head">' +
          '<div>' +
            '<div style="font-size:13.5px;font-weight:800;color:#fde68a;">🎛️ 課堂進度控制：三視角個別開放選單（雲端同步全班）</div>' +
            '<div style="font-size:11.8px;color:#cbd5e1;margin-top:2px;">關閉的視角在學生端會顯示「🔒 老師尚未開放」且無法點擊或從網址直連；教師預覽模式仍可隨時預覽。</div>' +
          '</div>' +
          '<span id="la-access-status" class="la-stat-chip">☁️ 雲端同步中…</span>' +
        '</div>' +
        '<div class="la-access-grid">' +
          items.map(function (it) {
            const open = !!acc[it.key];
            return (
              '<label class="la-access-card ' + (open ? 'is-open' : 'is-locked') + '" data-pov-card="' + it.key + '" style="--pov-accent:' + it.accent + ';">' +
                '<div class="la-access-card-top">' +
                  '<div><strong>' + it.name + '</strong><span class="la-access-sub">' + it.subtitle + '</span></div>' +
                  '<input type="checkbox" class="la-toggle-input" data-pov-toggle="' + it.key + '"' + (open ? ' checked' : '') + ' />' +
                  '<span class="la-toggle-track"><span class="la-toggle-thumb"></span></span>' +
                '</div>' +
                '<div class="la-access-state-text" data-pov-state="' + it.key + '">' + (open ? '🟢 學生端已開放進入' : '🔒 學生端暫時鎖定') + '</div>' +
              '</label>'
            );
          }).join('') +
        '</div>' +
        '<div class="la-preset-row">' +
          '<span style="font-size:11.5px;color:#94a3b8;font-weight:700;">快速節次預設：</span>' +
          '<button type="button" class="la-preset-btn" data-preset="only_xy">第 1 節：僅開小宇</button>' +
          '<button type="button" class="la-preset-btn" data-preset="only_ak">僅開阿凱</button>' +
          '<button type="button" class="la-preset-btn" data-preset="only_ax">僅開阿翔</button>' +
          '<button type="button" class="la-preset-btn" data-preset="xy_ak">開小宇＋阿凱</button>' +
          '<button type="button" class="la-preset-btn" data-preset="all_open">三視角全開</button>' +
          '<button type="button" class="la-preset-btn danger" data-preset="all_lock">全部暫鎖</button>' +
        '</div>' +
      '</div>';

    const statusEl = container.querySelector('#la-access-status');

    function syncCardsDom(state) {
      ['xiaoyu', 'akai', 'axiang'].forEach(function (k) {
        const open = !!state[k];
        const card = container.querySelector('[data-pov-card="' + k + '"]');
        const cb = container.querySelector('[data-pov-toggle="' + k + '"]');
        const st = container.querySelector('[data-pov-state="' + k + '"]');
        if (card) {
          card.classList.toggle('is-open', open);
          card.classList.toggle('is-locked', !open);
        }
        if (cb) cb.checked = open;
        if (st) st.textContent = open ? '🟢 學生端已開放進入' : '🔒 學生端暫時鎖定';
      });
    }

    async function commitState(nextState) {
      syncCardsDom(nextState);
      if (statusEl) statusEl.textContent = '☁️ 正在同步至全班…';
      const r = await savePerspectiveAccess(nextState);
      if (r.ok) {
        syncCardsDom(r.access);
        const openCount = ['xiaoyu', 'akai', 'axiang'].filter(function (k) { return r.access[k]; }).length;
        if (statusEl) {
          statusEl.textContent = openCount === 0
            ? '✓ 已同步：目前三視角皆已暫鎖'
            : '✓ 已同步至雲端（開放 ' + openCount + ' / 3 個視角）';
        }
      } else {
        if (statusEl) statusEl.textContent = '⚠️ ' + (r.error || '同步失敗');
      }
    }

    container.querySelectorAll('[data-pov-toggle]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const nextState = {
          xiaoyu: container.querySelector('[data-pov-toggle="xiaoyu"]').checked,
          akai: container.querySelector('[data-pov-toggle="akai"]').checked,
          axiang: container.querySelector('[data-pov-toggle="axiang"]').checked
        };
        commitState(nextState);
      });
    });

    const PRESETS = {
      only_xy:  { xiaoyu: true,  akai: false, axiang: false },
      only_ak:  { xiaoyu: false, akai: true,  axiang: false },
      only_ax:  { xiaoyu: false, akai: false, axiang: true  },
      xy_ak:    { xiaoyu: true,  akai: true,  axiang: false },
      all_open: { xiaoyu: true,  akai: true,  axiang: true  },
      all_lock: { xiaoyu: false, akai: false, axiang: false }
    };
    container.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-preset');
        if (PRESETS[key]) commitState(PRESETS[key]);
      });
    });

    // 打開時自動從雲端拉一次最新設定，確保多台教師裝置一致
    fetchPerspectiveAccess().then(function (fresh) {
      syncCardsDom(fresh);
      const openCount = ['xiaoyu', 'akai', 'axiang'].filter(function (k) { return fresh[k]; }).length;
      if (statusEl) statusEl.textContent = '✓ 已與雲端同步（目前開放 ' + openCount + ' / 3 個視角）';
    });
  }

  // =========================================================================
  // 學習歷程事件記錄 API（本機備援 ＋ Supabase 雲端即時自動寫入）
  // =========================================================================

  function startPerspectiveSession(perspective) {
    activePerspective = perspective;
    activeSessionId = perspective + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    activeNodeEnterMs = Date.now();
    activeStepOrder = 0;

    updateCurrentStudentRecord(function (rec) {
      const p = rec.perspectives[perspective];
      if (p) p.startedCount = (p.startedCount || 0) + 1;
      rec.sessions.push({
        sessionId: activeSessionId,
        perspective: perspective,
        startedAt: nowIso(),
        endedAt: null,
        durationSec: 0,
        completed: false,
        endingId: '',
        endingTitle: ''
      });
    });

    sendCloudEvent('rpc_start_session', {
      p_perspective: perspective,
      p_client_session_id: activeSessionId,
      p_user_agent: (navigator.userAgent || '').slice(0, 220)
    });
  }

  function markNodeEnter(perspective, nodeId) {
    activePerspective = perspective;
    activeNodeEnterMs = Date.now();
    if (!activeSessionId) {
      startPerspectiveSession(perspective);
    }
  }

  function recordDecision(opts) {
    if (!opts) return;
    const elapsedSec = activeNodeEnterMs
      ? Math.min(600, Math.max(0.1, Number(((Date.now() - activeNodeEnterMs) / 1000).toFixed(1))))
      : 0;
    const perspective = opts.perspective || activePerspective || 'unknown';
    activeStepOrder += 1;

    const selScores = (opts.state && opts.state.sel && opts.state.sel.scores)
      ? Object.assign({}, opts.state.sel.scores)
      : {};

    let metricsSnap = {};
    if (perspective === 'xiaoyu' && opts.state) {
      metricsSnap = { helplessness: opts.state.helplessness, disappointment: opts.state.disappointment, evidence: opts.state.evidence };
    } else if (perspective === 'akai' && opts.state) {
      metricsSnap = { guilt: opts.state.guilt, ego: opts.state.ego, footprint: opts.state.footprint };
    } else if (perspective === 'axiang' && opts.state) {
      metricsSnap = { conscience: opts.state.conscience, risk: opts.state.risk, courage: opts.state.courage };
    }

    updateCurrentStudentRecord(function (rec) {
      rec.decisionLogs.push({
        timestamp: nowIso(),
        sessionId: activeSessionId || '',
        perspective: perspective,
        nodeId: opts.node ? opts.node.id : '',
        nodeCode: opts.node ? opts.node.code : '',
        nodeTitle: opts.node ? opts.node.title : '',
        choiceKey: opts.choice ? opts.choice.key : '',
        choiceText: opts.choice ? opts.choice.text : '',
        thinkTimeSec: elapsedSec,
        metricsAfter: metricsSnap,
        selScoresAfter: selScores
      });

      const p = rec.perspectives[perspective];
      if (p) {
        p.totalDurationSec = Number(((p.totalDurationSec || 0) + elapsedSec).toFixed(1));
        if (selScores && Object.keys(selScores).length) p.latestSelScores = selScores;
        if (opts.state && opts.state.sel && opts.state.sel.diary) {
          p.diary = Object.assign({}, opts.state.sel.diary);
        }
        if (perspective === 'axiang' && opts.state && opts.state.sel && opts.state.sel.flags && opts.state.sel.flags.used4D) {
          p.used4D = Object.assign({}, opts.state.sel.flags.used4D);
        }
      }
    });

    sendCloudEvent('rpc_record_decision', {
      p_client_session_id: activeSessionId || '',
      p_perspective: perspective,
      p_step_order: activeStepOrder,
      p_node_id: opts.node ? opts.node.id : '',
      p_node_code: opts.node ? (opts.node.code || '') : '',
      p_node_title: opts.node ? (opts.node.title || '') : '',
      p_choice_key: opts.choice ? (opts.choice.key || '') : '',
      p_choice_text: opts.choice ? (opts.choice.text || '') : '',
      p_think_time_sec: elapsedSec,
      p_metrics_after: metricsSnap,
      p_sel_scores: selScores,
      p_is_rewind: !!(opts.state && opts.state.sel && opts.state.sel.rewoundFromEnding),
      p_snapshot_json: collectCurrentProgressSnapshot()
    });
  }

  function recordInteraction(perspective, nodeId, actionType, detail, payload) {
    const persp = perspective || activePerspective || 'portal';
    updateCurrentStudentRecord(function (rec) {
      rec.interactionLogs.push({
        timestamp: nowIso(),
        sessionId: activeSessionId || '',
        perspective: persp,
        nodeId: nodeId || '',
        actionType: actionType || 'interaction',
        detail: detail || ''
      });
    });

    sendCloudEvent('rpc_record_interaction', {
      p_client_session_id: activeSessionId || '',
      p_perspective: persp,
      p_node_id: nodeId || '',
      p_action_type: actionType || 'interaction',
      p_detail: detail || '',
      p_payload: (payload && typeof payload === 'object') ? payload : {}
    });
  }

  function recordEndingReached(perspective, ending, state) {
    if (!ending) return;
    let finalMetrics = {};
    if (perspective === 'xiaoyu' && state) {
      finalMetrics = { helplessness: state.helplessness, disappointment: state.disappointment, evidence: state.evidence };
    } else if (perspective === 'akai' && state) {
      finalMetrics = { guilt: state.guilt, ego: state.ego, footprint: state.footprint };
    } else if (perspective === 'axiang' && state) {
      finalMetrics = { conscience: state.conscience, risk: state.risk, courage: state.courage };
    }
    const finalSel = (state && state.sel && state.sel.scores) ? Object.assign({}, state.sel.scores) : {};
    const used4DList = (perspective === 'axiang' && state && state.sel && state.sel.flags && state.sel.flags.used4D)
      ? Object.keys(state.sel.flags.used4D).filter(function (k) { return !!state.sel.flags.used4D[k]; })
      : null;

    updateCurrentStudentRecord(function (r) {
      const p = r.perspectives[perspective];
      if (p) {
        p.completed = true;
        p.latestEndingId = ending.id;
        p.latestEndingTitle = ending.title;
        if (p.unlockedEndings.indexOf(ending.id) === -1) {
          p.unlockedEndings.push(ending.id);
        }
        if (Object.keys(finalSel).length) p.latestSelScores = finalSel;
        if (state && state.sel && state.sel.diary) p.diary = Object.assign({}, state.sel.diary);
        if (used4DList) p.used4D = Object.assign({}, state.sel.flags.used4D);
      }
      for (let i = r.sessions.length - 1; i >= 0; i--) {
        if (r.sessions[i].sessionId === activeSessionId) {
          r.sessions[i].endedAt = nowIso();
          r.sessions[i].completed = true;
          r.sessions[i].endingId = ending.id;
          r.sessions[i].endingTitle = ending.title;
          break;
        }
      }
    });

    sendCloudEvent('rpc_complete_session', {
      p_client_session_id: activeSessionId || '',
      p_perspective: perspective,
      p_ending_id: ending.id || '',
      p_ending_title: ending.title || '',
      p_final_metrics: finalMetrics,
      p_final_sel_scores: finalSel,
      p_used_4d: used4DList,
      p_snapshot_json: collectCurrentProgressSnapshot()
    });
  }

  function recordPledgeMessage(perspective, author, message) {
    const cleanMsg = String(message || '').trim();
    const cleanAuthor = String(author || '').trim();
    updateCurrentStudentRecord(function (rec) {
      const p = rec.perspectives[perspective];
      if (p) p.pledge = cleanMsg;
      rec.interactionLogs.push({
        timestamp: nowIso(),
        sessionId: activeSessionId || '',
        perspective: perspective,
        nodeId: 'ending_pledge',
        actionType: 'pledge_saved',
        detail: (cleanAuthor ? cleanAuthor + '：' : '') + cleanMsg
      });
    });

    sendCloudEvent('rpc_record_interaction', {
      p_client_session_id: activeSessionId || '',
      p_perspective: perspective,
      p_node_id: 'ending_pledge',
      p_action_type: 'pledge_saved',
      p_detail: (cleanAuthor ? cleanAuthor + '：' : '') + cleanMsg,
      p_payload: { author: cleanAuthor, message: cleanMsg }
    });
    sendCloudEvent('rpc_save_progress_snapshot', {
      p_snapshot_json: collectCurrentProgressSnapshot()
    });
  }

  // =========================================================================
  // 登入彈窗與頂部學生身分徽章 UI
  // =========================================================================

  function ensureLoginModal() {
    let backdrop = document.getElementById('la-login-backdrop');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = 'la-login-backdrop';
    backdrop.className = 'la-modal-backdrop hidden';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', '學生學習檔案登入');
    backdrop.innerHTML =
      '<div class="la-login-card">' +
        '<div class="la-login-head-row">' +
          '<div>' +
            '<div class="la-login-kicker">LEARNING ANALYTICS // 雲端體驗歷程登入</div>' +
            '<h2 class="la-login-title">六年二班・暑假最後五天</h2>' +
          '</div>' +
          '<button type="button" id="btn-la-login-cancel" class="la-login-close-btn hidden" title="取消切換並返回目前畫面">✕ 取消</button>' +
        '</div>' +
        '<p class="la-login-desc">請輸入你的<strong>班級、學號與姓名</strong>再開始體驗三位同學的視角。系統將自動同步你的探索進度、思考歷程與反思卡片至雲端，換不同電腦登入也能接續體驗！</p>' +
        '<form id="la-login-form" class="la-form" novalidate>' +
          '<label class="la-field">班級' +
            '<input id="la-input-class" class="la-input" type="text" maxlength="20" placeholder="例如：六年二班 或 602" autocomplete="off" required />' +
          '</label>' +
          '<label class="la-field">學號' +
            '<input id="la-input-id" class="la-input" type="text" maxlength="20" placeholder="例如：112015 或 座號 12" autocomplete="off" required />' +
          '</label>' +
          '<label class="la-field">姓名' +
            '<input id="la-input-name" class="la-input" type="text" maxlength="20" placeholder="請輸入你的真實姓名" autocomplete="off" required />' +
          '</label>' +
          '<div id="la-login-error" class="la-error" role="alert"></div>' +
          '<button type="submit" id="btn-la-submit" class="la-submit-btn">進入三視角互動體驗 ▸</button>' +
        '</form>' +
        '<div class="la-teacher-skip-row">' +
          '<span>☁️ 支援跨電腦自動續玩與共用電腦快速切換。</span>' +
          '<button type="button" id="btn-la-teacher-preview" class="la-link-btn">👩‍🏫 教師預覽</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    const form = backdrop.querySelector('#la-login-form');
    const errEl = backdrop.querySelector('#la-login-error');
    const submitBtn = backdrop.querySelector('#btn-la-submit');
    const cancelBtn = backdrop.querySelector('#btn-la-login-cancel');

    function closeLoginIfAllowed() {
      if (isLoggedIn()) {
        backdrop.classList.add('hidden');
        errEl.textContent = '';
      }
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', closeLoginIfAllowed);
    }
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeLoginIfAllowed();
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const c = backdrop.querySelector('#la-input-class').value;
      const id = backdrop.querySelector('#la-input-id').value;
      const n = backdrop.querySelector('#la-input-name').value;
      if (!String(c).trim() || !String(id).trim() || !String(n).trim()) {
        errEl.textContent = '請完整填寫班級、學號與姓名。';
        return;
      }

      const prevBeforeSubmit = getCurrentStudent();
      errEl.textContent = '';
      submitBtn.disabled = true;
      submitBtn.textContent = '☁️ 正在連線雲端核對學習檔案…';

      const res = await loginStudentCloud(c, id, n);
      submitBtn.disabled = false;
      submitBtn.textContent = '進入三視角互動體驗 ▸';

      if (!res.ok) {
        errEl.textContent = res.error;
        return;
      }
      backdrop.classList.add('hidden');

      // 若在三章節體驗中切換為不同學生，自動重新載入章節頁以徹底清空前一位學生的記憶體劇情狀態
      if (detectCurrentChapterFromPath() && prevBeforeSubmit && prevBeforeSubmit.uid && res.student && prevBeforeSubmit.uid !== res.student.uid) {
        if (window.ExitGuard) window.ExitGuard.allowNextUnload();
        window.location.reload();
        return;
      }

      if (res.restoredFromCloud) {
        showCloudToast('☁️ 歡迎回來 ' + n + '！已從雲端自動還原你的三視角進度。');
      } else if (res.cloudConnected) {
        showCloudToast('☁️ 雲端學習檔案已連線，體驗歷程將自動保存。');
      } else {
        showCloudToast('💻 目前為離線本機模式，紀錄已安全保存在本機。');
      }
    });

    backdrop.querySelector('#btn-la-teacher-preview').addEventListener('click', function () {
      const prevBeforeSwitch = getCurrentStudent();
      requireTeacherPasscode(function () {
        loginTeacherPreview();
        backdrop.classList.add('hidden');
        if (detectCurrentChapterFromPath() && prevBeforeSwitch && prevBeforeSwitch.uid && prevBeforeSwitch.uid !== '__teacher__') {
          if (window.ExitGuard) window.ExitGuard.allowNextUnload();
          window.location.reload();
          return;
        }
        showCloudToast('👩‍🏫 已驗證教師身分，進入教師預覽模式。');
      });
    });

    return backdrop;
  }

  /**
   * 驗證教師密碼（呼叫 Supabase rpc_verify_teacher_passcode 比對 bcrypt 雜湊）
   */
  async function verifyTeacherPasscode(passcode) {
    const p = String(passcode || '').trim();
    if (!p) return { ok: false, error: '請輸入教師密碼。' };
    const res = await callSupabaseRpc('rpc_verify_teacher_passcode', { p_passcode: p }, 9000);
    if (!res._networkOk) {
      return { ok: false, error: '目前無法連線至雲端驗證伺服器，請確認網路連線後再試。' };
    }
    if (res.data && res.data.ok) {
      setSavedTeacherPass(p);
      return { ok: true };
    }
    return { ok: false, error: (res.data && res.data.error) || '教師密碼錯誤，請重新輸入。' };
  }

  /**
   * 教師密碼鎖彈窗（保護「👩‍🏫 教師預覽」與「教師總覽」，防止學生誤點或窺看角色定位）
   */
  function ensureTeacherGateModal() {
    let gate = document.getElementById('la-teacher-gate-backdrop');
    if (gate) return gate;

    gate = document.createElement('div');
    gate.id = 'la-teacher-gate-backdrop';
    gate.className = 'la-modal-backdrop la-teacher-gate hidden';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-label', '教師密碼驗證');
    gate.innerHTML =
      '<div class="la-login-card la-gate-card">' +
        '<div>' +
          '<div class="la-login-kicker" style="color:#fde68a;">TEACHER ACCESS // 教師身分驗證</div>' +
          '<h3 class="la-login-title" style="font-size:19px;">🔐 請輸入教師專用密碼</h3>' +
        '</div>' +
        '<p class="la-login-desc">此功能僅供授課教師課堂示範與查閱學習分析使用。若你是同學，請點擊「返回」以班級、學號與姓名登入體驗。</p>' +
        '<form id="la-teacher-gate-form" class="la-form" novalidate>' +
          '<label class="la-field">教師密碼' +
            '<input id="la-gate-pass-input" class="la-input" type="password" maxlength="40" placeholder="請輸入教師密碼" autocomplete="off" required />' +
          '</label>' +
          '<div id="la-gate-error" class="la-error" role="alert"></div>' +
          '<div class="la-gate-actions">' +
            '<button type="button" id="btn-la-gate-cancel" class="la-gate-cancel-btn">返回</button>' +
            '<button type="submit" id="btn-la-gate-submit" class="la-submit-btn" style="flex:1;">驗證並進入 ▸</button>' +
          '</div>' +
        '</form>' +
      '</div>';

    document.body.appendChild(gate);

    const form = gate.querySelector('#la-teacher-gate-form');
    const inp = gate.querySelector('#la-gate-pass-input');
    const errEl = gate.querySelector('#la-gate-error');
    const submitBtn = gate.querySelector('#btn-la-gate-submit');
    const cancelBtn = gate.querySelector('#btn-la-gate-cancel');

    function closeGate() {
      gate.classList.add('hidden');
      inp.value = '';
      errEl.textContent = '';
      gate._onSuccess = null;
    }

    cancelBtn.addEventListener('click', closeGate);
    gate.addEventListener('click', function (e) {
      if (e.target === gate) closeGate();
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const val = inp.value;
      if (!String(val || '').trim()) {
        errEl.textContent = '請輸入教師密碼。';
        return;
      }
      errEl.textContent = '';
      submitBtn.disabled = true;
      submitBtn.textContent = '驗證中…';
      const res = await verifyTeacherPasscode(val);
      submitBtn.disabled = false;
      submitBtn.textContent = '驗證並進入 ▸';

      if (!res.ok) {
        errEl.textContent = res.error;
        inp.focus();
        inp.select();
        return;
      }
      const cb = gate._onSuccess;
      closeGate();
      if (typeof cb === 'function') cb();
    });

    return gate;
  }

  function requireTeacherPasscode(onSuccess) {
    // 若本分頁已通過教師驗證，直接放行不重複輸入
    if (getSavedTeacherPass()) {
      if (typeof onSuccess === 'function') onSuccess();
      return;
    }
    const gate = ensureTeacherGateModal();
    gate._onSuccess = onSuccess;
    const inp = gate.querySelector('#la-gate-pass-input');
    const errEl = gate.querySelector('#la-gate-error');
    if (inp) inp.value = '';
    if (errEl) errEl.textContent = '';
    gate.classList.remove('hidden');
    setTimeout(function () { if (inp) inp.focus(); }, 60);
  }

  function showCloudToast(text) {
    let toast = document.getElementById('la-cloud-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'la-cloud-toast';
      toast.className = 'la-cloud-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toast.classList.remove('show');
    }, 3600);
  }

  function openLoginModal(prefillCurrent) {
    const backdrop = ensureLoginModal();
    const cur = getCurrentStudent();
    const inpC = backdrop.querySelector('#la-input-class');
    const inpI = backdrop.querySelector('#la-input-id');
    const inpN = backdrop.querySelector('#la-input-name');
    const errEl = backdrop.querySelector('#la-login-error');
    const cancelBtn = backdrop.querySelector('#btn-la-login-cancel');
    if (errEl) errEl.textContent = '';
    if (cancelBtn) cancelBtn.classList.toggle('hidden', !isLoggedIn());
    if (prefillCurrent && cur && !cur.isTeacherPreview) {
      inpC.value = cur.className || '';
      inpI.value = cur.studentId || '';
      inpN.value = cur.studentName || '';
    } else {
      inpC.value = '';
      inpI.value = '';
      inpN.value = '';
    }
    backdrop.classList.remove('hidden');
    setTimeout(function () { if (inpC) inpC.focus(); }, 60);
  }

  function requireLoginIfNeeded() {
    fetchPerspectiveAccess();
    if (!isLoggedIn()) {
      openLoginModal(false);
      return false;
    }
    const cur = getCurrentStudent();
    if (cur && !cur.isTeacherPreview) {
      setCloudState(cur.cloudStudentId ? 'synced' : 'offline');
      flushCloudQueue();
    }
    renderStudentBadge();
    return true;
  }

  function renderStudentBadge() {
    const cur = getCurrentStudent();
    const host =
      document.querySelector('.portal-topbar .topbar-actions') ||
      document.querySelector('#top-letterbox .hud-actions');
    if (!host) return;

    let pill = document.getElementById('la-student-pill');
    if (!cur) {
      if (pill) pill.remove();
      return;
    }
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'la-student-pill';
      pill.className = 'la-student-pill';
      host.insertBefore(pill, host.firstChild);
    }

    pill.classList.toggle('teacher-mode', !!cur.isTeacherPreview);
    const label = cur.isTeacherPreview
      ? '👩‍🏫 教師預覽模式'
      : '👤 ' + cur.className + '｜' + cur.studentId + ' ' + cur.studentName;
    const dotHtml = cur.isTeacherPreview
      ? ''
      : '<span id="la-cloud-dot" class="la-cloud-dot ' + cloudSyncState + '" title="Supabase 雲端同步狀態"></span>';
    pill.innerHTML =
      dotHtml +
      '<span>' + escapeHtml(label) + '</span>' +
      '<button type="button" class="la-switch-btn" id="btn-la-switch-student" title="切換其他學生登入">切換學生</button>';

    const swBtn = pill.querySelector('#btn-la-switch-student');
    if (swBtn) {
      swBtn.addEventListener('click', function () {
        openLoginModal(false);
      });
    }
  }

  // =========================================================================
  // CSV（UTF-8 BOM Excel 友善）與 JSON 匯出工具（同時支援本機與雲端資料）
  // =========================================================================

  function csvCell(val) {
    const s = String(val == null ? '' : val).replace(/\r?\n/g, ' ');
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 150);
  }

  function buildSummaryCsv(recordsList) {
    const headers = [
      '班級', '學號', '姓名', '首次登入時間', '最後活動時間',
      '已完成視角數', '小宇結局', '阿凱結局', '阿翔結局',
      '總決策步數', '平均單題思考秒數', '總體驗秒數', 'SEL互動總次數',
      '完成有效截圖3要素', '使用私訊風險放大鏡', '使用5秒呼吸煞車', '停頓3秒刪文', '完成我訊息拼句', '點開螢幕背後的臉', '點開羅生門記憶迴響',
      '小宇_自我覺察', '小宇_自我管理', '小宇_社會覺察', '小宇_人際技巧', '小宇_負責任決定',
      '阿凱_自我覺察', '阿凱_自我管理', '阿凱_社會覺察', '阿凱_人際技巧', '阿凱_負責任決定',
      '阿翔_自我覺察', '阿翔_自我管理', '阿翔_社會覺察', '阿翔_人際技巧', '阿翔_負責任決定',
      '阿翔_4D守護技', '情緒日記紀錄', '微光行動卡留言'
    ];
    const rows = [headers.map(csvCell).join(',')];

    recordsList.forEach(function (r) {
      const px = r.perspectives || {};
      const xy = px.xiaoyu || {};
      const ak = px.akai || {};
      const ax = px.axiang || {};
      const doneCnt = (xy.completed ? 1 : 0) + (ak.completed ? 1 : 0) + (ax.completed ? 1 : 0);
      const decs = r.decisionLogs || [];
      const ints = r.interactionLogs || [];
      const totalThink = decs.reduce(function (acc, d) { return acc + (Number(d.thinkTimeSec) || 0); }, 0);
      const avgThink = decs.length ? (totalThink / decs.length).toFixed(1) : '0';

      function hasAct(type) {
        return ints.some(function (x) { return x.actionType === type; }) ? '是' : '否';
      }
      function sc(p, k) {
        return (p && p.latestSelScores && typeof p.latestSelScores[k] === 'number') ? p.latestSelScores[k] : '';
      }
      const fourD = ax.used4D ? Object.keys(ax.used4D).filter(function (k) { return ax.used4D[k]; }).join('/') : '';
      const diaries = [xy.diary, ak.diary, ax.diary]
        .filter(function (d) { return d && d.emotion; })
        .map(function (d) { return d.emotion + (d.regret ? '(' + d.regret + ')' : ''); })
        .join('；');
      const pledges = [xy.pledge, ak.pledge, ax.pledge].filter(Boolean).join('；');

      rows.push([
        r.className, r.studentId, r.studentName, r.firstLoginAt, r.lastActiveAt,
        doneCnt + '/3', xy.latestEndingTitle || '未完成', ak.latestEndingTitle || '未完成', ax.latestEndingTitle || '未完成',
        decs.length, avgThink, totalThink.toFixed(1), ints.length,
        hasAct('evidence3_complete'), hasAct('dm_risk_clue_inspect'), hasAct('breath_brake_complete'),
        hasAct('impulsive_brake_stop'), hasAct('i_message_complete'), hasAct('face_behind_screen_open'), hasAct('rashomon_echo_open'),
        sc(xy, 'selfAwareness'), sc(xy, 'selfManagement'), sc(xy, 'socialAwareness'), sc(xy, 'relationshipSkills'), sc(xy, 'responsibleDecision'),
        sc(ak, 'selfAwareness'), sc(ak, 'selfManagement'), sc(ak, 'socialAwareness'), sc(ak, 'relationshipSkills'), sc(ak, 'responsibleDecision'),
        sc(ax, 'selfAwareness'), sc(ax, 'selfManagement'), sc(ax, 'socialAwareness'), sc(ax, 'relationshipSkills'), sc(ax, 'responsibleDecision'),
        fourD, diaries, pledges
      ].map(csvCell).join(','));
    });

    return '\uFEFF' + rows.join('\r\n');
  }

  function buildDetailCsv(recordsList) {
    const headers = [
      '班級', '學號', '姓名', '紀錄類型', '時間戳記', '視角', '節點編號', '節點名稱',
      '選項或互動類型', '內容摘要', '思考秒數',
      '自我覺察', '自我管理', '社會覺察', '人際技巧', '負責任決定'
    ];
    const rows = [headers.map(csvCell).join(',')];

    recordsList.forEach(function (r) {
      (r.decisionLogs || []).forEach(function (d) {
        const s = d.selScoresAfter || {};
        rows.push([
          r.className, r.studentId, r.studentName, '決策選擇', d.timestamp, d.perspective,
          d.nodeId, d.nodeTitle, d.choiceKey, d.choiceText, d.thinkTimeSec,
          s.selfAwareness || '', s.selfManagement || '', s.socialAwareness || '', s.relationshipSkills || '', s.responsibleDecision || ''
        ].map(csvCell).join(','));
      });
      (r.interactionLogs || []).forEach(function (it) {
        rows.push([
          r.className, r.studentId, r.studentName, 'SEL互動', it.timestamp, it.perspective,
          it.nodeId, '', it.actionType, it.detail, '',
          '', '', '', '', ''
        ].map(csvCell).join(','));
      });
    });

    return '\uFEFF' + rows.join('\r\n');
  }

  // 雲端資料表專用的完整 CSV 建構器（含首次結局 vs 最新結局、全部 SEL 旗標與 15 項 CASEL 分數）
  function buildCloudSummaryCsv(cloudStudents) {
    const headers = [
      '班級', '學號', '姓名', '登入次數', '首次登入時間', '最後活動時間',
      '已完成視角數',
      '小宇首次結局(直覺)', '小宇最新結局',
      '阿凱首次結局(直覺)', '阿凱最新結局',
      '阿翔首次結局(直覺)', '阿翔最新結局',
      '總決策步數', '平均單題思考秒數', '總體驗秒數', 'SEL互動總次數',
      '有效截圖3要素', '私訊風險放大鏡', '5秒呼吸煞車', '停頓3秒刪文', '我訊息造句', '螢幕背後的臉', '羅生門記憶迴響', '時光回溯改寫',
      '小宇_自我覺察', '小宇_自我管理', '小宇_社會覺察', '小宇_人際技巧', '小宇_負責任決定',
      '阿凱_自我覺察', '阿凱_自我管理', '阿凱_社會覺察', '阿凱_人際技巧', '阿凱_負責任決定',
      '阿翔_自我覺察', '阿翔_自我管理', '阿翔_社會覺察', '阿翔_人際技巧', '阿翔_負責任決定',
      '阿翔_4D守護技', '情緒日記紀錄', '微光行動卡承諾'
    ];
    const rows = [headers.map(csvCell).join(',')];
    (cloudStudents || []).forEach(function (s) {
      function yn(v) { return v ? '是' : '否'; }
      rows.push([
        s.class_name, s.student_no, s.student_name, s.login_count, s.first_login_at, s.last_active_at,
        (s.completed_perspectives_count || 0) + '/3',
        s.xiaoyu_first_ending || '未完成', s.xiaoyu_latest_ending || '未完成',
        s.akai_first_ending || '未完成', s.akai_latest_ending || '未完成',
        s.axiang_first_ending || '未完成', s.axiang_latest_ending || '未完成',
        s.total_decisions || 0, s.avg_think_sec || 0, s.total_think_sec || 0, s.total_interactions || 0,
        yn(s.did_evidence3), yn(s.did_dm_risk_lens), yn(s.did_breath_brake), yn(s.did_impulsive_brake),
        yn(s.did_i_message), yn(s.did_face_behind_screen), yn(s.did_rashomon_echo), yn(s.did_rewind_reframe),
        s.xy_self_awareness, s.xy_self_management, s.xy_social_awareness, s.xy_relationship_skills, s.xy_responsible_decision,
        s.ak_self_awareness, s.ak_self_management, s.ak_social_awareness, s.ak_relationship_skills, s.ak_responsible_decision,
        s.ax_self_awareness, s.ax_self_management, s.ax_social_awareness, s.ax_relationship_skills, s.ax_responsible_decision,
        Array.isArray(s.axiang_4d_strategies) ? s.axiang_4d_strategies.join('/') : '',
        s.emotion_diaries || '', s.stop_pledges || ''
      ].map(csvCell).join(','));
    });
    return '\uFEFF' + rows.join('\r\n');
  }

  function buildCloudDecisionCsv(decisions) {
    const headers = [
      '班級', '學號', '姓名', '視角', '步序', '節點編號', '節點名稱',
      '選擇選項', '選項內容', '是否時光回溯改選', '思考秒數',
      '指標1(無助/罪惡/良心)', '指標2(失望/面子/風險)', '指標3(證據/足跡/勇氣)',
      '自我覺察', '自我管理', '社會覺察', '人際技巧', '負責任決定', '作答時間'
    ];
    const rows = [headers.map(csvCell).join(',')];
    (decisions || []).forEach(function (d) {
      rows.push([
        d.class_name, d.student_no, d.student_name, d.perspective, d.step_order, d.node_id, d.node_title,
        d.choice_key, d.choice_text, d.is_rewind_reframe ? '是' : '否', d.think_time_sec,
        d.metric_primary, d.metric_secondary, d.metric_tertiary,
        d.casel_self_awareness, d.casel_self_management, d.casel_social_awareness,
        d.casel_relationship_skills, d.casel_responsible_decision, d.created_at
      ].map(csvCell).join(','));
    });
    return '\uFEFF' + rows.join('\r\n');
  }

  function buildCloudInteractionCsv(interactions, reflections) {
    const headers = ['班級', '學號', '姓名', '資料類型', '視角', '節點', '類別', '行為或情緒', '詳細內容', '時間'];
    const rows = [headers.map(csvCell).join(',')];
    (interactions || []).forEach(function (it) {
      rows.push([
        it.class_name, it.student_no, it.student_name, 'SEL微互動', it.perspective,
        it.node_id, it.interaction_category, it.action_type, it.detail, it.created_at
      ].map(csvCell).join(','));
    });
    (reflections || []).forEach(function (rf) {
      rows.push([
        rf.class_name, rf.student_no, rf.student_name, '質性反思', rf.perspective,
        rf.node_id, rf.reflection_type,
        [rf.emotion_label, rf.regret_or_choice].filter(Boolean).join(' / '),
        rf.free_text || '', rf.created_at
      ].map(csvCell).join(','));
    });
    return '\uFEFF' + rows.join('\r\n');
  }

  function exportAllSummaryCsv() {
    const list = Object.values(getAllRecords());
    triggerDownload('SEL學習分析_本機學生總覽.csv', buildSummaryCsv(list), 'text/csv;charset=utf-8');
  }

  function exportAllDetailCsv() {
    const list = Object.values(getAllRecords());
    triggerDownload('SEL學習分析_本機逐題明細.csv', buildDetailCsv(list), 'text/csv;charset=utf-8');
  }

  function exportAllJson() {
    const payload = {
      exportedAt: nowIso(),
      edition: 'summer-trilogy-sel-edition',
      studentCount: Object.keys(getAllRecords()).length,
      records: getAllRecords()
    };
    triggerDownload('SEL學習分析_本機完整歷程.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  }

  function exportCurrentStudentJson() {
    const cur = getCurrentStudent();
    if (!cur || cur.isTeacherPreview) return false;
    const all = getAllRecords();
    const rec = all[cur.uid];
    if (!rec) return false;
    const fname = '學習歷程_' + cur.className + '_' + cur.studentId + '_' + cur.studentName + '.json';
    triggerDownload(fname, JSON.stringify(rec, null, 2), 'application/json;charset=utf-8');
    return true;
  }

  function clearAllAnalytics() {
    try {
      localStorage.removeItem(ALL_RECORDS_KEY);
      localStorage.removeItem('sel_summer_student_vault_v1');
      localStorage.removeItem(CLOUD_QUEUE_KEY);
    } catch (e) {}
  }

  // =========================================================================
  // 教師端學習歷程分析中心（支援 ☁️ Supabase 雲端全班資料庫 ＋ 💻 本機備援雙頁籤）
  // =========================================================================

  function getSavedTeacherPass() {
    try { return sessionStorage.getItem(TEACHER_PASS_SESSION_KEY) || ''; } catch (e) { return ''; }
  }

  function setSavedTeacherPass(p) {
    try { sessionStorage.setItem(TEACHER_PASS_SESSION_KEY, String(p || '')); } catch (e) {}
  }

  async function fetchCloudTeacherAnalytics(passcode, classFilter) {
    const res = await callSupabaseRpc('rpc_teacher_fetch_analytics', {
      p_passcode: passcode,
      p_class_filter: classFilter || null
    }, 12000);
    if (!res._networkOk) {
      return { ok: false, error: '無法連線至 Supabase 雲端資料庫（請檢查網路或確認專案是否處於運作中）。' };
    }
    return res.data || { ok: false, error: '雲端回傳格式異常。' };
  }

  function povLabel(p) {
    return p === 'xiaoyu' ? '小宇' : (p === 'akai' ? '阿凱' : (p === 'axiang' ? '阿翔' : p));
  }

  function renderTeacherAnalyticsPanel(container) {
    if (!container) return;

    container.innerHTML =
      '<div class="la-analytics-box">' +
        '<div class="la-analytics-head">' +
          '<div style="font-size:13.5px;font-weight:800;color:#7dd3fc;">📊 學生學習歷程分析中心（Supabase 雲端資料庫 ＋ 本機備援）</div>' +
          '<div class="la-tab-group">' +
            '<button type="button" class="la-tab-btn active" data-tab="cloud">☁️ 雲端全班資料庫</button>' +
            '<button type="button" class="la-tab-btn" data-tab="local">💻 本機暫存紀錄</button>' +
          '</div>' +
        '</div>' +
        '<div id="la-tab-body-cloud"></div>' +
        '<div id="la-tab-body-local" class="hidden"></div>' +
      '</div>';

    const cloudBody = container.querySelector('#la-tab-body-cloud');
    const localBody = container.querySelector('#la-tab-body-local');
    const tabBtns = container.querySelectorAll('.la-tab-btn');

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        const mode = btn.getAttribute('data-tab');
        cloudBody.classList.toggle('hidden', mode !== 'cloud');
        localBody.classList.toggle('hidden', mode !== 'local');
      });
    });

    renderLocalTab(localBody);
    renderCloudTab(cloudBody);
  }

  function renderCloudTab(host) {
    const savedPass = getSavedTeacherPass();

    host.innerHTML =
      '<div class="la-cloud-auth-bar">' +
        '<span style="font-size:12px;color:#cbd5e1;font-weight:700;">🔐 教師雲端查詢密碼：</span>' +
        '<input id="la-teacher-pass-input" type="password" class="la-mini-input" value="' + escapeHtml(savedPass) + '" placeholder="請輸入教師密碼" />' +
        '<select id="la-class-filter" class="la-mini-select"><option value="">全部班級</option></select>' +
        '<button type="button" id="btn-la-cloud-load" class="la-export-btn secondary">🔄 載入全班雲端資料</button>' +
        '<button type="button" id="btn-la-pass-toggle" class="la-link-btn" style="font-size:11.5px;">更改密碼</button>' +
      '</div>' +
      '<div id="la-pass-change-box" class="la-pass-change-box hidden">' +
        '<input id="la-pass-old" type="password" class="la-mini-input" placeholder="目前密碼" />' +
        '<input id="la-pass-new" type="password" class="la-mini-input" placeholder="新密碼（至少 4 碼）" />' +
        '<button type="button" id="btn-la-pass-save" class="la-export-btn">儲存新密碼</button>' +
        '<span id="la-pass-msg" style="font-size:11.5px;color:#fde68a;"></span>' +
      '</div>' +
      '<div id="la-cloud-status" style="font-size:12px;color:#94a3b8;margin-top:6px;">輸入教師查詢密碼後即可即時讀取全班跨電腦學習歷程與報表。</div>' +
      '<div id="la-cloud-content" style="margin-top:8px;"></div>';

    const passInp = host.querySelector('#la-teacher-pass-input');
    const clsSel = host.querySelector('#la-class-filter');
    const loadBtn = host.querySelector('#btn-la-cloud-load');
    const statusEl = host.querySelector('#la-cloud-status');
    const contentEl = host.querySelector('#la-cloud-content');
    const passToggle = host.querySelector('#btn-la-pass-toggle');
    const passBox = host.querySelector('#la-pass-change-box');
    const passSave = host.querySelector('#btn-la-pass-save');
    const passMsg = host.querySelector('#la-pass-msg');

    passToggle.addEventListener('click', function () {
      passBox.classList.toggle('hidden');
    });

    passSave.addEventListener('click', async function () {
      const oldP = host.querySelector('#la-pass-old').value;
      const newP = host.querySelector('#la-pass-new').value;
      passMsg.textContent = '更新中…';
      const r = await callSupabaseRpc('rpc_teacher_update_passcode', {
        p_current_passcode: oldP,
        p_new_passcode: newP
      });
      if (r._networkOk && r.data && r.data.ok) {
        setSavedTeacherPass(newP);
        passInp.value = newP;
        passMsg.textContent = '✓ 教師密碼已更新！';
        host.querySelector('#la-pass-old').value = '';
        host.querySelector('#la-pass-new').value = '';
      } else {
        passMsg.textContent = (r.data && r.data.error) || '更新失敗，請確認目前密碼。';
      }
    });

    async function loadCloud() {
      const pass = passInp.value.trim();
      if (!pass) {
        statusEl.innerHTML = '<span style="color:#fca5a5;">請先輸入教師查詢密碼。</span>';
        return;
      }
      loadBtn.disabled = true;
      loadBtn.textContent = '載入中…';
      statusEl.textContent = '☁️ 正在從 Supabase 雲端資料庫彙整最新紀錄…';

      const selectedClass = clsSel.value || null;
      const data = await fetchCloudTeacherAnalytics(pass, selectedClass);
      loadBtn.disabled = false;
      loadBtn.textContent = '🔄 載入全班雲端資料';

      if (!data || !data.ok) {
        statusEl.innerHTML = '<span style="color:#fca5a5;">' + escapeHtml((data && data.error) || '載入失敗') + '</span>';
        contentEl.innerHTML = '';
        return;
      }

      setSavedTeacherPass(pass);
      lastCloudTeacherData = data;

      // 更新班級篩選選單
      const classes = Array.isArray(data.classes) ? data.classes : [];
      const curVal = selectedClass || '';
      clsSel.innerHTML = '<option value="">全部班級（' + classes.length + ' 班）</option>' +
        classes.map(function (c) {
          return '<option value="' + escapeHtml(c) + '"' + (c === curVal ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
        }).join('');

      const students = Array.isArray(data.students) ? data.students : [];
      const decisions = Array.isArray(data.decision_logs) ? data.decision_logs : [];
      const interactions = Array.isArray(data.sel_interactions) ? data.sel_interactions : [];
      const reflections = Array.isArray(data.reflections) ? data.reflections : [];
      const nodeDist = Array.isArray(data.node_distribution) ? data.node_distribution : [];

      const totalStu = students.length;
      const allThreeDone = students.filter(function (s) { return s.completed_perspectives_count >= 3; }).length;
      const ev3Count = students.filter(function (s) { return s.did_evidence3; }).length;
      const dmCount = students.filter(function (s) { return s.did_dm_risk_lens; }).length;
      const avgSec = totalStu
        ? (students.reduce(function (a, s) { return a + (Number(s.avg_think_sec) || 0); }, 0) / totalStu).toFixed(1)
        : '0.0';

      statusEl.innerHTML = '<span style="color:#6ee7b7;">✓ 已連線 Supabase 雲端資料庫（最新更新：' + escapeHtml(new Date(data.fetched_at || Date.now()).toLocaleTimeString('zh-TW')) + '）</span>';

      let rowsHtml = '';
      if (students.length === 0) {
        rowsHtml = '<tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:16px;">雲端資料庫目前尚無符合條件的學生紀錄。</td></tr>';
      } else {
        students.forEach(function (s) {
          function badge(done, lbl, firstEnd) {
            return '<span class="la-pov-dot ' + (done ? 'done' : '') + '" title="首次結局：' + escapeHtml(firstEnd || '未完成') + '">' + lbl + (done ? '✓' : '') + '</span>';
          }
          const caselVals = [
            s.xy_self_awareness, s.xy_self_management, s.xy_social_awareness, s.xy_relationship_skills, s.xy_responsible_decision,
            s.ak_self_awareness, s.ak_self_management, s.ak_social_awareness, s.ak_relationship_skills, s.ak_responsible_decision,
            s.ax_self_awareness, s.ax_self_management, s.ax_social_awareness, s.ax_relationship_skills, s.ax_responsible_decision
          ].filter(function (v) { return typeof v === 'number'; });
          const caselMean = caselVals.length
            ? (caselVals.reduce(function (a, b) { return a + b; }, 0) / caselVals.length).toFixed(0)
            : '-';

          const firstEndings = [s.xiaoyu_first_ending, s.akai_first_ending, s.axiang_first_ending].filter(Boolean).join(' / ') || '體驗中';
          rowsHtml +=
            '<tr>' +
              '<td><strong>' + escapeHtml(s.class_name) + '</strong></td>' +
              '<td>' + escapeHtml(s.student_no) + '</td>' +
              '<td>' + escapeHtml(s.student_name) + '</td>' +
              '<td>' + badge(s.xiaoyu_completed, '小宇', s.xiaoyu_first_ending) + badge(s.akai_completed, '阿凱', s.akai_first_ending) + badge(s.axiang_completed, '阿翔', s.axiang_first_ending) + '</td>' +
              '<td>' + (s.total_decisions || 0) + ' 步（均 ' + (s.avg_think_sec || 0) + 's）</td>' +
              '<td>' + (s.total_interactions || 0) + ' 次</td>' +
              '<td>' + caselMean + '</td>' +
              '<td style="max-width:210px;overflow:hidden;text-overflow:ellipsis;" title="' + escapeHtml(firstEndings) + '">' + escapeHtml(firstEndings) + '</td>' +
            '</tr>';
        });
      }

      // 整理全班最猶豫（平均思考最久）的前 5 題節點
      const byNode = {};
      nodeDist.forEach(function (n) {
        const k = n.perspective + '::' + n.node_id;
        if (!byNode[k]) byNode[k] = { perspective: n.perspective, node_id: n.node_id, node_title: n.node_title, totalPicks: 0, weightedThink: 0, choices: [] };
        byNode[k].totalPicks += Number(n.pick_count) || 0;
        byNode[k].weightedThink += (Number(n.pick_count) || 0) * (Number(n.avg_think_sec) || 0);
        byNode[k].choices.push(n.choice_key + ':' + n.pick_count + '人');
      });
      const topHesitation = Object.values(byNode)
        .map(function (x) {
          x.meanThink = x.totalPicks ? (x.weightedThink / x.totalPicks) : 0;
          return x;
        })
        .sort(function (a, b) { return b.meanThink - a.meanThink; })
        .slice(0, 5);

      let dilemmaHtml = '';
      if (topHesitation.length > 0) {
        dilemmaHtml =
          '<div class="la-dilemma-box">' +
            '<div style="font-size:12px;font-weight:800;color:#fde68a;margin-bottom:5px;">🧭 課堂討論焦點：學生思考最久（最猶豫）的關鍵節點 Top ' + topHesitation.length + '</div>' +
            topHesitation.map(function (h) {
              return '<div class="la-dilemma-row">' +
                '<span><strong>[' + povLabel(h.perspective) + ' ' + escapeHtml(h.node_id) + ']</strong> ' + escapeHtml(h.node_title || '') + '</span>' +
                '<span style="color:#7dd3fc;">均思 ' + h.meanThink.toFixed(1) + 's ｜ ' + escapeHtml(h.choices.join(' / ')) + '</span>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      contentEl.innerHTML =
        '<div class="la-kpi-grid">' +
          '<div class="la-kpi-card"><div class="la-kpi-val">' + totalStu + ' 人</div><div class="la-kpi-lbl">雲端已記錄學生</div></div>' +
          '<div class="la-kpi-card"><div class="la-kpi-val">' + allThreeDone + ' / ' + totalStu + '</div><div class="la-kpi-lbl">三視角全通關</div></div>' +
          '<div class="la-kpi-card"><div class="la-kpi-val">' + avgSec + ' 秒</div><div class="la-kpi-lbl">班級平均思考</div></div>' +
          '<div class="la-kpi-card"><div class="la-kpi-val">' + (totalStu ? Math.round(ev3Count * 100 / totalStu) : 0) + '%</div><div class="la-kpi-lbl">有效截圖 3 要素</div></div>' +
          '<div class="la-kpi-card"><div class="la-kpi-val">' + (totalStu ? Math.round(dmCount * 100 / totalStu) : 0) + '%</div><div class="la-kpi-lbl">私訊風險放大鏡</div></div>' +
        '</div>' +
        '<div class="la-table-wrap">' +
          '<table class="la-table">' +
            '<thead><tr><th>班級</th><th>學號</th><th>姓名</th><th>三視角完成度</th><th>決策 / 均思</th><th>SEL 互動</th><th>CASEL 均</th><th>首次達成結局（直覺）</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        dilemmaHtml +
        '<div id="pr-wall-host"></div>' +
        '<div class="la-export-row" style="margin-top:8px;">' +
          '<button type="button" id="btn-la-cloud-csv-sum" class="la-export-btn">⬇ 匯出雲端學生總覽 CSV（Excel）</button>' +
          '<button type="button" id="btn-la-cloud-csv-dec" class="la-export-btn">⬇ 匯出雲端逐題決策 CSV</button>' +
          '<button type="button" id="btn-la-cloud-csv-int" class="la-export-btn secondary">⬇ 匯出 SEL 互動與反思 CSV</button>' +
          '<button type="button" id="btn-la-cloud-json" class="la-export-btn secondary">⬇ 匯出雲端完整 JSON</button>' +
        '</div>';

      if (window.PersonalReflection && typeof window.PersonalReflection.renderAnonymousReflectionWall === 'function') {
        window.PersonalReflection.renderAnonymousReflectionWall(contentEl.querySelector('#pr-wall-host'), interactions);
      }

      contentEl.querySelector('#btn-la-cloud-csv-sum').addEventListener('click', function () {
        triggerDownload('Supabase雲端_SEL學生總覽報表.csv', buildCloudSummaryCsv(students), 'text/csv;charset=utf-8');
      });
      contentEl.querySelector('#btn-la-cloud-csv-dec').addEventListener('click', function () {
        triggerDownload('Supabase雲端_逐題決策與思考時間明細.csv', buildCloudDecisionCsv(decisions), 'text/csv;charset=utf-8');
      });
      contentEl.querySelector('#btn-la-cloud-csv-int').addEventListener('click', function () {
        triggerDownload('Supabase雲端_SEL互動與質性反思明細.csv', buildCloudInteractionCsv(interactions, reflections), 'text/csv;charset=utf-8');
      });
      contentEl.querySelector('#btn-la-cloud-json').addEventListener('click', function () {
        triggerDownload('Supabase雲端_完整學習分析原始檔.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
      });
    }

    loadBtn.addEventListener('click', loadCloud);
    clsSel.addEventListener('change', function () {
      if (passInp.value.trim()) loadCloud();
    });
    passInp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') loadCloud();
    });

    if (savedPass) {
      loadCloud();
    }
  }

  function renderLocalTab(host) {
    const records = Object.values(getAllRecords());
    const totalStudents = records.length;
    const totalDecisions = records.reduce(function (a, r) { return a + (r.decisionLogs ? r.decisionLogs.length : 0); }, 0);
    const totalInteractions = records.reduce(function (a, r) { return a + (r.interactionLogs ? r.interactionLogs.length : 0); }, 0);
    const queuedCount = (readJson(CLOUD_QUEUE_KEY, []) || []).length;

    let tbodyHtml = '';
    if (records.length === 0) {
      tbodyHtml = '<tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:16px;">目前此台電腦本機尚無學生體驗紀錄。</td></tr>';
    } else {
      records.forEach(function (r) {
        const px = r.perspectives || {};
        const decs = r.decisionLogs || [];
        const ints = r.interactionLogs || [];
        const avgSec = decs.length
          ? (decs.reduce(function (a, d) { return a + (Number(d.thinkTimeSec) || 0); }, 0) / decs.length).toFixed(1) + 's'
          : '-';

        function badge(p, lbl) {
          const cls = p && p.completed ? 'done' : (p && p.startedCount > 0 ? 'active' : '');
          return '<span class="la-pov-dot ' + cls + '">' + lbl + (cls === 'done' ? '✓' : (cls === 'active' ? '…' : '')) + '</span>';
        }
        const endings = [px.xiaoyu && px.xiaoyu.latestEndingTitle, px.akai && px.akai.latestEndingTitle, px.axiang && px.axiang.latestEndingTitle]
          .filter(Boolean).join(' / ') || '體驗中';

        tbodyHtml +=
          '<tr>' +
            '<td><strong>' + escapeHtml(r.className) + '</strong></td>' +
            '<td>' + escapeHtml(r.studentId) + '</td>' +
            '<td>' + escapeHtml(r.studentName) + '</td>' +
            '<td>' + badge(px.xiaoyu, '小宇') + badge(px.akai, '阿凱') + badge(px.axiang, '阿翔') + '</td>' +
            '<td>' + decs.length + ' 步（均 ' + avgSec + '）</td>' +
            '<td>' + ints.length + ' 次</td>' +
            '<td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(endings) + '</td>' +
          '</tr>';
      });
    }

    host.innerHTML =
      '<div class="la-stat-chips" style="margin-bottom:8px;">' +
        '<span class="la-stat-chip">本機學生：' + totalStudents + ' 人</span>' +
        '<span class="la-stat-chip">本機決策：' + totalDecisions + '</span>' +
        '<span class="la-stat-chip">本機 SEL 互動：' + totalInteractions + '</span>' +
        '<span class="la-stat-chip">待補傳雲端佇列：' + queuedCount + '</span>' +
      '</div>' +
      '<div class="la-table-wrap">' +
        '<table class="la-table">' +
          '<thead><tr><th>班級</th><th>學號</th><th>姓名</th><th>三視角完成度</th><th>作答步數 / 均思</th><th>SEL 互動</th><th>最新達成結局</th></tr></thead>' +
          '<tbody>' + tbodyHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="la-export-row" style="margin-top:8px;">' +
        '<button type="button" id="btn-la-csv-summary" class="la-export-btn">⬇ 匯出本機總覽 CSV</button>' +
        '<button type="button" id="btn-la-csv-detail" class="la-export-btn">⬇ 匯出本機逐題明細 CSV</button>' +
        '<button type="button" id="btn-la-json-all" class="la-export-btn secondary">⬇ 匯出本機 JSON</button>' +
        (queuedCount > 0 ? '<button type="button" id="btn-la-flush-queue" class="la-export-btn secondary">☁️ 立即補傳佇列</button>' : '') +
      '</div>';

    host.querySelector('#btn-la-csv-summary').addEventListener('click', exportAllSummaryCsv);
    host.querySelector('#btn-la-csv-detail').addEventListener('click', exportAllDetailCsv);
    host.querySelector('#btn-la-json-all').addEventListener('click', exportAllJson);
    const flushBtn = host.querySelector('#btn-la-flush-queue');
    if (flushBtn) {
      flushBtn.addEventListener('click', async function () {
        flushBtn.disabled = true;
        await flushCloudQueue();
        renderLocalTab(host);
      });
    }
  }

  // 頁面重新連線時自動補送離線佇列
  if (typeof window !== 'undefined') {
    window.addEventListener('online', function () {
      flushCloudQueue();
    });
  }

  return {
    SUPABASE_URL: SUPABASE_URL,
    getCurrentStudent: getCurrentStudent,
    isLoggedIn: isLoggedIn,
    isTeacherPreview: isTeacherPreview,
    isTeacherAuthorized: isTeacherAuthorized,
    getAllRecords: getAllRecords,
    loginStudent: loginStudent,
    loginStudentCloud: loginStudentCloud,
    loginTeacherPreview: loginTeacherPreview,
    logoutStudent: logoutStudent,
    onLoginChange: onLoginChange,
    openLoginModal: openLoginModal,
    requireLoginIfNeeded: requireLoginIfNeeded,
    renderStudentBadge: renderStudentBadge,
    startPerspectiveSession: startPerspectiveSession,
    markNodeEnter: markNodeEnter,
    recordDecision: recordDecision,
    recordInteraction: recordInteraction,
    recordEndingReached: recordEndingReached,
    recordPledgeMessage: recordPledgeMessage,
    flushCloudQueue: flushCloudQueue,
    verifyTeacherPasscode: verifyTeacherPasscode,
    requireTeacherPasscode: requireTeacherPasscode,
    getPerspectiveAccessCached: getPerspectiveAccessCached,
    fetchPerspectiveAccess: fetchPerspectiveAccess,
    savePerspectiveAccess: savePerspectiveAccess,
    onPerspectiveAccessChange: onPerspectiveAccessChange,
    renderPerspectiveControlPanel: renderPerspectiveControlPanel,
    showCloudToast: showCloudToast,
    fetchCloudTeacherAnalytics: fetchCloudTeacherAnalytics,
    buildSummaryCsv: buildSummaryCsv,
    buildDetailCsv: buildDetailCsv,
    buildCloudSummaryCsv: buildCloudSummaryCsv,
    buildCloudDecisionCsv: buildCloudDecisionCsv,
    buildCloudInteractionCsv: buildCloudInteractionCsv,
    exportAllSummaryCsv: exportAllSummaryCsv,
    exportAllDetailCsv: exportAllDetailCsv,
    exportAllJson: exportAllJson,
    exportCurrentStudentJson: exportCurrentStudentJson,
    clearAllAnalytics: clearAllAnalytics,
    renderTeacherAnalyticsPanel: renderTeacherAnalyticsPanel
  };
})();
