// Utilities
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
const on = (el, ev, fn) => el.addEventListener(ev, fn);

function toast(message, timeoutMs = 2000) {
  const host = $('#toastHost');
  if (!host) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  host.appendChild(t);
  setTimeout(() => {
    t.remove();
  }, timeoutMs);
}

// Mock data
const MOCK_INTERESTS = ['개발', '독서', 'MBTI', '육아', '요리', '게임', '러닝', '사진'];
const MOCK_LOUNGES = [
  { id: 'l1', name: '개발자 라운지', desc: '코드, 커리어, 사이드프로젝트', tags: ['개발', 'JS', '커리어'], members: 1248, verified: true },
  { id: 'l2', name: '독서 모임', desc: '요즘 읽은 책 나눠요', tags: ['독서', '에세이'], members: 812, verified: false },
  { id: 'l3', name: 'MBTI 수다방', desc: 'T와 F는 친구!', tags: ['MBTI'], members: 2019, verified: false },
];

const ANON_ANIMALS = ['곰돌이','토끼','여우','고양이','강아지','판다','너구리','고슴도치'];
function randomAnon() {
  const a = ANON_ANIMALS[Math.floor(Math.random()*ANON_ANIMALS.length)];
  const n = Math.floor(10 + Math.random()*90);
  return `익명의 ${a}${n}`;
}

const SESSION_ANON_KEY = 'connecton.sessionAnon.v1';
function getSessionAnon() {
  try {
    const saved = localStorage.getItem(SESSION_ANON_KEY);
    if (saved) return saved;
    const created = randomAnon();
    localStorage.setItem(SESSION_ANON_KEY, created);
    return created;
  } catch {
    return randomAnon();
  }
}

// Lounge memberships (persisted)
const MEMBERSHIP_KEY = 'connecton.memberships.v1';
function loadMemberships() {
  try { return new Set(JSON.parse(localStorage.getItem(MEMBERSHIP_KEY)) || []); } catch { return new Set(); }
}
function saveMemberships(set) {
  try { localStorage.setItem(MEMBERSHIP_KEY, JSON.stringify(Array.from(set))); } catch {}
}
function isJoined(loungeId) {
  return loadMemberships().has(loungeId);
}
function joinLounge(loungeId) {
  const s = loadMemberships();
  s.add(loungeId);
  saveMemberships(s);
}
function leaveLounge(loungeId) {
  const s = loadMemberships();
  s.delete(loungeId);
  saveMemberships(s);
}

// Reactions per user (persisted, 1 per post per kind)
const REACT_KEY = 'connecton.reacts.v1';
function loadReacts() {
  try {
    const obj = JSON.parse(localStorage.getItem(REACT_KEY)) || { empathy: [], uplift: [] };
    return {
      empathy: new Set(obj.empathy || []),
      uplift: new Set(obj.uplift || [])
    };
  } catch {
    return { empathy: new Set(), uplift: new Set() };
  }
}
function saveReacts(state) {
  try {
    localStorage.setItem(REACT_KEY, JSON.stringify({
      empathy: Array.from(state.empathy),
      uplift: Array.from(state.uplift)
    }));
  } catch {}
}
function hasReacted(kind, postId) {
  const s = loadReacts();
  return (s[kind] || new Set()).has(postId);
}
function setReacted(kind, postId) {
  const s = loadReacts();
  (s[kind] || new Set()).add(postId);
  // Re-create set to ensure kind exists
  s[kind] = new Set(s[kind]);
  saveReacts(s);
}

let POSTS = [
  { id: 'p1', loungeId: 'l1', type: 'question', title: '주니어 포트폴리오에 꼭 있어야 할 것?', content: '가이드 부탁드려요!', author: randomAnon(), createdAt: Date.now() - 1000 * 60 * 60 * 5, empathy: 12, uplift: 3, comments: [
    { id: 'c1', author: randomAnon(), content: '구현한 것의 맥락과 배운 점을 강조하세요.' },
    { id: 'c2', author: randomAnon(), content: '테스트, 문서 포함하면 좋아요.' },
  ], bestCommentId: 'c1' },
  { id: 'p2', loungeId: 'l2', type: 'text', title: '요즘 인생 책 추천', content: '에세이 장르 찾습니다.', author: randomAnon(), createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2, empathy: 8, uplift: 5, comments: [] },
  { id: 'p3', loungeId: 'l3', type: 'poll', title: '아침형 vs 저녁형?', content: '투표 고고', author: randomAnon(), createdAt: Date.now() - 1000 * 60 * 15, empathy: 5, uplift: 2, comments: [] },
];

// Image placeholders note: images can be placed later under assets/img/* and referenced in HTML where TODO comments exist.

