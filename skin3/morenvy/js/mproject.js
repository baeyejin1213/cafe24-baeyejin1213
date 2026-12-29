/* ------------------------------------------------------------
    기획전 목록
------------------------------------------------------------ */
(function () {
    function init() {
        var wrap = document.querySelector('.list_project');
        if (!wrap) return;
        var body = document.body;
        var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

        if (window.mStripWon) window.mStripWon(wrap);
        window.addEventListener('load', function () { if (window.mStripWon) window.mStripWon(wrap); });

        /* 이미지가 없는 상단·하단 이미지 자리는 숨김 */
        var vis = wrap.querySelectorAll('.pj_visual');
        each(vis, function (v) { if (!v.querySelector('img')) v.hidden = true; });

        var maps = [];
        each(wrap.querySelectorAll('.pj_head img[usemap], .pj_visual img[usemap]'), function (img) {
            var name = img.getAttribute('usemap').replace(/^#/, '');
            var next = img.nextElementSibling;
            var own = next && next.tagName === 'MAP' ? [next] : img.parentNode.querySelectorAll('map');
            each(own, function (map) {
                if (map.name.replace(/^#/, '') !== name) return;
                map.name = name;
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

        /* 탭 : 구역 이름이 있는 것만 */
        var bar = wrap.querySelector('.pj_tab');
        var tabs = bar ? Array.prototype.filter.call(bar.querySelectorAll('.swiper-slide'), function (li) {
            return li.style.display !== 'none' && li.querySelector('a');
        }) : [];
        if (!tabs.length) { if (bar) bar.hidden = true; return; }
        tabs[0].classList.add('first');
        tabs[tabs.length - 1].classList.add('last');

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
            /* 키보드 포커스가 넘김 상자를 스크롤해 버리면 되돌림 */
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
        function finalBox() {
            var c = wrapper.cloneNode(true);
            c.style.cssText = 'position: absolute; left: 0; top: 0; transform: none; transition: none; visibility: hidden; pointer-events: none;';
            c.style.width = wrapper.style.width;
            each(c.children, function (x) { x.style.transition = 'none'; });
            bar.appendChild(c);
            var li = c.children[Array.prototype.indexOf.call(wrapper.children, tabs[cur])];
            var box = li ? [li.offsetLeft, li.offsetWidth, c.offsetWidth] : null;
            bar.removeChild(c);
            return box;
        }
        /* 고른 탭을 줄 가운데 쪽으로 */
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
        /* 탭 전체 너비 : 어느 탭이 켜져도 같게 = 가장 넓은 경우 (남는 폭은 space-between) */
        var tabAt = tabs.map(function (li) { return Array.prototype.indexOf.call(wrapper.children, li); });
        function fixWidth() {
            var c = wrapper.cloneNode(true), max = 0;
            c.style.cssText = 'position: absolute; left: 0; top: 0; width: max-content; transform: none; visibility: hidden; pointer-events: none;';
            each(c.children, function (x) { x.style.transition = 'none'; });
            bar.appendChild(c);
            var kids = tabAt.map(function (k) { return c.children[k]; });
            kids.forEach(function (on) {
                kids.forEach(function (x) { x.classList.toggle('on', x === on); });
                max = Math.max(max, c.getBoundingClientRect().width);
            });
            bar.removeChild(c);
            /* 줄보다 길어 끌어 보는 경우는 고정하지 않음 (끌기 범위가 어긋나지 않게) */
            var el = bar.querySelector('.swiper'), cs = getComputedStyle(el);
            var avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
            wrapper.style.width = max <= avail ? Math.ceil(max) + 'px' : '';
            if (swiper) swiper.update();
        }
        fixWidth();
        select(0, false);
        var fixAt = window.innerWidth;
        function refit() { fixWidth(); placePill(false); }
        window.addEventListener('resize', function () {
            if (window.innerWidth !== fixAt) { fixAt = window.innerWidth; fixWidth(); }
            placePill(false);
        });
        window.addEventListener('load', refit);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

        /* 탭·헤더에 가리지 않는 높이 */
        function topGap(down) {
            var head = document.querySelector('#header.h_type02');
            return bar.offsetHeight + (down || !head ? 0 : head.offsetHeight);
        }

        /* 스크롤 위치의 탭 표시 */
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
