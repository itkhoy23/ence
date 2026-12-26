(function () {
  'use strict';

  const STORAGE_KEY = 'triet_hoc_ml_progress_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  const CHAPTERS = window.TRIET_TOPICS.chapters;
  const TOPICS = window.TRIET_TOPICS.topics;
  const ALL_QUESTIONS = (window.TRIET_QUESTIONS || []).slice().sort((a, b) => a.id - b.id);

  const TOPIC_MAP = {};
  TOPICS.forEach(t => { TOPIC_MAP[t.id] = t; });
  const CHAPTER_MAP = {};
  CHAPTERS.forEach(c => { CHAPTER_MAP[c.id] = c; });
  const Q_MAP = {};
  ALL_QUESTIONS.forEach(q => { Q_MAP[q.id] = q; });

  // Build consolidated/merged view (non-destructive: keeps ALL original questions intact)
  const MERGE_GROUPS = window.TRIET_MERGE_GROUPS || [];
  const MERGED_TO_REP = {};     // { [dupId]: repId }
  const GROUP_MEMBERS = {};     // { [repId]: [repId, ...dupIds] }
  const SKIP_IDS = new Set();
  MERGE_GROUPS.forEach(grp => {
    const valid = grp.filter(id => Q_MAP[id]);
    if (valid.length < 2) return;
    const repId = valid[0];
    GROUP_MEMBERS[repId] = valid;
    MERGED_TO_REP[repId] = repId;
    for (let i = 1; i < valid.length; i++) {
      MERGED_TO_REP[valid[i]] = repId;
      SKIP_IDS.add(valid[i]);
    }
  });
  const MERGED_QUESTIONS = ALL_QUESTIONS.filter(q => !SKIP_IDS.has(q.id));

  function activeBank() {
    return quizConfig.mergeDupes ? MERGED_QUESTIONS : ALL_QUESTIONS;
  }

  function getGroupMembers(qId) {
    const repId = MERGED_TO_REP[qId] || qId;
    return GROUP_MEMBERS[repId] || [qId];
  }

  function getMergedCountText() {
    return `${MERGED_QUESTIONS.length} / ${ALL_QUESTIONS.length}`;
  }

  // ---------- Persistent State ----------
  function defaultState() {
    return {
      theme: 'light',
      mastered: {},      // { [qId]: true }
      bookmarks: {},     // { [qId]: true }
      wrongBank: {},     // { [qId]: countWrong }
      stats: {
        answered: 0,
        correct: 0,
        byTopic: {}      // { [topicId]: { answered, wrong } }
      },
      history: []        // [{ date, title, score, total, pct, duration }]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        stats: Object.assign({ answered: 0, correct: 0, byTopic: {} }, parsed.stats || {})
      });
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore quota errors */ }
  }

  // ---------- UI State ----------
  let activeView = 'study';
  let studyFilter = 'all';
  let studyQuery = '';
  let quizConfig = {
    scope: 'all',
    topicId: '',
    count: 20,
    mode: 'instant',
    shuffleQ: true,
    shuffleOpt: true,
    preferStandard: true,
    mergeDupes: true
  };
  let activeQuiz = null; // { title, mode, items, currentIndex, startTime, elapsed, timerId, finished }
  let resultFilter = 'wrong';
  let toastTimer = null;

  // ---------- DOM helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightMatch(text, query) {
    const safe = esc(text);
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark>$1</mark>');
    } catch {
      return safe;
    }
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    saveState();
  }

  // ---------- View Switching ----------
  function switchView(view) {
    activeView = view;
    $$('.nav-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
    $('#viewStudy').classList.toggle('active', view === 'study');
    $('#viewQuiz').classList.toggle('active', view === 'quiz');
    if (view === 'quiz') {
      if (!activeQuiz || activeQuiz.finished) {
        if (activeQuiz && activeQuiz.finished) {
          showQuizSubView('results');
        } else {
          showQuizSubView('setup');
        }
      }
      refreshQuizSetup();
    }
    updateBadges();
  }

  function showQuizSubView(sub) {
    $('#quizSetup').hidden = sub !== 'setup';
    $('#quizRunner').hidden = sub !== 'runner';
    $('#quizResults').hidden = sub !== 'results';
  }

  function updateBadges() {
    const wrongCount = Object.keys(state.wrongBank).filter(id => state.wrongBank[id] > 0 && Q_MAP[id]).length;
    const badge = $('#wrongBadge');
    if (wrongCount > 0) {
      badge.textContent = wrongCount;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  // ---------- Jump straight to Study Section / Question ----------
  function jumpToStudyQuestion(questionId, topicId) {
    // Ensure question is visible in Study view
    if (studyFilter !== 'all' || studyQuery) {
      studyFilter = 'all';
      studyQuery = '';
      $('#studySearch').value = '';
      $('#btnClearSearch').hidden = true;
      $$('#studyFilters .pill[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
      renderStudyBody();
    }

    switchView('study');

    requestAnimationFrame(() => {
      const targetId = questionId && quizConfig.mergeDupes && MERGED_TO_REP[questionId]
        ? MERGED_TO_REP[questionId]
        : questionId;
      const target = targetId
        ? document.getElementById(`study-q-${targetId}`)
        : document.getElementById(`topic-${topicId}`);
      if (!target) return;

      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (targetId) {
        target.classList.remove('flash-highlight');
        void target.offsetWidth; // trigger reflow
        target.classList.add('flash-highlight');
        showToast(targetId !== questionId
          ? `Câu ${questionId} đã được gộp vào Câu ${targetId} — đã mở đúng vị trí!`
          : `Đã mở đúng vị trí: Câu ${targetId} trong Phần ôn tập`);
        setTimeout(() => target.classList.remove('flash-highlight'), 2600);
      }
      // Highlight matching TOC entry
      const tid = targetId && Q_MAP[targetId] ? Q_MAP[targetId].t : topicId;
      $$('.toc-topic-btn').forEach(b => b.classList.toggle('active', b.dataset.topic === tid));
    });
  }

  // ==================== PART 1: STUDY HUB ====================
  function updateStudyProgress() {
    const bank = activeBank();
    const total = bank.length;
    const masteredCount = bank.filter(q => state.mastered[q.id]).length;
    const pct = total ? Math.round((masteredCount / total) * 100) : 0;
    $('#studyProgressText').textContent = `${masteredCount} / ${total} câu (${pct}%)`;
    $('#studyProgressBar').style.width = `${pct}%`;

    const wrongCount = Object.keys(state.wrongBank).filter(id => state.wrongBank[id] > 0 && Q_MAP[id]).length;
    const noteCount = bank.filter(q => q.note).length;
    const bmCount = bank.filter(q => state.bookmarks[q.id]).length;
    const saved = ALL_QUESTIONS.length - MERGED_QUESTIONS.length;

    $('#heroStats').innerHTML = `
      <span class="stat-chip"><strong>${total}</strong> câu ${quizConfig.mergeDupes ? `trọng tâm (đã gộp ${saved} câu trùng)` : 'gốc PDF'}</span>
      <span class="stat-chip"><strong>${TOPICS.length}</strong> chuyên đề</span>
      <span class="stat-chip"><strong>${noteCount}</strong> lưu ý đề gốc</span>
      <span class="stat-chip"><strong>${wrongCount}</strong> câu hay sai</span>
      <span class="stat-chip"><strong>${bmCount}</strong> câu đánh dấu</span>
    `;
  }

  function renderTOC() {
    const bank = activeBank();
    const html = CHAPTERS.map(ch => {
      const chTopics = TOPICS.filter(t => t.chapter === ch.id);
      const topicButtons = chTopics.map(t => {
        const qs = bank.filter(q => q.t === t.id);
        const wrongInTopic = qs.filter(q => state.wrongBank[q.id] > 0).length;
        return `
          <button class="toc-topic-btn" type="button" data-topic="${t.id}">
            <span><strong>${t.code}</strong> · ${esc(t.title)}</span>
            <span class="toc-count ${wrongInTopic ? 'has-wrong' : ''}" title="${wrongInTopic ? wrongInTopic + ' câu từng sai' : qs.length + ' câu'}">
              ${wrongInTopic ? `!${wrongInTopic}` : qs.length}
            </span>
          </button>
        `;
      }).join('');
      return `
        <div class="toc-chapter">
          <button class="toc-chapter-btn" type="button" data-chapter="${ch.id}">
            <span>${esc(ch.shortTitle)}</span>
            <span>${bank.filter(q => TOPIC_MAP[q.t].chapter === ch.id).length}</span>
          </button>
          <div class="toc-topic-list">${topicButtons}</div>
        </div>
      `;
    }).join('');
    $('#tocContainer').innerHTML = html;

    $$('#tocContainer .toc-chapter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(`chapter-${btn.dataset.chapter}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#studySidebar').classList.remove('open');
      });
    });

    $$('#tocContainer .toc-topic-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(`topic-${btn.dataset.topic}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          $$('.toc-topic-btn').forEach(b => b.classList.toggle('active', b === btn));
        } else {
          jumpToStudyQuestion(null, btn.dataset.topic);
        }
        $('#studySidebar').classList.remove('open');
      });
    });
  }

  function questionMatchesFilter(q) {
    const chId = TOPIC_MAP[q.t].chapter;
    if (studyFilter === 'ch1' && chId !== 'ch1') return false;
    if (studyFilter === 'ch2' && chId !== 'ch2') return false;
    if (studyFilter === 'ch3' && chId !== 'ch3') return false;
    if (studyFilter === 'wrong' && !(state.wrongBank[q.id] > 0)) return false;
    if (studyFilter === 'bookmarked' && !state.bookmarks[q.id]) return false;
    if (studyFilter === 'notes' && !q.note) return false;
    if (studyFilter === 'unmastered' && state.mastered[q.id]) return false;

    if (studyQuery) {
      const qLow = studyQuery.toLowerCase().trim();
      const numMatch = qLow.replace(/^câu\s*/i, '');
      const members = quizConfig.mergeDupes ? getGroupMembers(q.id).map(id => Q_MAP[id]).filter(Boolean) : [q];
      if (/^\d+$/.test(numMatch) && members.some(m => String(m.id) === numMatch)) return true;
      return members.some(m => {
        const hay = `${m.id} ${m.q} ${m.a} ${m.pdfA || ''} ${m.tag || ''} ${m.why || ''} ${m.note || ''}`.toLowerCase();
        return hay.includes(qLow);
      });
    }
    return true;
  }

  function renderStudyBody() {
    const bank = activeBank();
    const isFiltered = studyFilter !== 'all' || !!studyQuery;
    let totalShown = 0;

    const chaptersHtml = CHAPTERS.map(ch => {
      const chTopics = TOPICS.filter(t => t.chapter === ch.id);
      const topicsHtml = chTopics.map(t => {
        const allTopicQs = bank.filter(q => q.t === t.id);
        const visibleQs = allTopicQs.filter(questionMatchesFilter);
        if (visibleQs.length === 0) return '';
        totalShown += visibleQs.length;

        const pointsHtml = (t.points || []).map(p => `<li>${esc(p)}</li>`).join('');
        const tableHtml = t.table ? `
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead><tr>${t.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${t.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        ` : '';

        const questionsHtml = visibleQs.map(q => {
          const isM = !!state.mastered[q.id];
          const isB = !!state.bookmarks[q.id];
          const wCount = state.wrongBank[q.id] || 0;
          const dupIds = quizConfig.mergeDupes && GROUP_MEMBERS[q.id] ? GROUP_MEMBERS[q.id].slice(1) : [];
          const altsHtml = dupIds.length ? `
            <details class="merged-alts">
              <summary>Xem ${dupIds.length} cách hỏi tương tự đã gộp (Câu ${dupIds.join(', ')})</summary>
              <ul class="merged-alt-list">
                ${dupIds.map(did => {
                  const dq = Q_MAP[did];
                  return `<li><strong>Câu ${dq.id}:</strong> ${highlightMatch(dq.q, studyQuery)}<br/><span style="color:var(--ok);">→ ${highlightMatch(dq.a, studyQuery)}</span>${dq.note ? `<br/><span style="color:var(--warn);"><em>Lưu ý:</em> ${esc(dq.note)}</span>` : ''}</li>`;
                }).join('')}
              </ul>
            </details>
          ` : '';
          return `
            <article class="q-item ${isM ? 'mastered' : ''}" id="study-q-${q.id}">
              <div class="q-item-top">
                <div style="flex:1; min-width:0;">
                  <div class="q-num-wrap">
                    <span class="q-num">Câu ${q.id}</span>
                    ${dupIds.length ? `<span class="q-badge-merge">Gộp ${dupIds.length + 1} câu</span>` : ''}
                    ${q.tag ? `<span style="font-size:12px;color:var(--text-muted);font-weight:600;">${esc(q.tag)}</span>` : ''}
                    ${wCount > 0 ? `<span class="q-badge-wrong">Sai ${wCount} lần</span>` : ''}
                    ${q.note ? `<span class="q-badge-note">Lưu ý đề gốc</span>` : ''}
                  </div>
                  <p class="q-text">${highlightMatch(q.q, studyQuery)}</p>
                  <div class="q-answer"><strong>Đáp án:</strong> ${highlightMatch(q.a, studyQuery)}</div>
                  ${q.note ? `<div class="q-note"><strong>Ghi chú đối chiếu PDF:</strong> ${highlightMatch(q.note, studyQuery)}</div>` : ''}
                  ${altsHtml}
                </div>
                <div class="q-actions">
                  <button class="mini-toggle ${isM ? 'active-master' : ''}" type="button" data-action="master" data-qid="${q.id}" title="Đánh dấu đã nắm">
                    ${isM ? '✓ Đã nắm' : 'Đã nắm'}
                  </button>
                  <button class="mini-toggle ${isB ? 'active-star' : ''}" type="button" data-action="bookmark" data-qid="${q.id}" title="Lưu vào danh sách đánh dấu">
                    ${isB ? '★' : '☆'}
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('');

        return `
          <section class="topic-card" id="topic-${t.id}">
            <div class="topic-header">
              <div>
                <span class="topic-code">${esc(t.code)} · ${visibleQs.length}/${allTopicQs.length} câu</span>
                <h3>${esc(t.title)}</h3>
              </div>
              <div class="topic-header-actions">
                <button class="btn btn-ghost btn-sm" type="button" data-action="quiz-topic" data-topic="${t.id}">
                  Luyện trắc nghiệm mục này
                </button>
              </div>
            </div>
            ${!isFiltered ? `
              <div class="topic-guide">
                <ul class="guide-points">${pointsHtml}</ul>
                ${tableHtml}
                ${t.tip ? `<div class="guide-tip"><strong>Mẹo nhớ nhanh:</strong> ${esc(t.tip)}</div>` : ''}
              </div>
            ` : ''}
            <div class="question-list">${questionsHtml}</div>
          </section>
        `;
      }).join('');

      if (!topicsHtml) return '';
      return `
        <div class="chapter-block" id="chapter-${ch.id}">
          <div class="chapter-banner">
            <div>
              <h2>${esc(ch.title)}</h2>
              <p>${esc(ch.description)}</p>
            </div>
            <button class="btn btn-secondary btn-sm" type="button" data-action="quiz-chapter" data-chapter="${ch.id}">
              Kiểm tra chương này →
            </button>
          </div>
          ${topicsHtml}
        </div>
      `;
    }).join('');

    const info = $('#studyResultInfo');
    if (isFiltered) {
      info.hidden = false;
      info.innerHTML = `
        <span>Đang hiển thị <strong>${totalShown}</strong> / ${bank.length} câu phù hợp${studyQuery ? ` với từ khóa “${esc(studyQuery)}”` : ''}.</span>
        <button class="link-btn" type="button" id="btnResetFilters">Xóa bộ lọc</button>
      `;
      $('#btnResetFilters').addEventListener('click', () => {
        studyFilter = 'all';
        studyQuery = '';
        $('#studySearch').value = '';
        $('#btnClearSearch').hidden = true;
        $$('#studyFilters .pill[data-filter]').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
        renderStudyBody();
      });
    } else {
      info.hidden = true;
    }

    $('#studyBody').innerHTML = chaptersHtml || `
      <div class="setup-card" style="text-align:center;padding:40px;">
        <h3>Không tìm thấy câu hỏi nào phù hợp</h3>
        <p style="color:var(--text-muted);margin-top:6px;">Hãy thử từ khóa khác hoặc bấm xóa bộ lọc.</p>
      </div>
    `;

    // Bind interactive actions inside study body
    $$('#studyBody [data-action="master"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.qid);
        if (state.mastered[id]) delete state.mastered[id];
        else state.mastered[id] = true;
        saveState();
        const card = document.getElementById(`study-q-${id}`);
        if (card) card.classList.toggle('mastered', !!state.mastered[id]);
        btn.classList.toggle('active-master', !!state.mastered[id]);
        btn.textContent = state.mastered[id] ? '✓ Đã nắm' : 'Đã nắm';
        updateStudyProgress();
      });
    });

    $$('#studyBody [data-action="bookmark"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.qid);
        if (state.bookmarks[id]) delete state.bookmarks[id];
        else state.bookmarks[id] = true;
        saveState();
        btn.classList.toggle('active-star', !!state.bookmarks[id]);
        btn.textContent = state.bookmarks[id] ? '★' : '☆';
        updateStudyProgress();
        showToast(state.bookmarks[id] ? `Đã đánh dấu Câu ${id}` : `Đã bỏ đánh dấu Câu ${id}`);
      });
    });

    $$('#studyBody [data-action="quiz-topic"]').forEach(btn => {
      btn.addEventListener('click', () => startQuizForTopic(btn.dataset.topic));
    });

    $$('#studyBody [data-action="quiz-chapter"]').forEach(btn => {
      btn.addEventListener('click', () => {
        quizConfig.scope = btn.dataset.chapter;
        quizConfig.topicId = '';
        switchView('quiz');
        launchQuiz();
      });
    });

    updateStudyProgress();
    renderTOC();
    updateBadges();
  }

  // ==================== PART 2: QUIZ SETUP ====================
  function populateTopicSelect() {
    const bank = activeBank();
    const sel = $('#topicSelect');
    const current = sel.value;
    const opts = ['<option value="">-- Dùng phạm vi đã chọn ở trên --</option>'];
    CHAPTERS.forEach(ch => {
      opts.push(`<optgroup label="${esc(ch.shortTitle)}">`);
      TOPICS.filter(t => t.chapter === ch.id).forEach(t => {
        const cnt = bank.filter(q => q.t === t.id).length;
        opts.push(`<option value="${t.id}">${esc(t.code)}: ${esc(t.title)} (${cnt} câu)</option>`);
      });
      opts.push('</optgroup>');
    });
    sel.innerHTML = opts.join('');
    sel.value = current;
  }

  function getPoolForConfig() {
    const bank = activeBank();
    if (quizConfig.topicId) {
      return bank.filter(q => q.t === quizConfig.topicId);
    }
    switch (quizConfig.scope) {
      case 'ch1': return bank.filter(q => TOPIC_MAP[q.t].chapter === 'ch1');
      case 'ch2': return bank.filter(q => TOPIC_MAP[q.t].chapter === 'ch2');
      case 'ch3': return bank.filter(q => TOPIC_MAP[q.t].chapter === 'ch3');
      case 'wrong': return ALL_QUESTIONS.filter(q => state.wrongBank[q.id] > 0);
      case 'bookmarked': return bank.filter(q => !!state.bookmarks[q.id]);
      default: return bank.slice();
    }
  }

  function refreshQuizSetup() {
    const bank = activeBank();
    const wrongCnt = ALL_QUESTIONS.filter(q => state.wrongBank[q.id] > 0).length;
    const bmCnt = bank.filter(q => !!state.bookmarks[q.id]).length;
    $('#scopeCountAll').textContent = quizConfig.mergeDupes
      ? `${MERGED_QUESTIONS.length} câu trọng tâm (gộp từ ${ALL_QUESTIONS.length})`
      : `${ALL_QUESTIONS.length} câu gốc`;
    $('#scopeCountWrong').textContent = `${wrongCnt} câu đang lưu`;
    $('#scopeCountBookmark').textContent = `${bmCnt} câu`;
    populateTopicSelect();
    $('#chkMergeDupes').checked = quizConfig.mergeDupes;

    $$('#scopeGrid .scope-card').forEach(c => c.classList.toggle('active', !quizConfig.topicId && c.dataset.scope === quizConfig.scope));
    $('#topicSelect').value = quizConfig.topicId;

    const pool = getPoolForConfig();
    $('#btnStartQuiz').disabled = pool.length === 0;
    $('#setupHint').textContent = pool.length === 0
      ? (quizConfig.scope === 'wrong' ? 'Tuyệt vời! Bạn hiện chưa có câu sai nào để ôn lại.' : 'Chưa có câu hỏi nào trong mục này.')
      : '';

    // Weak topics panel
    const weakEntries = Object.entries(state.stats.byTopic)
      .map(([tid, s]) => ({
        topic: TOPIC_MAP[tid],
        answered: s.answered || 0,
        wrong: s.wrong || 0,
        rate: s.answered ? Math.round((s.wrong / s.answered) * 100) : 0
      }))
      .filter(x => x.topic && x.wrong > 0)
      .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong)
      .slice(0, 5);

    $('#weakTopicsList').innerHTML = weakEntries.length
      ? weakEntries.map(x => `
        <div class="weak-item">
          <div class="weak-item-info">
            <strong>${esc(x.topic.code)}: ${esc(x.topic.title)}</strong>
            <small>Sai ${x.wrong}/${x.answered} lần (${x.rate}%)</small>
          </div>
          <button class="btn btn-ghost btn-sm" type="button" data-weak-jump="${x.topic.id}">Ôn</button>
        </div>
      `).join('')
      : `<p class="empty-note">Chưa có dữ liệu điểm yếu. Làm một bài trắc nghiệm để hệ thống chỉ ra phần cần ôn gấp nhé!</p>`;

    $$('#weakTopicsList [data-weak-jump]').forEach(btn => {
      btn.addEventListener('click', () => jumpToStudyQuestion(null, btn.dataset.weakJump));
    });

    // History panel
    $('#quizHistoryList').innerHTML = state.history.length
      ? state.history.slice(0, 6).map(h => `
        <div class="history-item">
          <div>
            <strong>${esc(h.title)}</strong>
            <small>${esc(h.date)} · ${formatTime(h.duration)}</small>
          </div>
          <strong style="color:${h.pct >= 80 ? 'var(--ok)' : h.pct >= 50 ? 'var(--warn)' : 'var(--bad)'}">${h.score}/${h.total} (${h.pct}%)</strong>
        </div>
      `).join('')
      : `<p class="empty-note">Chưa có bài làm nào được lưu.</p>`;
  }

  // ==================== PART 2: QUIZ RUNNER ====================
  function startQuizForTopic(topicId) {
    quizConfig.topicId = topicId;
    quizConfig.count = 999;
    switchView('quiz');
    launchQuiz();
  }

  function launchQuiz(customQuestions, customTitle) {
    const pool = customQuestions || getPoolForConfig();
    if (!pool.length) {
      showToast('Không có câu hỏi phù hợp để bắt đầu!');
      return;
    }

    let selected = quizConfig.shuffleQ ? window.QUIZ_ENGINE.shuffle(pool) : pool.slice();
    if (!customQuestions && quizConfig.count < selected.length) {
      selected = selected.slice(0, quizConfig.count);
    }

    const title = customTitle || (quizConfig.topicId
      ? `${TOPIC_MAP[quizConfig.topicId].code}: ${TOPIC_MAP[quizConfig.topicId].title}`
      : quizConfig.scope === 'ch1' ? 'Chương 01: Khái luận Triết học'
      : quizConfig.scope === 'ch2' ? 'Chương 02: Chủ nghĩa duy vật biện chứng'
      : quizConfig.scope === 'ch3' ? 'Chương 03: Chủ nghĩa duy vật lịch sử'
      : quizConfig.scope === 'wrong' ? 'Ôn lại các câu đã sai'
      : quizConfig.scope === 'bookmarked' ? 'Các câu đã đánh dấu'
      : 'Tổng hợp 3 chương Triết học Mác – Lênin');

    const items = selected.map(q => ({
      q,
      options: window.QUIZ_ENGINE.buildOptions(q, ALL_QUESTIONS, {
        shuffleOptions: quizConfig.shuffleOpt,
        preferStandard: quizConfig.preferStandard
      }),
      selectedIndex: -1,
      revealed: false,
      recorded: false
    }));

    if (activeQuiz && activeQuiz.timerId) clearInterval(activeQuiz.timerId);
    activeQuiz = {
      title,
      mode: quizConfig.mode,
      items,
      currentIndex: 0,
      startTime: Date.now(),
      elapsed: 0,
      finished: false,
      timerId: null
    };

    activeQuiz.timerId = setInterval(() => {
      if (!activeQuiz || activeQuiz.finished) return;
      activeQuiz.elapsed = Math.floor((Date.now() - activeQuiz.startTime) / 1000);
      $('#runnerTimer').textContent = formatTime(activeQuiz.elapsed);
    }, 1000);

    $('#runnerTitle').textContent = title;
    $('#runnerTimer').textContent = '00:00';
    showQuizSubView('runner');
    renderActiveQuestion();
    renderPalette();
  }

  function recordOutcome(item) {
    if (item.recorded || item.selectedIndex < 0) return;
    item.recorded = true;
    const isOk = item.options[item.selectedIndex].isCorrect;
    const qid = item.q.id;
    const tid = item.q.t;

    state.stats.answered += 1;
    if (isOk) state.stats.correct += 1;
    if (!state.stats.byTopic[tid]) state.stats.byTopic[tid] = { answered: 0, wrong: 0 };
    state.stats.byTopic[tid].answered += 1;

    if (!isOk) {
      state.stats.byTopic[tid].wrong += 1;
      state.wrongBank[qid] = (state.wrongBank[qid] || 0) + 1;
    } else if (state.wrongBank[qid]) {
      // Remove from wrong bank once answered correctly on retry
      delete state.wrongBank[qid];
    }
    saveState();
    updateBadges();
  }

  function renderDiagnosticHTML(diag, q) {
    const loc = diag.location;
    const rel = diag.related;
    const cmp = diag.comparison;

    if (diag.isCorrect) {
      return `
        <div class="diag-box is-correct">
          <div class="diag-header">
            <span>✓ Chính xác! Bạn đã nắm vững Câu ${q.id}</span>
            <button class="btn btn-ghost btn-sm" type="button" data-jump-q="${q.id}" data-jump-t="${loc.topicId}">
              Xem trong phần ôn →
            </button>
          </div>
          <div class="diag-sections">
            <div class="diag-panel">
              <div class="diag-panel-title">Giải thích ngắn gọn</div>
              <p>${esc(diag.whyWrong)}</p>
              ${q.note ? `<p style="margin-top:8px;color:var(--warn);"><strong>Lưu ý đề gốc:</strong> ${esc(q.note)}</p>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    const relChips = rel.relatedQs.map(r => `
      <button class="rel-q-chip" type="button" data-jump-q="${r.id}" data-jump-t="${loc.topicId}">
        Câu ${r.id} · ${esc(r.tag)}
      </button>
    `).join('');

    return `
      <div class="diag-box is-wrong">
        <div class="diag-header">
          <span>${diag.isUnanswered ? '⚠ Chưa trả lời' : '✕ Chưa chính xác'} — Phân tích chi tiết Câu ${q.id}</span>
          <button class="btn btn-primary btn-sm" type="button" data-jump-q="${q.id}" data-jump-t="${loc.topicId}">
            Mở đúng vị trí trong phần ôn →
          </button>
        </div>

        <div class="diag-sections">
          <!-- Layer 1: Why I got it wrong -->
          <div class="diag-panel why-panel">
            <div class="diag-panel-title">1. Vì sao tôi sai?</div>
            <p>${esc(diag.whyWrong)}</p>
            ${q.note ? `<p style="margin-top:8px;color:var(--warn);"><strong>Lưu ý đề gốc:</strong> ${esc(q.note)}</p>` : ''}
          </div>

          <!-- Layer 2: Compare wrong vs right -->
          <div class="diag-panel">
            <div class="diag-panel-title">2. So sánh đáp án bạn chọn với đáp án đúng</div>
            <div class="compare-grid">
              <div class="compare-col col-wrong">
                <div class="compare-col-label">${diag.isUnanswered ? 'Bạn bỏ trống' : 'Bạn chọn (Sai)'}</div>
                <strong class="opt-val">${esc(cmp.wrongText)}</strong>
                <small>${cmp.wrongMeaning}</small>
                ${cmp.wrongSourceId ? `
                  <button class="rel-q-chip" style="margin-top:6px;" type="button" data-jump-q="${cmp.wrongSourceId}" data-jump-t="${Q_MAP[cmp.wrongSourceId].t}">
                    Xem Câu ${cmp.wrongSourceId} trong phần ôn →
                  </button>
                ` : ''}
              </div>
              <div class="compare-col col-right">
                <div class="compare-col-label">Đáp án đúng</div>
                <strong class="opt-val">${esc(cmp.rightText)}</strong>
                <small>${cmp.rightMeaning}</small>
              </div>
            </div>
            <div class="compare-rule"><strong>Mẹo phân biệt để không nhầm lại:</strong> ${esc(cmp.rule)}</div>
          </div>

          <!-- Layer 3: Related topic to review -->
          <div class="diag-panel">
            <div class="diag-panel-title">3. Nội dung sai liên quan đến phần nào cần ôn?</div>
            <p><strong>${esc(rel.topicCode)}: ${esc(rel.topicTitle)}</strong></p>
            <div class="snippet-box">${esc(rel.snippet)}</div>
            ${relChips ? `<div class="related-qs"><span style="font-size:12px;color:var(--text-muted);align-self:center;">Câu cùng chuyên đề nên xem lại:</span>${relChips}</div>` : ''}
          </div>

          <!-- Layer 4: Exact location in Study view -->
          <div class="diag-panel where-panel">
            <div class="diag-panel-title">4. Vị trí chính xác trong Phần 1 (Ôn tập)</div>
            <div class="where-path">
              <span class="path-chip">Phần 1: Ôn tập</span>
              <span>→</span>
              <span class="path-chip">${esc(loc.chapterShort)}</span>
              <span>→</span>
              <span class="path-chip">${esc(loc.topicCode)}: ${esc(loc.topicTitle)}</span>
              <span>→</span>
              <span class="path-chip" style="background:var(--accent-soft);border-color:var(--accent);color:var(--accent);">Câu ${loc.questionId}</span>
            </div>
            <button class="btn btn-secondary btn-sm" type="button" data-jump-q="${loc.questionId}" data-jump-t="${loc.topicId}">
              Nhảy thẳng tới Câu ${loc.questionId} & tô sáng
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function bindJumpButtons(container) {
    container.querySelectorAll('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = Number(btn.dataset.jumpQ);
        const tid = btn.dataset.jumpT;
        jumpToStudyQuestion(qid, tid);
      });
    });
  }

  function renderActiveQuestion() {
    if (!activeQuiz) return;
    const item = activeQuiz.items[activeQuiz.currentIndex];
    const q = item.q;
    const topic = TOPIC_MAP[q.t];
    const chapter = CHAPTER_MAP[topic.chapter];
    const total = activeQuiz.items.length;

    $('#runnerCounter').textContent = `Câu ${activeQuiz.currentIndex + 1} / ${total}`;
    $('#runnerProgressBar').style.width = `${Math.round(((activeQuiz.currentIndex + 1) / total) * 100)}%`;

    const isRevealed = activeQuiz.mode === 'instant' && item.selectedIndex >= 0;
    const isBm = !!state.bookmarks[q.id];

    const optionsHtml = item.options.map((opt, idx) => {
      let cls = '';
      let tag = '';
      if (isRevealed) {
        if (opt.isCorrect) { cls = 'correct'; tag = '<span class="opt-tag ok">Đúng</span>'; }
        else if (idx === item.selectedIndex) { cls = 'wrong'; tag = '<span class="opt-tag bad">Bạn chọn</span>'; }
      } else if (idx === item.selectedIndex) {
        cls = 'selected';
      }

      return `
        <button class="opt-btn ${cls}" type="button" data-opt-idx="${idx}" ${isRevealed ? 'disabled' : ''}>
          <span class="opt-letter">${LETTERS[idx]}</span>
          <span class="opt-body">${esc(opt.text)}</span>
          ${tag}
        </button>
      `;
    }).join('');

    let diagHtml = '';
    if (isRevealed) {
      const diag = window.QUIZ_ENGINE.analyzeAnswer(q, item.options, item.selectedIndex, ALL_QUESTIONS);
      diagHtml = renderDiagnosticHTML(diag, q);
    }

    const dupIds = quizConfig.mergeDupes && GROUP_MEMBERS[q.id] ? GROUP_MEMBERS[q.id].slice(1) : [];
    const card = $('#activeQuestionCard');
    card.innerHTML = `
      <div class="quiz-card-meta">
        <span class="quiz-breadcrumb">${esc(chapter.code)} · ${esc(topic.code)} · Câu gốc số <strong>${q.id}</strong>${dupIds.length ? ` <span class="q-badge-merge" title="Gộp chung ý với các câu: ${dupIds.join(', ')}">Gộp +${dupIds.length}</span>` : ''}</span>
        <button class="mini-toggle ${isBm ? 'active-star' : ''}" type="button" id="btnQuizBookmark">
          ${isBm ? '★ Đã đánh dấu' : '☆ Đánh dấu'}
        </button>
      </div>
      <h2 class="quiz-question-text">${esc(q.q)}</h2>
      <div class="options-list">${optionsHtml}</div>
      ${diagHtml}
    `;

    card.querySelectorAll('[data-opt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isRevealed) return;
        item.selectedIndex = Number(btn.dataset.optIdx);
        if (activeQuiz.mode === 'instant') {
          item.revealed = true;
          recordOutcome(item);
        }
        renderActiveQuestion();
        renderPalette();
      });
    });

    $('#btnQuizBookmark').addEventListener('click', () => {
      if (state.bookmarks[q.id]) delete state.bookmarks[q.id];
      else state.bookmarks[q.id] = true;
      saveState();
      renderActiveQuestion();
      updateStudyProgress();
    });

    bindJumpButtons(card);

    $('#btnPrevQ').disabled = activeQuiz.currentIndex === 0;
    $('#btnNextQ').disabled = activeQuiz.currentIndex === total - 1;
  }

  function renderPalette() {
    if (!activeQuiz) return;
    const answered = activeQuiz.items.filter(i => i.selectedIndex >= 0).length;
    $('#paletteAnswered').textContent = `${answered}/${activeQuiz.items.length} đã chọn`;

    $('#paletteGrid').innerHTML = activeQuiz.items.map((item, idx) => {
      const classes = ['pal-btn'];
      if (idx === activeQuiz.currentIndex) classes.push('current');
      if (item.selectedIndex >= 0) {
        if (activeQuiz.mode === 'instant') {
          classes.push(item.options[item.selectedIndex].isCorrect ? 'correct' : 'wrong');
        } else {
          classes.push('answered');
        }
      }
      return `<button class="${classes.join(' ')}" type="button" data-pal-idx="${idx}">${idx + 1}</button>`;
    }).join('');

    $$('#paletteGrid [data-pal-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeQuiz.currentIndex = Number(btn.dataset.palIdx);
        renderActiveQuestion();
        renderPalette();
      });
    });
  }

  // ==================== PART 2: RESULTS & FULL DIAGNOSTICS ====================
  function finishQuiz() {
    if (!activeQuiz) return;
    if (activeQuiz.timerId) clearInterval(activeQuiz.timerId);
    activeQuiz.finished = true;
    activeQuiz.elapsed = Math.floor((Date.now() - activeQuiz.startTime) / 1000);

    // Record outcomes for exam mode
    activeQuiz.items.forEach(item => {
      if (item.selectedIndex >= 0) recordOutcome(item);
    });

    const total = activeQuiz.items.length;
    const correctCount = activeQuiz.items.filter(i => i.selectedIndex >= 0 && i.options[i.selectedIndex].isCorrect).length;
    const wrongCount = activeQuiz.items.filter(i => i.selectedIndex >= 0 && !i.options[i.selectedIndex].isCorrect).length;
    const blankCount = total - correctCount - wrongCount;
    const pct = Math.round((correctCount / total) * 100);

    state.history.unshift({
      date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
      title: activeQuiz.title,
      score: correctCount,
      total,
      pct,
      duration: activeQuiz.elapsed
    });
    state.history = state.history.slice(0, 20);
    saveState();

    resultFilter = (wrongCount + blankCount) > 0 ? 'wrong' : 'all';
    showQuizSubView('results');
    renderResults({ total, correctCount, wrongCount, blankCount, pct });
    renderStudyBody(); // sync wrong badges in Study view
  }

  function renderResults(summary) {
    const { total, correctCount, wrongCount, blankCount, pct } = summary;
    const headline = pct >= 90 ? 'Xuất sắc! Bạn nắm bài rất chắc.'
      : pct >= 70 ? 'Khá tốt! Xem lại vài câu sai dưới đây.'
      : pct >= 50 ? 'Tạm ổn — cần ôn lại các phần hay nhầm.'
      : 'Cần củng cố nền tảng qua các phần bôi đỏ bên dưới.';

    // Topic breakdown
    const topicStats = {};
    activeQuiz.items.forEach(item => {
      const tid = item.q.t;
      if (!topicStats[tid]) topicStats[tid] = { topic: TOPIC_MAP[tid], total: 0, wrong: 0 };
      topicStats[tid].total += 1;
      const isOk = item.selectedIndex >= 0 && item.options[item.selectedIndex].isCorrect;
      if (!isOk) topicStats[tid].wrong += 1;
    });

    const breakdownRows = Object.values(topicStats)
      .sort((a, b) => (b.wrong / b.total) - (a.wrong / a.total))
      .map(ts => {
        const okPct = Math.round(((ts.total - ts.wrong) / ts.total) * 100);
        return `
          <div class="topic-bar-row">
            <strong>${esc(ts.topic.code)}: ${esc(ts.topic.title)}</strong>
            <div class="progress-track">
              <div class="progress-fill" style="width:${okPct}%;background:${ts.wrong > 0 ? 'linear-gradient(90deg,var(--bad),var(--accent))' : 'var(--ok)'}"></div>
            </div>
            <span style="font-weight:700;color:${ts.wrong > 0 ? 'var(--bad)' : 'var(--ok)'}">
              ${ts.wrong > 0 ? `Sai ${ts.wrong}/${ts.total}` : `Đúng hết (${ts.total}/${ts.total})`}
            </span>
            <button class="btn btn-ghost btn-sm" type="button" data-res-jump-topic="${ts.topic.id}">Ôn mục này</button>
          </div>
        `;
      }).join('');

    const missedItems = activeQuiz.items.filter(i => !(i.selectedIndex >= 0 && i.options[i.selectedIndex].isCorrect));

    const filteredItems = activeQuiz.items.map((item, idx) => ({ item, idx })).filter(({ item }) => {
      const isOk = item.selectedIndex >= 0 && item.options[item.selectedIndex].isCorrect;
      if (resultFilter === 'wrong') return !isOk;
      if (resultFilter === 'correct') return isOk;
      return true;
    });

    const reviewCardsHtml = filteredItems.map(({ item, idx }) => {
      const diag = window.QUIZ_ENGINE.analyzeAnswer(item.q, item.options, item.selectedIndex, ALL_QUESTIONS);
      const cls = diag.isCorrect ? 'is-correct' : diag.isUnanswered ? 'is-unanswered' : 'is-wrong';
      return `
        <div class="review-item-card ${cls}">
          <div class="quiz-card-meta">
            <span class="quiz-breadcrumb">STT #${idx + 1} · Câu gốc <strong>${item.q.id}</strong> · ${esc(diag.location.topicCode)}</span>
            <span style="font-weight:700;font-size:13px;color:${diag.isCorrect ? 'var(--ok)' : 'var(--bad)'}">
              ${diag.isCorrect ? '✓ Đúng' : diag.isUnanswered ? '⚠ Bỏ trống' : '✕ Sai'}
            </span>
          </div>
          <p class="q-text" style="font-size:16px;">${esc(item.q.q)}</p>
          ${renderDiagnosticHTML(diag, item.q)}
        </div>
      `;
    }).join('');

    const root = $('#quizResults');
    root.innerHTML = `
      <div class="results-header-card">
        <div class="score-summary">
          <div class="score-ring" style="--pct:${pct};background:conic-gradient(${pct >= 70 ? 'var(--ok)' : pct >= 50 ? 'var(--warn)' : 'var(--bad)'} ${pct * 3.6}deg, var(--surface-alt) 0);">
            <div class="score-ring-inner">
              <strong>${pct}%</strong>
              <small>${correctCount}/${total} câu</small>
            </div>
          </div>
          <div class="score-details">
            <span class="eyebrow">${esc(activeQuiz.title)}</span>
            <h2>${headline}</h2>
            <div class="score-kpis">
              <span class="kpi-pill ok">Đúng: ${correctCount}</span>
              <span class="kpi-pill bad">Sai: ${wrongCount}</span>
              ${blankCount > 0 ? `<span class="kpi-pill">Bỏ trống: ${blankCount}</span>` : ''}
              <span class="kpi-pill">Thời gian: ${formatTime(activeQuiz.elapsed)}</span>
            </div>
          </div>
        </div>
        <div class="results-actions">
          ${missedItems.length > 0 ? `<button class="btn btn-secondary" type="button" id="btnRetryMissed">Làm lại ${missedItems.length} câu sai ngay</button>` : ''}
          <button class="btn btn-primary" type="button" id="btnNewQuiz">Tạo bài mới</button>
          <button class="btn btn-ghost" type="button" id="btnBackToStudy">Về Phần 1: Ôn tập</button>
        </div>
      </div>

      <div class="results-breakdown-card">
        <h3>Phân tích theo từng chuyên đề (Sắp xếp từ phần cần ôn gấp nhất)</h3>
        ${breakdownRows}
      </div>

      <div class="review-filter-bar">
        <h3>Xem lại từng câu & phân tích lỗi sai chi tiết</h3>
        <div class="filter-pills">
          <button class="pill ${resultFilter === 'wrong' ? 'active' : ''}" type="button" data-res-filter="wrong">Chỉ câu sai / bỏ trống (${missedItems.length})</button>
          <button class="pill ${resultFilter === 'all' ? 'active' : ''}" type="button" data-res-filter="all">Tất cả (${total})</button>
          <button class="pill ${resultFilter === 'correct' ? 'active' : ''}" type="button" data-res-filter="correct">Chỉ câu đúng (${correctCount})</button>
        </div>
      </div>

      <div>${reviewCardsHtml || `<div class="setup-card" style="text-align:center;">Không có câu nào trong bộ lọc này 🎉</div>`}</div>
    `;

    $('#btnNewQuiz').addEventListener('click', () => {
      activeQuiz = null;
      showQuizSubView('setup');
      refreshQuizSetup();
    });

    $('#btnBackToStudy').addEventListener('click', () => switchView('study'));

    const retryBtn = $('#btnRetryMissed');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        const missedQs = missedItems.map(i => i.q);
        launchQuiz(missedQs, `Làm lại ${missedQs.length} câu sai`);
      });
    }

    root.querySelectorAll('[data-res-jump-topic]').forEach(btn => {
      btn.addEventListener('click', () => jumpToStudyQuestion(null, btn.dataset.resJumpTopic));
    });

    root.querySelectorAll('[data-res-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        resultFilter = btn.dataset.resFilter;
        renderResults(summary);
      });
    });

    bindJumpButtons(root);
  }

  // ==================== STATS MODAL ====================
  function openStatsModal() {
    const bank = activeBank();
    const masteredCnt = bank.filter(q => state.mastered[q.id]).length;
    const wrongCnt = ALL_QUESTIONS.filter(q => state.wrongBank[q.id] > 0).length;
    const acc = state.stats.answered ? Math.round((state.stats.correct / state.stats.answered) * 100) : 0;

    const chRows = CHAPTERS.map(ch => {
      const qs = bank.filter(q => TOPIC_MAP[q.t].chapter === ch.id);
      const m = qs.filter(q => state.mastered[q.id]).length;
      const p = qs.length ? Math.round((m / qs.length) * 100) : 0;
      return `
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:5px;">
            <strong>${esc(ch.shortTitle)}</strong>
            <span>${m}/${qs.length} đã nắm (${p}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
        </div>
      `;
    }).join('');

    $('#statsModalBody').innerHTML = `
      <div class="stats-grid">
        <div class="stat-tile"><strong>${masteredCnt}/${bank.length}</strong><span>Câu đã nắm (${quizConfig.mergeDupes ? 'đã gộp' : 'gốc'})</span></div>
        <div class="stat-tile"><strong>${acc}%</strong><span>Độ chính xác trắc nghiệm</span></div>
        <div class="stat-tile"><strong style="color:var(--bad)">${wrongCnt}</strong><span>Câu sai đang lưu</span></div>
      </div>
      <h3 style="font-size:14.5px;margin-bottom:10px;">Tiến độ theo từng chương</h3>
      ${chRows}
      <p style="font-size:12.5px;color:var(--text-muted);margin-top:12px;">
        Tổng lượt trả lời trắc nghiệm: <strong>${state.stats.answered}</strong> · Đúng: <strong>${state.stats.correct}</strong> · Số bài đã hoàn thành: <strong>${state.history.length}</strong>. Dữ liệu được lưu tự động ngay trên trình duyệt của bạn.
      </p>
    `;
    $('#statsModal').hidden = false;
  }

  // ==================== EVENT WIRING ====================
  function bindEvents() {
    applyTheme(state.theme || 'light');

    $('#btnTheme').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    $('#btnHome').addEventListener('click', () => switchView('study'));

    $$('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    $('#btnHeroStartQuiz').addEventListener('click', () => switchView('quiz'));

    $('#btnOpenSidebar').addEventListener('click', () => $('#studySidebar').classList.add('open'));
    $('#btnCloseSidebar').addEventListener('click', () => $('#studySidebar').classList.remove('open'));

    // Study search & filters
    let searchDebounce = null;
    $('#studySearch').addEventListener('input', (e) => {
      const val = e.target.value;
      $('#btnClearSearch').hidden = !val;
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        studyQuery = val;
        renderStudyBody();
      }, 150);
    });

    $('#btnClearSearch').addEventListener('click', () => {
      $('#studySearch').value = '';
      $('#btnClearSearch').hidden = true;
      studyQuery = '';
      renderStudyBody();
    });

    $$('#studyFilters .pill[data-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        studyFilter = pill.dataset.filter;
        $$('#studyFilters .pill[data-filter]').forEach(p => p.classList.toggle('active', p === pill));
        renderStudyBody();
      });
    });

    const syncMergeUI = () => {
      const btn = $('#btnToggleMerge');
      btn.classList.toggle('active', quizConfig.mergeDupes);
      btn.textContent = quizConfig.mergeDupes
        ? `⇄ Đang gộp (${MERGED_QUESTIONS.length} câu)`
        : `⇄ Đầy đủ (${ALL_QUESTIONS.length} gốc)`;
      $('#chkMergeDupes').checked = quizConfig.mergeDupes;
    };

    $('#btnToggleMerge').addEventListener('click', () => {
      quizConfig.mergeDupes = !quizConfig.mergeDupes;
      syncMergeUI();
      renderStudyBody();
      refreshQuizSetup();
      showToast(quizConfig.mergeDupes
        ? `Đã gộp câu trùng: ${ALL_QUESTIONS.length} → ${MERGED_QUESTIONS.length} câu trọng tâm`
        : `Đang hiển thị đầy đủ ${ALL_QUESTIONS.length} câu gốc PDF`);
    });

    // Quiz setup controls
    $$('#scopeGrid .scope-card').forEach(card => {
      card.addEventListener('click', () => {
        quizConfig.scope = card.dataset.scope;
        quizConfig.topicId = '';
        refreshQuizSetup();
      });
    });

    $('#topicSelect').addEventListener('change', (e) => {
      quizConfig.topicId = e.target.value;
      refreshQuizSetup();
    });

    $$('#countSelector button').forEach(btn => {
      btn.addEventListener('click', () => {
        quizConfig.count = Number(btn.dataset.count);
        $$('#countSelector button').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    $$('#modeSelector button').forEach(btn => {
      btn.addEventListener('click', () => {
        quizConfig.mode = btn.dataset.mode;
        $$('#modeSelector button').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    $('#chkShuffleQ').addEventListener('change', e => { quizConfig.shuffleQ = e.target.checked; });
    $('#chkShuffleOpt').addEventListener('change', e => { quizConfig.shuffleOpt = e.target.checked; });
    $('#chkPreferStandard').addEventListener('change', e => { quizConfig.preferStandard = e.target.checked; });
    $('#chkMergeDupes').addEventListener('change', e => {
      quizConfig.mergeDupes = e.target.checked;
      syncMergeUI();
      renderStudyBody();
      refreshQuizSetup();
    });
    syncMergeUI();

    $('#btnStartQuiz').addEventListener('click', () => launchQuiz());

    $('#btnClearHistory').addEventListener('click', () => {
      state.history = [];
      saveState();
      refreshQuizSetup();
      showToast('Đã xóa lịch sử làm bài');
    });

    // Quiz runner controls
    $('#btnPrevQ').addEventListener('click', () => {
      if (activeQuiz && activeQuiz.currentIndex > 0) {
        activeQuiz.currentIndex--;
        renderActiveQuestion();
        renderPalette();
      }
    });

    $('#btnNextQ').addEventListener('click', () => {
      if (activeQuiz && activeQuiz.currentIndex < activeQuiz.items.length - 1) {
        activeQuiz.currentIndex++;
        renderActiveQuestion();
        renderPalette();
      }
    });

    $('#btnFinishQuiz').addEventListener('click', () => {
      if (!activeQuiz) return;
      const unanswered = activeQuiz.items.filter(i => i.selectedIndex < 0).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa trả lời. Vẫn nộp bài và xem phân tích chi tiết?`)) {
        return;
      }
      finishQuiz();
    });

    $('#btnQuitQuiz').addEventListener('click', () => {
      if (activeQuiz && !activeQuiz.finished) {
        if (!confirm('Thoát bài làm hiện tại? Các câu đã chấm ngay vẫn được lưu tiến độ.')) return;
        clearInterval(activeQuiz.timerId);
      }
      activeQuiz = null;
      showQuizSubView('setup');
      refreshQuizSetup();
    });

    // Keyboard shortcuts in quiz runner
    document.addEventListener('keydown', (e) => {
      if (activeView !== 'quiz' || !activeQuiz || activeQuiz.finished) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const key = e.key.toLowerCase();
      if (key === 'arrowright') $('#btnNextQ').click();
      else if (key === 'arrowleft') $('#btnPrevQ').click();
      else if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key)) {
        const idx = '1234'.includes(key) ? Number(key) - 1 : 'abcd'.indexOf(key);
        const btn = document.querySelector(`#activeQuestionCard [data-opt-idx="${idx}"]`);
        if (btn && !btn.disabled) btn.click();
      }
    });

    // Stats modal
    $('#btnStats').addEventListener('click', openStatsModal);
    $('#btnCloseStats').addEventListener('click', () => { $('#statsModal').hidden = true; });
    $('#btnDoneStats').addEventListener('click', () => { $('#statsModal').hidden = true; });
    $('#statsModal').addEventListener('click', (e) => {
      if (e.target.id === 'statsModal') $('#statsModal').hidden = true;
    });
    $('#btnResetAllData').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tiến độ “đã nắm”, đánh dấu, câu sai và lịch sử làm bài?')) return;
      const theme = state.theme;
      state = defaultState();
      state.theme = theme;
      saveState();
      $('#statsModal').hidden = true;
      renderStudyBody();
      refreshQuizSetup();
      showToast('Đã đặt lại toàn bộ dữ liệu học tập');
    });
  }

  // ---------- Init ----------
  populateTopicSelect();
  bindEvents();
  renderStudyBody();
  refreshQuizSetup();
})();