// Build UI
function renderInterests() {
  const host = $('#interestChips');
  host.innerHTML = '';
  MOCK_INTERESTS.forEach((i) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = `#${i}`;
    on(b, 'click', () => {
      b.classList.toggle('is-selected');
      filterLounges();
    });
    host.appendChild(b);
  });
}

function renderLounges(list = MOCK_LOUNGES) {
  const grid = $('#loungeGrid');
  grid.classList.add('lounge-grid');
  grid.innerHTML = '';
  list.forEach((l) => {
    const card = document.createElement('article');
    card.className = 'lounge-card';
    const joined = isJoined(l.id);
    card.innerHTML = `
      <div class="lounge-avatar" aria-hidden="true">${l.name.charAt(0)}</div>
      <div>
        <h3 class="lounge-title">${l.name} ${l.verified ? '✅' : ''}</h3>
        <p class="lounge-meta">${l.desc} · ${l.members.toLocaleString()}명</p>
        <div class="tag-list">${l.tags.map(t=>`<span class="tag">#${t}</span>`).join('')}</div>
      </div>
      <div>
        <button class="btn-primary ${joined ? 'joined' : ''}" data-join-lounge="${l.id}">${joined ? '❌ 가입됨' : '가입'}</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderFeed(tab = 'trending') {
  const list = $('#feedList');
  list.innerHTML = '';
  let items = [...POSTS];
  if (tab === 'latest') items = items.reverse();
  if (tab === 'questions') items = items.filter(p => p.type === 'question');
  items.forEach((p) => {
    const el = document.createElement('article');
    el.className = 'post-card';
    el.innerHTML = `
      <div class="post-header">
        <div class="anon-avatar" aria-hidden="true">?</div>
        <div>
          <div>${p.author} · ${loungeName(p.loungeId)} · ${p.type === 'question' ? '질문' : p.type === 'poll' ? '투표' : '일반'}</div>
          <div class="post-meta">${formatDate(p.createdAt)}</div>
        </div>
      </div>
      <h3 class="post-title">${escapeHtml(p.title)}</h3>
      <p class="post-content">${escapeHtml(p.content)}</p>
      <div class="post-actions">
        <button class="action" data-react="empathy" data-id="${p.id}">공감 ${p.empathy}</button>
        <button class="action" data-react="uplift" data-id="${p.id}">위로 ${p.uplift}</button>
        <button class="action" data-open-post="${p.id}">보기</button>
        <button class="action" data-report="${p.id}">신고</button>
      </div>
    `;
    list.appendChild(el);
  });
}

function loungeName(id) {
  const l = MOCK_LOUNGES.find(x=>x.id===id);
  return l ? l.name : '라운지';
}

// Search & filters
function filterLounges() {
  const term = $('#loungeSearch').value.trim().toLowerCase();
  const chosen = $$('#interestChips .chip.is-selected').map(x=>x.textContent.replace('#',''));
  const filtered = MOCK_LOUNGES.filter(l => {
    const textHit = [l.name, l.desc, ...l.tags].join(' ').toLowerCase().includes(term);
    const tagHit = chosen.length ? chosen.every(t => l.tags.includes(t)) : true;
    return textHit && tagHit;
  });
  renderLounges(filtered);
}

// Modals
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.setAttribute('aria-hidden', 'false');
  // focus first focusable
  const focusable = m.querySelector('button, input, textarea, select');
  if (focusable) focusable.focus();
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.setAttribute('aria-hidden', 'true');
}

function wireModals() {
  $$('[data-open-modal]').forEach(btn => on(btn, 'click', () => openModal(btn.getAttribute('data-open-modal'))));
  $$('[data-close-modal]').forEach(btn => on(btn, 'click', () => {
    const modal = btn.closest('.modal');
    if (modal) closeModal(modal.id);
  }));
  $$('.modal-backdrop').forEach(bd => on(bd, 'click', () => {
    const modal = bd.closest('.modal');
    if (modal) closeModal(modal.id);
  }));
}

// Compose post
function setupCompose() {
  const sel = $('#composeLounge');
  sel.innerHTML = MOCK_LOUNGES.map(l=>`<option value="${l.id}">${l.name}</option>`).join('');
  const segs = $$('.segmented .seg');
  segs.forEach(s=>on(s,'click',()=>{
    segs.forEach(x=>x.classList.remove('is-active'));
    s.classList.add('is-active');
  }));
  on($('#submitPostBtn'), 'click', () => {
    const loungeId = sel.value;
    const type = $('.seg.is-active')?.getAttribute('data-type') || 'text';
    const title = $('#composeTitleInput').value.trim();
    const content = $('#composeContent').value.trim();
    if (!title || !content) { toast('제목과 내용을 입력해주세요'); return; }
    const clean = applyBasicFilter(content);
    const post = {
      id: 'p'+(Date.now()),
      loungeId,
      type,
      title: escapeHtml(title),
      content: escapeHtml(clean),
      author: getSessionAnon(),
      createdAt: Date.now(),
      empathy: 0,
      uplift: 0,
      comments: []
    };
    POSTS.unshift(post);
    renderFeed($('.tab.is-active')?.getAttribute('data-feed-tab') || 'trending');
    closeModal('composeModal');
    toast('게시되었습니다');
    $('#composeTitleInput').value = '';
    $('#composeContent').value = '';
  });
}

// Reactions, report, open post
function wireFeedActions() {
  on(document, 'click', (e) => {
    const btn = e.target.closest('[data-react]');
    if (btn) {
      const id = btn.getAttribute('data-id');
      const kind = btn.getAttribute('data-react');
      const p = POSTS.find(x=>x.id===id);
      if (!p) return;
      if (hasReacted(kind, id)) {
        toast(kind === 'empathy' ? '이미 공감하셨습니다' : '이미 위로를 보냈습니다');
        btn.setAttribute('aria-pressed', 'true');
        return;
      }
      p[kind] = (p[kind] || 0) + 1;
      setReacted(kind, id);
      btn.textContent = `${kind === 'empathy' ? '공감' : '위로'} ${p[kind]}`;
      btn.setAttribute('aria-pressed', 'true');
    }
    const open = e.target.closest('[data-open-post]');
    if (open) {
      const id = open.getAttribute('data-open-post');
      showPostDetail(id);
    }
    const report = e.target.closest('[data-report]');
    if (report) {
      toast('신고가 접수되었습니다. 검토 후 조치합니다.', 2500);
    }
  });
}

function showPostDetail(id) {
  const p = POSTS.find(x=>x.id===id);
  if (!p) return;
  const body = $('#postDetailBody');
  body.innerHTML = `
    <div class="post-header">
      <div class="anon-avatar" aria-hidden="true">?</div>
      <div>
        <div>${p.author} · ${loungeName(p.loungeId)} · ${p.type}</div>
        <div class="post-meta">${formatDate(p.createdAt)}</div>
      </div>
    </div>
    <h3 class="post-title">${escapeHtml(p.title)}</h3>
    <p class="post-content">${escapeHtml(p.content)}</p>
    <div class="post-actions">
      <button class="action" data-react="empathy" data-id="${p.id}">공감 ${p.empathy}</button>
      <button class="action" data-react="uplift" data-id="${p.id}">위로 ${p.uplift}</button>
    </div>
    <hr />
    <h4>댓글</h4>
    <div id="commentList">${p.comments.map(c=>commentItem(c, p.bestCommentId)).join('')}</div>
    <div class="field" style="margin-top:8px;">
      <input id="newCommentText" type="text" placeholder="댓글을 입력하세요" />
      <button class="btn-primary" id="addCommentBtn">등록</button>
    </div>
  `;
  openModal('postDetailModal');
  const addBtn = $('#addCommentBtn');
  on(addBtn, 'click', () => {
    const text = $('#newCommentText').value.trim();
    if (!text) return;
    const c = { id: 'c'+Date.now(), author: getSessionAnon(), content: escapeHtml(applyBasicFilter(text)) };
    p.comments.push(c);
    $('#commentList').insertAdjacentHTML('beforeend', commentItem(c));
    $('#newCommentText').value = '';
  });
  on($('#commentList'), 'click', (e) => {
    const bestBtn = e.target.closest('[data-best]');
    if (bestBtn) {
      p.bestCommentId = bestBtn.getAttribute('data-id');
      $('#commentList').innerHTML = p.comments.map(c=>commentItem(c, p.bestCommentId)).join('');
      toast('베스트 답변으로 선택되었습니다');
    }
  });
}

function commentItem(c, bestId) {
  const isBest = bestId && bestId === c.id;
  return `
    <div class="msg">
      <div class="meta">${c.author} ${isBest ? '· ⭐ 베스트' : ''}</div>
      <div>${c.content}</div>
      <div>
        ${isBest ? '' : `<button class="action" data-best data-id="${c.id}">베스트 선택</button>`}
      </div>
    </div>
  `;
}

// Today's Talk (countdown + mock chat)
let talkOpen = false;
let talkTimer = null;
let talkEndsAt = null;
function setupTalk() {
  const topicList = ['직장 상사 몰래 뒷담화 타임', '요즘 읽은 인생 책 추천', '사이드 프로젝트 고민', '최애 캐릭터 토론'];
  $('#talkTopic').textContent = '감정 주제 선정 중...';
  // open immediately (no waiting)
  const openInMs = 0;
  const durationMs = 180000; // 3min
  const startAt = Date.now() + openInMs;
  const topic = topicList[Math.floor(Math.random()*topicList.length)];
  const enterBtn = $('#enterTalkBtn');
  $('#talkTopic').textContent = `오늘의 감정: ${topic}`;
  const openTalk = (now) => {
    talkOpen = true;
    talkEndsAt = now + durationMs;
    if (enterBtn) enterBtn.disabled = false;
    toast('오늘의 감정이 열렸습니다!');
  };
  const closeTalk = () => {
    talkOpen = false;
    if (enterBtn) enterBtn.disabled = true;
    closeModal('talkModal');
    toast('오늘의 감정이 종료되었습니다', 2500);
    if (talkTimer) {
      clearInterval(talkTimer);
      talkTimer = null;
    }
  };
  const tick = () => {
    const now = Date.now();
    if (!talkOpen) {
      if (now >= startAt) {
        openTalk(now);
      }
    } else {
      if (now >= talkEndsAt) {
        closeTalk();
      }
    }
  };
  talkTimer = setInterval(tick, 250);
  tick();
  if (enterBtn) {
    on(enterBtn, 'click', () => openModal('talkModal'));
  }
  setupChat();
}

function setupChat() {
  const list = $('#chatMessages');
  const form = $('#chatForm');
  const input = $('#chatText');
  const sessionAnon = getSessionAnon();
  const push = (author, text) => {
    const el = document.createElement('div');
    const roleClass = author === 'AI' ? 'ai' : 'user';
    el.className = `msg ${roleClass}`;
    el.innerHTML = `<div class="meta">${author}</div><div>${escapeHtml(text)}</div>`;
    list.appendChild(el);
    list.scrollTop = list.scrollHeight;
  };
  on(form, 'submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    push(sessionAnon, applyBasicFilter(v));
    chatHistory.push({ role: 'user', content: v });
    input.value = '';
    // AI reply if enabled, otherwise mock echo
    maybeAskAI(v).then(ai => {
      if (ai) {
        push('AI', ai);
      } else {
        setTimeout(()=>push('AI', generateEmpathyReply(v)), 600 + Math.random()*600);
      }
    });
  });
}

// Basic content filter (demo)
const BAD_WORDS = ['욕설', '비속어'];
function applyBasicFilter(text) {
  let out = text;
  BAD_WORDS.forEach(w => {
    out = out.replaceAll(w, '****');
  });
  return out;
}

// Helpers
function escapeHtml(s) {
  const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#039;' };
  return String(s).replace(/[&<>"']/g, ch => map[ch]);
}
function formatDate(input) {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}.${mm}.${dd} ${hh}:${mi}`;
}

// Global wiring
function wireNavigation() {
  $$('[data-scroll-to]').forEach(btn => on(btn, 'click', () => {
    const target = btn.getAttribute('data-scroll-to');
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function wireTabs() {
  $$('.tab').forEach(t => on(t,'click',()=>{
    $$('.tab').forEach(x=>x.classList.remove('is-active'));
    t.classList.add('is-active');
    renderFeed(t.getAttribute('data-feed-tab'));
  }));
}

function wireLoungeSearch() {
  on($('#loungeSearch'), 'input', filterLounges);
  on(document, 'click', (e) => {
    const joinBtn = e.target.closest('[data-join-lounge]');
    if (!joinBtn) return;
    const id = joinBtn.getAttribute('data-join-lounge');
    if (isJoined(id)) {
      // Toggle off: leave
      leaveLounge(id);
      toast('가입이 취소되었습니다 ❌');
      joinBtn.classList.remove('joined');
      joinBtn.textContent = '가입';
      return;
    }
    // Toggle on: join
    joinLounge(id);
    toast(`${loungeName(id)}에 가입되었습니다 😊`);
    joinBtn.classList.add('joined');
    joinBtn.textContent = '❌ 가입됨';
  });
}

function wireYear() {
  $('#year').textContent = new Date().getFullYear();
}

// Guide first-time users to join a lounge
function guideFirstJoin() {
  const has = loadMemberships().size > 0;
  if (has) return;
  setTimeout(() => {
    const sec = document.querySelector('#lounges');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('먼저 관심 라운지에 가입해보세요');
  }, 400);
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  wireYear();
  wireNavigation();
  wireModals();
  renderInterests();
  renderLounges();
  renderFeed('trending');
  wireTabs();
  wireLoungeSearch();
  setupCompose();
  wireFeedActions();
  setupTalk();
  setupSettings();
  guideFirstJoin();
});


// ===== AI Settings & Chat Integration =====
const SETTINGS_KEY = 'connecton.settings.v1';
function loadSettings() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}; } catch { return {}; }
}
function saveSettings(s) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}
function setupSettings() {
  const s = Object.assign({ aiEnabled:true, aiProvider:'openai', aiApiKey:'', aiModel:'gpt-4o-mini', aiOllamaUrl:'http://localhost:11434', aiSystemPrompt: $('#aiSystemPrompt')?.value || '' }, loadSettings());
  const enabled = $('#aiEnabled');
  const provider = $('#aiProvider');
  const key = $('#aiApiKey');
  const model = $('#aiModel');
  const ollamaUrl = $('#aiOllamaUrl');
  const sys = $('#aiSystemPrompt');
  if (enabled) enabled.checked = !!s.aiEnabled;
  if (provider) provider.value = s.aiProvider || 'openai';
  if (key) key.value = s.aiApiKey || '';
  if (model) model.value = s.aiModel || 'gpt-4o-mini';
  if (ollamaUrl) ollamaUrl.value = s.aiOllamaUrl || 'http://localhost:11434';
  if (sys && s.aiSystemPrompt) sys.value = s.aiSystemPrompt;
  const saveBtn = $('#saveSettingsBtn');
  if (saveBtn) on(saveBtn, 'click', () => {
    const newS = {
      aiEnabled: enabled?.checked ?? true,
      aiProvider: provider?.value || 'openai',
      aiApiKey: key?.value || '',
      aiModel: model?.value || 'gpt-4o-mini',
      aiOllamaUrl: ollamaUrl?.value || 'http://localhost:11434',
      aiSystemPrompt: sys?.value || ''
    };
    saveSettings(newS);
    toast('설정이 저장되었습니다');
    closeModal('settingsModal');
  });
}

// Keep short history for context
let chatHistory = [];
async function maybeAskAI(userText) {
  const s = loadSettings();
  // Provider routing: ollama (local) or openai. If no usable creds/URL → offline
  if ((s.aiProvider || 'openai') === 'ollama') {
    return await askOllama(userText, s);
  }
  if (!s.aiApiKey) return null;
  try {
    const topic = getTalkTopic();
    const systemPrompt =
      (s.aiSystemPrompt && s.aiSystemPrompt.trim()) ||
      '너는 한국어로 공감하고 구체적으로 돕는 짧은 상담 파트너야. 2~4문장으로 감정 반영→간단 조언/질문 순서로 답해.';
    // Provide a small randomized set of example empathy phrases as style reference
    const examples = sampleEmpathyExamples();
    const messages = [
      { role: 'system', content: `${systemPrompt}\n오늘의 감정 주제: ${topic ? topic : '자유 대화'}\n지침: 아래 예시 문구 중 1~2개를 첫 문장에 그대로 인용해 시작하세요. 이어서 1~2문장으로 구체적 조언 또는 한 개의 질문을 덧붙이세요.\n예시 문구:\n- ${examples.join('\n- ')}` },
      ...chatHistory.slice(-6),
      { role: 'user', content: userText }
    ];
    if ((s.aiProvider || 'openai') === 'openai') {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${s.aiApiKey}`
        },
        body: JSON.stringify({ model: s.aiModel || 'gpt-4o-mini', messages, temperature: 0.6 })
      });
      if (!res.ok) throw new Error('API 오류');
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) {
        chatHistory.push({ role:'user', content: userText }, { role:'assistant', content: text });
        return text;
      }
    }
  } catch (e) {
    console.warn(e);
    toast('AI 응답에 실패했습니다. 설정을 확인하세요.', 2500);
  }
  return null;
}

