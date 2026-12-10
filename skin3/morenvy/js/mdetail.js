jQuery(function ($) {

    var isMo = function () { return window.innerWidth < 1025; };


    /* 대표 이미지 슬라이드 + 썸네일 (PC) · 점 (모바일) */
    var $keyImg = $('.swiper_keyimg');
    if ($keyImg.find('.swiper-slide').length) {
        var thumbList = document.querySelector('.imgArea .swiper_thumb .swiper-wrapper');
        $keyImg.find('.swiper-slide img').each(function (i) {
            var src = this.getAttribute('src');
            if (!thumbList || !src) return;
            var li = document.createElement('li'), img = document.createElement('img');
            li.className = 'swiper-slide' + (i ? '' : ' on');
            li.setAttribute('data-i', i);
            img.src = src;
            img.alt = '';
            li.appendChild(img);
            thumbList.appendChild(li);
        });
        var thumbSwiper = thumbList && thumbList.children.length > 1 ? new Swiper(thumbList.parentNode, {slidesPerView: 'auto', spaceBetween: 16, watchOverflow: true}) : null;
        var keySwiper = new Swiper($keyImg[0], {
            slidesPerView: 1,
            watchOverflow: true,
            grabCursor: true,
            pagination: {el: '.swiper-pagination-keyimg', clickable: true},
            on: {
                slideChange: function (sw) {
                    if (!thumbSwiper) return;
                    $(thumbList).children().removeClass('on').eq(sw.activeIndex).addClass('on');
                    thumbSwiper.slideTo(Math.max(sw.activeIndex - 1, 0));
                }
            }
        });
        $(thumbList).on('click', 'li', function () { keySwiper.slideTo(Number(this.getAttribute('data-i')) || 0); });
    }

    /* 판매 일정 · 배송 일정 : 배송 일정은 상품정보의 상품간략설명 줄을 옮겨 옴, 값이 없으면 숨김 */
    (function () {
        var ship = document.querySelector('.prd_sched .sched_ship dd');
        var td = document.querySelector('.spec_box tr[rel="상품간략설명"]:not(.displaynone) td');
        if (ship && td) while (td.firstChild) ship.appendChild(td.firstChild);
        $('.prd_sched dl').each(function () {
            var dd = this.querySelector('dd');
            this.hidden = !(dd && ($.trim(dd.textContent) || dd.querySelector('img')));
        });
    })();

    /* 가격 "원" 빼기 : 공통 할인율 계산(cal_percent)이 넣은 뒤에 */
    function stripWon() {
        $('.infoArea .prd_price > span, #totalProducts td.right, #totalPrice .total').each(function () {
            var w = document.createTreeWalker(this, NodeFilter.SHOW_TEXT, null, false), n;
            while ((n = w.nextNode())) { if (n.nodeValue.indexOf('원') > -1) n.nodeValue = n.nodeValue.replace(/\s*원/g, ''); }
        });
    }
    setTimeout(stripWon, 700);
    $(window).on('load', function () { setTimeout(stripWon, 0); });
    /* 옵션·수량을 바꾸면 카페24가 금액을 다시 씀 */
    (function () {
        var box = document.getElementById('pop_option_box');
        if (box && 'MutationObserver' in window) new MutationObserver(stripWon).observe(box, {childList: true, subtree: true, characterData: true});
    })();

    /* 오른쪽 정보 칸 고정 : 화면보다 길면 아래쪽이 화면 끝에 닿을 때 멈춤 */
    (function () {
        var info = document.querySelector('.detailArea .infoArea');
        if (!info) return;
        function setTop() {
            if (isMo()) { info.style.removeProperty('--info-top'); return; }
            var head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head-h')) * 10 || 72;
            var gap = 40, top = head + gap;
            if (info.offsetHeight + top + gap > window.innerHeight) top = window.innerHeight - info.offsetHeight - gap;
            info.style.setProperty('--info-top', top + 'px');
        }
        setTop();
        $(window).on('resize load', setTop);
        if ('ResizeObserver' in window) new ResizeObserver(setTop).observe(info);
    })();

    /* 세트상품 가격 : 상품정보 표에 판매가 줄이 없으면 공통 할인율 계산(cal_percent)이 돌지 않으므로 직접 계산 */
    function setPrice() {
        var $p = $('.infoArea > .mainArea .prd_price');
        if (!$('.xans-product-setproduct').length || !$p.length || $('.xans-product-detaildesign tr[rel="판매가"]').length) return;
        var num = function (s) { return Number(String(s).split('(')[0].replace(/[^0-9]/g, '')) || 0; };
        var won = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; };
        var $price = $p.find('.price'), $sale = $p.find('.sale'), $rate = $p.find('.sale_box');
        var price = num($price.text());
        var sale = $sale.hasClass('displaynone') ? 0 : num($sale.text());
        if (sale && sale < price) {
            $price.text(won(price)).addClass('through').css('display', '');
            $sale.removeClass('displaynone').text(won(sale)).css('display', '');
            $rate.text(Math.round((price - sale) / price * 100) + '%').css('display', '');
        } else {
            $price.text(won(price)).removeClass('through').css('display', '');
            $sale.hide();
            $rate.text('').css('display', '');
        }
    }
    setPrice();
    $(window).on('load', setPrice);


    /* 팝업 : 쿠폰받기 · 공유하기 */
    var $dim = $('<div class="pop_dim"></div>').appendTo('body');
    function openPop($pop) {
        $('body > .layer_pop').removeClass('on');
        $pop.addClass('on');
        $dim.addClass('on');
        $('html').css('overflow', 'hidden');
    }
    function closePop() {
        $('body > .layer_pop').removeClass('on');
        $dim.removeClass('on');
        $('html').css('overflow', '');
    }
    function movePop(sel) {
        var $pop = $(sel).first();
        if ($pop.length && !$pop.parent().is('body')) $pop.appendTo('body');
        return $('body > ' + sel);
    }
    $(document).on('click', '.coupon_btn', function (e) {
        e.preventDefault();
        openPop(movePop('#coupon_pop'));
    });
    $(document).on('click', '.share_icon', function (e) {
        e.preventDefault();
        openPop(movePop('.sns_popup'));
    });
    $(document).on('click', '.layer_pop .pop_close, .pop_dim', closePop);
    $(document).on('keydown', function (e) { if (e.key === 'Escape') closePop(); });

    /* 쿠폰 문구 : 77.0% → 77%, 원 단위 콤마 */
    function formatCoupon() {
        $('#coupon_pop .discount').each(function () {
            var text = $.trim($(this).text()).replace(/(\d+)\.0%/, '$1%');
            if (text.indexOf('원') > -1) text = text.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
            $(this).text(text);
        });
    }
    formatCoupon();
    $(window).on('load', formatCoupon);

    /* 공유 */
    var pageUrl = function () {
        var c = document.querySelector('link[rel=canonical]');
        return (c && c.href) || (location.origin + location.pathname + location.search);
    };
    $(document).on('click', '.share_kakao', function () {
        if (typeof sendLink === 'function') sendLink();
    });
    $(document).on('click', '.share_facebook', function () { shareFacebook(); });
    $(document).on('click', '.share_x', function () {
        var url = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(pageUrl()) + '&text=' + encodeURIComponent($.trim($('.infoArea .prd_name').first().text()));
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) location.href = url;
        else window.open(url, 'xsharedialog', 'menubar=no,toolbar=no,resizable=yes,scrollbars=yes,height=600,width=600');
    });
    $(document).on('click', '.share_url', function () {
        var url = pageUrl();
        var done = function () { alert('URL이 복사되었습니다.'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(done);
        } else {
            var $t = $('<textarea>').val(url).css({position: 'fixed', opacity: 0}).appendTo('body').select();
            document.execCommand('copy');
            $t.remove();
            done();
        }
    });


    /* 세트상품 · 추가구성상품 */
    $(document).on('click', '.productSet > .title, .add_item_box > .title', function () {
        $(this).parent().toggleClass('active').children('.product').stop().slideToggle(300);
    });


    /* 상세 탭 이동 */
    $('.xans-product-additional .detail_menu a').on('click', function (e) {
        var $target = $($(this).attr('href'));
        if (!$target.length) return;
        e.preventDefault();
        var gap = window.innerWidth > 1024 ? 24 : 16;
        $('html, body').stop().animate({scrollTop: $target.offset().top - ($('#header').outerHeight() || 0) - gap}, 400);
    });

    /* 구매안내 펼침 */
    $('#prdInfo .info_t').each(function () {
        if (!$.trim($(this).find('.prdInfo_text').text())) $(this).addClass('empty');
    });
    $('#prdInfo .info_t_title').on('click', function () {
        $(this).parent().toggleClass('active').children('.prdInfo_text').stop().slideToggle(300);
    });


    /* 관련상품 */
    var $rel = $('.product_relation');
    if (!$rel.find('.prdList > li').length) {
        $rel.hide();
    } else {
        new Swiper($rel.find('.prd_slide')[0], {
            slidesPerView: 2.5,
            spaceBetween: 12,
            grabCursor: true,
            observer: true,
            observeParents: true,
            breakpoints: {
                600: {slidesPerView: 3.5, spaceBetween: 12},
                1025: {slidesPerView: 3.4, spaceBetween: 20},
                1440: {slidesPerView: 4.4, spaceBetween: 20}
            }
        });
    }


    /* 아래 고정 구매 버튼(#orderFixArea) : 모바일만 */
    var $fix = $('#orderFixArea');
    var $box = $('#pop_option_box');
    var $holder = $('.option_holder');
    var $inBtn = $('.infoArea > .productAction');

    function setFixH() {
        document.body.style.setProperty('--fix-h', $fix.outerHeight() + 'px');
    }
    function openOption() {
        $holder.css('min-height', $holder.outerHeight());
        $box.addClass('is_open');
        $('body').addClass('fix_option_open');
        setFixH();
    }
    function closeOption() {
        if (!$box.hasClass('is_open')) return;
        $box.removeClass('is_open');
        $holder.css('min-height', '');
        $('body').removeClass('fix_option_open');
        setFixH();
    }
    function checkFix() {
        if (!$fix.length || !$inBtn.length) return;
        var past = isMo() && $inBtn[0].getBoundingClientRect().bottom < 0;
        if (past === $fix.hasClass('on')) return;
        if (past) {
            $fix.addClass('on');
            $('body').addClass('fix_buy_on');
            setFixH();
        } else {
            closeOption();
            $fix.removeClass('on');
            $('body').removeClass('fix_buy_on');
        }
    }
    if ($fix.length && $box.length) {
        document.addEventListener('click', function (e) {
            if ($box.hasClass('is_open')) return;
            var btn = e.target.closest('#orderFixArea .action_button > a, #orderFixArea .action_button > button');
            if (!btn) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            openOption();
        }, true);

        /* 손잡이 : 구매바에서 누르면 열고, 시트에서 누르면 닫음 */
        $(document).on('click', '#orderFixArea .sheet_handle', openOption);
        $(document).on('click', '#pop_option_box .sheet_handle', closeOption);

        $(document).on('click', function (e) {
            if (!$box.hasClass('is_open')) return;
            if ($(e.target).closest('#pop_option_box .pop_layer_wrap, #orderFixArea, .layer_pop, .pop_dim, [id^="ec-"], .ec-base-layer').length) return;
            closeOption();
        });

        $(window).on('scroll', checkFix);
        $(window).on('resize', function () { checkFix(); if ($fix.hasClass('on')) setFixH(); });
        checkFix();
    }
});


