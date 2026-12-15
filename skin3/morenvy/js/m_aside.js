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

    /* 하위 메뉴 열고 닫기(slide) — .on 은 바로 바꾸고, 움직이는 동안만 인라인 display 로 맞춤 */
    function slide($li, $sub) {
        var open = !$li.hasClass('on');
        $sub.stop(true, true);
        if (open) { $sub.hide(); $li.addClass('on'); $sub.slideDown(300, function () { $sub.css('display', ''); }); }
        else { $sub.css('display', 'block'); $li.removeClass('on'); $sub.slideUp(300, function () { $sub.css('display', ''); }); }
    }

    /* ARTIST · OTHER : 하위 분류가 있으면 펼치기 */
    $side.on('click', '.side_artist > a.cate, .side_artist .depth2 > ul > li:not(.noChild) > a.cate', function (e) {
        var $li = $(this).parent();
        if (!$li.children('.depth2, .depth3').length) return;
        e.preventDefault();
        slide($li, $li.children('.depth2, .depth3'));
    });

    /* 추가 메뉴 : 배너관리자 HTML 항목(.side_sub)에 하위 메뉴가 있으면 화살표 + 눌러서 펼치기, 없으면 칸을 지움
       배너가 그려진 뒤(init)에만 봄 — 그리기 전 틀에서 지우면 {#html} 자리가 사라짐 */
    function subMenus() {
        $side.find('.side_menu.morenvy-banner-area.init > li').each(function () {
            var $li = $(this), $sub = $li.children('.side_sub'), $a = $li.children('a');
            if (!$sub.length) return;
            if (!$sub.children().length) { $sub.remove(); return; }
            $li.addClass('has_sub');
            $a.attr({'aria-expanded': $li.hasClass('on') ? 'true' : 'false', role: 'button'});
        });
    }
    $side.on('click', '.side_menu > li.has_sub > a', function (e) {
        e.preventDefault();
        var $li = $(this).parent();
        slide($li, $li.children('.side_sub'));
        $(this).attr('aria-expanded', $li.hasClass('on') ? 'true' : 'false');
    });
    document.addEventListener('after-morenvy-banner-area', function (e) {
        if (e && e.elem && $(e.elem).closest('#aside').length) subMenus();
    });
    subMenus();

    /* 아티스트 사진 : 배너 타이틀 = 분류 이름 */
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
        subMenus();
        $side.find('.side_artist .depth2 .img').remove();
        setImages();
    });
});