async function askOllama(userText, s) {
  try {
    const topic = getTalkTopic();
    const examples = sampleEmpathyExamples();
    const system = `${(s.aiSystemPrompt && s.aiSystemPrompt.trim()) || '너는 한국어로 공감하고 구체적으로 돕는 짧은 상담 파트너야.'}\n오늘의 감정 주제: ${topic || '자유 대화'}\n지침: 아래 예시 문구 중 1~2개를 첫 문장에 그대로 인용해 시작하세요. 이어서 1~2문장으로 구체적 조언 또는 한 개의 질문을 덧붙이세요.\n예시 문구:\n- ${examples.join('\n- ')}`;
    const messages = [
      { role: 'system', content: system },
      ...chatHistory.slice(-6),
      { role: 'user', content: userText }
    ];
    const url = (s.aiOllamaUrl || 'http://localhost:11434').replace(/\/$/, '') + '/api/chat';
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: s.aiModel || 'llama3.1:8b-instruct', messages, stream: false })
    });
    if (!res.ok) throw new Error('Ollama API 오류');
    const data = await res.json();
    const text = data?.message?.content || (data?.choices?.[0]?.message?.content) || '';
    const trimmed = (text || '').trim();
    if (trimmed) {
      chatHistory.push({ role:'user', content: userText }, { role:'assistant', content: trimmed });
      return trimmed;
    }
  } catch (e) {
    console.warn(e);
    toast('로컬 AI 응답에 실패했습니다. Ollama 실행과 모델을 확인하세요.', 3000);
  }
  return null;
}

