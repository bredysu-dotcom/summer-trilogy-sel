/**
 * 《六年二班・暑假最後五天》統一入口首頁邏輯
 * - 即時讀取三視角進度、已解鎖結局與羅生門記憶碎片總進度
 * - 提供「羅生門・同一秒的三雙眼睛」七大交會現場無暴雷對照檔案與 VoAI 口語即時試聽
 * - 提供教師課後揭曉總覽與一鍵「教學展示全顯模式」
 */

(function () {
  const RD = window.RashomonData;
  if (!RD) return;

  let activeAudio = null;
  let activePlayBtn = null;
  let selectedMomentIdx = 0;

  function stopPreviewAudio() {
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    if (activePlayBtn) {
      activePlayBtn.classList.remove('playing');
      activePlayBtn.textContent = '🎙️ 聽見此刻口語';
      activePlayBtn = null;
    }
  }

  function playPreviewAudio(src, btn) {
    const isSame = activePlayBtn === btn && activeAudio && !activeAudio.paused;
    stopPreviewAudio();
    if (isSame) return;

    const audio = new Audio(src);
    audio.volume = 0.94;
    activeAudio = audio;
    activePlayBtn = btn;
    btn.classList.add('playing');
    btn.textContent = '⏹ 停止播放';

    audio.onended = function () { stopPreviewAudio(); };
    audio.onerror = function () { stopPreviewAudio(); };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () { stopPreviewAudio(); });
    }
  }

  function refreshPortalUI() {
    const stats = RD.getSummaryStats();
    const access = (window.LearningAnalytics && window.LearningAnalytics.getPerspectiveAccessCached)
      ? window.LearningAnalytics.getPerspectiveAccessCached()
      : { xiaoyu: true, akai: true, axiang: true };
    const isTeacher = !!(window.LearningAnalytics && window.LearningAnalytics.isTeacherPreview && window.LearningAnalytics.isTeacherPreview());
    const ctaDefaultLabels = {
      xiaoyu: '扮演小宇進入五日故事',
      akai: '扮演阿凱進入五日故事',
      axiang: '扮演阿翔進入五日故事'
    };

    ['xiaoyu', 'akai', 'axiang'].forEach(function (cid) {
      const st = stats.byChar[cid];
      const badge = document.getElementById('badge-' + cid);
      const meta = document.getElementById('meta-' + cid);
      const card = document.getElementById('card-' + cid);
      const cta = document.getElementById('cta-' + cid);
      const isOpen = access[cid] !== false;
      const isLockedForViewer = !isOpen && !isTeacher;

      if (card) {
        card.classList.toggle('pov-locked', isLockedForViewer);
        card.classList.toggle('pov-locked-teacher', !isOpen && isTeacher);
        card.setAttribute('aria-disabled', isLockedForViewer ? 'true' : 'false');
      }

      if (badge) {
        if (isLockedForViewer) {
          badge.textContent = '🔒 老師尚未開放';
        } else if (!isOpen && isTeacher) {
          badge.textContent = '🔒 學生已鎖定・教師可預覽';
        } else if (st.endingsCount > 0) {
          badge.textContent = '已解鎖 ' + st.endingsCount + ' / 6 結局';
        } else if (st.hasSave) {
          badge.textContent = '體驗中 · 可續玩';
        } else {
          badge.textContent = '點擊開始體驗';
        }
      }

      if (cta) {
        if (isLockedForViewer) {
          cta.innerHTML = '<span>🔒 暫時尚未開放進入</span><span></span>';
        } else if (!isOpen && isTeacher) {
          cta.innerHTML = '<span>👩‍🏫 教師預覽進入故事</span><span>▸</span>';
        } else {
          cta.innerHTML = '<span>' + ctaDefaultLabels[cid] + '</span><span>▸</span>';
        }
      }

      if (meta) {
        const expCount = st.exploredNodes.length;
        meta.textContent = expCount > 0
          ? '已走過 ' + expCount + ' / 24 個時刻'
          : '24 個關鍵抉擇 · 6 種寫實結局';
      }
    });

    // 更新羅生門跨視角記憶迴響進度條
    const pct = Math.round((stats.unlockedFragments / stats.totalFragments) * 100);
    const fill = document.getElementById('rashomon-meter-fill');
    const countEl = document.getElementById('rashomon-meter-count');
    const descEl = document.getElementById('rashomon-banner-desc');
    const demoBadge = document.getElementById('rashomon-demo-pill');

    if (fill) fill.style.width = pct + '%';
    if (countEl) countEl.textContent = stats.unlockedFragments + ' / ' + stats.totalFragments + ' 碎片';
    if (demoBadge) demoBadge.classList.toggle('hidden', !stats.teacherDemo);

    if (descEl) {
      if (stats.teacherDemo) {
        descEl.textContent = '目前已開啟「教師展示全顯模式」：七大交會現場的三視角對照與 VoAI 真人口語皆已解鎖供課堂投影比較。';
      } else if (stats.completedChars === 0 && stats.unlockedFragments === 0) {
        descEl.textContent = '先任選一位同學體驗五日故事；當你換成第二、第三位同學時，遊戲內與本檔案室將於七大交會瞬間解鎖「另一雙眼睛的記憶碎片」。';
      } else if (stats.completedChars < 3) {
        descEl.textContent = '已解鎖 ' + stats.unlockedFragments + ' 枚跨視角記憶碎片！現在進入其他同學的故事，在同一秒的現場右上角會浮現「🪞 記憶迴響」，點開可看見彼此沒說出口的真心話。';
      } else {
        descEl.textContent = '太棒了！你已完成全部三位同學的視角，現在可以打開七大交會現場，一次聽見並對照「同一秒的三雙眼睛」。';
      }
    }

    syncTeacherDemoButton();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRashomonModal() {
    stopPreviewAudio();
    const tabsEl = document.getElementById('rashomon-moment-tabs');
    const headEl = document.getElementById('rashomon-moment-head');
    const gridEl = document.getElementById('rashomon-pov-grid');
    if (!tabsEl || !headEl || !gridEl) return;

    tabsEl.innerHTML = '';
    RD.MOMENTS.forEach(function (m, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'moment-tab-btn' + (idx === selectedMomentIdx ? ' active' : '');
      const unlockedCount = ['xiaoyu', 'akai', 'axiang'].filter(function (cid) {
        return RD.isPerspectiveMomentUnlocked(cid, m.nodeId);
      }).length;
      btn.textContent = m.timeLabel.replace(/^DAY 0/, 'D') + '（' + unlockedCount + '/3）';
      btn.addEventListener('click', function () {
        selectedMomentIdx = idx;
        renderRashomonModal();
      });
      tabsEl.appendChild(btn);
    });

    const moment = RD.MOMENTS[selectedMomentIdx] || RD.MOMENTS[0];
    headEl.innerHTML =
      '<div class="moment-head-title">' + escapeHtml(moment.title) + '</div>' +
      '<div class="moment-head-meta">' + escapeHtml(moment.timeLabel + ' ｜ ' + moment.location) + '</div>';

    gridEl.innerHTML = '';
    ['xiaoyu', 'akai', 'axiang'].forEach(function (cid) {
      const charInfo = RD.CHARACTERS[cid];
      const spec = moment.perspectives[cid];
      const unlocked = RD.isPerspectiveMomentUnlocked(cid, moment.nodeId);

      const card = document.createElement('article');
      card.className = 'pov-card' + (unlocked ? '' : ' locked');
      card.style.setProperty('--pov-accent', charInfo.accent);

      if (!unlocked) {
        card.innerHTML =
          '<div class="pov-thumb">' +
            '<img src="./' + spec.scene + '" alt="' + escapeHtml(charInfo.name) + '視角尚未解鎖" />' +
            '<div class="pov-lock-overlay">' +
              '<span style="font-size:20px;">🔒</span>' +
              '<span style="font-size:12.5px;font-weight:700;color:#e2e8f0;">尚未進入【' + escapeHtml(charInfo.name) + '】的這一秒</span>' +
              '<span style="font-size:11px;color:#94a3b8;">體驗' + escapeHtml(charInfo.name) + '篇後自動解鎖</span>' +
            '</div>' +
            '<span class="pov-badge">' + escapeHtml(charInfo.name) + '</span>' +
          '</div>' +
          '<div class="pov-body">' +
            '<p class="pov-truth" style="color:#64748b;">為了保留盲測沉浸感，這段視角記憶將在你親自走過' + escapeHtml(charInfo.name) + '的故事後自動解鎖。</p>' +
            '<a class="top-btn" href="./' + cid + '/index.html" style="align-self:flex-start;">前往體驗' + escapeHtml(charInfo.name) + '篇 ▸</a>' +
          '</div>';
      } else {
        const spokenHtml = spec.audio
          ? '<div class="pov-spoken-box">' +
              '<div class="pov-spoken-text">' + escapeHtml(spec.spokenLine) + '</div>' +
              '<button type="button" class="pov-play-btn" data-audio="./' + spec.audio + '">🎙️ 聽見此刻口語</button>' +
            '</div>'
          : '';
        card.innerHTML =
          '<div class="pov-thumb">' +
            '<img src="./' + spec.scene + '" alt="' + escapeHtml(charInfo.name) + '在' + escapeHtml(moment.location) + '的視角" />' +
            '<span class="pov-badge">' + escapeHtml(charInfo.name + ' · ' + charInfo.chapterTitle) + '</span>' +
          '</div>' +
          '<div class="pov-body">' +
            '<p class="pov-truth">' + escapeHtml(spec.innerTruth) + '</p>' +
            spokenHtml +
          '</div>';

        const playBtn = card.querySelector('.pov-play-btn');
        if (playBtn) {
          playBtn.addEventListener('click', function () {
            playPreviewAudio(playBtn.getAttribute('data-audio'), playBtn);
          });
        }
      }
      gridEl.appendChild(card);
    });
  }

  function syncTeacherDemoButton() {
    const btn = document.getElementById('btn-toggle-teacher-demo');
    if (!btn) return;
    const on = RD.isTeacherDemoEnabled();
    btn.textContent = on ? '🔓 已開啟教學全顯（點此恢復學生盲測）' : '🔓 開啟羅生門教學全顯（課堂投影用）';
    btn.classList.toggle('accent-gold', on);
  }

  function bindPortalEvents() {
    // 協作平台內嵌偵測與獨立視窗按鈕
    let isIframe = false;
    try { isIframe = window.self !== window.top; } catch (e) { isIframe = true; }
    const popBtn = document.getElementById('btn-portal-popout');
    if (isIframe && popBtn) {
      popBtn.classList.remove('hidden');
      popBtn.addEventListener('click', function () {
        window.open(window.location.href, '_blank', 'noopener');
      });
    }

    // 全螢幕切換
    const fsBtn = document.getElementById('btn-portal-fs');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        if (isFs) {
          const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
          if (exitFn) exitFn.call(document);
        } else {
          const reqFn = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
          if (reqFn) {
            try {
              const res = reqFn.call(document.documentElement);
              if (res && res.catch) res.catch(function () { if (isIframe) window.open(window.location.href, '_blank', 'noopener'); });
            } catch (e) {
              if (isIframe) window.open(window.location.href, '_blank', 'noopener');
            }
          }
        }
      });
    }

    // 羅生門三視角檔案室彈窗
    const rashomonModal = document.getElementById('rashomon-modal-backdrop');
    const openRashomon = function () {
      renderRashomonModal();
      rashomonModal.classList.remove('hidden');
    };
    const closeRashomon = function () {
      stopPreviewAudio();
      rashomonModal.classList.add('hidden');
    };

    const btnOpenRashomon = document.getElementById('btn-open-rashomon');
    if (btnOpenRashomon) btnOpenRashomon.addEventListener('click', openRashomon);
    const btnTopRashomon = document.getElementById('btn-top-rashomon');
    if (btnTopRashomon) btnTopRashomon.addEventListener('click', openRashomon);
    const btnCloseRashomon = document.getElementById('btn-close-rashomon');
    if (btnCloseRashomon) btnCloseRashomon.addEventListener('click', closeRashomon);
    if (rashomonModal) {
      rashomonModal.addEventListener('click', function (e) {
        if (e.target === rashomonModal) closeRashomon();
      });
    }

    // 教師總覽揭曉彈窗（需先通過教師密碼鎖驗證，避免學生窺看角色定位與全顯模式）
    const teacherModal = document.getElementById('teacher-modal-backdrop');
    document.getElementById('btn-teacher-overview').addEventListener('click', function () {
      const openTeacherOverview = function () {
        syncTeacherDemoButton();
        if (window.LearningAnalytics) {
          window.LearningAnalytics.renderPerspectiveControlPanel(document.getElementById('la-perspective-control-host'));
          window.LearningAnalytics.renderTeacherAnalyticsPanel(document.getElementById('la-teacher-analytics-host'));
        }
        if (window.PersonalReflection) {
          window.PersonalReflection.renderTeacherGuidePanel(document.getElementById('pr-teacher-guide-host'));
        }
        teacherModal.classList.remove('hidden');
      };
      if (window.LearningAnalytics && typeof window.LearningAnalytics.requireTeacherPasscode === 'function') {
        window.LearningAnalytics.requireTeacherPasscode(openTeacherOverview);
      } else {
        openTeacherOverview();
      }
    });

    // 攔截已鎖定視角卡片的點擊（學生無法點進未開放視角）
    ['xiaoyu', 'akai', 'axiang'].forEach(function (cid) {
      const card = document.getElementById('card-' + cid);
      if (!card) return;
      card.addEventListener('click', function (e) {
        if (!window.LearningAnalytics) return;
        const acc = window.LearningAnalytics.getPerspectiveAccessCached();
        const isTeacher = window.LearningAnalytics.isTeacherPreview();
        if (acc[cid] === false && !isTeacher) {
          e.preventDefault();
          e.stopPropagation();
          window.LearningAnalytics.showCloudToast('🔒 老師目前尚未開放這個視角，請先體驗已開放的同學！');
        }
      });
    });
    document.getElementById('btn-close-teacher').addEventListener('click', function () {
      teacherModal.classList.add('hidden');
    });
    teacherModal.addEventListener('click', function (e) {
      if (e.target === teacherModal) teacherModal.classList.add('hidden');
    });

    // 教師展示全顯開關
    const btnTeacherDemo = document.getElementById('btn-toggle-teacher-demo');
    if (btnTeacherDemo) {
      btnTeacherDemo.addEventListener('click', function () {
        RD.setTeacherDemoEnabled(!RD.isTeacherDemoEnabled());
        refreshPortalUI();
      });
    }

    // Google 表單匿名統計網址設定（供三章節結局 SEL 儀表板讀取）
    const gformInput = document.getElementById('sel-portal-gform-input');
    const gformBtn = document.getElementById('btn-save-gform');
    if (gformInput && gformBtn) {
      try { gformInput.value = localStorage.getItem('sel_summer_gform_url_v1') || ''; } catch (e) {}
      gformBtn.addEventListener('click', function () {
        const val = (gformInput.value || '').trim();
        try { localStorage.setItem('sel_summer_gform_url_v1', val); } catch (e) {}
        gformBtn.textContent = val ? '✓ 已儲存連結' : '✓ 已清除連結';
        setTimeout(function () { gformBtn.textContent = '儲存表單網址'; }, 2200);
      });
    }

    // 清除全部本機體驗紀錄（含二度點擊防誤按）
    const resetBtn = document.getElementById('btn-reset-all-saves');
    let resetArmed = false;
    let resetTimer = null;
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (!resetArmed) {
          resetArmed = true;
          resetBtn.textContent = '再點一次確認清除全部紀錄';
          clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            resetArmed = false;
            resetBtn.textContent = '清除本機全部體驗紀錄';
          }, 3500);
          return;
        }
        clearTimeout(resetTimer);
        resetArmed = false;
        resetBtn.textContent = '清除本機全部體驗紀錄';
        RD.clearAllStorage();
        refreshPortalUI();
        teacherModal.classList.add('hidden');
      });
    }

    // Escape 關閉彈窗
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (rashomonModal && !rashomonModal.classList.contains('hidden')) closeRashomon();
        if (teacherModal && !teacherModal.classList.contains('hidden')) teacherModal.classList.add('hidden');
      }
    });

    // 若從子章節按返回鍵回到首頁，自動刷新最新解鎖進度與登入徽章
    window.addEventListener('pageshow', function () {
      if (window.LearningAnalytics) window.LearningAnalytics.renderStudentBadge();
      refreshPortalUI();
    });
    window.addEventListener('focus', function () {
      if (window.LearningAnalytics) window.LearningAnalytics.renderStudentBadge();
      refreshPortalUI();
    });
  }

  bindPortalEvents();
  if (window.LearningAnalytics) {
    window.LearningAnalytics.onLoginChange(function () {
      refreshPortalUI();
    });
    window.LearningAnalytics.onPerspectiveAccessChange(function () {
      refreshPortalUI();
    });
    window.LearningAnalytics.requireLoginIfNeeded();
    window.addEventListener('focus', function () {
      window.LearningAnalytics.fetchPerspectiveAccess();
    });
  }
  refreshPortalUI();
})();
