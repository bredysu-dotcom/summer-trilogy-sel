/**
 * 《六年二班・暑假最後五天》方案 C：頂列手動「↩ 回看」小抽屜（PrevChoiceHistory）
 * - 零認知負擔：主閱讀區不增加任何常駐文字，需要時才點頂列「↩ 回看」展開最近 3 幕選擇
 * - 零對錯暗示：採中性霧白配色，不顯示紅綠黃評價標籤或結果分數
 * - Node 01（尚無前幕選擇）、主畫面、結局頁及沉浸模式下自動隱藏
 */

window.PrevChoiceHistory = (function () {
  const MAX_ITEMS = 3;
  let hostEl = null;
  let toggleBtn = null;
  let drawerEl = null;
  let listEl = null;
  let titleEl = null;
  let isOpen = false;
  let initialized = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureMounted() {
    if (initialized && hostEl && document.body.contains(hostEl)) return true;
    const actions = document.querySelector('#top-letterbox .hud-actions');
    if (!actions) return false;

    hostEl = document.createElement('div');
    hostEl.id = 'pch-host';
    hostEl.className = 'pch-hidden';

    toggleBtn = document.createElement('button');
    toggleBtn.id = 'btn-pch-toggle';
    toggleBtn.type = 'button';
    toggleBtn.className = 'hud-btn';
    toggleBtn.title = '手動展開回看最近 3 幕你的選擇（預設隱藏以減少閱讀負擔）';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', 'pch-drawer');
    toggleBtn.textContent = '↩ 回看';

    drawerEl = document.createElement('div');
    drawerEl.id = 'pch-drawer';
    drawerEl.className = 'pch-drawer-hidden';
    drawerEl.setAttribute('role', 'region');
    drawerEl.setAttribute('aria-label', '最近選擇回看');

    drawerEl.innerHTML =
      '<div class="pch-header">' +
        '<span id="pch-drawer-title" class="pch-title">最近你的選擇</span>' +
        '<button id="btn-pch-close" type="button" class="pch-close" aria-label="關閉回看">✕</button>' +
      '</div>' +
      '<div id="pch-drawer-list" class="pch-list"></div>';

    hostEl.appendChild(toggleBtn);
    hostEl.appendChild(drawerEl);

    const anchor = document.getElementById('btn-toggle-phone') || actions.firstElementChild;
    if (anchor) {
      actions.insertBefore(hostEl, anchor);
    } else {
      actions.appendChild(hostEl);
    }

    titleEl = drawerEl.querySelector('#pch-drawer-title');
    listEl = drawerEl.querySelector('#pch-drawer-list');

    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!isOpen);
    });

    drawerEl.querySelector('#btn-pch-close').addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(false);
    });

    drawerEl.addEventListener('click', function (e) {
      e.stopPropagation();
    });

    if (!initialized) {
      document.addEventListener('click', function () {
        if (isOpen) setOpen(false);
      });
    }

    initialized = true;
    return true;
  }

  function setOpen(nextOpen) {
    isOpen = !!nextOpen;
    if (!drawerEl || !toggleBtn) return;
    drawerEl.classList.toggle('pch-drawer-hidden', !isOpen);
    toggleBtn.classList.toggle('active', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function update(historyList) {
    if (!ensureMounted()) return;
    setOpen(false);

    const validChoices = (Array.isArray(historyList) ? historyList : []).filter(function (entry) {
      return entry && entry.choiceKey && entry.choiceKey !== '-' && entry.choiceText;
    });

    if (validChoices.length === 0) {
      hostEl.classList.add('pch-hidden');
      listEl.innerHTML = '';
      return;
    }

    const recent = validChoices.slice(-MAX_ITEMS).reverse();
    titleEl.textContent = '最近 ' + recent.length + ' 幕你的選擇';

    listEl.innerHTML = recent.map(function (item, idx) {
      const latestBadge = idx === 0 ? '<span class="pch-tag-latest">上一幕</span>' : '';
      return (
        '<div class="pch-item' + (idx === 0 ? ' pch-latest' : '') + '">' +
          '<div class="pch-item-meta">' +
            '<span class="pch-code">' + escapeHtml(item.nodeCode || '') + '</span>' +
            '<span class="pch-key">選項 ' + escapeHtml(item.choiceKey) + '</span>' +
            latestBadge +
          '</div>' +
          '<div class="pch-text">' + escapeHtml(item.choiceText) + '</div>' +
        '</div>'
      );
    }).join('');

    hostEl.classList.remove('pch-hidden');
  }

  function hide() {
    setOpen(false);
    if (hostEl) hostEl.classList.add('pch-hidden');
  }

  function closeIfOpen() {
    if (!isOpen) return false;
    setOpen(false);
    return true;
  }

  return {
    update: update,
    hide: hide,
    closeIfOpen: closeIfOpen,
    isOpen: function () { return isOpen; }
  };
})();