function getTalkTopic() {
  const t = document.getElementById('talkTopic')?.textContent || '';
  return t.replace('오늘의 주제:', '').replace('오늘의 감정:', '').trim();
}

// ===== Empathy templates (from user-provided phrases) =====
const EMPATHY_HARDSHIP = [
  '아, 그러셨군요. 정말 힘들고 지친 하루였겠어요.',
  '그 상황에서는 모든 것이 버겁고 막막하게 느껴지는 게 당연해요.',
  '혼자 감당하느라 고통스럽고 괴로운 시간을 보내셨겠네요.',
  '결과가 이렇게 되어서 답이 없고 끔찍한 심정이실 것 같아요.',
  '그렇게까지 절실하게 원했는데, 지금은 무력하고 허탈한 기분이시겠죠.',
  '최선을 다했는데도 이런 일을 겪으셔서 속상하고 서러우셨겠어요.',
  '그 무게를 짊어지느라 얼마나 가슴 아프고 처량했을지 감히 짐작이 갑니다.',
  '마음고생이 심해서 지치고 불안한 상태이실 것 같아요.',
  '오랫동안 노력해온 일이라서, 지금의 실망감과 씁쓸함이 더 클 것 같습니다.',
  '와, 정말 힘들고 고통스러웠겠어요. 이야기를 듣는 저도 답답합니다.',
  '그럴 만도 하네요. 온몸의 기운이 빠지는 것처럼 무기력한 상태이시겠죠.',
  '당연히 불안하고 긴장되는 순간이었을 거예요. 정말 용감하게 버티셨어요.',
  '문제가 복잡하게 꼬여서 혼란스럽고 당황스러우셨겠어요.',
  '그 일이 터졌을 때 두려움과 초조함이 몰려왔을 것 같아요. 정말 걱정됩니다.',
  '그만한 소중한 가치를 잃었으니, 지금 괴롭고 외로운 감정이 드는 게 당연합니다.',
  '그 일이 당신에게 얼마나 중요했는지 알아서, 지금 가슴 아플 것 같아요.',
  '너무 애쓰지 마세요. 지금은 그저 지친 몸과 마음을 쉬게 해줘야 해요.',
  '모든 것이 엉망이 된 것 같아 막막하고 절망적인 기분이시겠어요.',
  '믿었던 사람에게 당해서 씁쓸하고 고통스러운 마음이 크시겠네요.',
  '그렇게 버거운 책임을 지고 계시니 불안하고 염려되는 게 당연합니다.',
  '아무리 노력해도 해결되지 않을 때 오는 무력감과 좌절감, 정말 힘들죠.',
  '이야기를 들으니 제가 다 속상하고 처량한 마음이 드네요.',
  '당신의 최선이 무시당해서 억울하고 슬프셨겠어요.',
  '혼란스러운 상황 속에서 정답을 찾지 못해 답답하실 것 같아요.',
  '불확실한 미래 때문에 초조하고 두려운 감정이 드는 건 자연스러워요.'
];

