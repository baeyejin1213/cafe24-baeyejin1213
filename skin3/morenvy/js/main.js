/* 메인 */
(function () {
    'use strict';

    var MO = window.matchMedia('(max-width: 1024px)');
    var BOARD_KEY = 'main_board_v2';
    var BOARD_TIME = 5 * 60 * 1000;
    var BOARD_MAX = 6;

    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    function closest(el, sel) {
        while (el && el.nodeType === 1) {
            if (el.matches ? el.matches(sel) : el.msMatchesSelector(sel)) return el;
            el = el.parentNode;
        }
        return null;
    }
    function onMedia(fn) {
        if (MO.addEventListener) MO.addEventListener('change', fn);
        else if (MO.addListener) MO.addListener(fn);
    }
    function getArea(sec) { return sec ? $('.morenvy-banner-area', sec) : null; }
    function areaReady(area) {
        return !!area && /\binit\b/.test(area.className) && area.style.display !== 'none' && !!area.querySelector('.morenvy-banner');
    }
    /* 메인 01 : 키비주얼 (가운데만 크게, 양옆은 작고 흐리게) */
    var kvDone = false;
    function initKV() {
        var sec = $('.m_sec01');
        var area = getArea(sec);
        if (kvDone || !areaReady(area)) return;
        kvDone = true;
        sec.classList.remove('is_empty');

        var slides = $$('.morenvy-banner', area);
        var N = slides.length;
        var stage = $('.kv_stage', sec);
        var dotsBox = $('.kv_dots', sec);
        var btnPlay = $('.kv_play', sec);
        var btnPause = $('.kv_pause', sec);
        var cur = 0, playing = true, timer = null, lastD = [];

        slides.forEach(function (s, i) {
            $$('video', s).forEach(function (v) {
                v.loop = false;
                v.removeAttribute('loop');
                v.removeAttribute('autoplay');
                v.muted = true;
                v.setAttribute('muted', '');
                v.setAttribute('playsinline', '');
                v.setAttribute('preload', i === 0 ? 'auto' : 'metadata');
                v.pause();
            });
            var b = document.createElement('button');
            b.type = 'button';
            b.textContent = (i + 1) + '번 슬라이드';
            dotsBox.appendChild(b);
        });
        var dots = $$('button', dotsBox);
        if (N < 2) $('.kv_navi', sec).classList.add('hide');

        function scale() {
            if (MO.matches) return;
            var head = document.getElementById('header');
            var hh = head ? head.getBoundingClientRect().height : 72;
            var s = (window.innerHeight - hh - 24 - 16 - 104) / 800;
            sec.style.setProperty('--kv-s', Math.max(0.6, Math.min(1, s)).toFixed(3));
        }
        function dist(i) {
            var d = ((i - cur) % N + N) % N;
            if (d > N / 2) d -= N;
            return d;
        }
        function layout() {
            var mo = MO.matches;
            var s = parseFloat(getComputedStyle(sec).getPropertyValue('--kv-s')) || 1;
            var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
            slides.forEach(function (el, i) {
                var d = N > 1 ? dist(i) : 0;
                var ad = Math.abs(d);
                el.classList.toggle('far', lastD[i] !== undefined && Math.abs(lastD[i] - d) > 1);
                lastD[i] = d;
                if (mo) {
                    el.style.transform = 'translateX(' + (d * 100) + '%)';
                    el.style.opacity = ad <= 1 ? 1 : 0;
                } else {
                    var x = d === 0 ? 0 : (d > 0 ? 1 : -1) * (45.3 + (ad - 1) * 40.8) * rem * s;
                    el.style.transform = 'translateX(' + x.toFixed(1) + 'px) scale(' + (d === 0 ? 1 : 0.8) + ')';
                    el.style.opacity = d === 0 ? 1 : (ad <= 3 ? 0.4 : 0);
                }
                el.style.zIndex = 10 - ad;
                el.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
                $$('a', el).forEach(function (a) { a.setAttribute('tabindex', d === 0 ? '0' : '-1'); });
            });
            requestAnimationFrame(function () { slides.forEach(function (el) { el.classList.remove('far'); }); });
            dots.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
        }
        function activeVideo() { return $('video', slides[cur]); }
        function playMedia() {
            slides.forEach(function (el, i) {
                $$('video', el).forEach(function (v) {
                    if (i === cur && playing) {
                        try { v.currentTime = 0; } catch (err) {}
                        var p = v.play();
                        if (p && p.catch) p.catch(function () {});
                    } else {
                        v.pause();
                    }
                });
            });
        }
        function schedule() {
            clearTimeout(timer);
            if (!playing || N < 2) return;
            var v = activeVideo();
            if (v) {
                var idx = cur;
                var done = function () {
                    v.removeEventListener('ended', done);
                    if (idx === cur && playing) go(cur + 1);
                };
                v.addEventListener('ended', done);
                timer = setTimeout(done, 60000);
            } else {
                timer = setTimeout(function () { go(cur + 1); }, 5000);
            }
        }
        function go(n) {
            cur = ((n % N) + N) % N;
            layout();
            playMedia();
            schedule();
        }
        function setPlaying(on) {
            playing = on;
            btnPlay.classList.toggle('on', on);
            btnPause.classList.toggle('on', !on);
            var v = activeVideo();
            if (v) {
                if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
                else v.pause();
            }
            if (on) schedule(); else clearTimeout(timer);
        }

        btnPlay.addEventListener('click', function () { setPlaying(true); });
        btnPause.addEventListener('click', function () { setPlaying(false); });
        dotsBox.addEventListener('click', function (e) {
            var b = closest(e.target, 'button');
            if (b) go(dots.indexOf(b));
        });

        var startX = null, startY = null, moved = false;
        stage.addEventListener('pointerdown', function (e) { startX = e.clientX; startY = e.clientY; moved = false; });
        stage.addEventListener('pointerup', function (e) {
            if (startX === null) return;
            var dx = e.clientX - startX, dy = e.clientY - startY;
            startX = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) && N > 1) {
                moved = true;
                go(cur + (dx < 0 ? 1 : -1));
            }
        });
        stage.addEventListener('click', function (e) {
            if (moved) { e.preventDefault(); moved = false; return; }
            var i = slides.indexOf(closest(e.target, '.morenvy-banner'));
            if (i > -1 && i !== cur) { e.preventDefault(); go(i); }
        }, true);
        stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

        var rt = null;
        window.addEventListener('resize', function () {
            clearTimeout(rt);
            rt = setTimeout(function () { scale(); layout(); }, 100);
        });
        onMedia(function () { scale(); layout(); });
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) { clearTimeout(timer); var v = activeVideo(); if (v) v.pause(); }
            else if (playing) { playMedia(); schedule(); }
        });

        scale();
        layout();
        playMedia();
        schedule();
    }


    /* 메인 02 : MY PICK (아티스트별 영역 중 하나만 표시) */
    var PICK_KEY = 'my_artist_v1';
    var PICK_TIME = 10 * 60 * 1000;
    var pickDone = false;

    function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim().toUpperCase(); }
    function memberName(sec) {
        var el = $('.member_name', sec);
        return el ? (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30) : '';
    }

    /* 선호 아티스트 : 로그인한 회원 본인의 회원정보 수정 페이지에서 그 항목 값만 꺼냄 (화면에 그리지 않고 이름만 비교) */
    function readMyArtist(field) {
        try {
            var c = JSON.parse(sessionStorage.getItem(PICK_KEY) || 'null');
            if (c && Array.isArray(c.v) && Date.now() - c.t < PICK_TIME) return Promise.resolve(c.v);
        } catch (err) {}
        if (!window.fetch || !window.DOMParser || !window.Promise || !/^add\d{1,2}$/.test(field)) return Promise.resolve([]);
        var prefix = (location.pathname.match(/^\/skin-[a-z0-9_]+(?=\/)/i) || [''])[0];
        return fetch(prefix + '/member/modify.html', {credentials: 'same-origin', cache: 'no-store'})
            .then(function (r) { return r.ok && !r.redirected ? r.text() : ''; })
            .then(function (html) {
                if (!html) return [];
                var doc = new DOMParser().parseFromString(html, 'text/html');
                var vals = [];
                $$('[name="' + field + '"], [name="' + field + '[]"]', doc).forEach(function (el) {
                    var tag = el.tagName.toLowerCase(), type = (el.getAttribute('type') || '').toLowerCase();
                    if (tag === 'select') {
                        $$('option', el).forEach(function (o) { if (o.selected || o.hasAttribute('selected')) vals.push(o.value); });
                    } else if (type === 'checkbox' || type === 'radio') {
                        if (el.checked || el.hasAttribute('checked')) vals.push(el.value);
                    } else if (type !== 'hidden') {
                        vals = vals.concat(String(el.value || el.getAttribute('value') || '').split(','));
                    }
                });
                doc = null;
                vals = vals.map(norm).filter(function (v) { return v && v.length <= 50; }).slice(0, 20);
                try { sessionStorage.setItem(PICK_KEY, JSON.stringify({t: Date.now(), v: vals})); } catch (err) {}
                return vals;
            })
            .catch(function () { return []; });
    }

    function initPick() {
        var sec = $('.m_sec02');
        if (!sec || pickDone) return;
        var groups = $$('.pick_group', sec).filter(function (g) { return areaReady($('.morenvy-banner-area', g)); });
        if (!groups.length) return;
        pickDone = true;
        sec.classList.remove('is_empty');

        var name = memberName(sec);
        var get = name ? readMyArtist(sec.getAttribute('data-field') || 'add1') : Promise.resolve([]);
        get.then(function (mine) {
            var matched = groups.filter(function (g) {
                var t = $('.morenvy-banner .name', g);
                return t && mine.indexOf(norm(t.textContent)) > -1;
            });
            var pool = matched.length ? matched : groups;
            var group = pool[Math.floor(Math.random() * pool.length)];
            var banner = $('.morenvy-banner', group);
            group.classList.add('on');
            banner.classList.add('on');

            if (matched.length) {
                sec.classList.add('is_member');
                var sub = $('.pick_sub', banner);
                var strong = document.createElement('strong');
                strong.textContent = name;
                sub.appendChild(strong);
                sub.appendChild(document.createTextNode(' 님의 최애 아티스트'));
            }

            var ul = $('.pick_prd', banner);
            $$('.pick_src .prd_item', group).slice(0, 6).forEach(function (li) { ul.appendChild(li); });
            if (!ul.children.length) ul.parentNode.removeChild(ul);
            else initPickStrip(ul);
        });
    }

    /* MY PICK : 모바일 상품 줄 (맨 오른쪽 상품만 크게) */
    function initPickStrip(ul) {
        var raf = null;
        function mark() {
            raf = null;
            var lis = $$('.prd_item', ul);
            if (!MO.matches) { lis.forEach(function (li) { li.classList.remove('big'); }); return; }
            var edge = ul.getBoundingClientRect().right - 32;
            var best = null, bestGap = Infinity;
            lis.forEach(function (li) {
                var r = li.getBoundingClientRect();
                var gap = Math.abs(r.right - edge);
                if (r.right <= edge + 40 && gap < bestGap) { best = li; bestGap = gap; }
            });
            lis.forEach(function (li) { li.classList.toggle('big', li === best); });
        }
        function req() { if (!raf) raf = requestAnimationFrame(mark); }
        ul.addEventListener('scroll', req, {passive: true});
        window.addEventListener('resize', req);
        onMedia(req);
        req();
    }


    /* 메인 03 : NOW TRENDING */
    var HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
    var trendDone = false;
    function initTrend() {
        var sec = $('.m_sec03');
        var area = getArea(sec);
        if (trendDone || !areaReady(area)) return;
        trendDone = true;
        sec.classList.remove('is_empty');

        /* 뱃지 색 : "#배경색,#글자색" 만 받음 */
        $$('.artist_badge[data-color]', area).forEach(function (el) {
            var parts = (el.getAttribute('data-color') || '').split(',');
            var bg = (parts[0] || '').trim(), fg = (parts[1] || '').trim();
            if (HEX.test(bg)) el.style.backgroundColor = bg;
            if (HEX.test(fg)) el.style.color = fg;
            el.removeAttribute('data-color');
        });

        var n = $$('.swiper-slide', area).length;
        if (n <= 3) $('.m_arrows', sec).classList.add('hide');
        if (!window.Swiper) return;
        new Swiper($('.trend_slide', sec), {
            slidesPerView: 'auto',
            spaceBetween: 12,
            loop: n > 3,
            loopedSlides: n,
            autoplay: n > 1 ? {delay: 3500, disableOnInteraction: false} : false,
            navigation: {prevEl: $('.m_arrows .prev', sec), nextEl: $('.m_arrows .next', sec)},
            breakpoints: {1025: {spaceBetween: 22}}
        });
    }


    /* 메인 04 : NEW (탭 순서 = 상품진열 순서 · MORE VIEW) */
    var news = {shown: 0, idx: 0, tabsDone: false};
    function newDisplays() { return $$('.m_sec04 .new_lists .prd_display'); }
    function newStep() {
        if (MO.matches) return 4;
        var list = $('.m_sec04 .prd_display.on .prd_list');
        return list ? getComputedStyle(list).gridTemplateColumns.split(' ').length || 5 : 5;
    }
    function newFirst() { return MO.matches ? 4 : newStep() * 2; }
    function renderMore() {
        var sec = $('.m_sec04');
        var display = $('.prd_display.on', sec);
        var lis = display ? $$('.prd_item', display) : [];
        lis.forEach(function (li, i) { li.classList.toggle('hide', i >= news.shown); });
        $('.more_btn', sec).hidden = news.shown >= lis.length;
        var empty = $('.new_empty', sec);
        if (!empty) {
            empty = document.createElement('p');
            empty.className = 'new_empty';
            empty.textContent = '등록된 상품이 없습니다.';
            $('.new_lists', sec).appendChild(empty);
        }
        empty.hidden = lis.length > 0;
    }
    function showDisplay(idx) {
        var sec = $('.m_sec04');
        news.idx = idx;
        newDisplays().forEach(function (d, i) { d.classList.toggle('on', i === idx); });
        $$('.new_tabs .m_tab', sec).forEach(function (t, i) { t.classList.toggle('on', i === idx); });
        news.shown = newFirst();
        renderMore();
    }
    function initNew() {
        var sec = $('.m_sec04');
        if (!sec) return;
        news.shown = newFirst();
        sec.addEventListener('click', function (e) {
            var tab = closest(e.target, '.new_tabs .m_tab');
            if (tab) { showDisplay($$('.new_tabs .m_tab', sec).indexOf(tab)); return; }
            if (closest(e.target, '.more_btn')) { news.shown += newStep(); renderMore(); }
        });
        onMedia(function () { news.shown = Math.max(news.shown, newFirst()); renderMore(); });
        renderMore();
    }
    function initNewTabs() {
        var sec = $('.m_sec04');
        var area = getArea(sec);
        if (news.tabsDone || !areaReady(area)) return;
        news.tabsDone = true;
        var count = newDisplays().length;
        $$('.morenvy-banner', area).forEach(function (b, i) { if (i >= count) b.parentNode.removeChild(b); });
        showDisplay(0);
    }

    /* 메인 05 : FIND YOUR ARTIST */
    var artistDone = false;
    function initArtist() {
        var sec = $('.m_sec05');
        var area = getArea(sec);
        if (artistDone || !areaReady(area)) return;
        artistDone = true;
        sec.classList.remove('is_empty');
        if (!window.Swiper) return;
        new Swiper($('.artist_slide', sec), {
            slidesPerView: 'auto',
            spaceBetween: 12,
            breakpoints: {1025: {spaceBetween: 24}, 1281: {spaceBetween: 28}}
        });
    }


    /* 메인 06 : EVENT & NEWS (게시판 목록 페이지에서 글자·주소만 꺼내 씀) */
    var SAFE_PATH = /^\/(?![\/\\])[^\s"'<>]*$/;
    var SAFE_IMG = /^(https?:)?\/\/[a-z0-9.-]+\/[^\s"'<>]*$|^\/(?![\/\\])[^\s"'<>]*$/i;
    var TYPES = ['event', 'news', 'story'];
    var board = {items: [], swiper: null};

    function cleanItem(it) {
        if (!it || typeof it !== 'object') return null;
        var type = TYPES.indexOf(it.type) > -1 ? it.type : '';
        var href = typeof it.href === 'string' && SAFE_PATH.test(it.href) ? it.href : '';
        var img = typeof it.img === 'string' && SAFE_IMG.test(it.img) ? it.img : '';
        var title = typeof it.title === 'string' ? it.title.slice(0, 120) : '';
        var no = typeof it.no === 'number' && isFinite(it.no) ? it.no : 0;
        if (!type || !href || !title) return null;
        return {type: type, href: href, img: img, title: title, no: no};
    }
    function parseBoard(html, type) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var rows = $$('[class*="xans-board-list-"] li', doc);
        var out = [];
        rows.forEach(function (li) {
            if (out.length >= BOARD_MAX) return;
            var a = li.querySelector('a[href*="read.html"], a[href*="/article/"]');
            if (!a) return;
            var href = (a.getAttribute('href') || '').trim();
            var tEl = (li.querySelector('.subject_txt, .subject, .alink') || a).cloneNode(true);
            $$('span, img, script, style', tEl).forEach(function (x) { x.parentNode.removeChild(x); });
            var title = (tEl.textContent || '').replace(/\s+/g, ' ').trim();
            var imgEl = li.querySelector('img');
            var img = imgEl ? (imgEl.getAttribute('src') || '').trim() : '';
            if (/198x198\.gif$/.test(img)) img = '';
            /* 글 번호 : /article/게시판이름/게시판번호/글번호/ 또는 ?no=글번호 */
            var m = href.match(/\/article\/[^\/]+\/\d+\/(\d+)/) || href.match(/[?&]no=(\d+)/);
            var item = cleanItem({type: type, href: href, img: img, title: title, no: m ? Number(m[1]) : 0});
            if (item) out.push(item);
        });
        return out;
    }
    function boardSources(sec) {
        return $$('.board_tabs .m_tab[data-url]', sec).map(function (t) {
            return {type: t.getAttribute('data-type'), url: (t.getAttribute('data-url') || '').trim()};
        }).filter(function (b) { return TYPES.indexOf(b.type) > -1 && SAFE_PATH.test(b.url); });
    }
    function fetchBoards(sources) {
        try {
            var c = JSON.parse(sessionStorage.getItem(BOARD_KEY) || 'null');
            if (c && Array.isArray(c.items) && Date.now() - c.t < BOARD_TIME) return Promise.resolve(c.items.map(cleanItem).filter(Boolean));
        } catch (err) {}
        if (!window.fetch || !window.DOMParser || !window.Promise) return Promise.resolve([]);
        return Promise.all(sources.map(function (b) {
            return fetch(b.url, {credentials: 'same-origin'})
                .then(function (r) { return r.ok ? r.text() : ''; })
                .then(function (html) { return html ? parseBoard(html, b.type) : []; })
                .catch(function () { return []; });
        })).then(function (lists) {
            var items = [].concat.apply([], lists);
            try { sessionStorage.setItem(BOARD_KEY, JSON.stringify({t: Date.now(), items: items})); } catch (err) {}
            return items;
        });
    }
    function renderBoard(sec, type) {
        var box = $('.board_slide', sec);
        var ul = $('.swiper-wrapper', box);
        var list = board.items.filter(function (it) { return type === 'all' || it.type === type; });
        if (type === 'all') list = list.slice().sort(function (a, b) { return b.no - a.no; });
        list = list.slice(0, BOARD_MAX);

        if (board.swiper) { board.swiper.destroy(true, true); board.swiper = null; }
        while (ul.firstChild) ul.removeChild(ul.firstChild);
        list.forEach(function (it) {
            var li = document.createElement('li');
            li.className = 'swiper-slide';
            var a = document.createElement('a');
            a.setAttribute('href', it.href);
            var imgBox = document.createElement('span');
            imgBox.className = 'img';
            if (it.img) {
                var img = document.createElement('img');
                img.setAttribute('src', it.img);
                img.setAttribute('alt', '');
                img.setAttribute('loading', 'lazy');
                imgBox.appendChild(img);
            }
            var badge = document.createElement('em');
            badge.className = 'badge ' + it.type;
            badge.textContent = it.type.toUpperCase();
            imgBox.appendChild(badge);
            var tit = document.createElement('strong');
            tit.className = 'tit';
            tit.textContent = it.title;
            a.appendChild(imgBox);
            a.appendChild(tit);
            li.appendChild(a);
            ul.appendChild(li);
        });
        $('.board_empty', sec).hidden = list.length > 0;
        box.hidden = !list.length;
        $('.m_arrows', sec).classList.toggle('hide', list.length < 2);
        if (list.length && window.Swiper) {
            board.swiper = new Swiper(box, {
                slidesPerView: 'auto',
                spaceBetween: 12,
                watchOverflow: true,
                navigation: {prevEl: $('.m_arrows .prev', sec), nextEl: $('.m_arrows .next', sec)},
                breakpoints: {1025: {spaceBetween: 24}}
            });
        }
    }
    function initBoard() {
        var sec = $('.m_sec06');
        if (!sec) return;
        sec.addEventListener('click', function (e) {
            var tab = closest(e.target, '.board_tabs .m_tab');
            if (!tab) return;
            $$('.board_tabs .m_tab', sec).forEach(function (t) { t.classList.toggle('on', t === tab); });
            renderBoard(sec, tab.getAttribute('data-type'));
        });
        fetchBoards(boardSources(sec)).then(function (items) {
            board.items = items;
            renderBoard(sec, 'all');
        });
    }


    /* 배너관리자 영역이 그려진 뒤 실행 */
    function runBanners(final) {
        initKV();
        if (final === true) initPick();
        initTrend();
        initNewTabs();
        initArtist();
    }
    function hideEmpty() {
        [['.m_sec01', 'ed2b'], ['.m_sec03', 'e872'], ['.m_sec05', '24e2']].forEach(function (p) {
            var sec = $(p[0]);
            if (sec && !areaReady(getArea(sec))) sec.classList.add('is_empty');
        });
    }
    document.addEventListener('after-morenvy-banner', function () { runBanners(true); });
    document.addEventListener('after-morenvy-banner-area', function () { setTimeout(runBanners, 0); });

    function init() {
        if (!$('.main_wrap')) return;
        initNew();
        initBoard();
        runBanners();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
    window.addEventListener('load', function () {
        runBanners();
        setTimeout(function () { runBanners(true); hideEmpty(); }, 1500);
    });
})();
