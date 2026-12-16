/* -------------------------------------------------------------------
    검색 결과 (product/search.html .list_search)
    MORE VIEW = 다음 페이지 상품을 받아 이어 붙임 (분류 목록 product_list.js 와 같은 방식, 실패하면 그 페이지로 이동)
---------------------------------------------------------------------- */
(function () {
    function pageOf(href) {
        try { return parseInt(new URL(href, location.href).searchParams.get('page'), 10) || 1; } catch (e) { return 1; }
    }
    function initMore(wrap) {
        var list = wrap.querySelector('.cate_list .prd_list'), btn = wrap.querySelector('.cate_more');
        var lastA = wrap.querySelector('.list_paging .last');
        if (!list || !btn || !list.children.length || !window.fetch || !window.URL || !window.DOMParser) return;
        var cur = pageOf(location.href), last = lastA ? pageOf(lastA.getAttribute('href')) : cur;
        wrap.classList.add('is_more');
        btn.hidden = cur >= last;
        btn.addEventListener('click', function () {
            if (btn.disabled) return;
            var u = new URL(location.href);
            u.searchParams.set('page', String(cur + 1));
            u.hash = '';
            if (u.origin !== location.origin) return;
            btn.disabled = true;
            fetch(u.href, {credentials: 'same-origin'})
                .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    var items = doc.querySelectorAll('.list_search .cate_list .prd_list > li[id^="anchorBoxId_"]');
                    if (!items.length) throw new Error('empty');
                    Array.prototype.forEach.call(items, function (li) {
                        if (!document.getElementById(li.id)) list.appendChild(document.importNode(li, true));
                    });
                    cur += 1;
                    if (window.addSaleBox) window.addSaleBox();
                    if (window.cal_percent) window.cal_percent();
                    if (window.mStripWon) window.mStripWon(list);
                    btn.hidden = cur >= last;
                    btn.disabled = false;
                })['catch'](function () { location.href = u.href; });
        });
    }
    /* 인기 검색어 줄 : 모바일(≤1024)만 Swiper, PC로 넓히면 풀어서 여러 줄 */
    function initHot(wrap) {
        var box = wrap.querySelector('.ls_hot'), ul = box && box.querySelector('ul');
        if (!ul || !ul.children.length || !window.Swiper || !window.matchMedia) return;
        var mq = window.matchMedia('(max-width: 1024px)'), sw = null;
        var mark = function (on) {
            box.classList.toggle('swiper', on);
            if (!on) box.classList.remove('swiper-backface-hidden');  // destroy가 안 지우는 클래스
            ul.classList.toggle('swiper-wrapper', on);
            Array.prototype.forEach.call(ul.children, function (li) { li.classList.toggle('swiper-slide', on); });
        };
        Array.prototype.forEach.call(ul.querySelectorAll('a'), function (a) { a.setAttribute('draggable', 'false'); });
        var apply = function () {
            if (mq.matches && !sw) {
                mark(true);
                sw = new Swiper(box, {slidesPerView: 'auto', spaceBetween: 12, freeMode: true, watchOverflow: true});
            } else if (!mq.matches && sw) {
                sw.destroy(true, true); sw = null;
                mark(false);
            }
        };
        apply();
        if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply);
    }
    function init() {
        var wrap = document.querySelector('.list_search');
        if (!wrap) return;
        /* 결과 없음이면 인기 검색어 줄·개수·정렬 대신 안내만 (CSS .is_none) */
        var none = wrap.querySelector('.ls_none');
        if (none && !none.classList.contains('displaynone')) wrap.classList.add('is_none');
        initMore(wrap);
        if (!wrap.classList.contains('is_none')) initHot(wrap);
        if (window.mStripWon) window.mStripWon(wrap);
        window.addEventListener('load', function () { if (window.mStripWon) window.mStripWon(wrap); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