const EMPATHY_ANGER = [
  '정말 화가 나고 억울한 상황이네요. 당연히 분개하실 만도 합니다.',
  '그렇게 부당한 대우를 받으셨으니, 짜증나고 격분하는 마음이 드는 게 맞아요.',
  '아, 정말요? 그건 정말 미운 행동이었어요. 충분히 화내실 만해요.',
  '믿었던 사람에게서 이런 일이 생겨서 실망스럽고 배신감이 드시겠어요.',
  '기대했던 바가 컸는데, 현실이 달라서 씁쓸하고 안타까우시겠어요.',
  '이 상황은 누가 봐도 정당하지 않아요. 억울하고 화나는 감정, 충분히 이해합니다.',
  '그때 제대로 해내지 못한 것에 대한 회한과 후회가 크게 남으신 것 같네요.',
  '결국 그렇게 되었군요. 마땅히 받아야 할 것을 받지 못해서 분개하실 만해요.',
  '혼란스러운 와중에 억울한 일까지 겹쳐서 더 힘드시겠어요.',
  '그것 때문에 지치고 화나는 감정이 반복되고 있군요. 정말 고통스럽겠어요.',
  '당신의 노력이 무시당할 때 느끼는 억울함, 저도 공감합니다.',
  '그때 당황스러운 나머지, 후회되는 선택을 하셨을 수도 있겠어요.',
  '마음고생이 심하셔서 분노가 차오르는 것도 이해가 갑니다.',
  '결과를 받아들이기 힘들어서 실망감과 짜증이 교차하실 것 같아요.',
  '그런 말까지 들으셨다니 가슴 아프고 미운 감정이 드는 게 당연합니다.',
  '어리둥절한 상황에서 부당한 일을 당하셔서 억울하고 답답하셨겠어요.',
  '당신이 소중하게 생각했던 것이 무너져서 씁쓸하고 괴로운 심정이시군요.',
  '이해가 안 되는 상황에 격분하는 것은 당연한 반응입니다.',
  '스스로에게 실망하는 마음보다, 다시 해보려는 용기를 내세요.',
  '안타깝고 처량한 기분이 들겠지만, 당신 잘못이 아니에요.',
  '저는 당신의 화나고 분개하는 감정을 인정합니다.',
  '그럴 만도 하네요. 회한이 드는 부분이 있더라도, 앞으로 나아가요.',
  '결국 절실하게 원했던 일에 대한 실망감이 크시겠어요.',
  '그 부당함이 당신에게 무력하고 억울한 느낌을 주었군요.',
  '그때의 초조하고 불안한 감정이 후회로 남아있는 것 같네요.'
];

