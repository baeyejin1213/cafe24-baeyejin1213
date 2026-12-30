$(document).ready(function () {

    /* 추천상품 · 신상품 */
    $('.list_slide .swiper').each(function () {
        var $box = $(this).closest('.list_slide');
        if (!$(this).find('.prdList > li').length) { $box.addClass('displaynone'); return; }
        new Swiper(this, {
            slidesPerView: 1.6,
            spaceBetween: 12,
            grabCursor: true,
            observer: true,
            observeParents: true,
            breakpoints: {
                600: {slidesPerView: 2.6, spaceBetween: 12},
                900: {slidesPerView: 3.4, spaceBetween: 20},
                1440: {slidesPerView: 4.4, spaceBetween: 20}
            }
        });
    });


    /* 상단 이미지 없으면 list_ban 숨기기 */
    if (jQuery(".list_ban .product_top_image img").length === 0) {
        jQuery(".list_ban").addClass("displaynone");
    }


    /* 하위 분류 탭 */
    var swiperTitleTab = null;

    function initOrDestroySwiper() {
        var $swiperContainer = $('.swiper_title_tab');
        if ($swiperContainer.length === 0) return;

        if (window.innerWidth < 1025) {
            if (!swiperTitleTab) {
                swiperTitleTab = new Swiper('.swiper_title_tab', {
                    slidesPerView: 'auto',
                    spaceBetween: 16,
                    watchOverflow: true
                });
            }
        } else if (swiperTitleTab) {
            swiperTitleTab.destroy(true, true);
            swiperTitleTab = null;
        }
    }

    if (jQuery('.swiper_title_tab .swiper-slide').length > 0) {
        jQuery('.swiper_title_tab').addClass('default');
    }

    initOrDestroySwiper();
    $(window).on('resize', initOrDestroySwiper);

});


