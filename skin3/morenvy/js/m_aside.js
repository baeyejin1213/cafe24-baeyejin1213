/* 사이드 메뉴 */
jQuery(function ($) {

    var $body = $('body');
    var $side = $('#aside');
    if (!$side.length) return;

    function sideToggle(open) {
        if (open && window.mSearchToggle) window.mSearchToggle(false);
        $body.toggleClass('sideOn', open);
        $side.attr('aria-hidden', open ? 'false' : 'true');
        if (window.mSetNav) mSetNav();
    }

    $(document).on('click', '.f_nav .side_open', function () { sideToggle(!$body.hasClass('sideOn')); });
    $side.on('click', '.side_close', function () { sideToggle(false); });
    $(document).on('keydown', function (e) { if (e.key === 'Escape') sideToggle(false); });

    /* ARTIST · OTHER : 하위 분류가 있으면 펼치기 */
    $side.on('click', '.side_artist > a.cate, .side_artist .depth2 > ul > li:not(.noChild) > a.cate', function (e) {
        var $li = $(this).parent();
        if (!$li.children('.depth2, .depth3').length) return;
        e.preventDefault();
        $li.toggleClass('on');
    });

    /* 아티스트 사진 : 배너관리자 타이틀과 분류 이름이 같으면 사진을 붙임 */
    function norm(t) { return $.trim(String(t || '')).replace(/\s+/g, ' ').toUpperCase(); }
    function setImages() {
        var imgs = {};
        $side.find('.side_artist_img .morenvy-banner').each(function () {
            var $img = $(this).find('img').first();
            var name = norm($(this).attr('data-name'));
            var src = $.trim($img.attr('src') || '');
            if (name && /^(https?:)?\/\/|^\/(?!\/)/.test(src) && !imgs[name]) imgs[name] = src;
        });
        $side.find('.side_artist .depth2 > ul > li > a.cate').each(function () {
            var $a = $(this);
            if ($a.children('.img').length) return;
            var src = imgs[norm($a.clone().children().remove().end().text())];
            var $box = $('<span class="img"></span>');
            if (src) $('<img alt="">').attr('src', src).appendTo($box);
            else $box.addClass('logo_img');
            $a.prepend($box);
        });
    }
    var tries = 0;
    (function wait() {
        if ($side.find('.side_artist .depth2').length) { setImages(); return; }
        if (tries++ < 30) setTimeout(wait, 200);
    })();
    document.addEventListener('after-morenvy-banner', function () {
        $side.find('.side_artist .depth2 .img').remove();
        setImages();
    });
});