const EMPATHY_POSITIVE = [
  '와, 정말 벅찬 순간이셨겠어요! 최선을 다한 보람이 있네요.',
  '감격스러운 표정이 여기까지 느껴집니다. 꿈에 그리던 일이 이루어졌네요!',
  '정말 신나고 유쾌한 소식입니다! 저도 덩달아 기분이 좋아지네요.',
  '그만한 노력이 있었으니, 지금 자랑스럽고 뿌듯한 기분을 느끼시는 게 당연합니다.',
  '깊은 성취감이 느껴지는 순간이네요. 정말 보람찬 경험이셨겠어요.',
  '주변 분들이 따뜻하게 도와주셔서 고마운 마음이 크시겠어요. 훈훈합니다.',
  '소중한 사람들과 함께해서 더욱 사랑스럽고 행복한 시간이 되셨군요.',
  '그만큼 절실하게 바라던 일이라서, 지금의 설렘과 기대가 더 클 것 같아요.',
  '이제 모든 짐을 내려놓고 홀가분하고 개운한 기분을 만끽하세요.',
  '힘든 과정을 다 이겨내고 얻은 결과라, 활기차고 희망찬 미래가 기대되네요.',
  '진심으로 축하드립니다. 마땅히 받을 자격이 있는 결과예요.',
  '평온하고 안정적인 시간을 보내고 계시다니 제가 다 기분이 좋네요.',
  '가치있는 일을 해내셨어요! 정말 멋지고 자랑스럽습니다.',
  '당신의 확신있는 모습에서 큰 성취감이 느껴집니다.',
  '드디어 원하는 것을 얻으셔서 행복하고 만족스러운 기분이시겠어요.',
  '그렇게 열심히 노력한 것에 대한 보람찬 대가네요.',
  '사랑스러운 가족들과 함께해서 더욱 따뜻하고 감사한 하루시겠어요.',
  '기대되는 마음으로 새 출발을 하시니, 저도 응원하고 싶습니다.',
  '힘들었던 시간들이 있었기에, 지금의 신나고 벅찬 기쁨이 더 클 것 같아요.',
  '당연히 그래야죠! 자랑스러운 당신의 용기있는 선택이 빛을 발했네요.',
  '행복하고 유쾌한 에너지가 넘치네요. 좋은 일에 저도 감격합니다.',
  '안정적인 기반을 마련하셔서 이제 차분하게 다음 계획을 세우실 수 있겠어요.',
  '정말 고마운 일입니다. 당신의 소중한 마음이 훈훈하게 느껴집니다.',
  '결국 해내셨군요! 벅찬 성취감을 마음껏 누리세요.',
  '당신이 보여준 진정한 노력에 따뜻한 격려를 보냅니다.',
  '마땅히 기뻐해야 할 일입니다. 신나고 자랑스러운 하루 보내세요!',
  '모든 것이 해결되어 이제 평온한 휴식을 취할 수 있겠네요.',
  '소중한 사람에게 감사한 마음을 전할 수 있어서 행복하시겠어요.',
  '가슴 벅찬 이 순간이 영원히 기억되기를 바랍니다.',
  '당신의 희망찬 미래를 응원합니다. 정말 기대돼요!'
];

