/**
 * YG 캘린더 — 카페24 공식 캘린더(/calendar/app/, 고치지 않음)를 밖에서 꾸미고 기능을 더한다.
 * 디자인: 피그마 "YG캘린더" PC 31:260 · MO 31:729. 반응형(1024px 아래 모바일).
 *
 * 하는 일
 *  1) 아티스트 탭 = 카페24 캘린더 그룹(1:1). 사진·SNS는 window.YGCAL_ARTISTS(앱이 올리는 파일)에서 그룹 이름으로 찾음
 *  2) 유형 = 일정 제목 머리말 [MD] [MV] [이벤트] … (아티스트 AND 유형, 단일 선택)
 *  3) 일정·상품 검색(보이는 달과 상관없이 전체 기간 — 카페24 기본 검색처럼 서버에 물음, 검색창 아래 목록에서 고르면 그 날짜로), 일정 건수, 월간/주간(모바일 처음은 주간)
 *  4) 날짜를 누르면 오른쪽(모바일은 아래)에 그날 일정 카드: 진행중/진행예정/종료, 펼치면 설명·연결 상품·링크·MORE VIEW
 *  5) 로그인 회원은 회원정보 선호 아티스트 항목(이름은 앱에서 저장, 기본 "아티스트")으로 기본 선택 + MY PICK, 비로그인으로 달력이 안 나오면 로그인 안내
 *
 * 주의: 카페24는 @js 파일들을 한 파일로 합치는데 이 파일이 calendar.js보다 앞에 붙을 수 있다 → CAC_VIEW가 생긴 뒤 시작.
 *       여기서 오류가 나면 합쳐진 파일 전체(카페24 캘린더 포함)가 멈추므로 맨 바깥은 절대 오류를 내지 않게 한다.
 */
