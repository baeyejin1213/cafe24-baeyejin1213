$(document).ready(function () {

/* �߰��̹��� */
(function ($) {

	// ���콺 ȣ���� ������ ���
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var MAX_CONCURRENT = 3;
    var queue = [];
    var running = 0;

    // �߰��̹����� �̸� �ٿ�ε��� �� ����
    function applyImg($a, src) {
        if (!src || $a.find('.img_hover').length) return;
        var img = new Image();
        img.onload = function () {
            $('<img>', { src: src, alt: '', 'class': 'img_hover' }).insertAfter($a.find('.img_main'));
        };
        img.src = src;
    }

    function pickSrc(html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var imgs = doc.querySelectorAll('.xans-product-addimage img');
        for (var i = 0; i < imgs.length; i++) {
            var src = imgs[i].getAttribute('ec-data-src') || imgs[i].getAttribute('src') || '';
            if (src.indexOf('/extra/') > -1) return src;
        }
        return imgs[1] ? (imgs[1].getAttribute('ec-data-src') || imgs[1].getAttribute('src')) : '';
    }

    function next() {
        if (running >= MAX_CONCURRENT || !queue.length) return;
        var $a = $(queue.shift());
        running++;
        $.get('/product/hover_img.html?product_no=' + $a.data('prd-no'))
            .done(function (html) { applyImg($a, pickSrc(html)); })
            .always(function () { running--; next(); });
    }

    function load($a, priority) {
        var el = $a[0];
        if (!$a.data('prd-no')) return;

        if ($a.data('hoverQueued')) {
            var i = queue.indexOf(el);
            if (priority && i > 0) { queue.splice(i, 1); queue.unshift(el); }
            return;
        }
        $a.data('hoverQueued', true);
        priority ? queue.unshift(el) : queue.push(el);
        next();
    }

    // ȭ�鿡 ���̴� ��ǰ���� �̸� �ε�
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (en.isIntersecting) { load($(en.target)); io.unobserve(en.target); }
        });
    }, { rootMargin: '200px' }) : null;

    function observeAll() {
        if (!io) return;
        $('.hover_thumb').each(function () {
            if (!this._hoverObserved) { this._hoverObserved = true; io.observe(this); }
        });
    }

    window.hoverThumbRefresh = observeAll;

    $(observeAll);
    $(window).on('load', observeAll);

    $(document).on('mouseenter', '.hover_thumb', function () { load($(this), true); });
})(jQuery);

});