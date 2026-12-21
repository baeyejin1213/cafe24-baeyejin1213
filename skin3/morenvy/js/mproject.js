/* ------------------------------------------------------------
    기획전 목록 (product/project.html .list_project)
------------------------------------------------------------ */
(function () {
    function init() {
        var wrap = document.querySelector('.list_project');
        if (!wrap) return;
        var body = document.body;
        var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

        if (window.mStripWon) window.mStripWon(wrap);
        window.addEventListener('load', function () { if (window.mStripWon) window.mStripWon(wrap); });

        /* 상단 이미지가 없으면 비주얼 자리 숨김 */
        var vis = wrap.querySelector('.pj_visual');
        if (vis && !vis.querySelector('img')) vis.hidden = true;

        /* 상단 이미지맵 : 좌표(원본 이미지 px 기준)를 화면에 보이는 크기에 맞춤 */
        var maps = [];
        if (vis) each(vis.querySelectorAll('img[usemap]'), function (img) {
            var name = img.getAttribute('usemap').replace(/^#/, '');
            each(vis.querySelectorAll('map'), function (map) {
                if (map.name.replace(/^#/, '') !== name) return;
                map.name = name;   /* 카페24 모바일은 이름 앞에 # 이 붙어 나옴 */
                each(map.querySelectorAll('area[coords]'), function (area) {
                    maps.push({img: img, area: area, base: area.getAttribute('coords').split(',').map(Number)});
                });
            });
        });
        function fitMaps() {
            maps.forEach(function (m) {
                var nw = m.img.naturalWidth, nh = m.img.naturalHeight, w = m.img.clientWidth, h = m.img.clientHeight;
                if (!nw || !nh || !w || !h) return;
                var r = Math.min(w / nw, h / nh), pad = [(w - nw * r) / 2, (h - nh * r) / 2];
                m.area.setAttribute('coords', m.base.map(function (v, i) {
                    var radius = m.area.shape === 'circle' && i === 2;
                    return Math.round(v * r + (radius ? 0 : pad[i % 2]));
                }).join(','));
            });
        }
        if (maps.length) {
            fitMaps();
            window.addEventListener('load', fitMaps);
            window.addEventListener('resize', fitMaps);
        }

        /* 내릴 땐 상단 헤더를 숨기고 탭만 위에 고정, 올리면 헤더 다시 */
        var lastY = window.pageYOffset, busy = false;
        function checkHead() {
            busy = false;
            var y = window.pageYOffset, d = y - lastY;
            if (Math.abs(d) < 6) return;
            var start = wrap.getBoundingClientRect().top + y;
            var open = body.classList.contains('searchOn') || body.classList.contains('sideOn');
            body.classList.toggle('h_hide', d > 0 && y > start && !open);
            lastY = y;
        }
        window.addEventListener('scroll', function () {
            if (!busy) { busy = true; requestAnimationFrame(checkHead); }
        }, {passive: true});

        /* 탭 : 구역 이름이 있는 것만 (카페24 가 숨긴 분류는 display:none) */
        var bar = wrap.querySelector('.pj_tab');
        var tabs = bar ? Array.prototype.filter.call(bar.querySelectorAll('.swiper-slide'), function (li) {
            return li.style.display !== 'none' && li.querySelector('a');
        }) : [];
        if (!tabs.length) { if (bar) bar.hidden = true; return; }
        tabs[0].classList.add('first');
        tabs[tabs.length - 1].classList.add('last');

        /* href="#{$cate_id}" → 그 구역 (id 로만 찾음. 제목은 페이드인 중 밀려 있어 구역 상자로 잼) */
        var secs = tabs.map(function (li) {
            var h = li.querySelector('a').getAttribute('href') || '';
            var t = h.charAt(0) === '#' ? document.getElementById(h.slice(1)) : null;
            return t && (t.closest('.pj_sec') || t);
        });

        var swiper = null;
        if (window.Swiper) {
            swiper = new Swiper(bar.querySelector('.swiper'), {
                slidesPerView: 'auto', freeMode: true, watchOverflow: true,
                observer: true, observeSlideChildren: true
            });
            /* 키보드 포커스가 넘김 상자를 스크롤해 버리면 되돌림 (자리는 아래 reveal 이 맞춤) */
            swiper.el.addEventListener('scroll', function () { swiper.el.scrollLeft = 0; });
        }

        /* 흰 알약 : 고른 탭 자리·너비로 미끄러짐 */
        var wrapper = bar.querySelector('.swiper-wrapper');
        var pill = document.createElement('span');
        pill.className = 'pj_pill';
        pill.setAttribute('aria-hidden', 'true');
        wrapper.insertBefore(pill, wrapper.firstChild);
        bar.classList.add('has_pill');

        var cur = -1, upTimer = 0;
        /* 도착 자리 : 탭 여백이 바뀌는 중이라 지금 자리를 재면 틀림 → 움직임 없는 복사본을 잠깐 붙여 잼 */
        function finalBox() {
            var c = wrapper.cloneNode(true);
            c.style.cssText = 'position: absolute; left: 0; top: 0; transform: none; transition: none; visibility: hidden; pointer-events: none;';
            each(c.children, function (x) { x.style.transition = 'none'; });
            bar.appendChild(c);
            var li = c.children[Array.prototype.indexOf.call(wrapper.children, tabs[cur])];
            var box = li ? [li.offsetLeft, li.offsetWidth, c.offsetWidth] : null;
            bar.removeChild(c);
            return box;
        }
        /* 고른 탭을 줄 가운데 쪽으로 (양 끝은 넘지 않게) */
        function reveal(box, slide) {
            if (!swiper) return;
            var el = swiper.el, cs = getComputedStyle(el);
            var avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
            var x = Math.min(0, Math.max(avail - box[2], (avail - box[1]) / 2 - box[0]));
            swiper.setTransition(slide ? 500 : 0);
            swiper.setTranslate(x);
            swiper.updateProgress();
        }
        function placePill(slide) {
            var box = cur > -1 && finalBox();
            if (!box) return;
            if (!slide) pill.style.transition = 'none';
            pill.style.setProperty('--x', box[0] + 'px');
            pill.style.setProperty('--w', box[1] + 'px');
            if (!slide) { void pill.offsetWidth; pill.style.removeProperty('transition'); }
            reveal(box, slide);
        }
        function select(i, slide) {
            if (i === cur || !tabs[i]) return;
            cur = i;
            tabs.forEach(function (li, k) {
                li.classList.toggle('on', k === i);
                li.querySelector('a').setAttribute('aria-current', k === i ? 'true' : 'false');
            });
            placePill(slide);
            /* 여백 변화가 끝난 뒤 끌기 범위를 다시 잼 */
            clearTimeout(upTimer);
            upTimer = setTimeout(function () { if (swiper) { swiper.update(); placePill(false); } }, slide ? 550 : 0);
        }
        select(0, false);
        window.addEventListener('resize', function () { placePill(false); });
        window.addEventListener('load', function () { placePill(false); });

        /* 탭·헤더에 가리지 않는 높이 */
        function topGap(down) {
            var head = document.querySelector('#header.h_type02');
            return bar.offsetHeight + (down || !head ? 0 : head.offsetHeight);
        }

        /* 스크롤 위치의 탭 표시 (탭을 눌러 이동하는 동안은 멈춤) */
        var lockUntil = 0, spyBusy = false;
        function spy() {
            spyBusy = false;
            if (Date.now() < lockUntil) return;
            var line = topGap(body.classList.contains('h_hide')) + 80, idx = 0;
            secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) idx = i; });
            select(idx, true);
        }
        window.addEventListener('scroll', function () {
            if (!spyBusy) { spyBusy = true; requestAnimationFrame(spy); }
        }, {passive: true});

        /* 탭 누르면 그 구역으로 이동 */
        tabs.forEach(function (li, i) {
            li.querySelector('a').addEventListener('focus', function () { reveal([li.offsetLeft, li.offsetWidth, wrapper.offsetWidth], true); });
            li.querySelector('a').addEventListener('click', function (e) {
                e.preventDefault();
                var s = secs[i];
                if (!s) return;
                var y = s.getBoundingClientRect().top + window.pageYOffset;
                var down = y > window.pageYOffset;
                var gap = topGap(down) + (window.innerWidth > 1024 ? 40 : 24);
                lockUntil = Date.now() + 900;
                select(i, true);
                window.scrollTo({top: Math.max(0, y - gap), behavior: 'smooth'});
            });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