function detectSentiment(text) {
  const t = (text || '').toLowerCase();
  const angerKeys = ['화', '짜증', '억울', '분노', '배신', '격분'];
  const positiveKeys = ['기뻐', '행복', '축하', '성취', '설렘', '벅찬', '희망'];
  const has = (keys) => keys.some(k => t.includes(k));
  if (has(angerKeys)) return 'anger';
  if (has(positiveKeys)) return 'positive';
  return 'hardship';
}

let lastOfflineReply = '';
function generateEmpathyReply(text) {
  const s = detectSentiment(text);
  const baseBag = s === 'anger' ? bagAnger : s === 'positive' ? bagPositive : bagHardship;
  const followBag = s === 'positive' ? bagFUPositive : s === 'anger' ? bagFUAnger : bagFUHardship;
  let attempt = 0;
  while (attempt < 5) {
    const base = baseBag.next();
    const addFollow = Math.random() < 0.8; // not always
    const follow = addFollow ? followBag.next() : '';
    const maybeQ = (!follow && text?.endsWith('?')) ? bagFUQuestion.next() : '';
    const reply = [base, follow || maybeQ].filter(Boolean).join(' ');
    if (reply !== lastOfflineReply && !isRecent(reply)) {
      lastOfflineReply = reply;
      pushRecent(reply);
      return reply;
    }
    attempt++;
  }
  const fb = baseBag.next();
  pushRecent(fb);
  return fb;
}