/* ---------------------------------------------------------
    분류 목록
------------------------------------------------------------ */
(function () {
    var wrap = null;
    var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

    /* 분류 이름 : 태그·특수문자는 글자로만 */
    function plain(s) {
        var d = new DOMParser().parseFromString('<body>' + String(s == null ? '' : s), 'text/html');
        return (d.body.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function curCate() {
        var m = location.search.match(/[?&]cate_no=(\d+)/) || location.pathname.match(/\/category\/[^\/]+\/(\d+)/);
        return m ? m[1] : '';
    }

    function setTitle(name) {
        if (!name) return;
        each(document.querySelectorAll('.list_cate .cate_name, #header .h_page .cate_name'), function (el) { el.textContent = name; });
    }

    /* 모바일 : 분류 이름을 상단 헤더 자리에 */
    function headTitle() {
        var t = wrap.querySelector('.cate_title'), left = document.querySelector('#header.h_type02 .h_left');
        if (!t || !left || left.querySelector('.h_page')) return;
        var c = t.cloneNode(true);
        c.className = 'h_page';
        left.insertBefore(c, left.firstChild);
    }

    /* 끌어 넘길 때 링크·이미지가 파일처럼 끌려가지 않게 */
    function noDrag(el) {
        el.addEventListener('dragstart', function (e) { if (e.target.closest && e.target.closest('a, img')) e.preventDefault(); });
    }

    /* 상단 이미지 : 2장 이상이면 자동 넘김 + 점 */
    function initBan() {
        var ban = wrap.querySelector('.cate_ban'), box = ban && ban.querySelector('.swiper-wrapper');
        if (!box) return;
        var items = Array.prototype.filter.call(box.children, function (el) { return el.tagName === 'IMG' || el.querySelector('img'); });
        if (!items.length) { ban.hidden = true; return; }
        items.forEach(function (el) {
            var s = document.createElement('div');
            s.className = 'swiper-slide';
            box.insertBefore(s, el);
            s.appendChild(el);
        });
        if (items.length < 2 || !window.Swiper) return;
        var dots = ban.querySelector('.cate_ban_dots');
        items.forEach(function (el, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-label', (i + 1) + '번째 배너');
            dots.appendChild(b);
        });
        dots.children[0].classList.add('on');
        noDrag(ban);
        var sw = new Swiper(ban.querySelector('.swiper'), {
            loop: true,
            speed: 600,
            grabCursor: true,
            autoplay: {delay: 4000, disableOnInteraction: false},
            on: {
                realIndexChange: function (s) {
                    each(dots.children, function (b, i) { b.classList.toggle('on', i === s.realIndex); });
                }
            }
        });
        dots.addEventListener('click', function (e) {
            var i = Array.prototype.indexOf.call(dots.children, e.target);
            if (i > -1) sw.slideToLoop(i);
        });
    }

    /* 하위 분류 두 줄 */
    function row(el, list, sel, gap) {
        var ul = el.querySelector('ul'), on = -1;
        list.forEach(function (c, i) {
            var li = document.createElement('li'), a = document.createElement('a');
            li.className = 'swiper-slide';
            a.href = '/product/list.html?cate_no=' + c.no + '#Product_ListMenu';
            a.textContent = c.name;
            if (c.no === sel) { li.classList.add('on'); a.setAttribute('aria-current', 'page'); on = i; }
            li.appendChild(a);
            ul.appendChild(li);
        });
        el.hidden = !list.length;
        if (!list.length || !window.Swiper) return;
        noDrag(el);
        var sw = new Swiper(el.querySelector('.swiper'), {slidesPerView: 'auto', spaceBetween: 20, breakpoints: {1025: {spaceBetween: gap}}, freeMode: true, watchOverflow: true, grabCursor: true});
        if (on > 0) sw.slideTo(on - 1, 0);
    }
    var info = null, infoWait = [];
    function onInfo(fn) { if (info) fn(info); else infoWait.push(fn); }
    function setInfo(v) {
        info = v;
        infoWait.splice(0).forEach(function (fn) { fn(info); });
    }
    function initNav() {
        var cur = curCate(), nav = wrap.querySelector('.cate_nav');
        var nameEl = wrap.querySelector('.cate_name');
        var fallback = {cur: cur, root: cur, rootName: nameEl ? nameEl.textContent.trim() : '', kids: {}};
        if (!cur || !nav || !window.fetch) { setInfo(fallback); return; }
        fetch('/exec/front/Product/SubCategory', {credentials: 'same-origin'})
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
            .then(function (data) {
                if (!Array.isArray(data)) throw new Error('data');
                var by = {}, kids = {};
                data.forEach(function (c) {
                    var no = String(c && c.cate_no), p = String(c && c.parent_cate_no);
                    if (!/^\d+$/.test(no) || !/^\d+$/.test(p)) return;
                    by[no] = {no: no, p: p, name: plain(c.name)};
                    (kids[p] = kids[p] || []).push(by[no]);
                });
                /* "표시안함" 분류는 위 데이터에 없음 */
                if (!by[cur]) {
                    var prev = '';
                    each(wrap.querySelectorAll('.cate_path li:not(.displaynone) a'), function (a) {
                        var m = (a.getAttribute('href') || '').match(/[?&]cate_no=(\d+)|\/category\/[^\/]+\/(\d+)/);
                        var no = m ? (m[1] || m[2]) : '';
                        if (!no) return;
                        if (!by[no] && prev) {
                            by[no] = {no: no, p: prev, name: plain(a.textContent)};
                            (kids[prev] = kids[prev] || []).push(by[no]);
                        }
                        prev = no;
                    });
                }
                var path = [];
                for (var n = cur, k = 0; by[n] && k < 10; n = by[n].p, k++) path.unshift(n);
                if (!path.length) { fallback.kids = kids; setInfo(fallback); return; }
                var r = (path[0] === wrap.getAttribute('data-group') && path.length > 1) ? 1 : 0;
                var root = path[r], s1 = path[r + 1], s2 = path[r + 2];
                /* 표시안함 분류는 카페24가 이름을 빈칸으로 줌 → 경로에서 찾은 이름으로 */
                if (root !== cur || !(nameEl && nameEl.textContent.trim())) setTitle(by[root].name);
                /* artist : ARTIST 바로 아래 분류 */
                setInfo({cur: cur, root: root, rootName: by[root].name, kids: kids, artist: r === 1 && norm(by[root].name) !== 'OTHER'});
                var d1 = kids[root] || [];
                if (!d1.length) return;
                nav.hidden = false;
                row(nav.querySelector('.cate_d1'), d1, s1, 24);
                row(nav.querySelector('.cate_d2'), s1 ? (kids[s1] || []) : [], s2, 20);
            })['catch'](function () { if (!info) setInfo(fallback); });
    }

    /* 배너관리자 영역이 다 그려지면 실행 */
    function bannerReady(sels, fn) {
        var done = false;
        function check(force) {
            if (done) return;
            var ok = sels.every(function (s) { var a = document.querySelector(s); return !a || a.classList.contains('init'); });
            if (ok || force) { done = true; fn(); }
        }
        document.addEventListener('after-morenvy-banner-area', function () { setTimeout(check, 0); });
        document.addEventListener('after-morenvy-banner', function () { check(true); });
        window.addEventListener('load', function () { setTimeout(function () { check(true); }, 1500); });
        check();
    }

    /* 배너 값 검사 : 이미지·링크는 http */
    var SAFE_PATH = /^\/(?![\/\\])[^\s"'<>\\]*$/;
    var SAFE_URL = /^(https?:)?\/\/[a-z0-9.-]+(:\d+)?(\/[^\s"'<>\\]*)?$|^\/(?![\/\\])[^\s"'<>\\]*$/i;
    function safeUrl(v) { v = String(v || '').trim(); return SAFE_URL.test(v) ? v : ''; }
    function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim().toUpperCase(); }

    /* 상단 비주얼 PC 커서 : 원이 마우스를 따라감 */
    function initCursor(vis, box) {
        if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return function () {};
        var cur = document.createElement('div'), ring = document.createElement('div'), label = document.createElement('span');
        var base = '';
        cur.className = 'cv_cursor';
        cur.setAttribute('aria-hidden', 'true');
        ring.className = 'cv_ring';
        ring.appendChild(label);
        cur.appendChild(ring);
        vis.appendChild(cur);
        vis.classList.add('has_cursor');

        var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        var px = 0, py = 0, cx = 0, cy = 0, raf = 0, inside = false, snap = true;
        function tick() {
            raf = 0;
            if (!inside) return;
            var r = vis.getBoundingClientRect(), tx = px - r.left, ty = py - r.top;
            if (snap || still) { cx = tx; cy = ty; snap = false; }
            else { cx += (tx - cx) * .28; cy += (ty - cy) * .28; }
            cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
            if (Math.abs(tx - cx) > .3 || Math.abs(ty - cy) > .3) raf = requestAnimationFrame(tick);
        }
        function go() { if (!raf) raf = requestAnimationFrame(tick); }
        function setView(on) {
            cur.classList.toggle('view', on);
            var t = on ? 'VIEW' : base;
            if (label.textContent !== t) label.textContent = t;
        }
        box.addEventListener('pointermove', function (e) {
            if (e.pointerType !== 'mouse') return;
            px = e.clientX; py = e.clientY;
            if (!inside) { inside = true; snap = true; cur.classList.add('on'); }
            /* 끄는 중엔 DRAG 그대로 */
            if (!cur.classList.contains('down')) setView(!!(e.target.closest && e.target.closest('a.cv_item')));
            go();
        });
        box.addEventListener('pointerleave', function () {
            inside = false;
            cur.classList.remove('on', 'down');
            setView(false);
        });
        box.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.button) { cur.classList.add('down'); setView(false); } });
        var up = function () { cur.classList.remove('down'); };
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
        window.addEventListener('scroll', go, {passive: true});
        return function (can) {
            base = can ? 'DRAG' : '';
            cur.classList.toggle('drag', can);
            setView(cur.classList.contains('view'));
        };
    }

    function initVisual(inf) {
        var vis = wrap.querySelector('.cate_visual'), no = String(inf.root || '').replace(/\D/g, '');
        if (!vis || !no) return;
        var sel = '.cv_src [data-cate_no="' + no + '"]';
        if (!document.querySelector(sel)) return;
        bannerReady([sel], function () {
            var area = document.querySelector(sel);
            if (!area || !area.classList.contains('init')) return;
            var isBg = function (li) { return norm(li.getAttribute('data-name')) === '배경'; };
            var all = Array.prototype.slice.call(area.querySelectorAll('.morenvy-banner'));
            var bg = all.filter(isBg)[0];
            var items = all.filter(function (li) { return !isBg(li); }).map(function (li) {
                return {
                    img: safeUrl(li.getAttribute('data-pc')),
                    link: safeUrl(li.getAttribute('data-link')),
                    blank: li.getAttribute('data-target') === '_blank',
                    txt: (li.textContent || '').replace(/\s+/g, ' ').trim()
                };
            }).filter(function (it) { return it.img; });
            var pc = bg ? safeUrl(bg.getAttribute('data-pc')) : '', mo = bg ? (safeUrl(bg.getAttribute('data-mo')) || pc) : '';
            if (!pc && !items.length) return;

            var bgBox = vis.querySelector('.cv_bg');
            [['--bg-pc', pc], ['--bg-mo', mo]].forEach(function (b) {
                if (b[1]) bgBox.style.setProperty(b[0], 'url("' + b[1] + '")');
            });

            function itemEl(it, i) {
                var el = document.createElement(it.link ? 'a' : 'span');
                el.className = 'cv_item';
                if (it.link) {
                    el.setAttribute('href', it.link);
                    if (it.blank) { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
                }
                el.style.setProperty('--d', (4 + (i % 4) * 0.7).toFixed(1) + 's');
                el.style.setProperty('--delay', (-(i * 1.3) % 5).toFixed(1) + 's');
                var img = document.createElement('img');
                img.src = it.img;
                img.alt = it.txt || inf.rootName || '';
                img.loading = 'lazy';
                el.appendChild(img);
                if (it.txt) {
                    var t = document.createElement('span');
                    t.className = 'cv_txt';
                    t.textContent = it.txt;
                    el.appendChild(t);
                }
                return el;
            }

            /* PC : 1~4개는 한 줄, 5~10개는 3·4·3 */
            var pcBox = vis.querySelector('.cv_pc'), holder = pcBox, rows = 1, pos = [];
            if (items.length > 10) {
                var m = Math.ceil((items.length - 1) / 3), n = 0;
                [[m, 30, 0], [m + 1, -320, 460], [m, 30, 920]].forEach(function (r) {
                    for (var k = 0; k < r[0] && n < items.length; k++, n++) pos.push([r[1] + k * 700, r[2]]);
                });
                rows = 3;
            } else {
                var counts = [];
                if (items.length <= 4) counts = items.length ? [items.length] : [];
                else { var left = items.length; [3, 4, 3].forEach(function (c) { if (left > 0) { counts.push(Math.min(c, left)); left -= c; } }); }
                counts.forEach(function (c, r) {
                    for (var k = 0; k < c; k++) pos.push([960 - (c * 460 + (c - 1) * 240) / 2 + k * 700, r * 460]);
                });
                rows = counts.length || 1;
            }
            var xs = pos.map(function (p) { return p[0]; });
            var minX = Math.min.apply(null, xs) - 30, maxX = Math.max.apply(null, xs) + 490, midX = (minX + maxX) / 2;
            if (maxX - minX > 1920) {
                var sw = document.createElement('div'), wr = document.createElement('div'), track = document.createElement('div');
                sw.className = 'swiper';
                wr.className = 'swiper-wrapper';
                track.className = 'swiper-slide cv_track';
                track.style.setProperty('--w', String(maxX - minX));
                wr.appendChild(track);
                sw.appendChild(wr);
                pcBox.appendChild(sw);
                holder = track;
            }
            pos.forEach(function (p, i) {
                var el = itemEl(items[i], i);
                el.style.setProperty('--x', String(p[0] - midX));
                el.style.setProperty('--y', String(p[1]));
                holder.appendChild(el);
            });
            vis.style.setProperty('--rows', String(rows));

            /* 마우스를 올린 누끼는 가운데 쪽으로 */
            var hovered = null;
            function focusItem(it) {
                if (it === hovered) return;
                hovered = it;
                pcBox.classList.toggle('is_hover', !!it);
                each(pcBox.querySelectorAll('.cv_item'), function (x) {
                    x.classList.toggle('on', x === it);
                    if (x !== it) { x.style.removeProperty('--mx'); x.style.removeProperty('--my'); }
                });
                if (!it) return;
                /* 방향만 가운데 쪽, 거리는 모두 같게 */
                var b = it.getBoundingClientRect(), v = vis.getBoundingClientRect();
                var dx = v.left + v.width / 2 - b.left - b.width / 2, dy = v.top + v.height / 2 - b.top - b.height / 2, len = Math.sqrt(dx * dx + dy * dy);
                var k = len > 1 ? 87 / len : 0;
                it.style.setProperty('--mx', 'calc(var(--u) * ' + (dx * k).toFixed(1) + ')');
                it.style.setProperty('--my', 'calc(var(--u) * ' + (dy * k).toFixed(1) + ')');
            }
            pcBox.addEventListener('mouseover', function (e) { focusItem(e.target.closest('.cv_item')); });
            pcBox.addEventListener('mouseleave', function () { focusItem(null); });
            pcBox.addEventListener('focusin', function (e) { focusItem(e.target.closest('.cv_item')); });
            pcBox.addEventListener('focusout', function (e) { if (!pcBox.contains(e.relatedTarget)) focusItem(null); });

            /* 모바일 : 6개씩 한 장, 넘치면 옆으로 넘김 */
            var moBox = vis.querySelector('.cv_mo'), pages = [];
            for (var p = 0; p < items.length; p += 6) pages.push(items.slice(p, p + 6));
            var moHolder = moBox;
            if (pages.length > 1) {
                var msw = document.createElement('div'), mwr = document.createElement('div');
                msw.className = 'swiper';
                mwr.className = 'swiper-wrapper';
                msw.appendChild(mwr);
                moBox.appendChild(msw);
                moHolder = mwr;
            }
            pages.forEach(function (pg, pi) {
                var page = document.createElement('div');
                page.className = 'cv_page' + (pages.length > 1 ? ' swiper-slide' : '');
                pg.forEach(function (it, i) { page.appendChild(itemEl(it, pi * 6 + i)); });
                moHolder.appendChild(page);
            });
            noDrag(vis);
            vis.hidden = false;
            wrap.classList.add('has_visual');
            /* 헤더가 비주얼 위에 있는 동안만 투명 */
            var hdEl = document.getElementById('header'), underBusy = false;
            var under = function () {
                underBusy = false;
                document.body.classList.toggle('cv_under', vis.getBoundingClientRect().bottom > (hdEl ? hdEl.offsetHeight : 0));
            };
            under();
            window.addEventListener('scroll', function () {
                if (!underBusy) { underBusy = true; requestAnimationFrame(under); }
            }, {passive: true});
            window.addEventListener('resize', under);
            var setDrag = initCursor(vis, pcBox);
            if (!window.Swiper) return;
            if (holder !== pcBox) {
                var start = function (s) {
                    if (!s.width) return;
                    s.setTranslate(Math.min(0, (s.width - holder.offsetWidth) / 2));
                    s.updateProgress();
                    setDrag(!s.isLocked);
                };
                new Swiper(pcBox.querySelector('.swiper'), {slidesPerView: 'auto', freeMode: {enabled: true}, grabCursor: true, on: {init: start, resize: start, lock: start, unlock: start}});
            }
            if (pages.length > 1) {
                new Swiper(moBox.querySelector('.swiper'), {spaceBetween: 16, grabCursor: true, observer: true, observeParents: true});
            }
        });
    }

    /* 아티스트 선택 : 배너관리자 [공통 : 아티스트] */
    function initPick(inf) {
        var pop = wrap.querySelector('.artist_pop');
        if (!pop) return;
        var group = wrap.getAttribute('data-group') || '';
        var cates = inf.kids[group] || [];
        var lastBtn = null;
        var list = function () { return pop.querySelector('.ap_list'); };

        bannerReady(['.artist_pop .ap_list'], function () {
            var ul = list();
            if (!ul || !ul.classList.contains('init')) return;
            each(ul.querySelectorAll('.morenvy-banner'), function (b) {
                var a = b.querySelector('a'), box = b.querySelector('.img');
                var name = String(b.getAttribute('data-name') || '').replace(/\s+/g, ' ').trim();
                var cate = cates.filter(function (c) { return norm(c.name) === norm(name); })[0];
                var href = a ? safeUrl(a.getAttribute('href')) : '';
                if (!name || !a || !href) { b.parentNode.removeChild(b); return; }
                a.setAttribute('href', href);
                if (a.getAttribute('target') === '_blank') a.setAttribute('rel', 'noopener noreferrer');
                else a.removeAttribute('target');
                var img = box && box.querySelector('img');
                if (img && !safeUrl(img.getAttribute('src'))) { box.removeChild(img); img = null; }
                if (box && !img) box.classList.add('logo');
                if ((cate && cate.no === String(inf.root)) || norm(name) === norm(inf.rootName)) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
            });
            if (!ul.children.length) return;
            each(document.querySelectorAll('.cate_pick'), function (btn) { btn.hidden = false; btn.setAttribute('aria-expanded', 'false'); });
        });

        function open(btn) {
            lastBtn = btn;
            pop.hidden = false;
            document.body.classList.add('ap_open');
            each(document.querySelectorAll('.cate_pick'), function (x) { x.setAttribute('aria-expanded', 'true'); });
            requestAnimationFrame(function () { pop.classList.add('on'); });
            var ul = list(), first = ul && (ul.querySelector('a.on') || ul.querySelector('a[href]'));
            if (first) setTimeout(function () { first.focus(); }, 50);
        }
        function close() {
            if (pop.hidden) return;
            pop.classList.remove('on');
            document.body.classList.remove('ap_open');
            each(document.querySelectorAll('.cate_pick'), function (x) { x.setAttribute('aria-expanded', 'false'); });
            setTimeout(function () { if (!pop.classList.contains('on')) pop.hidden = true; }, 300);
            if (lastBtn && lastBtn.offsetParent) lastBtn.focus();
        }
        document.addEventListener('click', function (e) {
            var btn = e.target.closest && e.target.closest('.cate_pick');
            if (btn) { e.preventDefault(); open(btn); }
        });
        pop.addEventListener('click', function (e) { if (e.target.closest('.ap_close, .ap_dim')) close(); });
        document.addEventListener('keydown', function (e) {
            if (pop.hidden) return;
            if (e.key === 'Escape') { close(); return; }
            if (e.key !== 'Tab') return;
            /* 팝업 안에서만 이동 */
            var f = Array.prototype.filter.call(pop.querySelectorAll('a[href], button'), function (x) { return x.offsetParent; });
            if (!f.length) return;
            if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        });
    }

    /* SHOP · NEWS · EVENT */
    var TABS = ['shop', 'news', 'event'], boards = {};
    function initTabs(inf) {
        var bar = wrap.querySelector('.cate_tabs'), tabs = wrap.querySelectorAll('.cate_tabs [data-tab]');
        if (!bar || !tabs.length || !inf.artist) return;
        bar.hidden = false;
        var pill = document.createElement('span');
        pill.className = 'ct_pill';
        pill.setAttribute('aria-hidden', 'true');
        bar.insertBefore(pill, bar.firstChild);
        bar.classList.add('has_pill');
        function finalBox(name) {
            var c = bar.cloneNode(true);
            c.style.cssText = 'position: absolute; left: 0; top: 0; margin: 0; visibility: hidden; pointer-events: none;';
            c.style.width = bar.style.width;
            each(c.querySelectorAll('button'), function (x) { x.style.transition = 'none'; });
            bar.appendChild(c);
            var b = c.querySelector('[data-tab="' + name + '"]'), box = b ? [b.offsetLeft, b.offsetWidth] : null;
            bar.removeChild(c);
            return box;
        }
        function placePill(slide) {
            var on = bar.querySelector('[data-tab].on'), box = on && finalBox(on.getAttribute('data-tab'));
            if (!box) return;
            if (!slide) pill.style.transition = 'none';
            pill.style.setProperty('--x', box[0] + 'px');
            pill.style.setProperty('--w', box[1] + 'px');
            if (!slide) { void pill.offsetWidth; pill.style.removeProperty('transition'); }
        }
        /* 탭 전체 너비 : 어느 탭이 켜져도 같게 = 세 경우 중 가장 넓은 값 (남는 폭은 space-between) */
        function fixWidth() {
            var c = bar.cloneNode(true), max = 0, btns = c.querySelectorAll('[data-tab]');
            c.style.cssText = 'position: absolute; left: 0; top: 0; width: max-content; margin: 0; visibility: hidden; pointer-events: none;';
            each(btns, function (x) { x.style.transition = 'none'; });
            bar.parentNode.appendChild(c);
            each(btns, function (on) {
                each(btns, function (x) { x.classList.toggle('on', x === on); });
                max = Math.max(max, c.getBoundingClientRect().width);
            });
            bar.parentNode.removeChild(c);
            bar.style.width = Math.ceil(max) + 'px';
        }
        fixWidth();
        var fixAt = window.innerWidth;
        window.addEventListener('resize', function () {
            if (window.innerWidth === fixAt) return;
            fixAt = window.innerWidth;
            fixWidth();
            placePill(false);
        });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fixWidth(); placePill(false); });
        /* 누르면 굵기·여백이 바뀌어 막대 너비도 바뀜 */
        var clickAt = 0;
        placePill(false);
        if (window.ResizeObserver) new ResizeObserver(function () { placePill(Date.now() - clickAt < 700); }).observe(bar);
        function show(name, save) {
            if (TABS.indexOf(name) < 0) name = 'shop';
            each(tabs, function (t) {
                var on = t.getAttribute('data-tab') === name;
                t.classList.toggle('on', on);
                t.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            if (save) clickAt = Date.now();
            placePill(save);
            each(wrap.querySelectorAll('[data-panel]'), function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
            wrap.classList.toggle('is_board', name !== 'shop');
            if (name !== 'shop') {
                var st = boardState(name);
                if (st && !st.loaded) boardLoad(st);
            }
            if (save && window.history && history.replaceState) {
                history.replaceState(null, '', location.pathname + location.search + (name === 'shop' ? '' : '#' + name));
            }
        }
        each(tabs, function (t) { t.addEventListener('click', function () { show(t.getAttribute('data-tab'), true); }); });
        var h = location.hash.replace('#', '');
        if (h === 'news' || h === 'event') show(h, false);
    }

    function boardState(name) {
        if (boards[name]) return boards[name];
        var panel = wrap.querySelector('.cate_board[data-panel="' + name + '"]');
        var tab = wrap.querySelector('.cate_tabs [data-tab="' + name + '"]');
        if (!panel || !tab) return null;
        var url = (tab.getAttribute('data-url') || '').trim(), fixed = '';
        /* 아티스트별 게시판 */
        var m = info && wrap.querySelector('.board_map li[data-cate_no="' + String(info.root).replace(/\D/g, '') + '"]');
        var v = m ? (m.getAttribute('data-' + name) || '').replace(/\s+/g, ' ').trim().slice(0, 30) : '';
        if (name === 'news') fixed = v;
        if (name === 'event' && /^\d+$/.test(v)) url = url.replace(/([?&]board_no=)\d+/, '$1' + v);
        var st = boards[name] = {
            type: name, panel: panel, url: url, fixed: fixed, cate: '', cats: null, cache: {}, req: 0, loaded: false,
            list: panel.querySelector('.board_list'), more: panel.querySelector('.board_more'), empty: panel.querySelector('.board_empty')
        };
        each(panel.querySelectorAll('.board_cate [data-cate]'), function (b) {
            b.addEventListener('click', function () {
                if (b.classList.contains('on')) return;
                each(panel.querySelectorAll('.board_cate [data-cate]'), function (x) { x.classList.toggle('on', x === b); });
                st.cate = b.getAttribute('data-cate') || '';
                boardLoad(st);
            });
        });
        return st;
    }

    function boardRows(doc, type) {
        var out = [];
        each(doc.querySelectorAll('[class*="xans-board-list-"] li'), function (li) {
            var a = li.querySelector('a[href]');
            if (!a) return;
            var href = (a.getAttribute('href') || '').trim();
            if (!SAFE_PATH.test(href)) return;
            var sub = li.querySelector('.subject_txt') || li.querySelector('.subject') || a;
            var period = '';
            each(sub.querySelectorAll('span:not(.comment)'), function (s) { if (!period) period = (s.textContent || '').replace(/\s+/g, ' ').trim(); });
            var t = sub.cloneNode(true);
            each(t.querySelectorAll('span, img, script, style'), function (x) { x.parentNode.removeChild(x); });
            var title = (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 150);
            var imgEl = li.querySelector('.thumbnail img, img');
            var img = imgEl ? safeUrl(imgEl.getAttribute('src')) : '';
            if (/198x198\.gif$/.test(img)) img = '';
            var it = {href: href, title: title, img: img, period: period, place: '', status: (a.getAttribute('data-status') || '').trim().slice(0, 20)};
            if (type === 'news') {
                var src = li.querySelector('template.bd_src'), pm = window.mPostMeta, meta = src && pm && pm.status ? pm.get(src.content) : null;
                it.status = meta ? pm.status(meta) : '';
                it.period = meta ? pm.period(meta) : '';
                it.place = meta ? meta.place.slice(0, 100) : '';
            }
            if (title) out.push(it);
        });
        return out;
    }
    function boardCard(it, type) {
        var li = document.createElement('li'), a = document.createElement('a');
        var imgBox = document.createElement('span'), txt = document.createElement('span'), tit = document.createElement('strong');
        a.setAttribute('href', it.href);
        if (it.status === '종료') li.className = 'end';
        imgBox.className = 'b_img';
        if (it.img) { var img = document.createElement('img'); img.src = it.img; img.alt = ''; img.loading = 'lazy'; imgBox.appendChild(img); }
        txt.className = 'b_txt';
        if (it.status) {
            var st = document.createElement('em');
            st.className = 'b_st' + (it.status === '종료' ? ' end' : it.status === '진행 예정' ? ' soon' : '');
            st.textContent = it.status;
            txt.appendChild(st);
        }
        tit.className = 'b_tit';
        tit.textContent = it.title;
        txt.appendChild(tit);
        if (type === 'event' && it.period) {
            var d = document.createElement('span');
            d.className = 'b_date';
            d.textContent = it.period;
            txt.appendChild(d);
        }
        if (type === 'news' && (it.place || it.period)) {
            var box = document.createElement('span');
            box.className = 'b_meta';
            [['place', it.place], ['period', it.period]].forEach(function (m) {
                if (!m[1]) return;
                var row = document.createElement('span'), t = document.createElement('span');
                row.className = m[0];
                t.textContent = m[1];
                row.appendChild(t);
                box.appendChild(row);
            });
            txt.appendChild(box);
        }
        a.appendChild(imgBox);
        a.appendChild(txt);
        li.appendChild(a);
        return li;
    }
    /* 게시판 목록 받기 */
    var BOARD_MAX = 6;
    function boardFetch(st, cateNo) {
        var key = cateNo || 'all';
        if (st.cache[key]) return st.cache[key];
        var u = new URL(st.url, location.href);
        if (u.origin !== location.origin) return Promise.reject(new Error('origin'));
        if (cateNo) u.searchParams.set('category_no', cateNo);
        return (st.cache[key] = fetch(u.href, {credentials: 'same-origin'})
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
            .then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');
                if (!st.cats) {
                    st.cats = {};
                    each(doc.querySelectorAll('#board_category option'), function (o) {
                        var v = (o.getAttribute('value') || '').trim();
                        if (/^\d+$/.test(v)) st.cats[norm(o.textContent)] = v;
                    });
                }
                return boardRows(doc, st.type);
            })['catch'](function (e) { delete st.cache[key]; throw e; }));
    }
    function cateNo(st, v) { return /^\d+$/.test(v) ? v : (st.cats && st.cats[norm(v)]) || ''; }

    function boardLoad(st) {
        if (!window.fetch || !window.URL || !SAFE_PATH.test(st.url)) return;
        var req = ++st.req, link = '';
        st.loaded = true;
        st.panel.classList.add('is_loading');
        boardFetch(st, '').then(function (all) {
            if (st.type === 'news') {
                var n = cateNo(st, st.fixed);
                link = n;
                if (n) return boardFetch(st, n);
                return st.fixed ? [] : all;
            }
            /* EVENT : 게시판에 없는 분류 버튼은 숨김 */
            each(st.panel.querySelectorAll('.board_cate [data-cate]'), function (b) {
                var c = b.getAttribute('data-cate');
                if (c && !st.cats[norm(c)]) b.hidden = true;
            });
            if (st.cate) {
                var c = cateNo(st, st.cate);
                link = c;
                return c ? boardFetch(st, c) : [];
            }
            var ing = cateNo(st, '진행중'), end = cateNo(st, '종료');
            link = ing;
            var rank = function (it) { return it.status === '진행중' ? 0 : it.status === '종료' ? 1 : 2; };
            if (!ing) return all.slice().sort(function (a, b) { return rank(a) - rank(b); });
            return boardFetch(st, ing).then(function (a) {
                if (a.length >= BOARD_MAX || !end) return a;
                return boardFetch(st, end).then(function (b) { return a.concat(b); });
            });
        }).then(function (rows) {
            if (req !== st.req) return;
            while (st.list.firstChild) st.list.removeChild(st.list.firstChild);
            var seen = {};
            rows.filter(function (it) { if (seen[it.href]) return false; seen[it.href] = 1; return true; })
                .slice(0, BOARD_MAX).forEach(function (it) { st.list.appendChild(boardCard(it, st.type)); });
            var u = new URL(st.url, location.href);
            if (link) u.searchParams.set('category_no', link);
            st.more.setAttribute('href', u.pathname + u.search);
            st.more.hidden = !st.list.children.length;
            st.empty.hidden = st.list.children.length > 0;
        })['catch'](function () {
            if (req !== st.req) return;
            while (st.list.firstChild) st.list.removeChild(st.list.firstChild);
            st.more.hidden = true;
            st.empty.hidden = false;
        }).then(function () {
            if (req === st.req) st.panel.classList.remove('is_loading');
        });
    }

    /* 상품 없음 */
    function initEmpty() {
        var has = !!wrap.querySelector('.cate_list .prd_list > li');
        wrap.querySelector('.cate_empty').hidden = has;
        if (!has) wrap.classList.add('is_empty');
        return has;
    }

    var noSearch = null;
    function initNoSearch() {
        if (!window.mNoSearch) { wrap.classList.add('srch_ready'); return; }
        noSearch = window.mNoSearch(wrap, 'nosearch_cate.html', {cate_no: curCate()}, function () {
            wrap.querySelector('.cate_empty').hidden = false;
            wrap.classList.add('is_empty');
        });
        noSearch.start();
    }

    /* MORE VIEW */
    function pageOf(href) {
        try { return parseInt(new URL(href, location.href).searchParams.get('page'), 10) || 1; } catch (e) { return 1; }
    }
    function initMore() {
        var list = wrap.querySelector('.cate_list .prd_list'), btn = wrap.querySelector('.cate_prd .cate_more');
        var lastA = wrap.querySelector('.list_paging .last');
        if (!list || !btn || !window.fetch || !window.URL) return;
        var cur = pageOf(location.href), last = lastA ? pageOf(lastA.getAttribute('href')) : cur;
        wrap.classList.add('is_more');
        btn.hidden = cur >= last;
        btn.addEventListener('click', function () {
            if (btn.disabled || (noSearch && !noSearch.next())) return;
            var u = new URL(location.href);
            u.searchParams.set('page', String(cur + 1));
            u.hash = '';
            if (u.origin !== location.origin) return;
            btn.disabled = true;
            window.mFetchList(u.href, '.list_cate .cate_list .prd_list > li[id^="anchorBoxId_"]')
                .then(function (items) {
                    each(items, function (li) {
                        if (!document.getElementById(li.id)) list.appendChild(document.importNode(li, true));
                    });
                    cur += 1;
                    if (window.addSaleBox) window.addSaleBox();
                    if (window.cal_percent) window.cal_percent();
                    if (window.mStripWon) window.mStripWon(list);
                    btn.hidden = cur >= last;
                    btn.disabled = false;
                    if (noSearch) noSearch.done(cur >= last);
                })['catch'](function () {
                    btn.disabled = false;
                    if (!noSearch || !noSearch.fail()) location.href = u.href;
                });
        });
    }

    function initSticky() {
        var body = document.body, lastY = window.pageYOffset, busy = false;
        function check() {
            busy = false;
            var y = window.pageYOffset, d = y - lastY;
            if (Math.abs(d) < 6) return;
            var start = wrap.getBoundingClientRect().top + y;
            var open = body.classList.contains('searchOn') || body.classList.contains('sideOn');
            body.classList.toggle('h_hide', d > 0 && y > start && !open);
            lastY = y;
        }
        window.addEventListener('scroll', function () {
            if (!busy) { busy = true; requestAnimationFrame(check); }
        }, {passive: true});
    }

    /* 하위 분류·정렬로 들어오면 */
    function keepListPos() {
        var el = document.getElementById('Product_ListMenu');
        if (!el || location.hash !== '#Product_ListMenu') return;
        var moved = false, stop = function () { moved = true; };
        ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { window.addEventListener(t, stop, {once: true, passive: true}); });
        var go = function () { if (!moved) el.scrollIntoView({block: 'start'}); };
        [300, 1200, 2500].forEach(function (t) { setTimeout(go, t); });
        window.addEventListener('load', function () { setTimeout(go, 100); });
    }

    var INTRO_AGE = 86400;
    function introHash(s) {
        var h = 5381;
        for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
        return (h >>> 0).toString(36);
    }
    function introCookie(name) {
        var m = ('; ' + document.cookie).match(new RegExp('; ' + name + '=([a-z0-9]+)'));
        return m ? m[1] : '';
    }
    function initIntro() {
        var html = document.documentElement, done = function () { html.classList.remove('intro_wait'); };
        var no = curCate(), box = document.getElementById('cateIntro');
        var sel = '.ci_src [data-cate_no="' + no + '"]';
        if (!no || !box || !document.querySelector(sel)) { done(); return; }
        bannerReady([sel], function () {
            var area = document.querySelector(sel), key = 'cate_intro_' + no;
            var bans = area && area.classList.contains('init') ? area.querySelectorAll('.morenvy-banner') : [];
            var b = bans[0];
            var pc = b ? safeUrl(b.getAttribute('data-pc')) : '', mo = b ? safeUrl(b.getAttribute('data-mo')) : '';
            if (!pc && !mo) { done(); return; }
            var hash = introHash(Array.prototype.map.call(bans, function (x) {
                return [x.getAttribute('data-name'), x.getAttribute('data-pc'), x.getAttribute('data-mo'), x.textContent].join('|');
            }).join('||'));
            if (introCookie(key) === hash) { done(); return; }
            document.cookie = key + '=' + hash + '; max-age=' + INTRO_AGE + '; path=/; SameSite=Lax';

            var pic = document.createElement('picture'), src = document.createElement('source'), img = document.createElement('img');
            src.media = '(max-width: 1024px)';
            src.srcset = mo || pc;
            img.alt = '';
            img.src = pc || mo;
            pic.appendChild(src);
            pic.appendChild(img);
            var bgEl = box.querySelector('.ci_bg'), blur = document.createElement('div');
            bgEl.appendChild(pic);
            var blurPic = document.createElement('picture'), blurSrc = document.createElement('source'), blurImg = document.createElement('img');
            blurSrc.media = '(max-width: 1900px)';
            blurSrc.srcset = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
            blurPic.appendChild(blurSrc);
            blurPic.appendChild(blurImg);
            blurImg.alt = '';
            blurImg.src = pc || mo;
            blur.className = 'ci_blur';
            blur.setAttribute('aria-hidden', 'true');
            blur.appendChild(blurPic);
            box.insertBefore(blur, bgEl);
            box.classList.toggle('pos_top', area.getAttribute('data-pos') === 'top');
            var nameEl = wrap.querySelector('.cate_name');
            box.querySelector('.ci_name').textContent = (nameEl && nameEl.textContent.trim()) || plain(b.getAttribute('data-name'));

            /* 위치 : 화면 전체(헤더는 투명하게 위에), 분류 이름은 헤더 아래 */
            var head = wrap.querySelector('.cate_head');
            if (head) {
                var headCopy = head.cloneNode(true);
                each(headCopy.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); });
                headCopy.classList.add('ci_head');
                box.insertBefore(headCopy, box.querySelector('.ci_go'));
            }
            function place() {
                var hd = document.getElementById('header');
                box.style.setProperty('--ci-top', Math.max(0, hd ? hd.getBoundingClientRect().bottom : 0) + 'px');
                tone();
            }
            /* 헤더 뒤에 보이는 이미지 띠의 평균 밝기 → 밝으면 헤더 글자·아이콘 검정(intro_light) */
            function tone() {
                var hd = document.getElementById('header'), h = hd ? hd.offsetHeight : 0;
                var W = bgEl.clientWidth, H = box.clientHeight, iw = img.naturalWidth, ih = img.naturalHeight;
                if (!h || !W || !H || !iw || !ih) return;
                var s = Math.max(W / iw, H / ih), pos = getComputedStyle(img).objectPosition.split(' ');
                var x = (W - iw * s) * (parseFloat(pos[0]) || 0) / 100, y = (H - ih * s) * (parseFloat(pos[1]) || 0) / 100;
                var cv = document.createElement('canvas'), g = cv.getContext('2d'), sum = 0;
                cv.width = 32;
                cv.height = 4;
                try {
                    g.drawImage(img, -x / s, -y / s, W / s, h / s, 0, 0, 32, 4);
                    var d = g.getImageData(0, 0, 32, 4).data;
                    for (var i = 0; i < d.length; i += 4) sum += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2];
                    document.body.classList.toggle('intro_light', sum / (d.length / 4) > 150);
                } catch (e) { /* 다른 도메인 이미지면 읽을 수 없음 → 흰색 그대로 */ }
            }
            img.addEventListener('load', tone);
            /* intro_open 이 띠배너를 숨기므로 먼저 붙이고 위치를 잼 */
            document.body.classList.add('intro_open');
            window.scrollTo(0, 0);
            place();
            window.addEventListener('resize', place);
            window.addEventListener('load', place);
            box.hidden = false;
            fadeHold();
            if (window.mFadeKeep) window.mFadeKeep();
            requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); setTimeout(done, 650); }); });
            var go = box.querySelector('.ci_go');
            setTimeout(function () { go.focus({preventScroll: true}); }, 50);

            function close() {
                if (box.classList.contains('out')) return;
                box.classList.add('out');
                /* 띠배너가 위에서 내려오며 헤더를 밀어 내림 */
                var ban = document.querySelector('.txt_ban2');
                if (ban) {
                    ban.classList.add('ban_in');
                    ban.addEventListener('animationend', function () { ban.classList.remove('ban_in'); }, {once: true});
                }
                document.body.classList.remove('intro_open', 'intro_light');
                window.removeEventListener('resize', place);
                var shop = wrap.querySelector('.cate_tabs [data-tab="shop"]');
                if (shop && shop.getAttribute('aria-selected') !== 'true') shop.click();
                setTimeout(function () { box.hidden = true; }, 700);
                setTimeout(fadeGo, 300);
            }
            go.addEventListener('click', close);
            box.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') close();
                if (e.key !== 'Tab') return;
                var f = Array.prototype.filter.call(box.querySelectorAll('a[href], button'), function (x) { return x.offsetParent; });
                var i = f.indexOf(document.activeElement);
                e.preventDefault();
                (f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length] || go).focus();
            });
        });
    }

    var fadeWait = 0;
    function fadeHold() { fadeWait++; document.documentElement.classList.add('fade_hold'); }
    function fadeGo() {
        if (--fadeWait > 0) return;
        if (window.mFadeRecheck) window.mFadeRecheck();
        else document.documentElement.classList.remove('fade_hold');
    }
    /* 정렬 : "기본 정렬" 빼고, 고른 정렬이 없으면 신상품(sort_method=5)이 선택된 것으로
       (실제 처음 순서는 관리자 분류 진열 "자동정렬 / 최근 등록상품이 위로"가 맞춰 줌) */
    function initSort() {
        var sel = wrap.querySelector('.cate_sort #selArray');
        if (!sel) return;
        var base = Array.prototype.filter.call(sel.options, function (o) { return o.value === ''; })[0];
        var fresh = Array.prototype.filter.call(sel.options, function (o) { return /[?&]sort_method=5(?!\d)/.test(o.value); })[0];
        if (!base || !fresh) return;
        var picked = /[?&]sort_method=\d/.test(location.search);
        sel.removeChild(base);
        if (!picked) fresh.selected = true;
    }

    function init() {
        wrap = document.querySelector('.list_cate');
        if (!wrap) return;
        fadeHold();
        onInfo(function () {
            bannerReady(['.cv_src [data-cate_no]', '.artist_pop .ap_list'], function () { setTimeout(fadeGo, 50); });
        });
        var gnbArtist = document.querySelector('#header .h_artist');
        if (gnbArtist) gnbArtist.classList.add('on');
        initIntro();
        keepListPos();
        headTitle();
        initBan();
        initSort();
        onInfo(initVisual);
        onInfo(initPick);
        onInfo(initTabs);
        initNav();
        if (initEmpty()) initMore();
        initNoSearch();
        initSticky();
        if (window.mStripWon) window.mStripWon(wrap);
        window.addEventListener('load', function () { if (window.mStripWon) window.mStripWon(wrap); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
