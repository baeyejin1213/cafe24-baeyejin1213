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
    /* 진입 인트로 : 크기가 모두 같은 카드가 왼쪽부터 차례로 나타남 → 바로 4칸 휘리릭(오른쪽 → 왼쪽), 그동안 가운데로 오는 첫 슬라이드만 커짐 → done 에서 영상·자동 넘김 시작
       중간에 멈추지 않게, 남은 사진이 나타나는 사이에 다 올 것 같을 때 시작함. 출발까지 예약되면 sent. look(p) = 가운데에서 p칸 떨어진 슬라이드의 모양, flat = 모두 같은 크기일 때 모양 */
    function kvIntro(sec, swiper, N, look, flat, sent, done) {
        var FADE = 300, STEP = 70, MOVE = 1600, EASE = 'cubic-bezier(.45, 0, .15, 1)';
        var first = swiper.activeIndex;
        var end = first + N;  /* 첫 슬라이드의 복제본. 왼쪽 카드가 모자라지 않게 여기까지 간 뒤 원본으로 바꿈 */
        var start = end - Math.min(4, 2 * N - 2);
        var wrap = swiper.wrapperEl, anis = [];
        if (!wrap.animate) { sent(); done(); return; }
        swiper.allowTouchMove = false;
        swiper.slideTo(start, 0, false);
        sec.classList.add('kv_intro');

        function play(el, frames, opt) {
            opt.fill = 'both';
            anis.push(el.animate(frames, opt));
        }
        /* 화면에 보이는 카드(view) = 가운데 양옆으로 half 칸 */
        var cell = swiper.snapGrid[1] - swiper.snapGrid[0];
        var half = Math.max(0, Math.ceil((swiper.width - cell) / 2 / cell - 0.05));
        var view = [], waits = 0, came = 0, all = 0, got = 0;
        var t0 = performance.now(), begun = false, late = false, forced = false, ran = false, n = 0, at = 0;
        var cards = [], goal = null, soon = false;  /* goal = 가운데로 올 첫 슬라이드 */

        swiper.slides.forEach(function (el, i) {
            var a = el.firstElementChild;
            if (a) play(a, [{transform: flat()}, {transform: flat()}], {duration: 1});
            play(el, [{opacity: 1}, {opacity: 1}], {duration: 1});
            if (i < start - half || i > end + half) return;
            /* 사진(유튜브 대표 이미지 포함). 사진 없는 영상 슬라이드는 첫 화면 */
            var imgs = $$('img', el), card = {el: el, ok: false, img: imgs[0]}, one = i < start - half + N;  /* one = 복제본이 아닌 장 */
            if (!imgs.length) $$('video', el).forEach(vdPeek);
            if (one) all++;
            imgs.forEach(function (img) { img.loading = 'eager'; });
            if (i <= start + half) { view.push(card); el.classList.add('kv_wait'); }
            waits++;
            cards.push(card);
            if (i === end) goal = card;
            Promise.all(imgs.length ? imgs.map(imgReady) : $$('video', el).map(videoReady)).then(function () {
                card.ok = true;
                came++;
                if (one) got++;
                el.classList.remove('kv_late');
                check();
            });
            setTimeout(function () { if (!card.ok) el.classList.add('kv_late'); }, 4000);
        });

        function check() {
            if (!begun && (view[0].ok || forced)) {
                /* 지금까지 온 속도로 남은 시간을 어림 (받는 중인 3장은 반쯤 온 것으로). 느리면 카드 간격을 늘려 그만큼 일찍 시작 */
                var net = view[0].img && performance.getEntriesByName(view[0].img.src)[0];
                if (net) t0 = Math.min(t0, net.startTime);
                var rest = all - got, half3 = Math.min(3, rest) / 2;
                var left = (performance.now() - t0) * (rest - half3) / (got + half3 || 1);
                /* 한꺼번에 여러 장 보일 땐 2장까지 남았을 때, 한 장씩 보일 땐(모바일) 다 왔을 때 */
                if ((rest > (view.length > 1 ? 2 : 0) || left > (view.length - 1) * 200) && !late && !forced) return;
                begun = true;
                STEP = Math.max(STEP, Math.min(200, left / Math.max(1, view.length - 1)));
            }
            if (begun) fill();
        }
        /* 사진이 온 카드부터, 왼쪽에서 차례로. 시간표를 미리 브라우저에 맡겨 페이지가 바빠도 안 끊김 */
        function fill() {
            var now = performance.now();
            for (; n < view.length && (view[n].ok || forced); n++) {
                at = n ? Math.max(now, at + STEP) : now;
                var el = view[n].el;
                if (el.firstElementChild) play(el.firstElementChild, [{opacity: 0}, {opacity: 1}], {duration: FADE, delay: at - now, easing: 'ease-out'});
                el.classList.remove('kv_wait');
            }
            if (n < view.length || ran) return;
            if (came < waits && !forced) {
                /* 지나갈 사진이 아직이면 0.2초만 더 기다리고 출발 (늦은 카드는 움직이는 동안 나타남). 첫 슬라이드 사진은 꼭 기다림 */
                if (!soon) { soon = true; setTimeout(function () { late = 'go'; fill(); }, Math.max(0, at - now) + 200); }
                if (late !== 'go' || !goal.ok) return;
                cards.forEach(function (c) { if (!c.ok) c.el.classList.add('kv_late'); });
            }
            ran = true;
            run(Math.max(0, at + FADE * 0.4 - now));  /* 마지막 카드가 나타나는 중에 출발 (처음엔 천천히 움직여서, 다 나타날 때쯤 움직임이 보임) */
        }
        function run(delay) {
            function opt() { return {duration: MOVE, delay: delay, easing: EASE}; }
            play(wrap, [start, end].map(function (i) { return {transform: 'translate3d(' + -swiper.snapGrid[i] + 'px, 0, 0)'}; }), opt());
            swiper.slides.forEach(function (el, i) {
                var l = look(end - i);
                play(el, [{opacity: 1}, {opacity: l.o}], opt());
                if (el.firstElementChild) play(el.firstElementChild, [{transform: flat()}, {transform: l.t}], opt());
            });
            swiper.slideTo(end, 0, false);  /* 아래 점은 처음부터 첫 칸으로 (움직임이 덮고 있어 슬라이드는 안 튐) */
            setTimeout(sent, 50);
            setTimeout(function () {
                swiper.slideTo(first, 0, false);
                anis.forEach(function (ani) { ani.cancel(); });
                sec.classList.remove('kv_intro');
                swiper.allowTouchMove = true;
                done();
            }, delay + MOVE + 30);
        }
        setTimeout(function () { late = late || true; check(); }, 2500);
        setTimeout(function () { forced = true; check(); }, 4000);  /* 사진이 아주 늦어도 여기까지만 */
    }
    function imgReady(img) {
        return new Promise(function (ok) {
            var done = false;
            function fin() { if (!done) { done = true; ok(); } }
            /* complete 가 아니면 = 유튜브 대표 이미지를 작은 것으로 바꿔 끼우는 중 → 다음 load 를 기다림 */
            function dec() { if (!done && img.complete) { if (img.decode) img.decode().then(fin, fin); else fin(); } }
            function err() { if (img.complete) fin(); }
            img.addEventListener('load', dec);
            img.addEventListener('error', err);
            if (img.complete && !img.hasAttribute('data-later-src')) dec();  /* data-later-src = 아직 안 받는 사진 (index.html) */
        });
    }
    /* 영상 첫 화면 : loadeddata 만으론 아직 안 그려져(회색 빈칸) 보일 때가 있어서, 그려진 프레임 신호(requestVideoFrameCallback)까지 기다림 */
    function videoReady(v) {
        return new Promise(function (ok) {
            var done = false;
            function fin() { if (!done) { done = true; ok(); } }
            function drawn() {
                if (v.requestVideoFrameCallback) { v.requestVideoFrameCallback(fin); setTimeout(fin, 500); }
                else fin();
            }
            v.addEventListener('error', fin);
            if (v.readyState >= 2) drawn();
            else v.addEventListener('loadeddata', drawn);
        });
    }
    /* 찰나 영상 첫 화면만 받기 (metadata). #t = 아이폰도 첫 화면을 그리게. 이미지1 이 있는 슬라이드는 그게 첫 화면이라 안 받음 */
    var CHARLLA = 'https://player-api.charlla.io/mp4/';
    function vdPeek(v) {
        var id = v && v.getAttribute('data-charlla');
        if (!id || v.getAttribute('src') || closest(v, '.has_poster')) return;
        v.setAttribute('preload', 'metadata');
        v.setAttribute('src', CHARLLA + id + '#t=0.001');
    }

    /* 메인 01 : 키비주얼 */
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
        var cur = 0, swiper = null, hold = false, moving = false, playT = null;  /* hold = 인트로 중, moving = 막 넘긴 순간 : 영상 재생 안 함 */

        /* 찰나 : 배너의 플레이어(iframe) 대신 같은 영상 파일을 <video> 로 — 넘기면 멈추고 끝나면 다음으로 넘어가게.
           주소에서 영상 ID 만 꺼내 다시 만듦. 영상이 커서(장당 8MB 안팎) 지금 것 → 다음 것 순서로 하나씩 받음 */
        var vdGo = false;  /* 인트로가 출발하기 전엔 사진 먼저 받게 기다림 */
        function frameSrc(f) { return f.getAttribute('data-later-src') || f.getAttribute('src') || ''; }  /* data-later-src = index.html 이 떼어 둔 주소 */
        function chPrep(f, slide) {
            var m = frameSrc(f).match(/^(?:https?:)?\/\/player\.charlla\.io\/([A-Za-z0-9_-]+)(?:[?\/#]|$)/);
            if (!m) return;
            var v = document.createElement('video');
            v.setAttribute('data-charlla', m[1]);
            v.disablePictureInPicture = true;
            v.disableRemotePlayback = true;
            f.parentNode.replaceChild(v, f);  /* 이미지1 이 없으면 화면에 보일 때 첫 화면만 받음 (vdView) */
        }
        function vdLoad(v) {
            var id = v && v.getAttribute('data-charlla');
            if (!id || v.getAttribute('preload') === 'auto') return;
            if (!v.getAttribute('src')) v.setAttribute('src', CHARLLA + id);
            v.setAttribute('preload', 'auto');  /* 첫 화면만 받던 것도 이어서 다 받음 (load() 는 재생 중이면 끊겨서 안 씀) */
        }
        /* 화면에 보이는 카드(+ 양옆 1장)의 첫 화면. loop 복제본도 같이 */
        function vdView() {
            if (!swiper) { slides.forEach(function (s) { $$('video', s).forEach(vdPeek); }); return; }
            var cell = swiper.snapGrid[1] - swiper.snapGrid[0] || 1;
            var near = Math.ceil(swiper.width / cell / 2) + 1;
            swiper.slides.forEach(function (el) {
                if (Math.abs(el.progress) <= near) $$('video', el).forEach(vdPeek);
            });
        }
        /* 지금 영상을 다 준비하면 다음 1장(모바일) · 2장(PC)을 차례로 미리 받음 */
        function vdNear() {
            if (!vdGo) return;
            for (var k = 0; k <= (MO.matches ? 1 : 2) && k < N; k++) {
                var v = $('video', slides[(cur + k) % N]);
                if (!v || v.error) continue;
                vdLoad(v);
                if (v.readyState < 4) return;  /* 준비되면 canplaythrough 에서 다시 부름 */
            }
        }

        /* 유튜브 : 영상 ID 로만 주소를 다시 만들고 명령은 youtube.com 으로만 보냄. loop 복제본엔 이미지만
           재생 전·멈춤엔 등록한 이미지1 (없으면 유튜브 대표 이미지) */
        var YT = 'https://www.youtube.com';
        var yts = [];
        function ytPrep(f, slide, i) {
            var m = frameSrc(f).match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})(?:[?\/#]|$)/);
            if (!m) {  /* 찰나·유튜브가 아닌 플레이어는 원래 주소 그대로 */
                if (f.getAttribute('data-later-src')) f.setAttribute('src', f.getAttribute('data-later-src'));
                return;
            }
            var id = m[1], box = f.parentNode;
            if (!slide.classList.contains('has_poster')) {
                var poster = document.createElement('img');
                poster.className = 'kv_poster';
                poster.setAttribute('alt', '');
                /* 큰 대표 이미지(1280px)부터. 없으면 유튜브가 120px 회색 그림이나 오류를 줘서 그때 hqdefault(480px)로 */
                var small = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
                var swap = function () {
                    if (poster.getAttribute('src') === small || (poster.naturalWidth > 120 && poster.complete)) return;
                    poster.setAttribute('src', small);
                };
                poster.addEventListener('load', swap);
                poster.addEventListener('error', swap);
                poster.setAttribute('src', 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg');
                box.insertBefore(poster, f);
            }
            box.removeChild(f);
            yts.push({f: f, box: box, id: id, slide: slide, i: i, ready: false});
        }
        function ytMount(yt) {
            if (yt.on) return;
            yt.on = true;
            var f = yt.f;
            f.setAttribute('src', YT + '/embed/' + yt.id + '?enablejsapi=1&autoplay=0&mute=1&controls=0&playsinline=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&origin=' + encodeURIComponent(location.origin));
            f.className = 'kv_yt';
            f.setAttribute('tabindex', '-1');
            f.setAttribute('title', '영상');
            f.removeAttribute('allowfullscreen');
            f.addEventListener('load', function () {
                yt.ready = false;
                post(yt, {event: 'listening', id: yt.i, channel: 'widget'});
            });
            yt.box.appendChild(f);
        }
        function post(yt, msg) {
            try { yt.f.contentWindow.postMessage(JSON.stringify(msg), YT); } catch (err) {}
        }
        function ytCmd(yt, func, args) { post(yt, {event: 'command', func: func, args: args || [], id: yt.i, channel: 'widget'}); }
        function ytWant(yt) { return yt.i === cur && !document.hidden && !hold && !moving; }
        function ytApply(yt, restart) {
            if (!yt.ready) return;
            if (ytWant(yt)) {
                if (restart) ytCmd(yt, 'seekTo', [0, true]);
                ytCmd(yt, 'playVideo');
            } else if (!yt.warm) {
                yt.warm = true;  /* 앞부분을 받아 두려고 안 보이게 한 번 틀었다가, 나오기 시작하면 멈춤(아래 message) → 넘겼을 때 바로 나옴 */
                ytCmd(yt, 'playVideo');
            } else {
                ytCmd(yt, 'pauseVideo');
            }
        }
        /* 유튜브 플레이어는 만들 때 화면이 잠깐 멈춤 → 넘기는 손이 멎은 동안에만 하나씩. 지금 슬라이드는 바로, 나머지는 다음 순서대로 미리 만들어 둠 (그 전엔 사진) */
        var ytT = null;
        function ytNear() {
            clearTimeout(ytT);
            var left = yts.filter(function (yt) { return !yt.on; });
            if (!left.length) return;
            left.sort(function (a, b) { return (a.i - cur + N) % N - (b.i - cur + N) % N; });
            ytT = setTimeout(function () { ytMount(left[0]); ytNear(); }, left[0].i === cur ? 150 : 600);
        }
        function ytStop() { clearTimeout(ytT); }
        function activeYT() {
            for (var k = 0; k < yts.length; k++) if (yts[k].i === cur) return yts[k];
            return null;
        }
        window.addEventListener('message', function (e) {
            if (e.origin !== YT || typeof e.data !== 'string') return;
            var yt = null;
            for (var k = 0; k < yts.length; k++) if (yts[k].f.contentWindow === e.source) yt = yts[k];
            if (!yt) return;
            var d;
            try { d = JSON.parse(e.data); } catch (err) { return; }
            if (!d || typeof d !== 'object') return;
            /* 첫 접속엔 onReady 가 iframe load 보다 먼저 와서, load 때 다시 물으면 alreadyInitialized 로만 답함 */
            if (d.event === 'onReady' || d.event === 'alreadyInitialized' || (d.event === 'initialDelivery' && !yt.ready)) {
                yt.ready = true;
                ytApply(yt, true);
            }
            var st = d.info && typeof d.info.playerState === 'number' ? d.info.playerState : (d.event === 'onStateChange' && typeof d.info === 'number' ? d.info : null);
            if (st === null) return;
            /* playerState : 1 재생, 3 버퍼링, 0 끝남 */
            if (st === 1) { yt.warm = true; if (!ytWant(yt)) ytCmd(yt, 'pauseVideo'); }
            yt.slide.classList.toggle('yt_on', (st === 1 || st === 3) && ytWant(yt));
            if (st === 0 && yt.i === cur) mediaEnded(function () { ytApply(yt, true); });
        });

        slides.forEach(function (s, i) {
            /* 이미지1 + 영상 주소 둘 다 있으면 이미지 = 재생 전·멈춤 화면 */
            /* 이미지1 을 비워 두면 배너관리자가 주소 없는 <img> 를 남김 → 빼야 "영상 링크만" 슬라이드로 봄 */
            $$('a > img', s).forEach(function (im) { if (!im.getAttribute('src') && !im.getAttribute('data-later-src')) im.parentNode.removeChild(im); });
            if ($('a > img', s) && $('video, iframe', s)) s.classList.add('has_poster');
            $$('iframe', s).forEach(function (f) { chPrep(f, s); });
            $$('video', s).forEach(function (v) {
                v.loop = false;
                v.removeAttribute('loop');
                v.removeAttribute('autoplay');
                v.muted = true;
                v.setAttribute('muted', '');
                v.setAttribute('playsinline', '');
                if (!v.getAttribute('data-charlla')) v.setAttribute('preload', i === 0 ? 'auto' : 'metadata');
                v.pause();
                videoReady(v).then(function () { v.classList.add('vd_ready'); });  /* 첫 화면이 그려지면 나타남 (main.css) */
                v.addEventListener('canplaythrough', vdNear);
                /* 못 받은 영상은 이미지처럼 5초 뒤 넘김 */
                v.addEventListener('error', function () {
                    s.setAttribute('data-swiper-autoplay', '5000');
                    if (i === cur && autoOn()) { swiper.autoplay.stop(); swiper.autoplay.start(); }
                    vdNear();
                });
                v.addEventListener('playing', function () { s.classList.add('vd_on'); });
                v.addEventListener('pause', function () { s.classList.remove('vd_on'); });
                v.addEventListener('ended', function () {
                    if (i !== cur) return;
                    mediaEnded(function () { try { v.currentTime = 0; } catch (err) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); });
                });
            });
            $$('iframe', s).forEach(function (f) { ytPrep(f, s, i); });
            /* 영상은 끝나면 넘김. 끝남 신호가 안 올 때만 이 시간 뒤 */
            if ($('video', s)) s.setAttribute('data-swiper-autoplay', '60000');
            else if (yts.length && yts[yts.length - 1].slide === s) s.setAttribute('data-swiper-autoplay', '180000');
        });
        if (N < 2) $('.kv_navi', sec).classList.add('hide');

        var px = 10;  /* 1rem 의 화면 크기(--kv-s 반영). 끄는 동안 매번 재면 느려서 크기가 바뀔 때만 잼 */
        function scale() {
            if (MO.matches) { sec.style.removeProperty('--kv-s'); return; }
            var head = document.getElementById('header');
            var hh = head ? head.getBoundingClientRect().height : 72;
            var s = (window.innerHeight - hh - 24 - 16 - 104) / 800;
            sec.style.setProperty('--kv-s', Math.max(0.6, Math.min(1, s)).toFixed(3));
            px = unit();
        }
        function unit() {
            var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
            var s = parseFloat(getComputedStyle(sec).getPropertyValue('--kv-s')) || 1;
            return rem * s;
        }
        function gap() { return MO.matches ? 0 : Math.round(4.8 * px); }

        /* 칸은 모두 36rem, 가운데만 안쪽(a)을 1.25배. p = 가운데에서 떨어진 칸 수(지나간 쪽이 +), t 안쪽 모양 · o 진하기
           모바일은 한 장씩 꽉 차게 보여서 인트로 때만 씀 */
        function look(p) {
            var ap = Math.abs(p), t = Math.min(ap, 1);
            if (MO.matches) return {t: 'scale(' + (1 - 0.125 * t).toFixed(4) + ')', o: 1};
            return {
                t: 'translateX(' + ((p > 0 ? -1 : 1) * 4.5 * px * t).toFixed(1) + 'px) scale(' + (1.25 - 0.25 * t).toFixed(4) + ')',
                o: ap <= 1 ? (1 - 0.6 * t).toFixed(3) : (ap <= 3 ? 0.4 : Math.max(0, 0.4 * (4 - ap)).toFixed(3))
            };
        }
        /* 인트로에서 모두 같은 크기일 때 */
        function flat() { return MO.matches ? 'scale(.875)' : 'translateX(0px) scale(1)'; }
        function effect(sw) {
            var mo = MO.matches;
            for (var k = 0; k < sw.slides.length; k++) {
                var el = sw.slides[k], a = el.firstElementChild, p = el.progress || 0, l = look(p);
                if (a) a.style.transform = mo ? '' : l.t;
                el.style.opacity = mo ? '' : l.o;
                el.style.zIndex = mo ? '' : 10 - Math.round(Math.abs(p));
            }
        }
        /* 이동은 .7초, 커지고 작아지는 건 .5초 (easing 은 main.css) */
        function speed(sw, ms) {
            ms = Math.min(ms, 500);
            for (var k = 0; k < sw.slides.length; k++) {
                var el = sw.slides[k], a = el.firstElementChild;
                el.style.transitionDuration = ms + 'ms';
                if (a) a.style.transitionDuration = ms + 'ms';
            }
        }

        function activeVideo() { return $('video', slides[cur]); }
        function playMedia() {
            slides.forEach(function (el, i) {
                $$('video', el).forEach(function (v) {
                    if (i === cur && !document.hidden && !hold && !moving) {
                        vdLoad(v);
                        try { v.currentTime = 0; } catch (err) {}
                        var p = v.play();
                        if (p && p.catch) p.catch(function () {});
                    } else {
                        v.pause();
                    }
                });
            });
            yts.forEach(function (yt) { ytApply(yt, true); });
        }
        function next() { if (swiper) swiper.slideNext(); }
        function autoOn() { return !!(swiper && swiper.autoplay && swiper.autoplay.running); }
        function mediaEnded(replay) {
            if (autoOn() && N > 1) next();
            else replay();
        }
        function onChange() {
            cur = swiper ? swiper.realIndex : 0;
            slides.forEach(function (el, i) {
                el.setAttribute('aria-hidden', i === cur ? 'false' : 'true');
                $$('a', el).forEach(function (a) { a.setAttribute('tabindex', i === cur ? '0' : '-1'); });
            });
            /* 이전 영상은 바로 멈추고, 새 영상은 넘어가는 중(0.2초 뒤)에 재생. 유튜브는 만들 때 끊겨서 거의 다 넘어간 0.4초 뒤 (연달아 넘기면 마지막 것만) */
            clearTimeout(playT);
            moving = !!swiper && !hold;
            playMedia();
            if (moving) playT = setTimeout(function () { moving = false; playMedia(); vdNear(); }, activeVideo() ? 200 : 400);
        }
        /* 밝은 버튼(.on) = 지금 누를 수 있는 쪽 */
        function setPlaying(on) {
            btnPlay.classList.toggle('on', !on);
            btnPause.classList.toggle('on', on);
            if (!swiper || !swiper.autoplay) return;
            if (on) swiper.autoplay.start(); else swiper.autoplay.stop();
        }

        scale();
        if (window.Swiper && N > 1) {
            swiper = new Swiper(stage, {
                slidesPerView: 'auto',
                centeredSlides: true,
                loop: true,
                loopedSlides: N,
                spaceBetween: gap(),
                speed: 700,
                watchSlidesProgress: true,
                grabCursor: true,
                autoplay: {delay: 5000, disableOnInteraction: false},
                pagination: {
                    el: dotsBox,
                    clickable: true,
                    bulletClass: 'kv_dot',
                    bulletActiveClass: 'on',
                    renderBullet: function (i, cls) { return '<button type="button" class="' + cls + '">' + (i + 1) + '번 슬라이드</button>'; }
                },
                on: {progress: effect, setTransition: speed}
            });
            $$('.swiper-slide-duplicate video', stage).forEach(function (v) {
                v.removeAttribute('autoplay');
                v.pause();
                videoReady(v).then(function () { v.classList.add('vd_ready'); });  /* 복제본도 첫 화면이 그려지면 나타남 */
            });
            swiper.on('realIndexChange', onChange);
            swiper.on('slideChangeTransitionStart', vdView);
            swiper.on('touchStart', ytStop);
            swiper.on('touchEnd', function () { if (!hold) ytNear(); });
            swiper.on('transitionStart', ytStop);
            /* 한 바퀴 돌면 복제본에 멈춤(복제본 영상은 재생 안 됨) → 같은 모양의 원본으로 바로 옮김 */
            swiper.on('transitionEnd', function () {
                var el = swiper.slides[swiper.activeIndex];
                if (!hold && el && /\bswiper-slide-duplicate\b/.test(el.className)) swiper.loopFix();
                if (!hold) ytNear();
            });
            stage.addEventListener('click', function (e) {
                var el = closest(e.target, '.swiper-slide');
                if (!el || /\bswiper-slide-active\b/.test(el.className)) return;
                e.preventDefault();
                if (hold) return;
                swiper.slideToLoop(Number(el.getAttribute('data-swiper-slide-index')) || 0);
            }, true);
        } else {
            stage.classList.add('kv_single');
        }
        /* 앞의 10장은 인트로가 도는 동안 한꺼번에 만들어 둠 — 넘기는 사이에 만들면 끊기고, 더 일찍 만들면 사진이 늦게 옴 (더 많으면 나머지는 ytNear) */
        function ytFirst() { vdGo = true; vdView(); vdNear(); yts.forEach(function (yt) { if (yt.i < 10) ytMount(yt); }); }

        btnPlay.addEventListener('click', function () { setPlaying(true); });
        btnPause.addEventListener('click', function () { setPlaying(false); });

        function relayout() {
            scale();
            if (!swiper) return;
            swiper.params.spaceBetween = gap();
            swiper.update();
            effect(swiper);
        }
        var rt = null;
        window.addEventListener('resize', function () {
            clearTimeout(rt);
            rt = setTimeout(relayout, 100);
        });
        onMedia(relayout);
        document.addEventListener('visibilitychange', function () {
            var v = activeVideo(), yt = activeYT();
            if (document.hidden) { if (v) v.pause(); if (yt) ytCmd(yt, 'pauseVideo'); }
            else if (!hold && !moving) { if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } if (yt) ytApply(yt, false); }
        });

        /* 인트로가 돌면 끝날 때까지 자동 넘김을 멈춰 둠 (일시정지 버튼이 켜져 있을 때만 다시 시작) */
        hold = !!swiper && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (hold) {
            if (autoOn()) swiper.autoplay.stop();
            kvIntro(sec, swiper, N, look, flat, ytFirst, function () {
                hold = false;
                if (btnPause.classList.contains('on') && swiper.autoplay) swiper.autoplay.start();
                playMedia();
                setTimeout(function () { if (!swiper.animating) ytNear(); }, 600);
            });
        } else {
            ytFirst();
            ytNear();
        }
        onChange();
    }


    /* 메인 02 : MY PICK */
    var PICK_KEY = 'my_artist_v2';
    /* 저장값엔 회원 이름 대신 알아볼 수 없는 짧은 값만 (계정이 바뀌었는지 비교용) */
    function nameKey(s) { var h = 5381; s = String(s || ''); for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
    var PICK_TIME = 10 * 60 * 1000;
    var pickDone = false;

    function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim().toUpperCase(); }
    function memberName(sec) {
        var el = $('.member_name', sec);
        return el ? (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30) : '';
    }
    function waitName(sec) {
        return new Promise(function (done) {
            var tries = 0;
            (function check() {
                var n = memberName(sec);
                if (n || tries++ >= 20) done(n);
                else setTimeout(check, 100);
            })();
        });
    }

    /* 선호 아티스트 : 본인 회원정보 수정 페이지에서 그 항목 값만 꺼냄 */
    function fetchMyArtist(field) {
        if (!window.fetch || !window.DOMParser || !window.Promise || !/^add\d{1,2}$/.test(field)) return Promise.resolve([]);
        /* 미리보기에선 카페24 가 이 주소에 /skin-skinN 을 알아서 붙임 — 직접 붙이면 두 번 붙어 404 */
        return fetch('/member/modify.html', {credentials: 'same-origin', cache: 'no-store'})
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
                return vals.map(norm).filter(function (v) { return v && v.length <= 50; }).slice(0, 20);
            })
            .catch(function () { return []; });
    }

    /* 선호 아티스트 읽기 : 페이지가 뜨자마자 시작(MY PICK 준비를 기다리지 않음). 회원정보 받기와 이름 기다리기를 동시에 */
    var pickRead = null;
    function startPickRead() {
        if (pickRead) return pickRead;
        var sec = $('.m_sec02');
        /* 로그인 여부 = Layout_statelogon 자리(.member_name)가 있는지 (비로그인이면 카페24가 지움) */
        if (!sec || !$('.member_name', sec)) {
            try { sessionStorage.removeItem(PICK_KEY); } catch (err) {}
            return (pickRead = Promise.resolve({name: '', mine: []}));
        }
        var now = memberName(sec);
        try {
            var c = JSON.parse(sessionStorage.getItem(PICK_KEY) || 'null');
            if (now && c && c.n === nameKey(now) && Array.isArray(c.v) && c.v.length && Date.now() - c.t < PICK_TIME) {
                return (pickRead = Promise.resolve({name: now, mine: c.v}));
            }
        } catch (err) {}
        pickRead = Promise.all([waitName(sec), fetchMyArtist(sec.getAttribute('data-field') || 'add1')]).then(function (r) {
            /* 빈 결과는 저장하지 않음 */
            if (r[1].length) { try { sessionStorage.setItem(PICK_KEY, JSON.stringify({t: Date.now(), n: nameKey(r[0]), v: r[1]})); } catch (err) {} }
            return {name: r[0], mine: r[1]};
        });
        return pickRead;
    }
    /* MY PICK 배너 영역이 모두 그려졌는지 (배너관리자 완료 신호를 놓쳤을 때 대신 확인) */
    function pickAreasReady() {
        var areas = $$('.m_sec02 .pick_group .morenvy-banner-area, .m_sec02 .pick_artist');
        return areas.length > 0 && areas.every(function (a) { return /\binit\b/.test(a.className) || a.style.display === 'none'; });
    }

    function initPick() {
        var sec = $('.m_sec02');
        if (!sec || pickDone) return;
        var groups = $$('.pick_group', sec).filter(function (g) { return areaReady($('.morenvy-banner-area', g)); });
        if (!groups.length) return;
        pickDone = true;
        sec.classList.remove('is_empty');

        var name = '';
        startPickRead().then(function (res) {
            name = res.name;
            var mine = res.mine;
            var matched = groups.filter(function (g) {
                var t = $('.morenvy-banner .name', g);
                return t && mine.indexOf(norm(t.textContent)) > -1;
            });
            var pool = matched.length ? matched : groups;
            var group = pool[Math.floor(Math.random() * pool.length)];
            var banner = $('.morenvy-banner', group);

            /* 선호 아티스트 없음(비회원 포함) : 아티스트 탭 + 좌우 화살표로 바꿔 보기 */
            if (!matched.length) {
                sec.classList.add('is_guest');
                initPickGuest(sec, groups, group);
                return;
            }
            showPickGroup(group);

            if (matched.length) {
                sec.classList.add('is_member');
                var sub = $('.pick_sub', banner);
                name = name || memberName(sec);
                if (name) {
                    var strong = document.createElement('strong');
                    strong.textContent = name;
                    sub.appendChild(strong);
                    sub.appendChild(document.createTextNode(' 님의 최애 아티스트'));
                } else {
                    sub.appendChild(document.createTextNode('나의 최애 아티스트'));
                }
            }
        });
    }

    /* 아티스트 하나 보이기 : 상품은 처음 보일 때 한 번만 옮겨 담음 (숨긴 채로 Swiper 를 만들면 크기가 0) */
    function showPickGroup(group) {
        var sec = closest(group, '.m_sec02');
        var banner = $('.morenvy-banner', group);
        $$('.pick_group.on, .pick_group .morenvy-banner.on', sec).forEach(function (el) { el.classList.remove('on'); });
        group.classList.add('on');
        banner.classList.add('on');
        if (group.getAttribute('data-built')) return;
        group.setAttribute('data-built', '1');
        var ul = $('.pick_prd', banner);
        if (!ul) return;
        $$('.pick_src .prd_item', group).forEach(function (li) { ul.appendChild(li); });
        if (!ul.children.length) ul.parentNode.removeChild(ul);
        else if (ul.children.length > 1) initPickModes(ul);
        else initPickStrip(ul);
    }

    function initPickGuest(sec, groups, first) {
        var tabs = $('.pick_tabs', sec);
        if (!tabs) { showPickGroup(first); return; }
        var arrows = document.createElement('div');
        arrows.className = 'm_arrows pick_arrows';
        arrows.innerHTML = '<button type="button" class="prev" title="이전 아티스트"></button><button type="button" class="next" title="다음 아티스트"></button>';
        if (groups.length < 2) arrows.classList.add('hide');
        var btns = [];

        function go(i) {
            i = (i + groups.length) % groups.length;
            showPickGroup(groups[i]);
            btns.forEach(function (b, k) {
                b.classList.toggle('on', k === i);
                b.setAttribute('aria-selected', k === i ? 'true' : 'false');
                b.tabIndex = k === i ? 0 : -1;
            });
            var body = $('.morenvy-banner.on .pick_body', groups[i]);
            if (body) body.appendChild(arrows);
            /* 모바일 : 고른 탭이 가로 스크롤 안에 보이게 */
            var b = btns[i];
            if (tabs.mSwipe && tabs.classList.contains('swiper-initialized')) tabs.mSwipe(i);
            else if (b && tabs.scrollWidth > tabs.clientWidth) {
                var left = b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2;
                try { tabs.scrollTo({left: left, behavior: 'smooth'}); } catch (err) { tabs.scrollLeft = left; }
            }
            cur = i;
        }
        var cur = 0;

        /* 아티스트 사진·이름 = 배너 [공통 : 아티스트] (사이드바·아티스트 선택 팝업과 같은 배너, 타이틀로 맞춤)
           탭 순서도 그 배너 순서. 그 배너에 없는 아티스트는 뒤에 두고 큰 이미지를 잘라 씀 */
        var artists = {}, order = [];
        $$('.pick_artist .morenvy-banner', sec).forEach(function (li) {
            var key = norm(li.getAttribute('data-name'));
            var im = $('img', li);
            var src = im ? (im.getAttribute('src') || '').trim() : '';
            if (!key || artists[key]) return;
            artists[key] = {name: (li.getAttribute('data-name') || '').replace(/\s+/g, ' ').trim(), src: /^(https?:)?\/\/|^\/(?!\/)/.test(src) ? src : ''};
            order.push(key);
        });
        function groupKey(g) { var t = $('.morenvy-banner .name', g); return t ? norm(t.textContent) : ''; }
        groups = groups.slice().sort(function (a, b) {
            var ia = order.indexOf(groupKey(a)), ib = order.indexOf(groupKey(b));
            return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
        });

        groups.forEach(function (g, i) {
            var banner = $('.morenvy-banner', g);
            var nameEl = $('.name', banner);
            var art = artists[groupKey(g)];
            var vis = $('.pick_visual img', banner);
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pick_tab';
            b.setAttribute('role', 'tab');
            var ph = document.createElement('span');
            ph.className = 'ph';
            var src = art && art.src ? art.src : (vis ? vis.getAttribute('data-later-src') || vis.currentSrc || vis.src : '');
            if (src) {
                var img = document.createElement('img');
                img.src = src;
                img.alt = '';
                img.loading = 'lazy';
                if (!(art && art.src)) img.className = 'crop';
                ph.appendChild(img);
            }
            var nm = document.createElement('span');
            nm.className = 'nm';
            nm.textContent = art && art.name ? art.name : (nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '');
            b.appendChild(ph);
            b.appendChild(nm);
            b.addEventListener('click', function () { go(i); });
            tabs.appendChild(b);
            btns.push(b);
        });
        /* 키보드 : 좌우 화살표로 탭 이동 */
        tabs.addEventListener('keydown', function (e) {
            var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            go(cur + d);
            btns[cur].focus();
        });
        if (window.mSwipeRow) window.mSwipeRow(tabs, '(max-width: 1280px)');
        $('.prev', arrows).addEventListener('click', function () { go(cur - 1); });
        $('.next', arrows).addEventListener('click', function () { go(cur + 1); });
        go(groups.indexOf(first));
    }

    /* MY PICK 상품 : li 는 복제하지 않고 옮기기만 함(클릭 집계 유지) */
    function initPickModes(ul) {
        var items = $$('.prd_item', ul);
        var body = closest(ul, '.pick_body');
        var pages = null, pageSw = null, strip = null, stripSw = null;

        function buildPages() {
            if (pages || !window.Swiper || items.length <= 6) return;
            pages = document.createElement('div');
            pages.className = 'pick_pages swiper';
            var wrap = document.createElement('div');
            wrap.className = 'swiper-wrapper';
            pages.appendChild(wrap);
            for (var i = 0; i < items.length; i += 3) {
                var page = document.createElement('ul');
                page.className = 'pick_prd pick_col swiper-slide';
                items.slice(i, i + 3).forEach(function (li) { page.appendChild(li); });
                wrap.appendChild(page);
            }
            ul.parentNode.insertBefore(pages, ul);
            ul.hidden = true;
            pageSw = new Swiper(pages, {slidesPerView: 2, spaceBetween: Math.round((parseFloat(getComputedStyle(document.documentElement).fontSize) || 10) * 1.2), speed: 500, grabCursor: true});
        }
        function dropPages() {
            if (!pages) return;
            if (pageSw) { pageSw.destroy(true, true); pageSw = null; }
            items.forEach(function (li) { ul.appendChild(li); });
            pages.parentNode.removeChild(pages);
            pages = null;
            ul.hidden = false;
        }

        /* 모바일 : active = 맨 오른쪽 큰 칸 */
        var SLOTS = 6;
        var VIS = Math.min(SLOTS, items.length);
        /* 폭 0(숨긴 채 만들어짐)이면 시안 폭으로 셈 — 보이면 refit 이 다시 맞춤 */
        function unitPx() { var w = body ? body.getBoundingClientRect().width : 0; return w ? w / 358 : 1; }
        function offsetBefore() { var u = unitPx(); return Math.round(u * 22 + u * 48 * (SLOTS - 1)); }
        /* 스와이프 중 매 프레임 불림 → 칸 폭은 한 번만 재고(쓰고 읽기를 번갈아 하면 칸마다 레이아웃 계산), 바뀐 값만 씀.
           멀리 있는 칸(복제 포함 최대 120칸)은 안 보이게(visibility) 해서 그리지 않음 */
        function stripEffect(sw) {
            var step = sw.fxStep || (sw.fxStep = (sw.slides[0] && sw.slides[0].offsetWidth) || 1);
            var off = (sw.params.slidesOffsetBefore || 0) / step;
            for (var k = 0; k < sw.slides.length; k++) {
                var el = sw.slides[k], fx = el.fx || (el.fx = {th: el.querySelector('.thumb')});
                /* q : 큰 칸에서 떨어진 칸 수 (+ 왼쪽, - 오른쪽). progress 는 앞 여백만큼 밀려 있어 되돌림 */
                var q = Math.round(((el.progress || 0) + off) * 1000) / 1000;
                if (Math.abs(q) < 0.05) q = 0;
                var far = q <= -1 || q >= VIS;
                var op = far ? '0' : String(q < 0 ? +(1 + q).toFixed(3) : (q > VIS - 1 ? +(VIS - q).toFixed(3) : 1));
                var z = far ? '0' : String(100 - Math.round(Math.abs(q) * 10));
                var sc = 'scale(' + (1 + 0.25 * Math.max(0, 1 - Math.abs(q))).toFixed(4) + ')';
                var big = Math.abs(q) < 0.5;
                if (fx.op !== op) { el.style.opacity = op; el.style.visibility = far ? 'hidden' : ''; fx.op = op; }
                if (fx.z !== z) { el.style.zIndex = z; fx.z = z; }
                if (fx.th && fx.sc !== sc) { fx.th.style.transform = sc; fx.sc = sc; }
                if (fx.big !== big) { el.classList.toggle('big', big); fx.big = big; }
            }
        }
        function stripSpeed(sw, ms) {
            for (var k = 0; k < sw.slides.length; k++) {
                var el = sw.slides[k], th = el.querySelector('.thumb');
                el.style.transitionDuration = ms + 'ms';
                if (th) th.style.transitionDuration = ms + 'ms';
            }
        }
        function buildStrip() {
            if (strip || !window.Swiper) return;
            strip = document.createElement('div');
            strip.className = 'pick_strip swiper';
            ul.parentNode.insertBefore(strip, ul);
            strip.appendChild(ul);
            ul.classList.add('swiper-wrapper');
            items.forEach(function (li) { li.classList.remove('big'); li.classList.add('swiper-slide'); });
            stripSw = new Swiper(strip, {
                slidesPerView: 'auto',
                loop: true,
                loopedSlides: items.length,
                slidesOffsetBefore: offsetBefore(),
                speed: 500,
                grabCursor: true,
                watchSlidesProgress: true,
                on: {progress: stripEffect, setTransition: stripSpeed}
            });
            stripEffect(stripSw);
        }
        function dropStrip() {
            if (!strip) return;
            if (stripSw) { stripSw.destroy(true, true); stripSw = null; }
            ul.classList.remove('swiper-wrapper');
            items.forEach(function (li) {
                li.classList.remove('swiper-slide', 'big');
                li.style.transform = li.style.zIndex = li.style.opacity = li.style.visibility = li.style.transitionDuration = '';
                li.fx = null;
                var th = li.querySelector('.thumb');
                if (th) th.style.transform = th.style.transitionDuration = '';
            });
            strip.parentNode.insertBefore(ul, strip);
            strip.parentNode.removeChild(strip);
            strip = null;
        }

        function apply() {
            if (MO.matches) { dropPages(); buildStrip(); }
            else { dropStrip(); buildPages(); }
        }
        onMedia(apply);
        /* 줄 위치 다시 맞춤 : 화면 크기가 바뀔 때 + 사진 영역 폭이 바뀔 때(숨긴 채 만들어졌다가 보일 때 등) */
        var rt = null;
        function refit() {
            clearTimeout(rt);
            rt = setTimeout(function () {
                if (!stripSw || !body || !body.offsetWidth) return;
                stripSw.fxStep = 0;  /* 칸 폭 다시 재기 */
                stripSw.params.slidesOffsetBefore = offsetBefore();
                stripSw.update();
                stripSw.slideToLoop(stripSw.realIndex, 0, false);
                stripEffect(stripSw);
            }, 100);
        }
        window.addEventListener('resize', refit);
        if (body && window.ResizeObserver) new ResizeObserver(refit).observe(body);
        apply();
    }

    function initPickStrip(ul) {
        var lis = $$('.prd_item', ul);
        lis.forEach(function (li, i) { li.classList.toggle('big', i === lis.length - 1); });
    }


    /* 메인 03 : NOW TRENDING */
    var trendDone = false;
    function initTrend() {
        var sec = $('.m_sec03');
        var area = getArea(sec);
        if (trendDone || !areaReady(area)) return;
        trendDone = true;
        sec.classList.remove('is_empty');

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


    /* 메인 04 : NEW */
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
        if (news.tabSw) news.tabSw.slideTo(idx);  /* 고른 탭이 화면 밖이면 보이게 */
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
        newTabSwiper(area);
        /* 진열 번호가 틀리면 카페24가 진열을 지워서, 짝이 없는 탭은 빈 안내 */
        showDisplay(0);
    }

    /* NEW 탭 한 줄 넘김 : 배너관리자가 그린 .morenvy-banner 를 swiper-wrapper 로 감쌈 (Swiper 없으면 CSS 가로 스크롤 그대로) */
    function newTabSwiper(area) {
        if (!window.Swiper) return;
        var wrapEl = document.createElement('div');
        wrapEl.className = 'swiper-wrapper';
        $$('.morenvy-banner', area).forEach(function (b) { b.classList.add('swiper-slide'); wrapEl.appendChild(b); });
        area.appendChild(wrapEl);
        area.classList.add('swiper');
        news.tabSw = new Swiper(area, {
            slidesPerView: 'auto',
            spaceBetween: 8,
            watchOverflow: true,
            grabCursor: true,
            breakpoints: {1025: {spaceBetween: 16}}
        });
        /* 키보드로 화면 밖 탭에 오면 그 탭까지 넘김 (브라우저가 상자를 직접 스크롤한 것은 되돌림) */
        area.addEventListener('focusin', function (e) {
            var s = closest(e.target, '.swiper-slide');
            area.scrollLeft = 0;
            if (s) news.tabSw.slideTo($$('.swiper-slide', area).indexOf(s));
        });
    }

    /* 메인 05 : FIND YOUR ARTIST */
    var artistDone = false;
    function initArtist() {
        var sec = $('.m_sec05');
        var area = getArea(sec);
        if (artistDone || !areaReady(area)) return;
        artistDone = true;
        sec.classList.remove('is_empty');
        /* 사진 뒤 빛(.glow) — 색은 사진 평균색 */
        $$('.morenvy-banner > a', area).forEach(function (a) {
            var g = document.createElement('span');
            g.className = 'glow';
            a.insertBefore(g, a.firstChild);
            glowColor(a);
        });
        if (!window.Swiper) return;
        new Swiper($('.artist_slide', sec), {
            slidesPerView: 'auto',
            spaceBetween: 12,
            breakpoints: {1025: {spaceBetween: 24}, 1281: {spaceBetween: 28}}
        });
    }
    /* 사진 평균색 → --glow (다른 도메인 사진이라 못 읽으면 CSS 기본 색) */
    function glowColor(a) {
        var img = $('.img img', a);
        if (!img) return;
        function run() {
            try {
                var c = document.createElement('canvas'), x = c.getContext('2d'), r = 0, g = 0, b = 0;
                c.width = c.height = 8;
                x.drawImage(img, 0, 0, 8, 8);
                var d = x.getImageData(0, 0, 8, 8).data, n = d.length / 4;
                for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
                /* 검정 바탕에서 티 나게 : 가장 밝은 채널이 255 가 되도록 밝힘 */
                var k = 255 / Math.max(r / n, g / n, b / n, 1);
                a.style.setProperty('--glow', 'rgba(' + Math.round(r / n * k) + ',' + Math.round(g / n * k) + ',' + Math.round(b / n * k) + ',.9)');
            } catch (err) {}
        }
        if (img.complete && img.naturalWidth) run();
        else img.addEventListener('load', run);
    }


    /* 메인 06 : EVENT & NEWS */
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
            var tEl = (li.querySelector('.subject_txt') || li.querySelector('.subject, .alink') || a).cloneNode(true);  /* .subject 안에 .subject_txt 가 있어서 바깥을 먼저 잡으면 제목이 지워짐 */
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
            /* 빈 결과는 기억하지 않음 (한 번 비면 5분 동안 계속 비어 보임) */
            if (items.length) { try { sessionStorage.setItem(BOARD_KEY, JSON.stringify({t: Date.now(), items: items})); } catch (err) {} }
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
            var more = document.createElement('span');
            more.className = 'more';
            more.textContent = 'MORE';
            imgBox.appendChild(more);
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
                grabCursor: true,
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
        if (final === true || pickAreasReady()) initPick();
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

    /* 상품 가격 "원" 빼기 (mcommon.js) */
    function stripWon() {
        if (window.mStripWon) window.mStripWon($('.main_wrap'));
    }

    function init() {
        if (!$('.main_wrap')) return;
        startPickRead();
        stripWon();
        /* 슬라이드 안 링크·이미지를 브라우저가 파일처럼 끌어가면 Swiper 드래그가 끊김 */
        $('.main_wrap').addEventListener('dragstart', function (e) {
            if (closest(e.target, '.swiper')) e.preventDefault();
        });
        initNew();
        initBoard();
        runBanners();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
    window.addEventListener('load', function () {
        stripWon();
        runBanners();
        setTimeout(function () { runBanners(true); hideEmpty(); }, 1500);
    });
})();