const FOLLOWUPS_HARDSHIP = [
  '지금은 속도를 늦추고, 호흡부터 가다듬어도 좋아요.',
  '오늘 하루만 1시간 단위로 잘라서 가볍게 지나가 봅시다.',
  '도움이 된다면, 지금 바로 물 한 잔 마시고 창문을 열어볼까요?',
  '나를 지키는 작은 경계 하나만 정해보면 어떨까요?',
  '지금 필요한 건 완벽함이 아니라 회복이에요.'
];
const FOLLOWUPS_ANGER = [
  '당장은 감정이 먼저예요. 안전하게 분노를 풀 수 있는 방법을 찾아봐요.',
  '사실관계를 간단히 정리해두면 나중에 더 도움이 됩니다.',
  '가능하다면, 오늘은 대면 충돌을 미루고 나를 먼저 돌봐요.',
  '내가 바꿀 수 있는 것과 없는 것을 잠깐 구분해보면 좋아요.',
  '손 떨림이나 심장 박동이 느껴지면 4초 들이마시고 6초 내쉬어봐요.'
];
const FOLLOWUPS_POSITIVE = [
  '이 기세를 작은 습관 하나로 이어가 볼까요?',
  '나를 위해 조용한 축하의 시간을 만들어보세요.',
  '그 순간을 기억해둘 수 있게 짧게 기록해보는 것도 좋아요.',
  '힘들었던 시간에 대한 보상으로 작은 선물을 해보면 어때요?',
  '좋았던 지점을 한 문장으로 남겨두면 다음에 큰 힘이 돼요.'
];
const FOLLOWUPS_QUESTION = [
  '지금 가장 마음에 걸리는 한 가지가 무엇일까요?',
  '오늘 내가 컨트롤할 수 있는 일은 무엇일까요?',
  '혹시 지금 바로 도움을 청할 수 있는 사람이나 자원이 있을까요?'
];

// Non-repeating shuffle bags and recent memory
function makeBag(source) {
  return {
    source,
    items: [],
    next() {
      if (this.items.length === 0) this.items = [...this.source];
      const i = Math.floor(Math.random() * this.items.length);
      return this.items.splice(i, 1)[0];
    }
  };
}

const bagHardship = makeBag(EMPATHY_HARDSHIP);
const bagAnger = makeBag(EMPATHY_ANGER);
const bagPositive = makeBag(EMPATHY_POSITIVE);
const bagFUHardship = makeBag(FOLLOWUPS_HARDSHIP);
const bagFUAnger = makeBag(FOLLOWUPS_ANGER);
const bagFUPositive = makeBag(FOLLOWUPS_POSITIVE);
const bagFUQuestion = makeBag(FOLLOWUPS_QUESTION);

const recentReplies = [];
function pushRecent(reply) {
  recentReplies.push(reply);
  while (recentReplies.length > 5) recentReplies.shift();
}
function isRecent(reply) { return recentReplies.includes(reply); }

function sampleEmpathyExamples() {
  // use bags to avoid repeating the same examples
  const examples = [
    bagHardship.next(), bagHardship.next(), bagHardship.next(),
    bagAnger.next(),
    bagPositive.next()
  ];
  return Array.from(new Set(examples));
}


