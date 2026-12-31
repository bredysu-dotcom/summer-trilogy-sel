/**
 * 《六年二班・暑假最後五天》防誤觸離開保護模組（ExitGuard）
 * - 防線一：攔截瀏覽器「← 上一頁」/ 觸控板返回手勢（history.pushState + popstate），改彈出繁中友善提醒視窗
 * - 防線二：體驗進行中啟用 beforeunload 確認（防誤按 × 關閉分頁 / F5 重整 / 改網址）
 * - 防線四：主畫面偵測到未完成進度時，自動強化「繼續上次進度」按鈕為最醒目主按鈕並提示
 * - 無 SEL 或雲端依賴，SEL 版與統一版完全共用
 */

window.ExitGuard = (function () {
  let isPlaying = false;
  let historyArmed = false;
  let allowExitOnce = false;
  let currentNodeCode = '';
  let modalBackdrop = null;
  let modalBodyEl = null;
  let modalOpen = false;
  let listenersBound = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureModal() {
    if (modalBackdrop && document.body.contains(modalBackdrop)) return modalBackdrop;
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'eg-modal-backdrop';
    modalBackdrop.className = 'eg-hidden';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'eg-modal-title');

    modalBackdrop.innerHTML =
      '<div class="eg-modal">' +
        '<div class="eg-icon" aria-hidden="true">✋</div>' +
        '<h3 id="eg-modal-title" class="eg-title">等一下！要離開這個故事嗎？</h3>' +
        '<p id="eg-modal-body" class="eg-body"></p>' +
        '<div class="eg-actions">' +
          '<button id="btn-eg-stay" type="button" class="eg-btn-stay">繼續體驗</button>' +
          '<button id="btn-eg-leave" type="button" class="eg-btn-leave">確定離開回入口頁</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modalBackdrop);
    modalBodyEl = modalBackdrop.querySelector('#eg-modal-body');

    modalBackdrop.querySelector('#btn-eg-stay').addEventListener('click', function () {
      hideModal();
    });

    modalBackdrop.querySelector('#btn-eg-leave').addEventListener('click', function () {
      allowNextUnload();
      hideModal();
      window.location.href = '../index.html';
    });

    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) hideModal();
    });

    return modalBackdrop;
  }

  function showModal() {
    ensureModal();
    if (currentNodeCode) {
      modalBodyEl.innerHTML =
        '你的進度已自動存檔在 <strong>' + escapeHtml(currentNodeCode) + '</strong>，還沒到結局喔。確定要返回入口頁嗎？';
    } else {
      modalBodyEl.innerHTML = '你剛開始這個故事，確定現在要離開返回入口頁嗎？';
    }
    modalOpen = true;
    modalBackdrop.classList.remove('eg-hidden');
  }

  function hideModal() {
    modalOpen = false;
    if (modalBackdrop) modalBackdrop.classList.add('eg-hidden');
  }

  function pushGuardState() {
    try {
      window.history.pushState({ __egGuard: true }, '', window.location.href);
      historyArmed = true;
    } catch (e) {}
  }

  function onBeforeUnload(e) {
    if (!isPlaying || allowExitOnce) return;
    e.preventDefault();
    e.returnValue = '';
    return '';
  }

  function onPopState() {
    if (allowExitOnce) return;
    if (!isPlaying) return;
    // 重新補回保護點，避免連按兩次返回直接跳出
    pushGuardState();
    showModal();
  }

  function bindGlobalListeners() {
    if (listenersBound) return;
    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('popstate', onPopState);
    listenersBound = true;
  }

  function setPlaying(active, nodeCode) {
    bindGlobalListeners();
    isPlaying = !!active;
    if (typeof nodeCode === 'string') {
      currentNodeCode = nodeCode;
    }
    if (isPlaying) {
      allowExitOnce = false;
      if (!historyArmed) {
        pushGuardState();
      }
    } else {
      hideModal();
    }
  }

  function allowNextUnload() {
    allowExitOnce = true;
    isPlaying = false;
  }

  function ensureResumeNoteEl() {
    let note = document.getElementById('eg-resume-note');
    if (note && document.body.contains(note)) return note;
    const hint = document.getElementById('title-unlocked-hint');
    if (!hint || !hint.parentNode) return null;
    note = document.createElement('div');
    note.id = 'eg-resume-note';
    note.className = 'eg-hidden';
    hint.parentNode.insertBefore(note, hint);
    return note;
  }

  function applyResumeEnhancement(hasSave, nodeCode) {
    const resumeBtn = document.getElementById('btn-resume-save');
    const startBtn = document.getElementById('btn-start-new');
    const note = ensureResumeNoteEl();

    if (hasSave && resumeBtn) {
      resumeBtn.classList.add('eg-resume-featured');
      if (startBtn) startBtn.classList.add('eg-start-secondary');
      if (note) {
        note.innerHTML = '💡 系統幫你留住了上次停在 <strong>' + escapeHtml(nodeCode || '') + '</strong> 的進度，點「繼續上次進度」不用重來！';
        note.classList.remove('eg-hidden');
      }
    } else {
      if (resumeBtn) resumeBtn.classList.remove('eg-resume-featured');
      if (startBtn) startBtn.classList.remove('eg-start-secondary');
      if (note) {
        note.classList.add('eg-hidden');
        note.innerHTML = '';
      }
    }
  }

  function closeModalIfOpen() {
    if (!modalOpen) return false;
    hideModal();
    return true;
  }

  return {
    setPlaying: setPlaying,
    allowNextUnload: allowNextUnload,
    applyResumeEnhancement: applyResumeEnhancement,
    closeModalIfOpen: closeModalIfOpen,
    isModalOpen: function () { return modalOpen; },
    isActive: function () { return isPlaying && !allowExitOnce; }
  };
})();