function ygCalMain() {
  'use strict';

  // ───────── 설정 ─────────
  var CONFIG = {
    // 회원가입 추가항목 이름(회원정보 수정 화면의 항목 제목). 이 말이 들어 있으면 찾음(대소문자 무시)
    // 앱 관리자 화면에서 저장한 이름(아티스트 파일 memberField)이 있으면 그것만 쓰고, 없을 때(비움·파일 없음·만료) 이 목록(12-15)
    // 시험몰은 '아티스트', 고객 쇼핑몰은 'SELECT ARTIST'(12-14)
    artistFieldTitles: ['아티스트', 'ARTIST'],
    // ALL ARTIST 동그라미(12-31 사용자): 앱에 올린 ALL 이미지가 이 파일이면(지금 기본 이미지) 사진 대신 스킨이 빨간 동그라미 + YG 로고(SVG)를 그린다.
    // 320px 사진을 40px로 줄이면 PC에서 흰 로고 가장자리가 번져 보여서. 앱에서 다른 이미지를 올리면 파일 이름이 바뀌어 그 이미지가 그대로 나온다.
    // 로고를 바꾸려면 아래 allLogoSvg의 path를, 색·크기는 yg_calendar.css의 .ygCal-thumb.is-all을 고친다.
    allSvgFiles: ['b9202bae60d7ab96f83024cc69b38bde.png'],
    allLogoSvg: '<svg viewBox="0 0.28 34.9 17.48" aria-hidden="true"><path fill="#fff" d="M0 0.28877V10.2032L9.90105 0.28877H0Z"/><path fill="#fff" d="M17.447 0.28877L0 17.7594H7.93045L17.447 8.22995L26.9635 17.7594H34.894V8.3262H29.7031V12.7059L22.4456 5.4385H34.894V0.28877H17.447Z"/></svg>',
    guestDefault: 'ALL',          // 비로그인·관심 아티스트 없음: 'ALL' | 'RANDOM' | '그룹 이름'
    mobileMax: 1023,              // 이 폭 이하가 모바일
    scrollOffset: 80,             // 목록으로 스크롤할 때 위 고정 헤더만큼 덜 내려감(px)
    types: [
      { key: 'ALL', label: '전체' },
      { key: 'RELEASE', label: '음반·음원 발매', badge: '음반 · 음원', aliases: ['음반', '음원', '발매', '음반음원', '음반음원발매', '앨범', 'ALBUM', 'RELEASE'] },
      { key: 'MV', label: 'MV', aliases: ['MV', 'M/V', '뮤직비디오'] },
      { key: 'EVENT', label: '이벤트', aliases: ['이벤트', 'EVENT', 'EVT'] },
      { key: 'MD', label: 'MD', aliases: ['MD', '굿즈'] },
      { key: 'ETC', label: '기타', aliases: ['기타', 'ETC'] }
    ],
    views: [
      { key: 'dayGridMonth', label: '월간' },
      { key: 'dayGridWeek', label: '주간' }
    ]
  };

  if (typeof CAC_VIEW === 'undefined' || typeof CAC === 'undefined') {
    console.warn('[YG캘린더] 카페24 캘린더 스크립트를 찾지 못했어요.');
    return;
  }

  // ───────── 상태 ─────────
  var state = {
    artist: 'ALL',        // 'ALL' 또는 그룹 _id
    type: 'ALL',
    query: '',
    date: today(),        // 선택한 날짜 YYYY-MM-DD
    openId: null,         // 펼친 일정 _id
    myPick: [],
    loggedIn: null,
    filtered: [],
    matched: [],          // filtered 가운데 검색어에 걸리는 일정(검색창 아래 목록)
    artistTouched: false,
    setupFor: null
  };

  var $ = function (id) { return document.getElementById(id); };
  function today() { return moment().format('YYYY-MM-DD'); }
  function isMobile() { return window.matchMedia('(max-width:' + CONFIG.mobileMax + 'px)').matches; }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(s) { return String(s || '').toUpperCase().replace(/[\s·・.\-_/]/g, ''); }
  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u || u === '#') return u;
    if (/^(javascript|data|vbscript):/i.test(u)) return '';
    // instagram.com/... 처럼 도메인으로 시작하면 https:// 를 붙이고, yg/sample/a.jpg 같은 상대 주소는 그대로
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$|\?)/i.test(u) ? 'https://' + u : u;
  }

  // ───────── 머리말 읽기 ─────────
  var ALIAS = {};
  CONFIG.types.forEach(function (t) { (t.aliases || []).forEach(function (a) { ALIAS[norm(a)] = t.key; }); });
  var HEAD_RE = /^\s*[\[［【〔(（]\s*([^\]］】〕)）]{1,20}?)\s*[\]］】〕)）]\s*/;

  function parseTitle(raw) {
    var m = String(raw || '').match(HEAD_RE);
    if (!m) return { type: 'ETC', title: raw };
    var key = ALIAS[norm(m[1])];
    if (!key) {
      console.info('[YG캘린더] 등록 안 된 머리말:', m[0].trim(), '→ 기타');
      return { type: 'ETC', title: raw };
    }
    return { type: key, title: raw.slice(m[0].length) || raw };
  }
  function typeOf(key) {
    for (var i = 0; i < CONFIG.types.length; i++) if (CONFIG.types[i].key === key) return CONFIG.types[i];
    return CONFIG.types[CONFIG.types.length - 1];
  }
  function typeBadge(key) { var t = typeOf(key); return t.badge || t.label; }

  // ───────── 그룹(아티스트) + 앱 파일의 아티스트 정보 ─────────
  // 탭 순서 = 앱 관리 화면에서 카드를 끌어 정한 아티스트 순서. 앱에 없는 탭은 그 뒤에 카페24 캘린더 순서대로(12-10 사용자)
  // 앱의 calendarGroupList는 그룹을 받기 전에 읽으면 앱 안에서 오류를 낸다(아티스트 파일이 먼저 오면 생김) → 빈 목록으로
  function groupList() { try { return CAC_VIEW.calendarGroupList || []; } catch (e) { return []; } }
  function artistGroups() {
    var items = artistData().items;
    return groupList().filter(function (g) { return g.category === 'MY' && g.type === 'MY'; })
      .map(function (g, i) { var a = artistInfo(g), r = a ? items.indexOf(a) : -1; return { g: g, r: r < 0 ? items.length : r, i: i }; })
      .sort(function (a, b) { return a.r - b.r || a.i - b.i; })
      .map(function (x) { return x.g; });
  }
  function groupName(g) { return g.use_front_group_name === 'T' && g.front_group_name ? g.front_group_name : g.group_name; }
  function groupById(id) {
    var list = groupList();
    for (var i = 0; i < list.length; i++) if (list[i]._id === id) return list[i];
    return null;
  }
  function artistData() { var d = window.YGCAL_ARTISTS; return d && Array.isArray(d.items) ? d : { items: [] }; }
  // 앱 파일이 그렸는지 — 앱 이용 기간이 지나면 파일이 아무것도 그리지 않아 없음 → 동그라미(사진·글자·로고)를 아예 안 그리고 이름만(12-10 사용자)
  function hasArtistData() { var d = window.YGCAL_ARTISTS; return !!(d && Array.isArray(d.items)); }
  function artistInfo(g) {
    if (!g) return null;
    var items = artistData().items, keys = [g._id, norm(g.group_name), norm(groupName(g))];
    for (var i = 0; i < items.length; i++) {
      var k = String(items[i].group || '');
      if (k === g._id || keys.indexOf(norm(k)) > -1) return items[i];
    }
    return null;
  }
  function displayName(g) { var a = artistInfo(g); return (a && a.name) || groupName(g); }

  function thumbHtml(g) {
    if (!hasArtistData()) return '';
    if (!g) {
      var all = safeUrl(artistData().allImage);
      var file = String(all || '').split('?')[0].split('/').pop();
      return all && CONFIG.allSvgFiles.indexOf(file) < 0
        ? '<span class="ygCal-thumb"><img src="' + esc(all) + '" alt=""></span>'
        : '<span class="ygCal-thumb is-all">' + CONFIG.allLogoSvg + '</span>';
    }
    var a = artistInfo(g), img = a && safeUrl(a.image);
    return img
      ? '<span class="ygCal-thumb"><img src="' + esc(img) + '" alt="" loading="lazy"></span>'
      : '<span class="ygCal-thumb is-empty" data-initial="' + esc(displayName(g).charAt(0)) + '"></span>';
  }

  // ───────── 필터 (카페24 applyEventFilter 대신) ─────────
  function searchText(ev) {
    var s = [ev.title, String(ev.description || '').replace(/<[^>]+>/g, ' ')];
    (ev.link_products || []).forEach(function (p) { s.push(p.product_name); });
    var g = groupById(ev.calendar_group_id);
    if (g) s.push(displayName(g));
    return s.join(' ').toLowerCase();
  }

  // ───────── 검색: 보이는 달과 상관없이 전체 기간 ─────────
  // 카페24 eventList는 지금 보이는 달(주)의 일정만 갖고 있다. 카페24 기본 검색(searchData)처럼
  // 검색어로 서버에 따로 물어(제목 검색 + 상품명 검색) 그 결과를 보이는 달 일정에 더한다.
  var search = { q: '', ids: {}, list: [], loading: false, seq: 0, cache: {} };

  function fetchSearch(q) {
    if (search.cache[q]) return search.cache[q];
    if (typeof CAC_DATA === 'undefined' || !CAC_DATA.loadRemoteCalendarData) return Promise.resolve([]);
    var lists = function (r) { return (r && Array.isArray(r.lists)) ? r.lists : []; };
    var byText = CAC_DATA.loadRemoteCalendarData('', '', q).then(lists).catch(function () { return []; });
    var pq = q.replace(/[&#?]/g, ' ').trim();
    var byPrd = (pq && typeof CAC_CAFE24API !== 'undefined' && CAC_CAFE24API.getProductsByKeyword && CAC_DATA.loadRemoteCalendarDataByProductsNo)
      ? CAC_CAFE24API.getProductsByKeyword(pq).then(function (ps) {
        if (!ps || !ps.length) return [];
        return CAC_DATA.loadRemoteCalendarDataByProductsNo(ps.map(function (p) { return p.product_no; })).then(lists);
      }).catch(function () { return []; })
      : Promise.resolve([]);
    var p = Promise.all([byText, byPrd]).then(function (r) {
      var seen = {};
      var raw = r[0].concat(r[1]).filter(function (ev) {
        if (!ev || !ev._id || seen[ev._id] || ev.display_front === 'F') return false;
        return (seen[ev._id] = true);
      });
      try { return CAC_VIEW.parseEvent(raw); } catch (e) { return []; }
    });
    search.cache[q] = p;
    p.then(function (list) { if (!list.length) delete search.cache[q]; }); // 빈 결과·실패는 다음에 다시 물음
    return p;
  }

  function runSearch(value) {
    state.query = value;
    var q = value.trim(), seq = ++search.seq;
    if (!q) {
      search.q = ''; search.ids = {}; search.list = []; search.loading = false;
      CAC_VIEW.applyEventFilter();
      return;
    }
    search.loading = true;
    CAC_VIEW.applyEventFilter(); // 보이는 달 결과 먼저
    fetchSearch(q).then(function (list) {
      if (seq !== search.seq) return; // 그새 검색어가 바뀜
      search.q = q;
      search.list = list;
      search.ids = {};
      list.forEach(function (ev) { search.ids[ev._id] = true; });
      search.loading = false;
      CAC_VIEW.applyEventFilter();
    });
  }

  CAC_VIEW.applyEventFilter = function () {
    if (!this.calendar) return;
    var ids = artistGroups().map(function (g) { return g._id; });
    var q = state.query.trim().toLowerCase();

    var base = this.eventList || [];
    var hit = {}; // 서버 검색이 찾은 일정은 글자 비교 없이 '걸림'(설명 등 우리가 안 보는 칸에서 찾았을 수 있음)
    if (q && search.q && search.q.toLowerCase() === q) {
      var have = {};
      base.forEach(function (ev) { have[ev._id] = true; });
      base = base.concat(search.list.filter(function (ev) { return !have[ev._id]; }));
      hit = search.ids;
    }

    var list = base
      .filter(function (ev) { return ids.indexOf(ev.calendar_group_id) > -1; })
      .map(function (ev) {
        var p = parseTitle(ev.title);
        var copy = Object.assign({}, ev, { title: p.title, yg_type: p.type, yg_raw_title: ev.title });
        copy.classNames = ['yg-type-' + p.type.toLowerCase()];
        // 검색어가 있어도 일정은 다 보이고, 걸리는 일정만 표시(12-22 사용자)
        copy.yg_hit = !!q && (!!hit[ev._id] || searchText(copy).indexOf(q) > -1);
        if (copy.yg_hit) copy.classNames.push('yg-hit');
        copy.backgroundColor = copy.borderColor = 'transparent'; // 그룹 색 대신 시안 색
        return copy;
      })
      .filter(function (ev) {
        if (state.artist !== 'ALL' && ev.calendar_group_id !== state.artist) return false;
        if (state.type !== 'ALL' && ev.yg_type !== state.type) return false;
        return true;
      });

    state.filtered = list;
    state.matched = list.filter(function (ev) { return ev.yg_hit; });
    this.calendar.removeAllEvents();
    this.calendar.addEventSource(list);
    this.calendar.render();
    renderCount();
    renderDayList(false);
    renderSuggest();
    markSelected();
  };

  // 고른 날짜 칸에 연한 회색 테두리(12-22 사용자). FullCalendar가 칸을 다시 그리면 class를 덮으므로 dayCellClassNames로도 넣는다
  function markSelected() {
    var root = CAC.getRoot && CAC.getRoot();
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.fc-daygrid-day.yg-sel').forEach(function (td) { if (td.getAttribute('data-date') !== state.date) td.classList.remove('yg-sel'); });
    var td = root.querySelector('.fc-daygrid-day[data-date="' + state.date + '"]');
    if (td) td.classList.add('yg-sel');
  }

  // ───────── 검색창 아래 목록(포털 연관 검색어처럼) ─────────
  // 입력하는 동안 검색어가 들어간 일정을 검색창 바로 아래에 보여 주고, 고르면 오른쪽 검색 결과에서 그 일정을 펼친다
  var sg = { open: false, idx: -1, box: null };

  function suggestBox() {
    if (sg.box && sg.box.isConnected) return sg.box;
    var form = $('ygCalSearchForm');
    if (!form) return null;
    sg.box = document.createElement('div');
    sg.box.id = 'ygCalSuggest';
    sg.box.className = 'ygCal-suggest';
    sg.box.setAttribute('role', 'listbox');
    sg.box.hidden = true;
    form.appendChild(sg.box);
    var input = $('ygCalSearch');
    if (input) { input.setAttribute('aria-controls', 'ygCalSuggest'); input.setAttribute('aria-autocomplete', 'list'); }
    return sg.box;
  }

  // 검색어 부분만 <mark>로 (글자는 모두 esc)
  function hl(text, q) {
    text = String(text || '');
    if (!q) return esc(text);
    var low = text.toLowerCase(), out = '', i = 0, k;
    while ((k = low.indexOf(q, i)) > -1) {
      out += esc(text.slice(i, k)) + '<mark>' + esc(text.slice(k, k + q.length)) + '</mark>';
      i = k + q.length;
    }
    return out + esc(text.slice(i));
  }

  function byStart(a, b) { return String(a.start_datetime).localeCompare(String(b.start_datetime)); }
  function suggestList() { return state.matched.slice().sort(byStart); }

  function renderSuggest() {
    var box = suggestBox();
    if (!box) return;
    var q = state.query.trim();
    if (!sg.open || !q) { box.hidden = true; box.innerHTML = ''; sg.idx = -1; return; }
    var ql = q.toLowerCase(), list = suggestList();
    if (sg.idx >= list.length) sg.idx = -1;
    var html = list.map(function (ev, i) {
      var g = groupById(ev.calendar_group_id);
      return '<button type="button" class="ygCal-sgItem' + (i === sg.idx ? ' is-on' : '') + '" role="option" data-id="' + esc(ev._id) + '"'
        + ' aria-selected="' + (i === sg.idx) + '">'
        + '<span class="ygCal-sgTitle"><span class="ygCal-sgBadge">' + esc(typeBadge(ev.yg_type)) + '</span><strong>' + hl(ev.title, ql) + '</strong></span>'
        + '<span class="ygCal-sgMeta">' + esc(g ? displayName(g) : '') + '<i></i>' + esc(moment(ev.start_datetime).format('YYYY.MM.DD')) + '</span>'
        + '</button>';
    }).join('');
    if (search.loading) html += '<p class="ygCal-sgNote">전체 일정에서 찾는 중…</p>';
    else if (!list.length) html = '<p class="ygCal-sgNote">\u2018' + esc(q) + '\u2019 일정이 없어요.</p>';
    box.innerHTML = html;
    box.hidden = false;
  }

  function closeSuggest() { sg.open = false; sg.idx = -1; renderSuggest(); }

  function pickSuggest(id) {
    var ev = state.filtered.filter(function (x) { return x._id === id; })[0];
    if (!ev) return;
    closeSuggest();
    var input = $('ygCalSearch');
    if (input) input.blur();
    var d = evStart(ev), cal = CAC_VIEW.calendar;
    selectDate(d, isMobile(), id);
    if (cal && cal.view) {
      var vs = moment(cal.view.activeStart).format('YYYY-MM-DD'), ve = moment(cal.view.activeEnd).subtract(1, 'day').format('YYYY-MM-DD');
      if (d < vs || d > ve) cal.gotoDate(d);   // 달을 옮기면 카페24가 그 달 일정을 받아 applyEventFilter를 다시 부름
    }
  }

  function bindSuggest(input, form) {
    if (!input || !form) return;
    suggestBox();
    input.addEventListener('focus', function () { if (input.value.trim()) { sg.open = true; renderSuggest(); } });
    input.addEventListener('keydown', function (e) {
      if (!sg.open) return;
      var n = sg.box ? sg.box.querySelectorAll('.ygCal-sgItem').length : 0;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!n) return;
        e.preventDefault();
        sg.idx = e.key === 'ArrowDown' ? (sg.idx + 1) % n : (sg.idx <= 0 ? n - 1 : sg.idx - 1);
        renderSuggest();
        var on = sg.box.querySelector('.ygCal-sgItem.is-on');
        if (on) on.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && sg.idx > -1) {
        var it = sg.box.querySelectorAll('.ygCal-sgItem')[sg.idx];
        if (it) { e.preventDefault(); pickSuggest(it.getAttribute('data-id')); }
      } else if (e.key === 'Escape') {
        closeSuggest();
      }
    });
    // 누르는 순간 입력칸이 blur돼도 목록이 먼저 닫히지 않게 mousedown 기본 동작을 막음
    sg.box.addEventListener('mousedown', function (e) { e.preventDefault(); });
    sg.box.addEventListener('click', function (e) {
      var it = e.target.closest('.ygCal-sgItem');
      if (it) pickSuggest(it.getAttribute('data-id'));
    });
    document.addEventListener('pointerdown', function (e) {
      if (sg.open && !form.contains(e.target)) closeSuggest();
    });
  }

  // ───────── 위쪽 UI ─────────
  function renderArtists() {
    var box = $('ygCalArtists');
    if (!box) return;
    var groups = artistGroups();
    var html = '<button type="button" class="ygCal-artist is-all' + (state.artist === 'ALL' ? ' is-on' : '') + '" data-id="ALL">'
      + thumbHtml(null) + '<span class="ygCal-name">ALL ARTIST</span></button>';
    // 관심 아티스트를 맨 앞으로
    var ordered = groups.filter(function (g) { return state.myPick.indexOf(g._id) > -1; })
      .concat(groups.filter(function (g) { return state.myPick.indexOf(g._id) < 0; }));
    html = (ordered.length && state.myPick.indexOf(ordered[0]._id) > -1 ? '' : html) + ordered.map(function (g, i) {
      var pick = state.myPick.indexOf(g._id) > -1;
      var chip = '<button type="button" class="ygCal-artist' + (state.artist === g._id ? ' is-on' : '') + '" data-id="' + esc(g._id) + '">'
        + thumbHtml(g) + '<span class="ygCal-name">' + esc(displayName(g)) + '</span>'
        + (pick ? '<span class="ygCal-pick">MY PICK</span>' : '') + '</button>';
      // 관심 아티스트 다음에 ALL ARTIST
      var afterPick = pick && (i === ordered.length - 1 || state.myPick.indexOf(ordered[i + 1]._id) < 0);
      return chip + (afterPick ? '<button type="button" class="ygCal-artist is-all' + (state.artist === 'ALL' ? ' is-on' : '') + '" data-id="ALL">'
        + thumbHtml(null) + '<span class="ygCal-name">ALL ARTIST</span></button>' : '');
    }).join('');
    box.innerHTML = html;
    var on = box.querySelector('.is-on');
    if (on && on.scrollIntoView && box.scrollWidth > box.clientWidth) {
      box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - 16);
    }
    renderArtistHead();
  }

  function renderArtistHead() {
    var box = $('ygCalArtistHead');
    if (!box) return;
    var g = state.artist === 'ALL' ? null : groupById(state.artist);
    var a = artistInfo(g), sns = (a && a.sns) || {};
    var links = ['facebook', 'instagram', 'youtube', 'x'].filter(function (k) { return safeUrl(sns[k]); }).map(function (k) {
      var u = safeUrl(sns[k]);
      return '<a class="is-' + k + '" href="' + esc(u) + '"' + (u === '#' ? '' : ' target="_blank" rel="noopener"') + '>' + k + '</a>';
    }).join('');
    box.innerHTML = '<div class="ygCal-ahName">' + thumbHtml(g) + '<span>' + esc(g ? displayName(g) : 'ALL ARTIST') + '</span></div>'
      + (links ? '<div class="ygCal-sns">' + links + '</div>' : '');
  }

  function renderTypes() {
    var box = $('ygCalTypes');
    if (!box) return;
    box.innerHTML = CONFIG.types.map(function (t) {
      return '<button type="button" class="ygCal-type' + (state.type === t.key ? ' is-on' : '') + '" data-key="' + t.key + '">' + esc(t.label) + '</button>';
    }).join('');
  }

  function currentViewKey() { var c = CAC_VIEW.calendar; return c && c.view ? c.view.type : ''; }

  function renderViews() {
    var box = $('ygCalViews');
    if (!box) return;
    var now = currentViewKey();
    box.innerHTML = CONFIG.views.map(function (v) {
      return '<button type="button" class="ygCal-view' + (now === v.key ? ' is-on' : '') + '" data-view="' + v.key + '">' + v.label + '</button>';
    }).join('');
  }

  function renderTitle() {
    var el = $('ygCalTitle'), c = CAC_VIEW.calendar;
    if (!el || !c) return;
    var d = moment(c.getDate());
    el.innerHTML = d.format('YYYY') + '년 ' + d.format('M') + '월';
  }

  function renderCount() {
    var el = $('ygCalCount'), c = CAC_VIEW.calendar;
    if (!el || !c || !c.view) return;
    var s = moment(c.view.activeStart).format('YYYY-MM-DD');
    var e = moment(c.view.activeEnd).subtract(1, 'day').format('YYYY-MM-DD');
    var n = state.filtered.filter(function (ev) { return overlaps(ev, s, e); }).length;
    el.innerHTML = '일정 <b>' + n + '</b>건';
  }

  function bindTopUI() {
    var a = $('ygCalArtists'), t = $('ygCalTypes'), v = $('ygCalViews'), bar = $('ygCalBar');
    a && a.addEventListener('click', function (e) {
      var b = e.target.closest('.ygCal-artist');
      if (!b) return;
      state.artist = b.getAttribute('data-id');
      state.artistTouched = true;
      renderArtists();
      CAC_VIEW.applyEventFilter();
    });
    t && t.addEventListener('click', function (e) {
      var b = e.target.closest('.ygCal-type');
      if (!b) return;
      state.type = b.getAttribute('data-key');
      renderTypes();
      CAC_VIEW.applyEventFilter();
    });
    v && v.addEventListener('click', function (e) {
      var b = e.target.closest('.ygCal-view');
      if (!b || !CAC_VIEW.calendar) return;
      CAC_VIEW.calendar.changeView(b.getAttribute('data-view'), state.date);
    });
    bar && bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nav]'), c = CAC_VIEW.calendar;
      if (!b || !c) return;
      var nav = b.getAttribute('data-nav');
      if (nav === 'today') { c.today(); selectDate(today(), false); }
      else c[nav]();
    });
    var input = $('ygCalSearch'), form = $('ygCalSearchForm'), timer = null;
    input && input.addEventListener('input', function () {
      sg.open = !!input.value.trim();
      sg.idx = -1;
      clearTimeout(timer); timer = setTimeout(function () { runSearch(input.value); }, 400);
    });
    bindSuggest(input, form);
    form && form.addEventListener('submit', function (e) {
      // Enter: 고른 줄이 없으면 바로 찾고 아래 목록을 연다(오른쪽은 날짜 목록 그대로)
      e.preventDefault(); clearTimeout(timer);
      sg.open = !!input.value.trim();
      runSearch(input.value);
    });
    document.addEventListener('ygcal:artists', function () { renderArtists(); renderDayList(false); recheckMyPick(); });
  }

  // ───────── 날짜별 일정 카드 ─────────
  function evStart(ev) { return moment(ev.start_datetime).format('YYYY-MM-DD'); }
  function evEnd(ev) { return moment(ev.end_datetime || ev.start_datetime).format('YYYY-MM-DD'); }
  function overlaps(ev, s, e) { return evStart(ev) <= e && evEnd(ev) >= s; }

  function evStatus(ev) {
    var now = moment(), s = moment(ev.start_datetime), e = moment(ev.end_datetime || ev.start_datetime);
    if (ev.is_day === 'T') { s = s.startOf('day'); e = e.endOf('day'); }
    if (now.isBefore(s)) return { cls: '', label: '진행예정' };
    if (now.isAfter(e)) return { cls: ' is-end', label: '종료' };
    return { cls: ' is-now', label: '진행중' };
  }

  function evDateText(ev) {
    var allDay = ev.is_day === 'T';
    var f = function (d) { var m = moment(d); return m.format('YYYY.MM.DD') + ' (' + m.format('dd') + ')' + (allDay ? '' : ' ' + m.format('HH:mm')); };
    var s = ev.start_datetime, e = ev.end_datetime || ev.start_datetime;
    return allDay && evStart(ev) === evEnd(ev) ? f(s) : f(s) + ' ~ ' + f(e);
  }

  // MORE VIEW: 게시글 > 분류 > 첫 상품 순
  // '/product/' + 'detail.html'처럼 나눠 쓴다: 카페24가 JS를 묶을 때 '/product/detail.html' 글자에 미리보기 주소(/skin-skinN)를 붙여서 shopPath()와 두 번 겹친다
  function moreLink(ev) {
    var b = ev.link_board_article;
    if (b && typeof b === 'object' && b.article_no) return CAC_VIEW.getBoardLink(b.board_name, b.board_no, b.article_no);
    var c = Array.isArray(ev.link_categories) && ev.link_categories[0];
    if (c && c.category_no) return shopPath() + '/product/' + 'list.html?cate_no=' + c.category_no;
    var p = Array.isArray(ev.link_products) && ev.link_products[0];
    if (p && p.product_no) return shopPath() + '/product/' + 'detail.html?product_no=' + p.product_no;
    return '';
  }

  // 고객 캘린더 연동(관리자 설정 "고객 캘린더 연동"): 카페24는 이 버튼을 일정 상세 팝업에 그리는데 우리는 그 팝업을 숨기고 카드로 보여 주므로 카드에 넣는다(12-31 사용자)
  function useGcal(ev) {
    try { return !ev.is_promotion && typeof CAC_VIEW.checkUseThirdPartyCal === 'function' && !!CAC_VIEW.checkUseThirdPartyCal(); } catch (e) { return false; }
  }

  function hasBody(ev) {
    return !!(ev.description || (ev.link_products || []).length || ev.external_link_url || moreLink(ev) || useGcal(ev));
  }

  function cleanHtml(html) {
    var doc = new DOMParser().parseFromString('<div>' + String(html || '') + '</div>', 'text/html');
    doc.querySelectorAll('script,style,iframe,object,embed,form').forEach(function (n) { n.remove(); });
    doc.querySelectorAll('*').forEach(function (n) {
      [].slice.call(n.attributes).forEach(function (at) {
        if (/^on/i.test(at.name) || (/^(href|src)$/i.test(at.name) && /^\s*(javascript|data):/i.test(at.value))) n.removeAttribute(at.name);
      });
      if (n.tagName === 'A') { n.setAttribute('target', '_blank'); n.setAttribute('rel', 'noopener'); }
    });
    return doc.body.firstChild.innerHTML;
  }

  function cardHtml(ev) {
    var g = groupById(ev.calendar_group_id), st = evStatus(ev), open = state.openId === ev._id, body = hasBody(ev);
    var h = '<li class="ygCal-card' + (open && body ? ' is-open' : '') + (ev.yg_hit ? ' is-hit' : '') + '" data-id="' + esc(ev._id) + '">'
      + '<div class="ygCal-cardHead"><span class="ygCal-status' + st.cls + '">' + st.label + '</span>'
      + '<span class="ygCal-cardArtist">' + esc(g ? displayName(g) : '') + '</span>'
      + '<span class="ygCal-typeBadge">' + esc(typeBadge(ev.yg_type)) + '</span></div>'
      + '<button type="button" class="ygCal-cardInfo"' + (body ? ' aria-expanded="' + open + '"' : ' disabled') + '>'
      + '<span class="ygCal-cardTitle"><strong>' + esc(ev.title) + '</strong>' + (body ? '<i></i>' : '') + '</span>'
      + '<span class="ygCal-cardDate">' + esc(evDateText(ev)) + '</span></button>';
    if (body) h += '<div class="ygCal-cardBody">' + (open ? bodyHtml(ev) : '') + '</div>';
    return h + '</li>';
  }

  function bodyHtml(ev) {
    var h = '';
    if (ev.description) h += '<div class="ygCal-desc fr-view">' + cleanHtml(ev.description) + '</div>';
    if ((ev.link_products || []).length) h += '<ul class="ygCal-prds" data-prds="' + esc(ev._id) + '"><li class="ygCal-loading">상품을 불러오는 중…</li></ul>';
    var url = safeUrl(ev.external_link_url), links = '';
    if (url) {
      var t = String(ev.external_link_type || 'other');
      links += '<a class="is-' + esc(t) + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(t) + '</a>';
    }
    if (useGcal(ev)) links += '<button type="button" class="ygCal-gcal" title="구글 캘린더로 일정 가져가기"><span class="blind">구글 캘린더로 일정 가져가기</span></button>';
    if (links) h += '<div class="ygCal-links">' + links + '</div>';
    var more = moreLink(ev);
    if (more) h += '<a class="ygCal-more" href="' + esc(more) + '">MORE VIEW</a>';
    return h;
  }

  // 연결 상품: 카페24 캘린더와 같은 방법(Front API)으로 받아 한 번만 저장
  // CAC_CAFE24API는 window에 안 붙는 전역(const)이라 window.CAC_CAFE24API로 찾으면 없다고 나온다 → typeof로 확인
  var prdCache = {};
  function getProduct(no) {
    if (!prdCache[no]) {
      prdCache[no] = (typeof CAC_CAFE24API !== 'undefined' && CAC_CAFE24API.getProducts ? CAC_CAFE24API.getProducts(no) : Promise.resolve(null))
        .catch(function () { return null; });
    }
    return prdCache[no];
  }
  function price(p) {
    var n = Number(p && (p.price || p.retail_price));
    return isFinite(n) && n > 0 ? n.toLocaleString('ko-KR') : '';
  }
  function fillProducts(ev) {
    var box = document.querySelector('.ygCal-prds[data-prds="' + (window.CSS && CSS.escape ? CSS.escape(ev._id) : ev._id) + '"]');
    if (!box) return;
    Promise.all((ev.link_products || []).map(function (lp) {
      return getProduct(lp.product_no).then(function (p) { return { lp: lp, p: p }; });
    })).then(function (rows) {
      if (!box.isConnected) return;
      box.innerHTML = rows.map(function (r) {
        var p = r.p || {}, name = p.product_name || r.lp.product_name || '', img = p.list_image || p.detail_image || p.small_image || p.tiny_image || r.lp.image || '';
        return '<li><a href="' + esc(shopPath() + '/product/' + 'detail.html?product_no=' + r.lp.product_no) + '">'
          + '<span class="ygCal-prdThumb">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '')
          + (p.sold_out === 'T' ? '<span class="soldout">SOLD OUT</span>' : '') + '</span>'
          + '<span class="ygCal-prdName">' + esc(name) + '</span>'
          + (price(p) ? '<span class="ygCal-prdPrice">' + price(p) + '</span>' : '') + '</a></li>';
      }).join('');
    });
  }

  function renderDayList(scroll) {
    var box = $('ygCalDay');
    if (!box) return;
    var d = state.date;
    var list = state.filtered.filter(function (ev) { return overlaps(ev, d, d); })
      .sort(function (a, b) { return String(a.start_datetime).localeCompare(String(b.start_datetime)); });
    var head = '<h3 class="ygCal-dayTitle">' + moment(d).format('M월 D일 (dd)') + '</h3>';
    box.innerHTML = head + (list.length
      ? '<ul class="ygCal-dayList">' + list.map(cardHtml).join('') + '</ul>'
      : '<p class="ygCal-empty">이 날은 일정이 없어요.</p>');
    list.forEach(function (ev) { if (state.openId === ev._id) fillProducts(ev); });
    if (scroll) scrollToList(box);
  }

  function bindDayList() {
    var box = $('ygCalDay');
    box && box.addEventListener('click', function (e) {
      var gc = e.target.closest('.ygCal-gcal');
      if (gc) {
        var gid = gc.closest('.ygCal-card').getAttribute('data-id');
        var gev = state.filtered.filter(function (x) { return x._id === gid; })[0];
        // 카페24 원본 함수: 구글 캘린더 일정 만들기 창을 열고 클릭 수도 카페24에 남김
        if (gev) { try { CAC_VIEW.handleThirdPartyCalClick('google', gev.calendar_group_id || '', gev._id || '', gev.title || '', gev.start_datetime || '', gev.end_datetime || '', '', gev.is_day || 'F'); } catch (err) { console.warn('[YG캘린더] 구글 캘린더 연결 실패', err); } }
        return;
      }
      var b = e.target.closest('.ygCal-cardInfo');
      if (!b || b.disabled) return;
      var card = b.closest('.ygCal-card'), id = card.getAttribute('data-id');
      var ev = state.filtered.filter(function (x) { return x._id === id; })[0];
      if (!ev) return;
      var open = !card.classList.contains('is-open');
      // 한 번에 하나만 펼침
      box.querySelectorAll('.ygCal-card.is-open').forEach(function (c) { c.classList.remove('is-open'); c.querySelector('.ygCal-cardInfo').setAttribute('aria-expanded', 'false'); });
      state.openId = open ? id : null;
      if (open) {
        card.classList.add('is-open');
        b.setAttribute('aria-expanded', 'true');
        card.querySelector('.ygCal-cardBody').innerHTML = bodyHtml(ev);
        fillProducts(ev);
      }
    });
  }

  function scrollToList(box) {
    var r = box.getBoundingClientRect();
    if (r.top >= CONFIG.scrollOffset && r.top < window.innerHeight - 80) return;
    window.scrollTo({ top: r.top + window.pageYOffset - CONFIG.scrollOffset, behavior: 'smooth' });
  }

  function selectDate(d, scroll, openId) {
    state.date = d;
    state.openId = openId || null;
    renderDayList(scroll);
    markSelected();
    if (openId) {
      var c = document.querySelector('#ygCalDay .ygCal-card.is-open');
      if (c && !isMobile()) c.scrollIntoView({ block: 'nearest' });
    }
  }

  // ───────── 달력(그림자 영역) 안 꾸미기 ─────────
  var EN = 'var(--font-en,"Saira","Pretendard Variable",Pretendard,sans-serif)';
  var KR = 'var(--font-kr,"Pretendard Variable",Pretendard,sans-serif)';
  var RED = 'var(--point-red,#e0270b)';
  var SHADOW_CSS = [
    // 카페24 기본 도구(검색·그룹 목록·툴바·상세 팝업)는 위쪽 우리 UI로 대신함
    '.calendar_search,.calendar_filter,.fc-header-toolbar,#layerCalendarEvent,#layerAllEvent{display:none!important}',
    ':host{--fc-page-bg-color:#1e1e1e;--fc-border-color:#000;--fc-neutral-bg-color:transparent;--fc-today-bg-color:transparent;--fc-event-border-color:transparent;--fc-event-bg-color:transparent}',
    '#calendar_wrap,#calendar_wrap.mobile{height:auto!important;min-height:0!important;padding:0!important;margin:0!important;background:transparent!important;font-family:' + KR + '}',
    '.calendar_view{height:auto!important;min-height:0!important;padding:0!important;margin:0!important;background:transparent!important}',
    '#calendar{margin:0!important}',
    // 표
    '.fc .fc-scrollgrid{border:0!important;border-radius:16px;overflow:hidden;background:#1e1e1e}',
    '.fc .fc-scrollgrid-section>td,.fc .fc-scrollgrid-section>th{border:0!important}',
    '.fc-theme-standard td,.fc-theme-standard th{border-color:#000}',
    '.fc .fc-col-header{background:#1e1e1e}',
    '.fc .fc-col-header-cell{height:48px;border:0!important;background:#1e1e1e;vertical-align:middle;box-shadow:inset 0 -1px 0 #000}', // 요일 줄 아래 검정 선 (테두리는 앱 표의 숨김 규칙에 지워져서 그림자로)
    '.fc .fc-col-header-cell-cushion{display:block;padding:12px 0!important;height:auto!important;font-family:' + KR + ';font-size:14px;line-height:24px;font-weight:600;letter-spacing:-.02em;color:#fff!important;text-decoration:none}',
    '.fc .fc-col-header-cell.fc-day-sun .fc-col-header-cell-cushion{color:' + RED + '!important}',
    '.fc .fc-col-header-cell.fc-day-sat .fc-col-header-cell-cushion{color:#2d70ff!important}',
    '.fc .fc-daygrid-day{background:#1e1e1e;cursor:pointer;transition:background-color .15s}',
    '.fc .fc-daygrid-day:last-child{border-right:0}',
    '.fc .fc-daygrid-day:first-child{border-left:0}',
    '.fc .fc-daygrid-body tr:last-child td{border-bottom:0}',
    '@media (hover:hover){.fc .fc-daygrid-day:hover{background:#000}}', // 고른 날짜는 칠하지 않고(테두리만, 아래 yg-sel), 마우스를 올렸을 때만 검정(12-11 사용자). 터치 화면은 눌린 채로 남지 않게 hover 되는 기기만
    '.fc .fc-daygrid-day-frame{min-height:160px}',
    '.fc .fc-daygrid-day-top{flex-direction:row!important;justify-content:flex-start!important;padding:16px 16px 0}', // 앱 CSS가 가운데로 보냄 → 피그마처럼 왼쪽 위
    '.fc .fc-daygrid-day-number{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;min-width:28px;height:28px;margin:-2px 0 0 -9px;padding:0 4px!important;border-radius:14px;font-family:' + EN + ';font-weight:500;font-size:16px;line-height:24px;letter-spacing:-.02em;color:#a7a8aa!important;text-decoration:none}',
    '.fc .fc-day-sun .fc-daygrid-day-number{color:' + RED + '!important}',
    '.fc .fc-day-sat .fc-daygrid-day-number{color:#2d70ff!important}',
    '.fc .fc-daygrid-day.yg-sel{box-shadow:inset 0 0 0 1px #a7a8aa}', // 고른 날짜: 연한 회색 테두리(12-22 사용자)
    // 맨 아래 양끝 칸은 달력 전체의 둥근 모서리(16px)에 테두리가 잘려 보여서 그 칸 모서리도 같이 둥글게(12-29 사용자). 주간 보기(한 줄)도 같은 규칙
    '.fc .fc-daygrid-body tr:last-child>td.yg-sel:first-child{border-bottom-left-radius:16px}',
    '.fc .fc-daygrid-body tr:last-child>td.yg-sel:last-child{border-bottom-right-radius:16px}',
    '.fc .fc-day-today .fc-daygrid-day-number{background:' + RED + ';color:#fff!important}',
    '.fc .fc-day-other .fc-daygrid-day-top,.fc .fc-day-other .fc-daygrid-day-events{visibility:hidden}',
    '.fc .fc-day-disabled{background:#1e1e1e}',
    // 일정 막대
    '.fc .fc-daygrid-day-events{margin:8px 0 0!important;min-height:0!important}',
    // 막대 사이 간격은 margin이 아니라 padding으로: FullCalendar가 막대 높이(margin 빼고)를 재서 여러 날 일정 자리를 잡고, 줄마다 margin-top을 직접 넣음
    '.fc .fc-daygrid-event-harness{padding-bottom:8px}',
    '.fc .fc-daygrid-event{margin:0 8px!important;padding:0!important;border:0!important;border-radius:4px!important;background:#2e2e2e!important;box-shadow:none!important;cursor:pointer}',
    '.fc .fc-daygrid-event:hover{background:#3a3a3a!important}',
    '.fc .fc-daygrid-event .fc-event-main{padding:0!important;color:#fff!important}',
    '.yg-ev{display:flex;align-items:center;gap:4px;min-width:0;padding:6px 4px;overflow:hidden}',
    '.yg-badge{flex:0 0 auto;padding:2px 4px;border-radius:4px;background:#898989;font-family:' + EN + ';font-weight:600;font-size:10px;line-height:12px;letter-spacing:-.02em;color:#fff;white-space:nowrap}',
    '.yg-evTitle{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:' + KR + ';font-weight:500;font-size:12px;line-height:14px;letter-spacing:-.02em;color:#fff}',
    '.fc .fc-daygrid-dot-event .fc-daygrid-event-dot{display:none}',
    '.fc .fc-daygrid-more-link{margin:0 8px;padding:2px 4px;font-size:12px;color:#a7a8aa!important;background:transparent!important}',
    '.fc .fc-highlight{background:transparent}',
    // 주간(일정 막대 모양 그대로, 머리 칸에 요일·날짜)
    '.fc-dayGridWeek-view .fc-daygrid-day-frame{min-height:240px}',
    // 모바일
    // 칸 높이에 !important: 앱의 #calendar_wrap.mobile … {min-height:80px}가 아이디 선택자라 그냥 쓰면 진다
    '@media (max-width:' + CONFIG.mobileMax + 'px){'
      + '.fc .fc-daygrid-day-frame{min-height:124px!important}'
      + '.fc .fc-daygrid-day-top{padding:12px 12px 0}'
      + '.fc .fc-daygrid-day-number{min-width:24px;height:24px;margin:-2px 0 0 -7px;font-size:14px;line-height:20px}'
      + '.fc .fc-daygrid-day-events{margin-top:14px!important}' // 막대가 칸 위에서 48px(피그마 MO)
      + '.fc .fc-daygrid-event-harness{padding-bottom:4px}'
      + '.fc .fc-daygrid-event{margin:0 4px!important;border-radius:2px!important;background:#898989!important}'
      + '.yg-ev{padding:4px}'
      + '.yg-badge{display:none}'
      + '.yg-evTitle{font-size:11px;line-height:12px}'
      + '.fc .fc-col-header-cell-cushion{font-size:14px}'
      + '.fc-dayGridWeek-view .fc-daygrid-day-frame{min-height:200px!important}'
      + '}'
  ].join('\n');

  function injectShadowStyle(root) {
    if (root.querySelector('#ygCalShadowStyle')) return;
    var st = document.createElement('style');
    st.id = 'ygCalShadowStyle';
    st.textContent = SHADOW_CSS;
    root.appendChild(st);
  }

  function mapView(type) {
    if (isMobile()) return 'dayGridWeek'; // 모바일 처음은 주간(요구사항)
    if (type === 'dayGridWeek' || type === 'timeGridWeek') return 'dayGridWeek';
    return 'dayGridMonth';
  }

  function setupCalendar(cal) {
    injectShadowStyle(CAC.getRoot());

    cal.setOption('showNonCurrentDates', false);
    cal.setOption('dayMaxEvents', isMobile() ? 3 : 4);
    cal.setOption('height', 'auto');

    cal.setOption('dateClick', function (info) {
      selectDate(moment(info.date).format('YYYY-MM-DD'), isMobile());
    });
    // 일정 막대를 누르면 카페24 팝업 대신 그날 카드를 펼침
    cal.setOption('eventClick', function (info) {
      info.jsEvent.preventDefault();
      var p = info.event.extendedProps || {};
      var d = moment(info.event.start).format('YYYY-MM-DD');
      var vs = moment(cal.view.activeStart).format('YYYY-MM-DD');
      selectDate(d < vs ? vs : d, isMobile(), p._id || info.event.id);
    });
    cal.setOption('moreLinkClick', function (info) {
      selectDate(moment(info.date).format('YYYY-MM-DD'), isMobile());
      return 'none';
    });
    cal.setOption('eventContent', function (arg) {
      var t = arg.event.extendedProps && arg.event.extendedProps.yg_type;
      return { html: '<div class="yg-ev">' + (t ? '<span class="yg-badge">' + esc(typeBadge(t)) + '</span>' : '')
        + '<span class="yg-evTitle">' + esc(arg.event.title) + '</span></div>' }; // 달력 막대엔 검색어 표시 안 함(12-22 사용자)
    });

    var DOW = ['일', '월', '화', '수', '목', '금', '토'];
    cal.setOption('dayHeaderContent', function (arg) {
      return DOW[arg.date.getDay()];
    });
    cal.setOption('dayCellClassNames', function (arg) {
      return moment(arg.date).format('YYYY-MM-DD') === state.date ? ['yg-sel'] : [];
    });
    cal.setOption('dayCellContent', function (arg) { return String(arg.date.getDate()); }); // 주간도 월간처럼 칸 안 왼쪽 위에 날짜(12-11 사용자)

    var datesSetOrig = cal.getOption('datesSet');
    cal.setOption('datesSet', function (info) {
      if (datesSetOrig) datesSetOrig(info);
      renderViews();
      renderTitle();
      renderCount();
      markSelected();
    });

    if (!state.setupFor) {
      var want = mapView(cal.view.type);
      // 이미 같은 보기면 setOption만으로는 머리 칸(요일·날짜)이 다시 그려지지 않음 → 한 번 바꿨다 돌아옴
      cal.batchRendering(function () {
        if (want === cal.view.type) cal.changeView(want === 'dayGridWeek' ? 'dayGridMonth' : 'dayGridWeek');
        cal.changeView(want);
      });
    }
    state.setupFor = cal;
    renderViews();
    renderTitle();
    // 꾸밈이 다 그려진 다음 장면에 달력을 보이게 (CSS의 visibility:hidden 해제)
    requestAnimationFrame(function () { var w = $('ygCal'); if (w) w.classList.add('is-calReady'); });
  }

  // ───────── 관심 아티스트 (회원정보 수정 화면에서 읽기) ─────────
  function routePrefix() {
    try { return (window.CAFE24 && CAFE24.ROUTE && CAFE24.ROUTE.path && CAFE24.ROUTE.path.prefix) || ''; } catch (e) { return ''; }
  }
  function shopPath() { try { return (CAC_VIEW.getShopPath && CAC_VIEW.getShopPath()) || routePrefix(); } catch (e) { return routePrefix(); } }

  // 회원정보 화면을 매번 읽지 않게 10분 보관. 단, 아티스트를 못 찾은 결과는 보관하지 않고(고르기 전에 열었던 값이 남지 않게),
  // 회원정보 수정 화면에서 넘어오면 방금 바꿨을 수 있으니 다시 읽는다(12-11: 아티스트를 저장해도 MY PICK이 안 나오던 원인)
  // 찾을 항목 이름: 앱에서 저장한 이름(아티스트 파일 memberField) → 없으면 CONFIG 목록
  function fieldTitles() {
    var d = window.YGCAL_ARTISTS;
    var t = d && typeof d.memberField === 'string' ? d.memberField.replace(/\s+/g, ' ').trim() : '';
    return t ? [t] : CONFIG.artistFieldTitles;
  }
  function fieldKey() { return fieldTitles().join('|').toUpperCase(); }
  var pickState = { html: null, r: null }; // 마지막으로 읽은 회원정보 화면과 결과(아티스트 파일이 늦게 오면 새 이름으로 다시 찾음)

  function readCache() {
    try {
      if (/\/member\/modify/.test(document.referrer || '')) return null;
      var c = JSON.parse(sessionStorage.getItem('ygcal_pick') || 'null');
      if (hasArtistData() && c && c.f !== fieldKey()) return null; // 찾는 항목 이름이 바뀜
      if (c && c.loggedIn && c.values && c.values.length && Date.now() - c.t < 10 * 60 * 1000) return c;
    } catch (e) { /* 저장소 못 씀 */ }
    return null;
  }
  function writeCache(r) {
    if (!r.loggedIn || !r.values.length) { try { sessionStorage.removeItem('ygcal_pick'); } catch (e) { /* 무시 */ } return; }
    try { sessionStorage.setItem('ygcal_pick', JSON.stringify({ t: Date.now(), loggedIn: r.loggedIn, values: r.values, f: r.f })); } catch (e) { /* 무시 */ }
  }
  function parseArtistField(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var ths = doc.querySelectorAll('th');
    var titles = fieldTitles();
    for (var i = 0; i < ths.length; i++) {
      var title = ths[i].textContent.replace(/\s+/g, ' ').trim().toUpperCase();
      if (!titles.some(function (t) { return title.indexOf(t.toUpperCase()) >= 0; })) continue;
      var tr = ths[i].closest('tr'), td = tr && tr.querySelector('td');
      if (!td) continue;
      var out = [];
      td.querySelectorAll('select option[selected]').forEach(function (o) { if (o.value) out.push(o.textContent.trim() || o.value); });
      td.querySelectorAll('input[type=radio][checked], input[type=checkbox][checked]').forEach(function (inp) {
        var lb = inp.id && td.querySelector('label[for="' + inp.id + '"]');
        out.push((lb && lb.textContent.trim()) || inp.value);
      });
      td.querySelectorAll('input[type=text]').forEach(function (inp) { if (inp.value) out.push(inp.value); });
      return out.filter(Boolean);
    }
    return [];
  }
  function loadMyPick(force) {
    var c = force ? null : readCache();
    if (c) { pickState.r = c; return Promise.resolve(c); }
    // 주소를 둘로 나눠 씀: 카페24가 스킨 JS 안의 '/member/modify.html'을 미리보기 주소로 바꾸는데, 앞부분까지 붙이면 두 번 붙음
    return fetch(routePrefix() + '/member/' + 'modify.html', { credentials: 'same-origin' })
      .then(function (res) {
        var loggedIn = !/\/member\/login\.html/.test(res.url);
        if (!loggedIn) return { loggedIn: false, values: [], f: fieldKey() };
        return res.text().then(function (html) { pickState.html = html; return { loggedIn: true, values: parseArtistField(html), f: fieldKey() }; });
      })
      .then(function (r) { writeCache(r); pickState.r = r; return r; })
      .catch(function () { return { loggedIn: null, values: [] }; });
  }
  // 아티스트 파일이 회원정보를 읽은 뒤에 왔고 찾는 항목 이름이 달라졌으면 다시 찾는다
  function recheckMyPick() {
    var last = pickState.r;
    if (!last || !last.loggedIn || last.f === fieldKey()) return;
    var p = pickState.html !== null
      ? Promise.resolve({ loggedIn: true, values: parseArtistField(pickState.html), f: fieldKey() }).then(function (r) { writeCache(r); pickState.r = r; return r; })
      : loadMyPick(true);
    p.then(function (r) { if (state.setupFor) applyMyPick(r); });
  }
  function applyMyPick(r) {
    state.loggedIn = r.loggedIn;
    var groups = artistGroups();
    state.myPick = groups.filter(function (g) {
      return r.values.some(function (v) { return [norm(groupName(g)), norm(g.group_name), norm(displayName(g))].indexOf(norm(v)) > -1; });
    }).map(function (g) { return g._id; });
    if (r.values.length && !state.myPick.length) console.info('[YG캘린더] 회원 아티스트 값이 캘린더 그룹 이름과 안 맞아요:', r.values);
    if (!state.artistTouched) {
      if (state.myPick.length) state.artist = state.myPick[0];
      else if (CONFIG.guestDefault === 'RANDOM' && groups.length) state.artist = groups[Math.floor(Math.random() * groups.length)]._id;
      else if (CONFIG.guestDefault !== 'ALL') {
        var hit = groups.filter(function (g) { return norm(groupName(g)) === norm(CONFIG.guestDefault); })[0];
        state.artist = hit ? hit._id : 'ALL';
      }
    }
    renderArtists();
    CAC_VIEW.applyEventFilter();
  }

  // ───────── 달력이 안 나올 때(비로그인 등) ─────────
  var BLOCK_IDS = ['ygCalArtists', 'ygCalMain'];
  function showBlocked() {
    var box = $('ygCalLogin');
    if (!box) return;
    var url = routePrefix() + '/member/' + 'login.html?returnUrl=' + encodeURIComponent(location.pathname + location.search);
    box.innerHTML = state.loggedIn === false
      ? '<p>캘린더는 회원만 볼 수 있어요.</p><a class="ygCal-loginBtn" href="' + esc(url) + '">로그인하기</a>'
      : '<p>캘린더를 불러오지 못했어요. 잠시 후 다시 열어 주세요.</p>';
    box.hidden = false;
    BLOCK_IDS.forEach(function (id) { var el = $(id); if (el) el.hidden = true; });
    var tb = document.querySelector('.ygCal-typesBar');
    if (tb) tb.hidden = true;
  }
  function unblock() {
    var box = $('ygCalLogin');
    if (box) box.hidden = true;
    BLOCK_IDS.forEach(function (id) { var el = $(id); if (el) el.hidden = false; });
    var tb = document.querySelector('.ygCal-typesBar');
    if (tb) tb.hidden = false;
  }

  // ───────── 시작 ─────────
  function start() {
    renderTypes();
    bindTopUI();
    bindDayList();

    var pickPromise = loadMyPick();
    var tries = 0, pickDone = false, seenWrap = false, blocked = false, pickResult = null;
    pickPromise.then(function (r) { pickResult = r; });

    setInterval(function () {
      tries++;
      var cal = CAC_VIEW.calendar;
      var ready = cal && CAC.currentElement && CAC.currentElement.shadowRoot && artistGroups().length;

      // 검색 등으로 카페24가 달력을 새로 만들면 다시 설정
      if (ready && cal !== state.setupFor && cal.view && cal.view.type !== 'listGridForAll') {
        if (blocked) { blocked = false; unblock(); }
        setupCalendar(cal);
        renderArtists();
        CAC_VIEW.applyEventFilter();
        if (!pickDone) { pickDone = true; pickPromise.then(function (r) { applyMyPick(pickState.r || r); }); }
      }

      // 달력이 안 나올 때 안내: 카페24가 권한이 없어 달력 상자를 지웠거나, 비로그인 확인 후 3초, 그 밖엔 15초
      if (!state.setupFor && !blocked) {
        var root = CAC.currentElement && CAC.currentElement.shadowRoot;
        var wrap = root && root.querySelector('#calendar_wrap');
        if (wrap) seenWrap = true;
        if ((seenWrap && !wrap) || (!wrap && pickResult && pickResult.loggedIn === false && tries > 15) || (!wrap && tries > 75)) {
          blocked = true;
          pickPromise.then(function (r) { state.loggedIn = r.loggedIn; if (blocked) showBlocked(); });
        }
      }
    }, 200);
  }

  start();
}

/** CAC_VIEW(카페24 calendar.js)가 준비될 때까지 기다렸다가 시작 */
(function ygCalBoot(tries) {
  var ready = false;
  try { ready = typeof CAC_VIEW === 'object' && typeof CAC === 'object' && typeof moment === 'function'; } catch (e) { ready = false; }
  if (ready) {
    try { ygCalMain(); } catch (e) { console.error('[YG캘린더] 시작 실패', e); }
    return;
  }
  if (tries > 200) { console.warn('[YG캘린더] 카페24 캘린더 스크립트를 찾지 못했어요.'); return; }
  setTimeout(function () { ygCalBoot(tries + 1); }, 50);
})(0);