/* 카카오톡 공유 : 카카오 앱 키를 넣고 주석을 풀면 공유 버튼에서 바로 씀 */
// Kakao.init('');
// function sendLink() {
//     var newURL = window.location.protocol + "//" + window.location.host + window.location.pathname;
//     var sharetitle = jQuery(".xans-product-detail .infoArea .prd_name").first().text();
//     var summary = jQuery(".xans-product-detail .infoArea .summary_desc").first().text();
//     var shareimg = jQuery(".xans-product-detail .imgArea .swiper_keyimg .swiper-slide:first-child img").attr('src');
//     Kakao.Link.sendDefault({
//     objectType: 'feed',
//     content: {
//       title: sharetitle,
//       description: summary,
//       imageUrl: 'https:'+shareimg,
//       link: {
//         mobileWebUrl: newURL,
//         webUrl: newURL
//       }
//     },
//     buttons: [
//       {
//         title: '웹으로 보기',
//         link: {
//           mobileWebUrl: newURL,
//           webUrl: newURL
//         }
//       },
//     ]
//   });
// }

/* 페이스북 공유 */
function shareFacebook() {
    var c = document.querySelector('link[rel=canonical]');
    var url = encodeURIComponent((c && c.href) || (location.origin + location.pathname));

    var shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + url;

    // 모바일 브라우저 감지
    var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
        // 모바일은 직접 이동 (팝업 차단 방지)
        location.href = shareUrl;
    } else {
        // PC는 팝업
        window.open(shareUrl, 'facebooksharedialog',
            'menubar=no,toolbar=no,resizable=yes,scrollbars=yes,height=500,width=1090'
        );
    }
}
