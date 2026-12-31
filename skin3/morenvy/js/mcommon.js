/* morenvy.com 250829 이동혁 */
jQuery(document).ready(function () {

    /* iOS : 입력칸을 누를 때 화면이 확대되지 않게 (두 손가락 확대는 iOS 가 그대로 허용) */
    (function () {
        var vp = document.querySelector('meta[name="viewport"]'), ua = navigator.userAgent;
        var ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
        if (!ios || !vp) return;
        var c = vp.getAttribute('content') || '';
        vp.setAttribute('content', /maximum-scale=/.test(c) ? c.replace(/maximum-scale=[\d.]+/, 'maximum-scale=1') : c + ', maximum-scale=1');
    })();

    /* 0.1초 후 화면 출력 */
    setTimeout(function () {
        jQuery('body').css('opacity', '1');
    }, 100);


    /* ----------------------------------------------------
        상단
    ------------------------------------------------------- */


	/*  텍스트 띠배너 */
    if (!getCookiefss("notToday_txtBan2")) {
        jQuery(".txt_ban2").show();
    };
    jQuery(".txt_ban2 .btn_close").on("click", function () {
        jQuery(this).hide().parents(".txt_ban2").slideUp();
        setCookieCpa("notToday_txtBan2", "yes", 1);
    });


    /* 상단 : 검색창 */
    jQuery(".search_box #keyword").attr("placeholder", jQuery(".search_box fieldset").attr("title"));

    /* 검색창 열기 */
    jQuery("#header .h_sec03 .h_menu .search").on("click", function () {
        jQuery("#searchBarForm").addClass("active");
        jQuery("#layoutDimmed").addClass("active");
    });

    jQuery(".side_login .search").on("click", function () {
        jQuery("#searchBarForm").addClass("active");
        jQuery("#layoutDimmed").addClass("active");
		jQuery("#aside").removeClass("active");
    });

    /* 검색창 닫기 */
    jQuery("#searchBarForm .top svg").on("click", function () {
        jQuery("#searchBarForm").removeClass("active");
        jQuery("#layoutDimmed").removeClass("active");
    });

    jQuery("#layoutDimmed").on("click", function () {
        jQuery("#aside").removeClass("active");
        jQuery("#searchBarForm").removeClass("active");
        jQuery("#layoutDimmed").removeClass("active");
    });

    /* ----------------------------------------------------
        상단
    ------------------------------------------------------- */


    /* ----------------------------------------------------
        상품 진열
    ------------------------------------------------------- */
    
	/* 장바구니 버튼 */
    jQuery(".ec-base-product .thumbnail .button .cart img.ec-admin-icon.cart").each(function () {
        jQuery(this).siblings(".cart_icon").attr("src", jQuery(this).attr("src"));
    });

    /* 브랜드 */
    jQuery(".description .spec li[rel='브랜드'] .m_item span").each(function () {
        jQuery(this).parents(".spec").siblings(".name").before("<div class='brand'></div>");
        jQuery(this).parents(".spec").siblings(".brand").text(jQuery(this).text());
    });


    /* 리뷰 */
    jQuery(".description .spec li[rel='리뷰']").each(function () {
        jQuery(this).wrapInner("<div class='review'></div>");
    });

    /* ----------------------------------------------------
        상품 진열 종료
    ------------------------------------------------------- */


    /* ----------------------------------------------------
        하단
    ------------------------------------------------------- */


    /* 하단 : 사업자정보확인 */
    const comRegno = jQuery("#footer .f_sec02 .company .com_regno_btn").eq(0).text().replace(/[\[\]]/g, "");
    jQuery("#footer .f_sec02 .company .com_regno_btn").text(comRegno);


    /* ----------------------------------------------------
        하단
    ------------------------------------------------------- */


    /* ----------------------------------------------------
        검색 페이지
    ------------------------------------------------------- */

    /* 검색창 멘트 */
    jQuery(".xans-product-searchdata .searchField .keyword").attr("placeholder", jQuery(".search_box fieldset").attr("title"));


    /* 검색창 돋보기 아이콘 */
    if (jQuery(window).innerWidth() <= 767) {
        jQuery(".xans-product-searchdata .searchField .btnSearch").attr("src", "/morenvyimg/search_m.svg");
    } else {
        jQuery(".xans-product-searchdata .searchField .btnSearch").attr("src", "/morenvyimg/search.svg");
    };
    
    jQuery(window).on("resize", function () {
        if (jQuery(window).innerWidth() <= 767) {
            jQuery(".xans-product-searchdata .searchField .btnSearch").attr("src", "/morenvyimg/search_m.svg");
        } else {
            jQuery(".xans-product-searchdata .searchField .btnSearch").attr("src", "/morenvyimg/search.svg");
        };
    });

    /* ----------------------------------------------------
        검색 페이지
    ------------------------------------------------------- */


    addSaleBox();
    cal_percent();


    setTimeout(function () {
        addSaleBox();
        cal_percent();
    }, 500);

    /* morenvy.com 목록 더보기 클릭시 할인율 계산 */
    jQuery('.ec-base-product ul.prdList').each(function(i){
        const target = this;
        let observer = new MutationObserver((mutations) => {
            addSaleBox();
            cal_percent();
        });
        observer.observe(target, { attributes: false, childList: true });
    });


    if (jQuery('.xans-member-login').val() != undefined) {
        jQuery('#member_passwd').attr('placeholder', '비밀번호');
    }

    /* 로그인 모바일/pc 비교 */
    if (jQuery('.login_wrap .option .auto input').length > 0) {
        jQuery('.login_wrap .option .auto').addClass('mo');
    } else {
        jQuery('.login_wrap .option .auto').hide();
    }

    if(jQuery('.wrap_sns_log a:not(.displaynone)').length > 0) {
        jQuery('.login__sns .sns_h').show();
    } else {
        jQuery('.login__sns .sns_h').hide();
    }


    setTimeout(function () {
        if (jQuery('.xans-myshop-orderhistorynologin').val() != undefined) {
            jQuery('#order_name').attr('placeholder', '주문자명');
            jQuery('#order_id').attr('placeholder', '주문번호 (하이픈 “-”포함)');
            jQuery('#order_password').attr('placeholder', '비회원 주문 비밀번호');
        }
    }, 100);


    /* morenvy.com 품절상품 */
    jQuery('.ec-base-product .prdList li').each(function () {
        var soldout = $(this).find('.soldout_icon');

        if (soldout.find('img').length > 0) {
            soldout.addClass('soldout');
            soldout.html(`SOLD<br>OUT`);
        }
    });


    /* 마이페이지 최근 본 상품 */
    $('.myshopArea .xans-product-listitem li').each(function () {
        var Btn = $(this);
        // 할인가격
        var price = Btn.find('.price li:nth-child(2)');
        // 프로모션 가격
        var salePrice = Btn.find('.price li:last-child');

        // 프로모션 가격이 있으면 할인가격 숨김
        if (!salePrice.hasClass('displaynone')) {
            price.hide();
        }
    });

    /* 마이페이지 메뉴에서 해당 페이지에서 클래스 추가 */
    var titleText = $('.myshopArea .titleArea h2').text().replace(/\s+/g, '');
    var myPath = location.pathname.replace(/^\/skin-[^/]+/, '');
    var myDir = myPath.split('/').length > 3 ? myPath.replace(/[^/]+$/, '') : '';

    $('.xans-myshop-main .menu li a').each(function () {
        var p = (this.pathname || '').replace(/^\/skin-[^/]+/, '');
        if ((titleText && $(this).text().replace(/\s+/g, '').indexOf(titleText) !== -1) || p === myPath || (myDir && p.indexOf(myDir) === 0)) {
            $(this).addClass('on');
        }
    });

    jQuery('.xans-order-list .prdBox .price .txtSecondary').each(function () {
        var discount_price = jQuery(this).text();

        if (discount_price == '-0') {
            jQuery(this).parent().remove();
        }
    });

    
    /* 게시판 댓글 */
    jQuery("#contents .xans-board-commentlist .boardComment li .btnNormal.typeReplyList").on("click", function () {
        jQuery(this).toggleClass("on");
    });
});


/* 세일박스 없을 경우를 대비 */
function addSaleBox() {
    jQuery('.spec').each(function () {
        var thisResult = jQuery(this).find('.sale_box').length;
        if (!thisResult) {
            jQuery(this).prepend('<div class="sale_box"></div>');
        }
    });
}


/* morenvy.com 할인율 */
function cal_percent() {
    jQuery("[rel='판매가']").each(function(){
        var that = jQuery(this);
        //     return;
        // }


        /* DOM캐싱해서 한번만 처리 */
        var that_m_custom = jQuery(".xans-product-setproduct").length > 0 ? that : that.siblings("[rel='소비자가']");
        var that_m_sale = that.siblings("[rel='할인판매가']");
        var that_sale_box = that.parents('li').find('.sale_box');
        var that_m_item = that.find('.m_item');
        var that_product_detail = that.parents('.xans-product-detail');

        var m_custom = jQuery(".xans-product-setproduct").length > 0 ? that_m_custom.find('.m_item').text().split('(')[0].replace(/[^0-9]/g,'') : that_m_custom.find('.m_item').text().replace(/[^0-9]/g,'');
        var m_price = jQuery(".xans-product-setproduct").length > 0 ? that_m_item.text().split('(')[0].replace(/[^0-9]/g,'') : that_m_item.text().replace(/[^0-9]/g,'');
        var m_price_detail = jQuery('.xans-product-detail .prd_price .price').text().replace(/[^0-9]/g,''); // 판매가(셋트상품 + 상세페이지)
        var m_sale = '';
        if (that_m_sale.find('#span_product_price_sale').length != 0 ){
            m_sale =  that_m_sale.find('#span_product_price_sale').html().split('<')[0].replace(/[^0-9]/g,'');
        } else {
            m_sale = (that_m_sale.find('.m_item').html() || '').replace(/^(\s*<[^>]+>)+/, '').split('<')[0].split('(')[0].replace(/[^0-9]/g,'');
        }
        if( typeof m_sale == "undefined" || m_sale == "" || m_sale == null ) {
            m_sale = m_price
        }

        if (that_product_detail.length != 0 && !that.parent().hasClass('spec') && that_m_custom.length == 0) {
            var that_price_custom = that_product_detail.find('.prd_price .custom');
            var m_price_custom = that_price_custom.text().replace(/[^0-9]/g,'');
            if (m_price_custom != '' && Number(m_price_custom) >= Number(m_price)) {
                that_m_custom = that_price_custom;
                m_custom = m_price_custom;
            } else {
                that_price_custom.hide();
            }
        }

        /* 할인율 계산 */
        if(that_m_sale.length != 0 && m_price != m_sale){
            /* 할인판매가 O */
            var p_sale = Math.round(( m_price - m_sale ) / m_price * 100 );
            var p_sale_detail = Math.round(( m_price_detail - m_sale ) / m_price_detail * 100 );
            that_m_custom.not(that).hide();
            if(that.parent().hasClass('spec')){
                /* 상품목록 */
                that_sale_box.text(p_sale + '%').insertBefore(jQuery(this).siblings("[rel='할인판매가']")).css('display','inline-block');
                that.addClass('through');
                that_m_sale.addClass('msale').find('span').filter(function(){ return /^[0-9]+%$/.test(jQuery.trim(jQuery(this).text())); }).hide();
            } else {
                /* 상세페이지 */
                that_product_detail.find('.prd_price .sale_box').text(p_sale_detail + '%').css('display','inline-block');
                that_product_detail.find('.prd_price .custom').hide();
                that_product_detail.find('.prd_price .sale').addClass('msale').text(numberWithCommas(m_sale) + "원");
                that_product_detail.find('.prd_price .price').addClass('through').text(numberWithCommas(m_price_detail) + "원");
            }

        } else if (that_m_custom.length != 0){
            /* 할인판매가 X & 소비자가 O */
            if (that.parent().hasClass('spec') ? Number(m_custom) > Number(m_price) : m_custom != m_price){
                var sale_cnt = Math.round( ( m_custom - m_price ) / m_custom * 100 );

                if(that.parent().hasClass('spec')){
                    /* 상품목록 */
                    that_sale_box.text(sale_cnt + '%').insertBefore(that).css('display','inline-block');
                    that.addClass('msale');
                    that_m_custom.addClass('through').css('display','inline-block');
                } else {
                    /* 상세페이지 */
                    that_product_detail.find('.prd_price .sale_box').text(sale_cnt + '%').css('display','inline-block');
                    that_product_detail.find('.prd_price .price').addClass('msale');
                    that_product_detail.find('.prd_price .custom').addClass('through');
                    console.log(m_price)
                }
            } else {
                /* 소비자가 == 판매가 */
                if(that.parent().hasClass('spec')){
                    /* 상품목록 */
                    that.addClass('msale');
                    that_m_custom.hide();
                }else{
                    /* 상세페이지 */
                    that_product_detail.find('.prd_price .sale_box').hide();
                    that_product_detail.find('.prd_price .price').addClass('msale').text(numberWithCommas(m_price_detail) + "원");
                    that_product_detail.find('.prd_price .custom').hide();
                }
            }
        } else {
            /* 할인판매가 X & 소비자가 X */
            if(that.parent().hasClass('spec')){
                /* 상품목록 */
                that.addClass('msale');
            }else{
                /* 상세페이지 */
                that_product_detail.find('.prd_price .sale_box').hide();
                that_product_detail.find('.prd_price .price').addClass('msale');
            }
        }

        /* 소비자가 0원일때 삭제 */
        if( that_product_detail.find('.prd_price .custom').text() == '0원'){
            that_product_detail.find('.prd_price .custom').hide();
        }

        var text1 = that_sale_box.text();
        if (isNumberAbsent(text1)) {
            that_sale_box.addClass('m_off');
        }

        var text2 = that_m_custom.text();
        if (text2 == 0) {
            that.parents('li').find("[rel='소비자가']").addClass('m_off');
        }
    });
};

function isNumberAbsent(text) {
    var regex = /\d/;
    return !regex.test(text);
}

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}


/* morenvy.com 쿠키 스크립트 */
function setCookieM(cookie_name, cookie_value, expire_date) {
    var today = new Date();
    var expire = new Date();
    expire.setTime(today.getTime() + 3600000 * 24 * expire_date);
    cookies = cookie_name + '=' + cookie_value + '; path=/;';
    if (expire_date != 0) cookies += 'expires=' + expire.toGMTString();
    document.cookie = cookies;
}

function delCookieM(cookie_name) {
    var _today = new Date();
    var value = '';
    _today.setDate(_today.getDate() - 1);
    document.cookie = cookie_name + '=' + value + '; path=/;' + '; expires=' + _today.toGMTString();
}

function getCookieM(name) {
    lims = document.cookie;
    var index = lims.indexOf(name + '=');
    if (index == -1) {
        return null;
    }
    index = lims.indexOf('=', index) + 1;
    var endstr = lims.indexOf(';', index);
    if (endstr == -1) {
        endstr = lims.length;
    }
    return unescape(lims.substring(index, endstr));
}


/* 상단 · 하단 공통 */

/* 배너관리자 링크 정리 */
function mSafeLinks(root) {
    var SAFE_URL = /^(https?:\/\/[^\s\\]|\/(?![\/\\])|\.{1,2}\/|\?|#.)/i;
    jQuery(root || document).find('a[href]').each(function () {
        var href = jQuery.trim(this.getAttribute('href') || '');
        if (!href || href === '#' || href.indexOf('{#') === 0 || href.indexOf('%7B#') === 0 || !SAFE_URL.test(href)) {
            this.removeAttribute('href');
            this.removeAttribute('target');
            return;
        }
        var target = this.getAttribute('target');
        if (target === '_blank') this.setAttribute('rel', 'noopener noreferrer');
        else if (target !== '_self' && target !== '_parent') this.removeAttribute('target');
    });
}
document.addEventListener('after-morenvy-banner-area', function (e) {
    if (e && e.elem) mSafeLinks(e.elem);
});

(function () {
    try {
        if (/cafe24\s?plus/i.test(navigator.userAgent || '')) document.documentElement.classList.add('is_app');
    } catch (e) {}
})();

/* 가로로 넘기는 탭 줄 : Swiper */
window.mSwipeRow = function (list, mq) {
    if (!list || !window.Swiper || list.getAttribute('data-swipe')) return;
    list.setAttribute('data-swipe', '1');
    var media = mq && window.matchMedia ? window.matchMedia(mq) : null, sw = null, wrap = null;
    function gap() {
        var g = parseFloat(getComputedStyle(list).columnGap) || 0;
        list.style.setProperty('--sw-gap', g + 'px');
        return g;
    }
    function current() {
        var i = -1;
        Array.prototype.some.call(wrap.children, function (el, k) {
            if (el.matches('.selected, .on, [aria-selected="true"]') || el.querySelector('.on, [aria-selected="true"], [aria-current]')) { i = k; return true; }
            return false;
        });
        return i;
    }
    function on() {
        if (sw || !list.children.length) return;
        wrap = document.createElement('div');
        wrap.className = 'swiper-wrapper';
        while (list.firstChild) wrap.appendChild(list.firstChild);
        list.appendChild(wrap);
        Array.prototype.forEach.call(wrap.children, function (el) {
            el.classList.add('swiper-slide');
            Array.prototype.forEach.call(el.querySelectorAll('a, img'), function (a) { a.setAttribute('draggable', 'false'); });
        });
        list.classList.add('swiper', 'm_swipe');
        list.scrollLeft = 0;
        gap();
        sw = new Swiper(list, {
            slidesPerView: 'auto', spaceBetween: 0, watchOverflow: true, observer: true, observeParents: true, a11y: {enabled: false},
            on: {beforeResize: gap}
        });
        var i = current();
        if (i > 0) sw.slideTo(i, 0);
    }
    function off() {
        if (!sw) return;
        sw.destroy(true, true); sw = null;
        Array.prototype.forEach.call(wrap.children, function (el) { el.classList.remove('swiper-slide'); });
        while (wrap.firstChild) list.insertBefore(wrap.firstChild, wrap);
        list.removeChild(wrap); wrap = null;
        list.classList.remove('swiper', 'm_swipe', 'swiper-backface-hidden');
        list.style.removeProperty('--sw-gap');
    }
    function apply() { if (!media || media.matches) on(); else off(); }
    /* 키보드로 가려진 탭에 오면 그 탭이 보이게 */
    list.addEventListener('scroll', function () { if (sw) list.scrollLeft = 0; });
    list.addEventListener('focusin', function (e) {
        if (!sw) return;
        var k = Array.prototype.indexOf.call(wrap.children, e.target.closest('.swiper-slide'));
        var r = e.target.getBoundingClientRect(), b = list.getBoundingClientRect();
        if (k > -1 && (r.left < b.left || r.right > b.right)) sw.slideTo(k);
    });
    apply();
    if (media) { if (media.addEventListener) media.addEventListener('change', apply); else if (media.addListener) media.addListener(apply); }
    list.mSwipe = function (i) { if (sw) sw.slideTo(i); };
};
(function () {
    function init() {
        Array.prototype.forEach.call(document.querySelectorAll('.ec-base-tab.typeNav .menu'), function (el) { window.mSwipeRow(el, '(max-width: 1024px)'); });
        Array.prototype.forEach.call(document.querySelectorAll('.bd_group ul, .bd_faq .bd_cate .board_cate_wrap, .m_sec06 .board_tabs, .cart_empty .ce_artist.init'), function (el) { window.mSwipeRow(el); });
    }
    if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
    /* 메인 NEW 탭 : 배너관리자가 그린 뒤 */
    document.addEventListener('after-morenvy-banner-area', function (e) {
        var el = e && e.elem;
        if (el && el.classList && el.classList.contains('new_tabs') && el.querySelector('.m_tab')) setTimeout(function () { window.mSwipeRow(el); }, 0);
        if (el && el.classList && el.classList.contains('ce_artist') && el.querySelector('.morenvy-banner')) setTimeout(function () { window.mSwipeRow(el); }, 0);
    });
})();

if (/\/member\/modify/.test(location.pathname)) {
    try { sessionStorage.removeItem('my_artist_v2'); } catch (e) {}
}

function mStripWon(root) {
    var list = (root || document).querySelectorAll('.prd_item .spec li[rel$="가"] .m_item');
    Array.prototype.forEach.call(list, function (el) {
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false), n;
        while ((n = w.nextNode())) { if (n.nodeValue.indexOf('원') > -1) n.nodeValue = n.nodeValue.replace(/\s*원/g, ''); }
    });
    mFlagBadge(root);
    mNameBreak(root);
}

/* 상품명이 "[" 로 시작하면 첫 "]" 뒤에서 줄바꿈 (글자는 건드리지 않고 <br> 만 끼움) */
function mNameBreak(root) {
    if (root && root.jquery) root = root[0];
    /* 상품카드 + 빈 장바구니 "최근 본 상품" */
    var list = (root || document).querySelectorAll('.prd_item .name a, .ce_list .name a');
    Array.prototype.forEach.call(list, function (a) {
        if (a.getAttribute('data-nb')) return;
        a.setAttribute('data-nb', '1');
        var all = a.textContent || '', j = all.indexOf(']');
        /* "[" 로 시작하고 "]" 뒤에 글자가 있을 때만 */
        if (!/^\s*\[/.test(all) || j < 0 || !all.slice(j + 1).trim()) return;
        var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT, null, false), n, i;
        while ((n = w.nextNode())) {
            i = n.nodeValue.indexOf(']');
            if (i < 0) continue;
            var rest = n.splitText(i + 1);
            rest.nodeValue = rest.nodeValue.replace(/^\s+/, '');
            n.parentNode.insertBefore(document.createElement('br'), rest);
            return;
        }
    });
}

var M_FLAG_TITLE = 'flag';
function mFlagText(li) {
    if (!li || li.classList.contains('displaynone')) return '';
    return (li.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30);
}
function mFlagBadge(root) {
    var items = (root || document).querySelectorAll('.prd_item');
    Array.prototype.forEach.call(items, function (item) {
        var thumb = item.querySelector('.thumb');
        if (!thumb || thumb.querySelector('.prd_flag')) return;
        var li = Array.prototype.filter.call(item.querySelectorAll('.spec li[rel]'), function (el) {
            return el.getAttribute('rel').trim().toLowerCase() === M_FLAG_TITLE;
        })[0];
        var txt = mFlagText(li);
        if (!txt) return;
        var b = document.createElement('span');
        b.className = 'prd_flag';
        b.textContent = txt;
        thumb.appendChild(b);
    });
}

/* 하단 고정 메뉴 : 지금 페이지 표시 */
function mSetNav() {
    var $nav = jQuery('.f_nav');
    if (!$nav.length) return;
    /* 미리보기 주소 /skin-skinN 은 떼고 봄 */
    var path = location.pathname.replace(/^\/skin-skin\d+(?=\/|$)/, '') || '/';
    var key = '';
    if (jQuery('body').hasClass('sideOn')) key = 'nav_cate';
    else if (jQuery('body').hasClass('searchOn')) key = 'nav_search';
    else if (path === '/' || path === '/index.html') key = 'nav_home';
    else if (path.indexOf('/myshop/wish_list') === 0) key = 'nav_wish';
    else if (path.indexOf('/myshop/') === 0) key = 'nav_my';
    $nav.find('li').each(function () {
        jQuery(this).toggleClass('on', !!key && jQuery(this).hasClass(key));
    });
}

jQuery(function ($) {

    var $body = $('body');
    var $header = $('#header.h_type02');
    if (!$header.length) return;
    var MO = window.matchMedia('(max-width: 1024px)');


    /* 띠배너 */
    var banSwiper = null;
    function initBan() {
        var $area = $('.txt_ban2 .morenvy-banner-area');
        if (banSwiper || !$area.hasClass('init') || !window.Swiper) return;
        var total = $area.find('.swiper-slide').length;
        if (!total) return;
        $area.addClass('swiper-wrapper');
        banSwiper = new Swiper($('.txt_ban2')[0], {
            direction: 'vertical',
            loop: total > 1,
            speed: 600,
            autoplay: total > 1 ? {delay: 4000, disableOnInteraction: false} : false,
            allowTouchMove: total > 1
        });
    }

    function afterBanner() {
        /* 배너 영역 링크만 검사 */
        $('.morenvy-banner-area').each(function () { mSafeLinks(this); });
        initBan();
    }
    document.addEventListener('after-morenvy-banner', afterBanner);
    $(window).on('load', function () { setTimeout(afterBanner, 300); });
    /* 신호가 이미 지나갔으면 load 까지 안 기다리고 바로 */
    if ($('.txt_ban2 .morenvy-banner-area').hasClass('init')) afterBanner();


    /* 검색 */
    function searchPlace() {
        var form = document.getElementById('searchBarForm');
        if (!form) return;
        if (MO.matches) { form.style.top = ''; form.style.maxHeight = ''; return; }
        var bottom = Math.max(0, Math.round($header[0].getBoundingClientRect().bottom));
        form.style.top = bottom + 'px';
        form.style.maxHeight = 'calc(100% - ' + bottom + 'px)';
    }
    function searchToggle(open) {
        if (open) {
            $body.removeClass('sideOn');
            searchPlace();
        }
        $('#searchBarForm').toggleClass('active', open);
        $body.toggleClass('searchOn', open);
        $header.find('.h_util .search').toggleClass('on', open);
        mSetNav();
        if (open && !MO.matches) setTimeout(function () { $('#searchBarForm #keyword').trigger('focus'); }, 300);
    }
    window.mSearchToggle = searchToggle;
    $header.on('click', '.h_util .search a', function (e) { e.preventDefault(); searchToggle(!$body.hasClass('searchOn')); });
    $(document).on('click', '.f_nav .search_open', function () { searchToggle(!$body.hasClass('searchOn')); });
    $(document).on('click', '.search_box .sch_close, .search_box .sch_close_btn, .h_dim', function () { searchToggle(false); });
    $(document).on('keydown', function (e) { if (e.key === 'Escape') searchToggle(false); });
    $(window).on('resize', function () { if ($body.hasClass('searchOn')) searchPlace(); });

    var KW_BOX = '.search_box fieldset, .ls_form fieldset';
    function kwSync(box) {
        var input = $(box).find('input[name="keyword"]')[0];
        $(box).toggleClass('has_kw', !!input && $.trim(input.value) !== '');
    }
    $(KW_BOX).each(function () { kwSync(this); });
    $(window).on('load', function () { $(KW_BOX).each(function () { kwSync(this); }); });
    $(document).on('input change keyup', '.search_box fieldset input[name="keyword"], .ls_form fieldset input[name="keyword"]', function () {
        kwSync($(this).closest('fieldset')[0]);
    });
    $(document).on('click', '.search_box fieldset .btn_clear, .ls_form fieldset .btn_clear', function (e) {
        e.preventDefault();
        var box = $(this).closest('fieldset'), input = box.find('input[name="keyword"]');
        input.val('').trigger('focus');
        kwSync(box[0]);
    });


    /* 해외몰 */
    $(document).on('click', '.lang .lang_btn', function (e) {
        e.preventDefault();
        var $lang = $(this).closest('.lang');
        /* 상단은 마우스면 호버로 열림 */
        if ($lang.closest('#header').length && window.matchMedia('(hover: hover)').matches) return;
        $('.lang.open').not($lang).removeClass('open');
        $lang.toggleClass('open');
    });
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.lang').length) $('.lang.open').removeClass('open');
    });


    (function () {
        var wrap = document.querySelector('.bd_wrap');
        if (!wrap) return;
        var nav = wrap.querySelector('.bd_group'), name = wrap.querySelector('.bd_head .page_name');
        var m = location.search.match(/[?&]board_no=(\d+)/) || location.pathname.match(/\/(?:article|board)\/[^\/]+\/(\d+)(?:\/|$)/);
        var on = nav && m ? nav.querySelector('a[data-board="' + m[1] + '"]') : null;
        if (on) {
            on.parentNode.classList.add('on');
            on.setAttribute('aria-current', 'page');
            nav.hidden = false;
            if (name && nav.getAttribute('data-title')) name.textContent = nav.getAttribute('data-title');
            var ul = on.parentNode.parentNode, li = on.parentNode;
            ul.scrollLeft = li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2;
        }
        wrap.classList.add('is_named');
    })();

    /* 게시판 본문 */
    (function () {
        var els = document.querySelectorAll('.bd_view .detail [style*="background"], .bd_faq .bd_a_cont [style*="background"]');
        Array.prototype.forEach.call(els, function (el) {
            var c = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) || []).map(Number);
            if (c.length < 3 || (c.length > 3 && c[3] < .5)) return;
            if (.299 * c[0] + .587 * c[1] + .114 * c[2] < 128) el.classList.add('is_dark_bg');
        });
    })();

    (function () {
        var t = document.querySelector('.terms_wrap .page_title, .bd_wrap .page_title, .login_wrap .page_title, .join_wrap .page_title, .my_wrap .page_title, .my_sub_head .page_title, .order_head .page_title, .cart_head .page_title, .store_head .page_title'), left = $header[0].querySelector('.h_left');
        if (!t || !left || left.querySelector('.h_page')) return;
        var c = t.cloneNode(true);
        c.className = 'h_page';
        /* 마이페이지 하위 페이지 : 헤더에는 그 페이지 제목 */
        var sub = t.closest('.my_sub_head') && document.querySelector('.myshopArea .titleArea--myshop h2'), name = c.querySelector('.page_name');
        if (sub && name) name.textContent = sub.textContent.replace(/\s+/g, ' ').trim();
        left.insertBefore(c, left.firstChild);
    })();

    /* 로그인 : 좌측 상품 벽 */
    (function () {
        var box = document.querySelector('.login_wrap .login_visual');
        if (!box) return;
        var pc = window.matchMedia('(min-width: 1025px)'), stage = null;
        var ROWS = [[84, .066], [76, .069], [90, .989], [80, .982], [94, .957], [86, .016]], PER = 7;
        var build = function () {
            var srcs = [];
            box.querySelectorAll('.login_wall_src img').forEach(function (img) {
                var s = img.getAttribute('src');
                if (s && srcs.indexOf(s) < 0) srcs.push(s);
            });
            if (!srcs.length) return false;
            stage = document.createElement('div'); stage.className = 'login_wall_stage';
            var plane = document.createElement('div'); plane.className = 'login_wall_plane';
            ROWS.forEach(function (v, r) {
                var row = document.createElement('div'); row.className = 'login_wall_row';
                row.style.setProperty('--r', r); row.style.setProperty('--d', v[0] + 's'); row.style.setProperty('--p', v[1]);
                for (var k = 0; k < PER * 2; k++) {
                    var img = document.createElement('img');
                    img.src = srcs[(r * PER + k % PER) % srcs.length]; img.alt = ''; img.decoding = 'async';
                    row.appendChild(img);
                }
                plane.appendChild(row);
            });
            stage.appendChild(plane); box.appendChild(stage);
            return true;
        };
        var fit = function () {
            if (!pc.matches) return;
            if (!stage && !build()) return;
            stage.style.setProperty('--s', Math.max(box.clientWidth / 960, box.clientHeight / 1280));
        };
        fit();
        window.addEventListener('resize', fit);
    })();

    (function () {
        var wrap = document.querySelector('.login_wrap'), form = wrap && wrap.querySelector('.xans-member-login .form');
        if (!form) return;

        /* 비회원 주문조회 : 주문조회로 돌아가는 주소일 때만 */
        if (/\/myshop\/order\/list\.html$/.test(new URLSearchParams(location.search).get('returnUrl') || '')) {
            wrap.classList.add('noLogin');
            document.querySelectorAll('.login_wrap .page_name, #header .h_page .page_name').forEach(function (h) { h.textContent = '비회원 주문조회'; });
        }

        /* 비회원 주문조회 입력칸 */
        var NM = {
            order_name: ['주문자명', '주문자명', 'name'],
            order_id: ['주문번호', '주문번호 (하이픈 “-”포함)', 'off'],
            order_password: ['비회원 주문 비밀번호', '비회원 주문 비밀번호', 'off']
        };
        Object.keys(NM).forEach(function (id) {
            var input = document.getElementById(id);
            if (!input || !input.closest('.login_wrap')) return;
            if (!document.querySelector('label[for="' + id + '"]')) {
                var lb = document.createElement('label');
                lb.className = 'hide_txt';
                lb.htmlFor = id;
                lb.textContent = NM[id][0];
                input.parentNode.insertBefore(lb, input);
            }
            input.setAttribute('placeholder', NM[id][1]);
            input.setAttribute('autocomplete', NM[id][2]);
        });

        var AC = {member_id: 'username', member_passwd: 'current-password'};
        form.querySelectorAll('label.ePlaceholder').forEach(function (lb) {
            var input = lb.querySelector('input'), name = lb.getAttribute('title');
            if (!input || !name) return;
            if (!lb.querySelector('.hide_txt')) {
                var s = document.createElement('span');
                s.className = 'hide_txt';
                s.textContent = name;
                lb.insertBefore(s, lb.firstChild);
            }
            input.setAttribute('placeholder', name);
            if (AC[input.id]) input.setAttribute('autocomplete', AC[input.id]);
        });

        /* 최근 로그인 : 누른 SNS 이름만 저장 */
        var KEY = 'login_recent_sns', SNS = ['btnNaver', 'btnKakao', 'btnApple', 'btnGoogle', 'btnFacebook', 'btnLine'];
        var box = form.querySelector('.wrap_sns_log');
        if (box) {
            var last = null;
            try { last = localStorage.getItem(KEY); } catch (e) {}
            if (SNS.indexOf(last) > -1) {
                var on = box.querySelector('a.' + last + ':not(.displaynone)');
                if (on) on.classList.add('is_recent');
            }
            box.addEventListener('click', function (e) {
                var a = e.target.closest('a');
                if (!a) return;
                var k = SNS.filter(function (c) { return a.classList.contains(c); })[0];
                try { if (k) localStorage.setItem(KEY, k); } catch (e2) {}
            }, true);
        }

        var vv = window.visualViewport;
        if (!vv) return;
        vv.addEventListener('resize', function () {
            var el = document.activeElement, box = el && el.tagName === 'INPUT' ? el.closest('.login_wrap .login') : null;
            var btn = box && box.querySelector('.btnSubmit');
            if (!btn) return;
            var over = btn.getBoundingClientRect().bottom + 16 - (vv.offsetTop + vv.height);
            if (over > 0) window.scrollBy(0, over);
        });
    })();

    /* 아이디 · 비밀번호 찾기 */
    (function () {
        var wrap = document.querySelector('.find_wrap');
        if (!wrap) return;
        var AC = { name: 'name', email: 'email', member_id: 'username', mobile1: 'tel-area-code', mobile2: 'tel-local-prefix', mobile3: 'tel-local-suffix', new_passwd: 'new-password', new_passwd_confirm: 'new-password', verification_code: 'one-time-code' };
        wrap.querySelectorAll('.ec-base-desc.gVer > li').forEach(function (li, i) {
            var term = li.querySelector('.term');
            if (!term) return;
            if (!term.id) term.id = 'find_term' + i;
            li.querySelectorAll('.desc input:not([type="radio"]):not([type="hidden"]), .desc select').forEach(function (el) {
                if (el.closest('label') || (el.id && wrap.querySelector('label[for="' + el.id + '"]'))) return;
                el.setAttribute('aria-labelledby', term.id);
            });
        });
        wrap.querySelectorAll('input:not([type="radio"]):not([type="hidden"])').forEach(function (el) {
            el.setAttribute('autocomplete', AC[el.id] || 'off');
        });
    })();

    (function () {
        var wrap = document.querySelector('.join_wrap .xans-member-join');
        if (!wrap) return;

        /* 펼친 약관 스크롤 막대 */
        function scrollBar(cont) {
            var card = cont.querySelector('.terms_card'), box = card && card.querySelector('.terms_cont');
            if (!box) return function () {};
            var bar = document.createElement('span'), thumb = document.createElement('i');
            bar.className = 'agree_bar';
            bar.setAttribute('aria-hidden', 'true');
            bar.appendChild(thumb);
            card.appendChild(bar);
            box.tabIndex = 0;
            function update() {
                var view = box.clientHeight, full = box.scrollHeight;
                bar.hidden = full <= view + 1;
                if (bar.hidden) return;
                var track = bar.clientHeight, h = Math.max(24, track * view / full);
                thumb.style.height = h + 'px';
                thumb.style.transform = 'translateY(' + (track - h) * box.scrollTop / (full - view) + 'px)';
            }
            box.addEventListener('scroll', update, {passive: true});
            window.addEventListener('resize', function () { if (!cont.hidden) update(); });
            return update;
        }
        wrap.querySelectorAll('.agree_toggle').forEach(function (btn) {
            var cont = document.getElementById(btn.getAttribute('aria-controls'));
            if (!cont) return;
            var update = scrollBar(cont);
            btn.addEventListener('click', function () {
                var open = btn.getAttribute('aria-expanded') !== 'true';
                btn.setAttribute('aria-expanded', open);
                cont.hidden = !open;
                if (open) update();
            });
        });

        var all = document.getElementById('sAgreeAllChecked'), age = document.getElementById('agree_age_check14');
        if (all && age) {
            all.addEventListener('change', function () { age.checked = all.checked; });
            age.addEventListener('change', function () {
                if (!age.checked) { all.checked = false; return; }
                var rest = [].filter.call(wrap.querySelectorAll('.join_agree .agreeArea input[type="checkbox"]'), function (c) {
                    return c !== all && c.offsetParent !== null;
                });
                if (rest.every(function (c) { return c.checked; })) all.checked = true;
            });
        }

        var AC = {member_id: 'username', passwd: 'new-password', user_passwd_confirm: 'new-password', name: 'name', name_en: 'name',
            email1: 'email', mobile1: 'tel-area-code', mobile2: 'tel-local-prefix', mobile3: 'tel-local-suffix',
            postcode1: 'postal-code', addr1: 'address-line1', addr2: 'address-line2',
            birth_year: 'bday-year', birth_month: 'bday-month', birth_day: 'bday-day', nick_name: 'nickname'};
        if (document.getElementById('email2')) delete AC.email1;
        Object.keys(AC).forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.setAttribute('autocomplete', AC[id]);
        });

        /* label 이 없는 칸 */
        var NAME = {mobile2: '휴대전화 가운데 번호', mobile3: '휴대전화 끝 번호', phone2: '일반전화 가운데 번호', phone3: '일반전화 끝 번호',
            addr1: '기본 주소', addr2: '나머지 주소', email2: '이메일 도메인',
            birth_month: '생년월일 월', birth_day: '생년월일 일', marry_month: '결혼기념일 월', marry_day: '결혼기념일 일',
            partner_month: '배우자생일 월', partner_day: '배우자생일 일'};
        Object.keys(NAME).forEach(function (id) {
            var el = document.getElementById(id);
            if (el && !el.getAttribute('aria-label') && !wrap.querySelector('label[for="' + id + '"]')) el.setAttribute('aria-label', NAME[id]);
        });

        wrap.querySelectorAll('.ec-base-table tr').forEach(function (tr) {
            var req = tr.querySelector('th .req');
            if (!req || req.classList.contains('displaynone')) return;
            var group = tr.querySelector('td[role="radiogroup"]');
            if (group) { group.setAttribute('aria-required', 'true'); return; }
            tr.querySelectorAll('td input:not([type="hidden"], [type="radio"], [type="checkbox"]), td select').forEach(function (el) {
                el.setAttribute('aria-required', 'true');
            });
        });
    })();

    /* 회원가입 · 회원정보 수정 : 아티스트 사진 */
    (function () {
        var picks = document.querySelectorAll('#contents .artist_pick');
        if (!picks.length) return;
        function norm(s) { return String(s || '').toUpperCase().replace(/[\s·・.\-_/]/g, ''); }
        function safeUrl(u) {
            u = String(u || '').trim();
            if (/^(javascript|data|vbscript):/i.test(u)) return '';
            return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$|\?)/i.test(u) ? 'https://' + u : u;
        }
        function drawThumbs() {
            var d = window.YGCAL_ARTISTS;
            if (!d || !Array.isArray(d.items)) return;
            picks.forEach(function (pick) {
                pick.querySelectorAll('label').forEach(function (lb) {
                    var input = lb.querySelector('input[type="radio"]');
                    if (!input || lb.querySelector('.pick_thumb')) return;
                    var key = norm(input.value), item = null;
                    d.items.forEach(function (it) { if (!item && (norm(it.group) === key || (it.name && norm(it.name) === key))) item = it; });
                    var thumb = document.createElement('span'), img = item && safeUrl(item.image);
                    thumb.className = 'pick_thumb';
                    thumb.setAttribute('aria-hidden', 'true');
                    if (img) {
                        var im = document.createElement('img');
                        im.src = img;
                        im.alt = '';
                        im.loading = 'lazy';
                        thumb.appendChild(im);
                    } else {
                        thumb.classList.add('is-empty');
                        thumb.setAttribute('data-initial', (lb.textContent.trim() || input.value).charAt(0));
                    }
                    input.insertAdjacentElement('afterend', thumb);
                    /* 이름 : 앱 표시명이 있으면 그것으로 (띄어쓰기가 있어야 줄이 꺾임) */
                    var name = document.createElement('span'), text = (item && String(item.name || '').trim()) || lb.textContent.trim();
                    [].slice.call(lb.childNodes).forEach(function (n) { if (n.nodeType === 3) lb.removeChild(n); });
                    name.className = 'pick_name';
                    name.textContent = text;
                    lb.appendChild(name);
                });
                pick.classList.add('has_thumb');
            });
        }
        /* 마이페이지에서 #artist 로 오면 선호 아티스트 칸이 화면 가운데 오게 부드럽게 이동 */
        var moved = false, started = false;
        function goPick() {
            if (location.hash !== '#artist' || moved) return;
            var row = picks[0].closest('tr') || picks[0], head = document.getElementById('header');
            var hh = head ? head.offsetHeight : 0, box = row.getBoundingClientRect(), view = window.innerHeight - hh;
            var top = box.top + window.pageYOffset - hh - Math.max(24, (view - box.height) / 2);
            var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
            started = true;
        }
        ['wheel', 'touchstart', 'keydown'].forEach(function (t) { window.addEventListener(t, function () { moved = true; }, { once: true, passive: true }); });
        drawThumbs();
        if (document.readyState === 'complete') setTimeout(goPick, 300);
        else window.addEventListener('load', function () { setTimeout(goPick, 300); });
        document.addEventListener('ygcal:artists', function () { drawThumbs(); if (started) goPick(); });
    })();

    /* 찜한 상품 : 전체선택 (지금 페이지) */
    (function () {
        var btn = document.querySelector('.wish_top .wish_all');
        if (!btn) return;
        var SEL = '.xans-myshop-wishlist .prdBox .check input[type="checkbox"]';
        function boxes() { return [].filter.call(document.querySelectorAll(SEL), function (c) { return !c.disabled; }); }
        function allOn(b) { return b.length > 0 && b.every(function (c) { return c.checked; }); }
        function sync() {
            var on = allOn(boxes());
            btn.textContent = on ? '선택해제' : '전체선택';
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var b = boxes(), on = !allOn(b);
            b.forEach(function (c) {
                if (c.checked === on) return;
                c.checked = on;
                c.dispatchEvent(new Event('change', { bubbles: true }));
            });
            sync();
        });
        document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches(SEL)) sync(); });
        sync();
    })();

    /* 회원정보 수정 : 저장 후 들어오기 전 페이지로 */
    (function () {
        var key = 'edit_return', flag = 'edit_saved';
        function safe(u) { return typeof u === 'string' && u.charAt(0) === '/' && u.charAt(1) !== '/' && u.charAt(1) !== '\\'; }
        try {
            /* 저장 뒤 도착한 페이지 */
            var t = +sessionStorage.getItem(flag) || 0, back = sessionStorage.getItem(key);
            sessionStorage.removeItem(flag);
            if (t && Date.now() - t < 60000 && safe(back) && back !== location.pathname + location.search) {
                location.replace(back);
                return;
            }
            /* 수정 페이지 : 들어오기 전 페이지 기억 */
            var form = document.getElementById('editForm');
            if (!form) return;
            var ref = document.referrer ? new URL(document.referrer) : null;
            if (ref && ref.origin === location.origin && !/\/member\/(modify|login)\.html/.test(ref.pathname)) sessionStorage.setItem(key, ref.pathname + ref.search);
            var send = form.submit;
            form.submit = function () {
                try { sessionStorage.setItem(flag, String(Date.now())); } catch (e) {}
                return send.apply(form, arguments);
            };
            form.addEventListener('submit', function () { try { sessionStorage.setItem(flag, String(Date.now())); } catch (e) {} });
        } catch (e) {}
    })();

    /* 마이페이지 : 최애 아티스트 */
    (function () {
        var wrap = document.querySelector('.my_wrap');
        if (!wrap || !window.fetch || !window.DOMParser) return;
        var photo = wrap.querySelector('.my_photo'), on = wrap.querySelector('.my_fav_on'), off = wrap.querySelector('.my_fav_off'), name = wrap.querySelector('.my_artist_name');
        if (!photo || !on || !off || !name) return;
        var mine = null;
        function norm(s) { return String(s || '').toUpperCase().replace(/[\s·・.\-_/]/g, ''); }
        function safeUrl(u) {
            u = String(u || '').trim();
            if (/^(javascript|data|vbscript):/i.test(u)) return '';
            return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$|\?)/i.test(u) ? 'https://' + u : u;
        }
        function img(cls, src) {
            var im = document.createElement('img');
            im.className = cls;
            if (src) im.src = src;
            im.alt = '';
            return im;
        }
        function draw() {
            if (mine === null) return;
            wrap.querySelector('.my_hello').classList.toggle('is_none', !mine);
            if (!mine) { on.hidden = true; off.hidden = false; var add = wrap.querySelector('.my_add'); if (add) orbit(add); return; }
            var d = window.YGCAL_ARTISTS, key = norm(mine), item = null;
            if (d && Array.isArray(d.items)) d.items.forEach(function (it) { if (!item && (norm(it.group) === key || (it.name && norm(it.name) === key))) item = it; });
            name.textContent = (item && (item.group || item.name)) || mine;
            on.hidden = false;
            off.hidden = true;
            var src = item && safeUrl(item.image);
            if (src && !photo.querySelector('img')) {
                photo.classList.remove('is_empty');
                photo.textContent = '';
                var pic = img('my_pic', '');
                pic.onload = pic.onerror = function () { orbit(); };
                photo.appendChild(img('my_glow', src));
                photo.appendChild(pic);
                pic.src = src;
            } else if (!src && d && !photo.querySelector('img')) {
                photo.classList.add('is_empty');
                photo.textContent = name.textContent.charAt(0);
                orbit();
            }
        }
        var orbited = false;
        /* 빛 궤도 : 아티스트가 없으면 + 원 둘레만 한 바퀴 */
        function orbit(box) {
            if (orbited) return;
            orbited = true;
            box = box || photo;
            var artist = box === photo ? wrap.querySelector('.my_artist') : null, star = artist && artist.querySelector('.my_orbit');
            function lit() { if (artist) artist.classList.add('is_lit'); }
            if (!window.requestAnimationFrame || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return lit();
            var NS = 'http://www.w3.org/2000/svg', RX = 138, RY = 34, rings = [], dots = [];
            function lap() {
                var from = dots[0] && dots[0].getBoundingClientRect();
                dots.forEach(function (c) { c.style.visibility = 'hidden'; });
                lit();
                if (!star || !star.animate || !from || !from.width || artist.closest('[hidden]')) return;
                var to = star.getBoundingClientRect(), dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top + from.height / 2 - to.top;
                star.animate([
                    {transform: 'translate(' + dx + 'px,' + dy + 'px)'},
                    {transform: 'translate(' + dx * .4 + 'px,' + (dy * .4 - 30) + 'px)', offset: .5},
                    {transform: 'none'}
                ], {duration: 900, easing: 'cubic-bezier(.45,0,.25,1)'});
            }
            function el(tag, attr) {
                var e = document.createElementNS(NS, tag);
                for (var k in attr) e.setAttribute(k, attr[k]);
                return e;
            }
            function ring(cls, clip) {
                var svg = el('svg', {'class': 'my_ring ' + cls, viewBox: '0 0 300 300', 'aria-hidden': 'true', focusable: 'false'});
                var g = el('g', {transform: 'rotate(-16 150 150)'});
                if (clip) {
                    var id = 'myRingClip';
                    var cp = el('clipPath', {id: id});
                    cp.appendChild(el('rect', {x: 0, y: 150, width: 300, height: 150}));
                    var defs = el('defs', {});
                    defs.appendChild(cp);
                    svg.appendChild(defs);
                    g.setAttribute('clip-path', 'url(#' + id + ')');
                }
                var r = el('ellipse', {cx: 150, cy: 150, rx: RX, ry: RY, pathLength: 1, 'stroke-dasharray': '0 2'});
                var c = el('circle', {r: 4.5, cx: 150 + RX, cy: 150, opacity: 0});
                g.appendChild(r);
                g.appendChild(c);
                svg.appendChild(g);
                rings.push(r);
                dots.push(c);
                return svg;
            }
            var back = ring('is_back', false), front = ring('is_front', true);
            box.insertBefore(back, box.firstChild);
            box.appendChild(front);
            var HEAD = 1400, TAIL_DELAY = 450, END = TAIL_DELAY + 1400, t0 = null, lapped = false;
            function inOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
            function cl(v) { return Math.min(Math.max(v, 0), 1); }
            function frame(now) {
                if (t0 === null) t0 = now;
                var t = now - t0 - 150, head = inOut(cl(t / HEAD)), tail = inOut(cl((t - TAIL_DELAY) / 1400)), len = Math.max(head - tail, 0), th = head * Math.PI * 2;
                rings.forEach(function (r) {
                    r.setAttribute('stroke-dasharray', len + ' 2');
                    r.setAttribute('stroke-dashoffset', -tail);
                    r.style.opacity = len < .002 ? 0 : 1;
                });
                dots.forEach(function (c) {
                    c.setAttribute('cx', 150 + RX * Math.cos(th));
                    c.setAttribute('cy', 150 + RY * Math.sin(th));
                    c.setAttribute('opacity', t < 0 ? 0 : 1);
                });
                if (!lapped && t >= HEAD - 60) { lapped = true; lap(); }
                if (t < END) requestAnimationFrame(frame);
                else { box.removeChild(back); box.removeChild(front); }
            }
            requestAnimationFrame(frame);
        }
        fetch('/member/modify.html', {credentials: 'same-origin', cache: 'no-store'})
            .then(function (r) { return r.ok && !r.redirected ? r.text() : ''; })
            .then(function (html) {
                var v = '';
                if (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    doc.querySelectorAll('[name="add1"]').forEach(function (el) {
                        if (v) return;
                        if (el.tagName === 'SELECT') {
                            var o = el.querySelector('option[selected]');
                            if (o) v = o.value;
                        } else if (/^(radio|checkbox)$/i.test(el.type)) {
                            if (el.hasAttribute('checked')) v = el.value;
                        } else if (el.type !== 'hidden') v = el.getAttribute('value') || '';
                    });
                    doc = null;
                }
                mine = String(v).trim().slice(0, 50);
                draw();
                /* 캘린더 앱 파일이 오지 않으면 */
                setTimeout(function () {
                    if (!mine || window.YGCAL_ARTISTS || photo.querySelector('img') || photo.classList.contains('is_empty')) return;
                    photo.classList.add('is_empty');
                    photo.textContent = name.textContent.charAt(0);
                    orbit();
                }, 3000);
            })
            .catch(function () { mine = ''; draw(); });
        document.addEventListener('ygcal:artists', draw);
    })();

    /* 마이페이지 : 메뉴 숫자 */
    (function () {
        var bank = document.querySelector('.my_wrap .my_bank') || document.querySelector('.my_bank_src'), menu = document.querySelector('.xans-myshop-main');
        if (!bank || !menu) return;
        function slot(href) {
            var a = menu.querySelector('a[href$="' + href + '"]');
            if (!a) return null;
            var s = a.querySelector('.my_cnt');
            if (!s) {
                s = document.createElement('span');
                s.className = 'my_cnt';
                a.appendChild(s);
            }
            return s;
        }
        var pairs = [
            [bank.querySelector('#xans_myshop_bankbook_order_count'), slot('/myshop/order/list.html')],
            [bank.querySelector('#xans_myshop_bankbook_avail_mileage'), slot('/myshop/mileage/historyList.html')]
        ];
        function sync() {
            pairs.forEach(function (p) {
                if (!p[0] || !p[1]) return;
                var v = p[0].textContent.replace(/[^\d,.-]/g, '');
                if (v && p[1].textContent !== v) p[1].textContent = v;
            });
        }
        sync();
        if (window.MutationObserver) new MutationObserver(sync).observe(bank, {childList: true, characterData: true, subtree: true});
    })();

    /* 출석체크 : 오늘 표시 · 보이는 달의 출석 수 */
    (function () {
        var box = document.querySelector('.att_box');
        if (!box) return;
        var day = box.querySelector('.xans-attend-calendarhead .day'), sum = box.querySelector('.att_sum');
        var ym = day ? day.textContent.match(/(\d{4})\D+(\d{1,2})/) : null;
        if (!ym) {
            box.classList.add('is_off');
            return;
        }
        if (sum) {
            sum.querySelector('.att_month').textContent = +ym[2];
            sum.querySelector('.att_cnt').textContent = box.querySelectorAll('.xans-attend-calendar td p img:not([alt="미출석"]):not([id])').length;
            sum.classList.add('is_on');
        }
        /* 오늘 : 쇼핑몰 기준 */
        var now = new Date(Date.now() + (new Date().getTimezoneOffset() + 540) * 60000);
        if (+ym[1] === now.getFullYear() && +ym[2] === now.getMonth() + 1) {
            box.querySelectorAll('.xans-attend-calendar td p').forEach(function (p) {
                if (parseInt(p.textContent, 10) === now.getDate()) p.classList.add('is_today');
            });
        }
        /* 보안문자 창이 열리면 입력칸으로 */
        var layer = box.querySelector('.attendSecurityLayer'), input = layer && layer.querySelector('#secure_text');
        if (layer && input && window.MutationObserver) {
            new MutationObserver(function () {
                if (layer.style.display !== 'none') input.focus();
            }).observe(layer, {attributes: true, attributeFilter: ['style']});
        }
    })();

    /* 회원가입 완료 : 가입 쿠폰 수 */
    (function () {
        var line = document.querySelector('.join_done .done_coupon');
        if (!line) return;
        var n = document.querySelectorAll('.join_done .join_coupon .coupon').length;
        if (!n) return;
        line.querySelector('strong').textContent = n + '장';
        line.hidden = false;
    })();

    /* 게시판 페이지 번호 : 맨 앞 · 맨 뒤 */
    (function () {
        var nav = document.querySelector('.bd_wrap .list_paging');
        var prev = nav && nav.querySelector('a.prev'), next = nav && nav.querySelector('a.next');
        if (!prev || !next || nav.querySelector('a.first') || !window.URL) return;
        function copy(a, cls, label) {
            var c = a.cloneNode(true), path = c.querySelector('svg path'), txt = c.querySelector('span');
            c.className = cls;
            if (path) path.setAttribute('d', 'M10.5 20.2857L15 16L10.5 11.7143L11.25 11L16.5 16L11.25 21L10.5 20.2857ZM15.5 20.2857L20 16L15.5 11.7143L16.25 11L21.5 16L16.25 21L15.5 20.2857Z');
            if (txt) txt.textContent = label;
            return c;
        }
        var first = nav.insertBefore(copy(prev, 'first', '첫 페이지'), prev);
        var last = nav.insertBefore(copy(next, 'last', '마지막 페이지'), next.nextSibling);
        function pageUrl(n) {
            var u = new URL(prev.getAttribute('href'), location.href);
            u.searchParams.set('page', n);
            return u.pathname + u.search;
        }
        function maxNum(root) {
            return Math.max.apply(null, [].map.call(root.querySelectorAll('.list_paging ol a'), function (a) { return parseInt(a.textContent, 10) || 1; }).concat(1));
        }
        var max = maxNum(nav);
        first.href = pageUrl(1);
        last.href = pageUrl(max);
        if (nav.querySelectorAll('ol a').length < 10 || !window.fetch || !window.DOMParser) return;
        last.addEventListener('click', function (e) {
            e.preventDefault();
            fetch(pageUrl(99999), { credentials: 'same-origin' })
                .then(function (r) { return r.text(); })
                .then(function (html) { location.href = pageUrl(Math.max(max, maxNum(new DOMParser().parseFromString(html, 'text/html')))); })
                .catch(function () { location.href = last.href; });
        });
    })();


    /* 푸터 : 모바일 메뉴 접기 */
    $(document).on('click', '#footer .f_col h3 button', function () {
        if (!MO.matches) return;
        var $col = $(this).closest('.f_col');
        var $box = $col.children('ul, .f_company_box');
        if (!$box.length) { $col.toggleClass('on'); return; }
        $box.stop(true, true);
        if ($col.hasClass('on')) {
            $box.css('display', 'flex');
            $col.removeClass('on');
            $box.slideUp(250, function () { $box.css('display', ''); });
        } else {
            $box.css('display', 'none');
            $col.addClass('on');
            $box.slideDown(250, function () { $box.css('display', ''); });
        }
    });


    /* 푸터 : 앱 다운로드 */
    function appPopClose() {
        $('#footer .f_app.open').removeClass('open').find('.f_app_btn').attr('aria-expanded', 'false');
    }
    $(document).on('click', '#footer .f_app_btn', function () {
        var $app = $(this).closest('.f_app');
        if (MO.matches) {
            var ua = navigator.userAgent;
            var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
            var a = $app.find(ios ? '.f_app_store .ios' : '.f_app_store .aos')[0];
            if (a && /^https:\/\//i.test(a.href)) window.location.href = a.href;
            return;
        }
        var open = !$app.hasClass('open');
        $app.toggleClass('open', open);
        $(this).attr('aria-expanded', String(open));
    });
    $(document).on('click', function (e) {
        if (!$(e.target).closest('#footer .f_app').length) appPopClose();
    });
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') appPopClose();
    });
    MO.addEventListener ? MO.addEventListener('change', appPopClose) : MO.addListener(appPopClose);


    /* 퀵 탑 : 조금 내려가면 보이고, 누르면 맨 위로 */
    var qtBtn = document.querySelector('.quick_top');
    if (qtBtn) {
        var qtTick = false;
        var qtSync = function () {
            qtTick = false;
            qtBtn.classList.toggle('on', (window.pageYOffset || document.documentElement.scrollTop) > 400);
        };
        window.addEventListener('scroll', function () {
            if (!qtTick) { qtTick = true; window.requestAnimationFrame(qtSync); }
        }, {passive: true});
        qtSync();
        qtBtn.addEventListener('click', function () {
            try { window.scrollTo({top: 0, behavior: 'smooth'}); } catch (err) { window.scrollTo(0, 0); }
        });
    }


    mSetNav();
});


/* 공통 : 검색미노출 */
window.mFetchList = function (url, sel, retry) {
    /* 다른 쪽 상품을 받아 sel 에 맞는 것만 돌려줌 */
    var left = retry === undefined ? 2 : retry;
    function go() {
        var final = false;
        return fetch(url, {credentials: 'same-origin'})
            .then(function (r) { if (!r.ok) { final = r.status < 500; throw new Error(r.status); } return r.text(); })
            .then(function (html) {
                var li = new DOMParser().parseFromString(html, 'text/html').querySelectorAll(sel);
                if (!li.length) throw new Error('empty');
                return li;
            })['catch'](function (e) {
                if (final || left-- <= 0) throw e;
                return new Promise(function (ok) { setTimeout(ok, 700); }).then(go);
            });
    }
    return go();
};
window.mNoSearch = function (wrap, file, params, onEmpty) {
    var MAX_PAGE = 15, KEEP = 5 * 60 * 1000;
    var num = wrap.querySelector('.cate_sort .prdCount strong');
    var total = num ? parseInt(num.textContent.replace(/\D/g, ''), 10) || 0 : 0;
    var hide = {}, full = null;
    var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

    function isY(el) {
        return Array.prototype.some.call(el.querySelectorAll('li[rel]'), function (r) {
            return r.getAttribute('rel').replace(/\s/g, '') === '검색미노출' && r.textContent.trim().toUpperCase() === 'Y';
        });
    }
    var btn = wrap.querySelector('.cate_prd .cate_more');
    var cards = function () { return wrap.querySelectorAll('.cate_list .prd_list > li[id^="anchorBoxId_"]'); };
    var end = !btn || btn.hidden || !wrap.classList.contains('is_more');
    var per = cards().length, want = per;
    var auto = false, stop = false;

    function apply() {
        var ok = [];
        each(cards(), function (li) {
            var no = li.id.replace('anchorBoxId_', '');
            if (isY(li)) hide[no] = 1;
            li.classList.toggle('srch_off', !!hide[no]);
            if (!hide[no]) ok.push(li);
        });
        var left = Math.max(0, total - (full === null ? Object.keys(hide).length : full));
        if (num && total) num.textContent = String(left);
        if (full !== null && ok.length >= left) end = true;
        ok.forEach(function (li, i) {
            li.classList.toggle('srch_wait', i >= want);
        });
        if (btn) btn.hidden = end && ok.length <= want;
        if (ok.length < want && !end && !stop) {
            auto = true;
            btn.click();
            auto = false;
            if (!ok.length) return;
        }
        if (!ok.length && Object.keys(hide).length) onEmpty();
        if (shown) return;
        shown = true;
        wrap.classList.add('srch_ready');
        if (window.mFadeAgain) window.mFadeAgain();
    }
    var shown = false, filling = false;
    var api = {
        next: function () {
            filling = auto;
            if (auto) return true;
            stop = false;
            want += per;
            var have = 0;
            each(cards(), function (li) { if (!li.classList.contains('srch_off')) have++; });
            if (!end && have < want) return true;
            apply();
            return false;
        },
        done: function (last) { end = end || last; apply(); },
        fail: function () {
            if (!filling || !wrap.querySelector('.cate_list .prd_list > li:not(.srch_off)')) return false;
            stop = true;
            apply();
            return true;
        }
    };

    /* 데이터 파일이 비어 올 때 */
    var first = Array.prototype.slice.call(cards());
    function listPages() {
        var u = new URL(location.href), last = Math.ceil(total / (per || 1)), jobs = [];
        if (!per || last > 10 || /[?&]page=(?!1(&|$))/.test(u.search)) return Promise.reject(new Error('many'));
        u.hash = '';
        for (var n = 2; n <= last; n++) {
            u.searchParams.set('page', String(n));
            jobs.push(window.mFetchList(u.href, '.list_cate .cate_list .prd_list > li[id^="anchorBoxId_"]'));
        }
        return Promise.all(jobs).then(function (rest) { return [first].concat(rest); });
    }

    /* 숨길 번호 모두 받기 */
    function load() {
        var q = new URLSearchParams(params);
        q['delete']('page');
        q.sort();
        var key = 'm_nosearch_' + file + '?' + q, old = null;
        try { old = JSON.parse(sessionStorage.getItem(key)); } catch (e) {}
        if (old && old.total === total && Date.now() - old.t < KEEP && Array.isArray(old.no) && old.cnt >= 0) return Promise.resolve(old);
        var base = (location.pathname.match(/^(?:\/shop\d+)?(?:\/skin-[^\/]+)?(?=\/)/) || [''])[0];
        var page = function (n) {
            q.set('page', String(n));
            return window.mFetchList(base + '/product/' + file + '?' + q, '.ns_list > li[data-no]', total > per * 10 ? 2 : 0);
        };
        /* 200개씩이라 보고 한꺼번에 받음 */
        var guess = Math.ceil(total / 200), jobs = [];
        if (guess > MAX_PAGE) return Promise.reject(new Error('many'));
        for (var n = 1; n <= guess; n++) jobs.push(page(n));
        return Promise.all(jobs).then(function (lists) {
            var last = lists[0].length > 190 ? guess : Math.ceil(total / lists[0].length), more = [];
            if (last > MAX_PAGE) throw new Error('many');
            for (var n = guess + 1; n <= last; n++) more.push(page(n));
            return Promise.all(more).then(function (rest) { return lists.concat(rest); });
        })['catch'](listPages).then(function (lists) {
            /* 개수는 번호가 아니라 줄 수로 */
            var no = {}, cnt = 0;
            lists.forEach(function (list) { each(list, function (li) { if (isY(li)) { no[li.getAttribute('data-no') || li.id.replace('anchorBoxId_', '')] = 1; cnt++; } }); });
            var res = {t: Date.now(), total: total, no: Object.keys(no), cnt: cnt};
            try { sessionStorage.setItem(key, JSON.stringify(res)); } catch (e) {}
            return res;
        });
    }

    api.start = function () {
        /* 한 쪽뿐이면 카드만 보고도 개수가 맞음 */
        var one = total <= per;
        if (one || !total || !window.fetch || !window.URLSearchParams || !window.DOMParser) { apply(); return; }
        var showCnt = function () { wrap.classList.remove('srch_count'); };
        wrap.classList.add('srch_count');
        setTimeout(showCnt, 12000);
        load().then(function (res) {
            res.no.forEach(function (no) { hide[no] = 1; });
            full = res.cnt;
        })['catch'](function () {}).then(function () { apply(); showCnt(); });
        apply();
    };
    return api;
};


/* 공통 : 스크롤 페이드인 */
(function () {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var FADE = [
        /* 메인 */
        '.main_wrap .m_title', '.m_sec02 .pick_visual', '.m_sec02 .pick_prd .prd_item',
        '.m_sec03 .slide_wrap', '.m_sec04 .new_tabs', '.m_sec04 .prd_item', '.m_sec04 .more_btn',
        '.m_sec05 .artist_slide', '.m_sec06 .board_tabs', '.m_sec06 .board_slide',
        /* 분류 목록 */
        '.list_cate .cate_visual', '.list_cate .cate_nav', '.list_cate .cate_sort',
        '.list_cate .prd_item', '.list_cate .cate_tabs', '.list_cate .board_list > *', '.list_cate .cate_more',
        /* 기획전 목록 */
        '.list_project .pj_visual', '.list_project .pj_tab', '.list_project .pj_tit', '.list_project .prd_item',
        '.list_wrap .list_title', '.list_wrap .ec-base-product .prdList > li', '.list_wrap .ec-base-paginate',
        '#prdDetail', '#prdReview', '#prdQnA', '.product_relation'
    ].join(',');
    var FIXED = '#orderFixArea, #pop_option_box, .ec-base-layer, .layer_pop';
    var html = document.documentElement;
    var t0 = Date.now(), keep = false;
    function held() { return html.classList.contains('fade_hold') && (keep || Date.now() - t0 < 6000); }
    function covered(el) {
        var w = el.closest('.list_cate:not(.srch_ready)');
        return !!w && !!el.closest('.cate_prd') && Date.now() - t0 < 6000;
    }
    window.mFadeKeep = function () { keep = true; html.classList.add('fade_hold'); };
    var io = new IntersectionObserver(function (es) {
        if (held()) return;
        var n = 0;
        es.forEach(function (e) {
            if (!e.isIntersecting) return;
            var el = e.target;
            if (covered(el)) return;
            var i = Math.min(n++, 8);
            io.unobserve(el);
            el.style.setProperty('--fade-i', i);
            el.classList.add('fade_in');
            setTimeout(function () { el.classList.remove('fade_rv', 'fade_in'); el.style.removeProperty('--fade-i'); }, 1100 + i * 80);
        });
    }, {threshold: 0, rootMargin: '0px 0px -8% 0px'});
    function scan() {
        var added = [];
        Array.prototype.forEach.call(document.querySelectorAll(FADE), function (el) {
            var sw = el.parentNode.closest && el.parentNode.closest('.swiper');
            if (sw) el = sw;
            if (el.__fade) return;
            el.__fade = 1;
            if (el.matches(FIXED) || el.querySelector(FIXED) || (el.parentNode.closest && el.parentNode.closest('.fade_rv'))) return;
            el.style.transition = 'none';
            el.classList.add('fade_rv');
            added.push(el);
        });
        if (!added.length) return;
        void html.offsetWidth;
        added.forEach(function (el) { el.style.removeProperty('transition'); io.observe(el); });
    }
    /* 기다리던 것 다시 확인 */
    function again() {
        Array.prototype.forEach.call(document.querySelectorAll('.fade_rv:not(.fade_in)'), function (el) { io.unobserve(el); io.observe(el); });
    }
    function recheck() {
        keep = false;
        html.classList.remove('fade_hold');
        again();
    }
    window.mFadeRecheck = recheck;
    window.mFadeAgain = again;
    function start() {
        html.classList.add('fade_ready');
        scan();
        setTimeout(function () { if (!keep && html.classList.contains('fade_hold')) recheck(); else again(); }, 6050);
        var t = 0, box = document.getElementById('contents') || document.body;
        new MutationObserver(function () { if (!t) t = requestAnimationFrame(function () { t = 0; scan(); }); }).observe(box, {childList: true, subtree: true});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();


/* 공통 : 지금 있는 헤더 메뉴 표시 */
(function () {
    function boardNo(u) {
        var m = u.search.match(/[?&]board_no=(\d+)/) || u.pathname.match(/\/(?:article|board)\/[^\/]+\/(\d+)(?:\/|$)/);
        return m ? m[1] : '';
    }
    function dir(path) { return path.replace(/[^\/]*$/, ''); }
    function sameGroup(a, b) {
        var nav = document.querySelector('.bd_group');
        return !!(nav && nav.querySelector('a[data-board="' + a + '"]') && nav.querySelector('a[data-board="' + b + '"]'));
    }
    function hSub() {
        Array.prototype.forEach.call(document.querySelectorAll('#header .h_add.init > li'), function (li) {
            var sub = li.querySelector(':scope > .slideSubMenu');
            if (!sub) return;
            if (!sub.children.length) { li.removeChild(sub); return; }
            li.classList.add('has_sub');
        });
    }
    function mark() {
        var here = location, hb = boardNo(here);
        hSub();
        Array.prototype.forEach.call(document.querySelectorAll('#header .h_add > li > a[href]'), function (a) {
            var u, raw = a.getAttribute('href') || '';
            if (!raw || raw.charAt(0) === '#') return;
            try { u = new URL(a.href, here.href); } catch (e) { return; }
            if (u.origin !== here.origin) return;
            var ab = boardNo(u);
            if (ab ? (ab === hb || (hb && sameGroup(ab, hb))) : dir(u.pathname) === dir(here.pathname)) a.parentNode.classList.add('on');
        });
    }
    document.addEventListener('after-morenvy-banner-area', function (e) {
        if (e && e.elem && /h_add/.test(e.elem.className)) mark();
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark);
    else mark();
})();

(function () {
    if (!window.CSS || !CSS.supports('appearance', 'base-select') || !CSS.supports('selector(:open)') || !HTMLElement.prototype.showPopover) return;
    var base = 0, mark = function () { base = window.pageYOffset; };
    document.addEventListener('pointerdown', mark, true);
    document.addEventListener('keydown', mark, true);
    window.addEventListener('scroll', function () {
        var y = window.pageYOffset;
        if (!document.querySelector('.cate_sort .sort select:open')) return;
        if (Math.abs(y - base) < 10) return;
        var d = document.createElement('div');
        d.setAttribute('popover', 'auto');
        document.body.appendChild(d);
        d.showPopover();
        d.hidePopover();
        d.parentNode.removeChild(d);
    }, {passive: true});
})();

/* 공통 : 양옆이 둥근 테두리 버튼 호버 */
(function () {
    var BTN = '.m_btn, .pick_more, .cate_more, .view_more, .notice_go, .sch_close_btn, .line_btn';
    var NO = '.sch_close_btn, .line_btn, .m_btn.calendar';
    function fit(btn, keep) {
        var w = btn.clientWidth, h = btn.clientHeight;
        if (!w || !h) return;
        var orb = btn.querySelector('.btn_orb');
        if (keep && orb && orb.getAttribute('data-size') === w + 'x' + h && orb.firstChild.classList.contains('run')) return;
        if (!orb) {
            orb = document.createElement('span');
            orb.className = 'btn_orb';
            orb.setAttribute('aria-hidden', 'true');
            orb.appendChild(document.createElement('i'));
            btn.appendChild(orb);
        }
        var dot = orb.firstChild, T = -.5, B = h + .5, r = (h + 1) / 2, L = r - .5, R = w + .5 - r, arc = 'A' + r + ' ' + r + ' 0 0 1 ';
        dot.style.offsetPath = 'path("M' + w / 2 + ' ' + T + 'H' + R + arc + R + ' ' + B + 'H' + L + arc + L + ' ' + T + 'Z")';
        dot.style.setProperty('--orb-len', (2 * (R - L) + 2 * Math.PI * r).toFixed(1));
        orb.setAttribute('data-size', w + 'x' + h);
        if (keep && dot.classList.contains('run')) return;
        dot.classList.remove('run');
        void dot.offsetWidth;
        dot.classList.add('run');
    }
    var touch = window.matchMedia ? window.matchMedia('(hover: none)') : null;
    function on(e) {
        if (touch && touch.matches && e.type === 'mouseover') return;
        var btn = e.target && e.target.closest ? e.target.closest(BTN) : null;
        if (!btn || btn.matches(NO) || (e.relatedTarget && btn.contains(e.relatedTarget))) return;
        if (e.type === 'focusin' && !btn.matches(':focus-visible')) return;
        fit(btn);
    }
    document.addEventListener('mouseover', on);
    document.addEventListener('focusin', on);

    /* 터치 기기 : 화면 안에 있는 동안 반복 */
    if (!touch || !window.IntersectionObserver) return;
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), io = null, seen = [], timer = 0;
    function loop(btn, go) {
        btn.classList.toggle('orb_loop', go);
        if (go) fit(btn, true);
        else { var dot = btn.querySelector('.btn_orb i'); if (dot) dot.classList.remove('run'); }
    }
    function scan() {
        timer = 0;
        if (!io) return;
        Array.prototype.forEach.call(document.querySelectorAll(BTN), function (btn) {
            if (btn.matches(NO) || seen.indexOf(btn) > -1) return;
            seen.push(btn);
            io.observe(btn);
        });
    }
    function later() { if (!timer) timer = setTimeout(scan, 200); }
    function start() {
        if (io || !touch.matches || calm.matches) return;
        io = new IntersectionObserver(function (list) {
            list.forEach(function (en) { loop(en.target, en.isIntersecting); });
        });
        scan();
    }
    function stop() {
        if (!io) return;
        io.disconnect(); io = null;
        seen.forEach(function (btn) { loop(btn, false); });
        seen = [];
    }
    function apply() { if (touch.matches && !calm.matches) start(); else stop(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
    window.addEventListener('load', later);
    document.addEventListener('after-morenvy-banner-area', later);
    if (window.MutationObserver) new MutationObserver(later).observe(document.documentElement, {childList: true, subtree: true});
    window.addEventListener('resize', function () {
        Array.prototype.forEach.call(document.querySelectorAll('.orb_loop'), function (btn) { fit(btn, true); });
    });
    [touch, calm].forEach(function (m) { if (m.addEventListener) m.addEventListener('change', apply); else if (m.addListener) m.addListener(apply); });
})();

/* 매장안내 : PC 는 카드 */
(function () {
    function setup(area) {
        var body = area.closest('.store_body'), tabs = body && body.querySelector('.store_tabs'), list = tabs && tabs.querySelector('.store_tab_list'), maps = body && body.querySelector('.store_maps');
        if (!list || !maps || area.getAttribute('data-ready')) return;
        var items = Array.prototype.slice.call(area.querySelectorAll('.store_item'));
        if (!items.length) return;
        area.setAttribute('data-ready', '1');
        while (list.firstChild) list.removeChild(list.firstChild);

        var box = area.parentNode, arrows = body.querySelector('.m_arrows'), pc = window.matchMedia('(min-width: 1025px)'), sw = null, tabSw = null, cur = 0;

        /* 지도 : Swiper 밖 아래 칸으로 옮김 */
        var mapEls = items.map(function (li) {
            var m = li.querySelector('.store_map');
            Array.prototype.forEach.call(m.querySelectorAll('iframe[src]'), function (f) {
                f.setAttribute('data-src', f.getAttribute('src'));
                f.removeAttribute('src');
            });
            maps.appendChild(m);
            return m;
        });

        function loadMap() {
            var f = mapEls[cur].querySelector('iframe[data-src]'), w = Math.round(maps.clientWidth);
            if (!f || !w || f.getAttribute('data-w') === String(w)) return;
            f.setAttribute('data-w', w);
            f.setAttribute('src', f.getAttribute('data-src'));
        }
        var mapTimer;
        window.addEventListener('resize', function () {
            clearTimeout(mapTimer);
            mapTimer = setTimeout(loadMap, 300);
        });

        function show(n) {
            if (!sw) return;
            if (n < sw.activeIndex || n > sw.activeIndex + 2) sw.slideTo(n);
        }
        function pick(n) {
            cur = n;
            items.forEach(function (li, i) {
                var on = i === n;
                li.classList.toggle('on', on);
                mapEls[i].classList.toggle('on', on);
                li.querySelector('.store_card').setAttribute('aria-pressed', on);
                list.children[i].setAttribute('aria-pressed', on);
                list.children[i].classList.toggle('on', on);
            });
            center(n, 300);
            show(n);
            loadMap();
        }

        /* 고른 탭을 가운데로 */
        function center(n, speed) {
            var t = list.children[n];
            if (!tabSw) {
                list.scrollLeft = t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2;
                return;
            }
            tabSw.translateTo(-(t.offsetLeft + t.offsetWidth / 2 - tabSw.width / 2), speed, false, true);
        }

        /* 4곳 이상 · PC 에서만 Swiper */
        function slider() {
            var need = pc.matches && items.length > 3 && typeof Swiper !== 'undefined';
            if (need && !sw) {
                box.classList.add('swiper');
                area.classList.add('swiper-wrapper');
                items.forEach(function (li) { li.classList.add('swiper-slide'); });
                arrows.hidden = false;
                sw = new Swiper(box, {
                    slidesPerView: 3,
                    spaceBetween: 24,
                    speed: 600,
                    roundLengths: true,
                    grabCursor: true,
                    initialSlide: Math.min(cur, items.length - 3),
                    navigation: {prevEl: arrows.querySelector('.prev'), nextEl: arrows.querySelector('.next')}
                });
            } else if (!need && sw) {
                sw.destroy(true, true);
                sw = null;
                box.classList.remove('swiper');
                area.classList.remove('swiper-wrapper');
                items.forEach(function (li) { li.classList.remove('swiper-slide'); });
                arrows.hidden = true;
            }

            /* 모바일 탭 Swiper */
            var mo = !pc.matches && typeof Swiper !== 'undefined';
            if (mo && !tabSw) {
                tabs.classList.add('swiper');
                list.classList.add('swiper-wrapper');
                Array.prototype.forEach.call(list.children, function (b) { b.classList.add('swiper-slide'); });
                tabSw = new Swiper(tabs, {slidesPerView: 'auto', spaceBetween: 16, freeMode: true, watchOverflow: true});
                center(cur, 0);
            } else if (!mo && tabSw) {
                tabSw.destroy(true, true);
                tabSw = null;
                tabs.classList.remove('swiper', 'swiper-backface-hidden');
                list.classList.remove('swiper-wrapper');
                Array.prototype.forEach.call(list.children, function (b) { b.classList.remove('swiper-slide'); });
            }
        }

        items.forEach(function (li, i) {
            /* 탭 이름 : 매장명의 괄호 앞 */
            var full = li.querySelector('.store_name').textContent.trim(), b = document.createElement('button');
            b.type = 'button';
            b.textContent = full.split(/\s*[(（]/)[0] || full;
            b.addEventListener('click', function () { pick(i); });
            b.addEventListener('focus', function () { center(i, 300); });
            list.appendChild(b);
            li.querySelector('.store_card').addEventListener('click', function () { pick(i); });
            /* 키보드로 화면 밖 카드에 오면 그 카드까지 넘김 */
            li.addEventListener('focusin', function () {
                if (!sw) return;
                box.scrollLeft = 0;
                show(i);
            });
        });
        tabs.hidden = false;
        /* 키보드 포커스가 넘김 상자를 스크롤해 버리면 되돌림 */
        tabs.addEventListener('scroll', function () { if (tabSw) tabs.scrollLeft = 0; });
        pick(0);
        slider();
        if (pc.addEventListener) pc.addEventListener('change', slider);
        else if (pc.addListener) pc.addListener(slider);
    }
    function find() {
        var area = document.querySelector('.store_wrap .store_list.init');
        if (area) setup(area);
    }
    document.addEventListener('after-morenvy-banner-area', function (e) {
        if (e && e.elem && e.elem.classList && e.elem.classList.contains('store_list')) setup(e.elem);
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', find);
    else find();
})();

/* 제안 게시판 : 이용 동의에 체크해야 제안하기 */
document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.offer-board .btn-foot a');
    var chk = document.getElementById('goods-proposition');
    if (!btn || !chk || chk.checked) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    alert('이용 동의에 체크해 주세요.');
    chk.focus();
}, true);

/* 게시판 : 위치 · 날짜 */
var mPostMeta = {
    DATE: /(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/g,
    find: function (root) {
        var el = root.querySelector('.post_meta');
        if (el) return el;
        /* 에디터가 class 를 지운 경우 */
        var first = [].filter.call(root.querySelectorAll('p, div'), function (p) {
            return !p.querySelector('p, div') && p.textContent.trim();
        })[0];
        return first && /^[^■\n]{0,100}■\s*(\d{4}\.\d{2}\.\d{2} ~( \d{4}\.\d{2}\.\d{2})?)?$/.test(first.textContent.trim()) ? first : null;
    },
    parse: function (text) {
        var parts = String(text || '').split('■'), place = parts.length > 1 ? parts.shift().trim() : '';
        var dates = [], m, re = new RegExp(mPostMeta.DATE.source, 'g'), rest = parts.join(' ');
        while ((m = re.exec(rest)) && dates.length < 2) dates.push({num: +m[1] * 10000 + +m[2] * 100 + +m[3], txt: m[1] + '.' + ('0' + m[2]).slice(-2) + '.' + ('0' + m[3]).slice(-2)});
        return {place: place, start: dates[0] || null, end: dates[1] || null};
    },
    /* 줄이 없는 글 : 템플릿의 장소 · 날짜 */
    fromTpl: function (root) {
        var tpl = root.querySelector('.post_tpl'), p = tpl && tpl.querySelector('.tpl_place strong'), d = tpl && tpl.querySelector('.tpl_date strong');
        if (!p && !d) return null;
        var m = mPostMeta.parse('■ ' + (d ? d.textContent : ''));
        m.place = p ? p.textContent.trim() : '';
        return m;
    },
    get: function (root) {
        var el = mPostMeta.find(root);
        return el ? mPostMeta.parse(el.textContent) : mPostMeta.fromTpl(root);
    },
    /* 진행 상태 · 기간 글자 */
    status: function (meta) {
        if (!meta.start) return '';
        var k = new Date(Date.now() + 9 * 3600000), today = k.getUTCFullYear() * 10000 + (k.getUTCMonth() + 1) * 100 + k.getUTCDate();
        return meta.end && meta.end.num < today ? '종료' : meta.start.num > today ? '진행 예정' : '진행중';
    },
    period: function (meta) { return meta.start ? meta.start.txt + ' ~' + (meta.end ? ' ' + meta.end.txt : '') : ''; },
    text: function (place, start, end) {
        var d = function (v) { return (v || '').replace(/-/g, '.'); };
        var date = start ? d(start) + ' ~' + (end ? ' ' + d(end) : '') : '';
        return place || date ? (place + ' ■ ' + date).trim() : '';
    }
};

/* 게시판 NEWS */
(function () {
    var wrap = document.querySelector('.bd_news');
    if (!wrap) return;

    function draw(li, meta) {
        var a = li.querySelector('a'), st = li.querySelector('.b_st'), box = li.querySelector('.bd_meta');
        if (!a || !box || box.firstChild) return;
        if (meta.start && st) {
            var s = st.textContent = mPostMeta.status(meta);
            st.classList.toggle('end', s === '종료');
            st.classList.toggle('soon', s === '진행 예정');
            a.classList.toggle('is_end', s === '종료');
        }
        function row(cls, txt) {
            if (!txt) return;
            var s = document.createElement('span'), t = document.createElement('span');
            s.className = cls;
            t.textContent = txt;
            s.appendChild(t);
            box.appendChild(s);
        }
        row('place', meta.place);
        row('period', mPostMeta.period(meta));
    }
        [].forEach.call(wrap.querySelectorAll('.bd_list li'), function (li) {
        var src = li.querySelector('template.bd_src'), a = li.querySelector('a[href]');
        var root = src && src.content;
        if (root && root.childNodes.length && !/\{\$content\}/.test(root.textContent)) {
            var meta = mPostMeta.get(root);
            if (meta) draw(li, meta);
            return;
        }
        /* 목록에 본문이 안 나오면 글 화면에서 읽음 */
        if (!a || !window.fetch || !window.DOMParser) return;
        fetch(a.href, {credentials: 'same-origin'}).then(function (r) { return r.text(); }).then(function (html) {
            var detail = new DOMParser().parseFromString(html, 'text/html').querySelector('.bd_view .detail'), meta = detail && mPostMeta.get(detail);
            if (meta) draw(li, meta);
        }).catch(function () {});
    });

    var sec = wrap.querySelector('.bd_banner'), area = sec && sec.querySelector('.morenvy-banner-area'), done = false;
    function init() {
        if (done || !area || !/\binit\b/.test(area.className) || area.style.display === 'none' || !area.querySelector('.morenvy-banner')) return;
        done = true;
        sec.classList.add('on');
        var n = area.querySelectorAll('.swiper-slide').length;
        if (n <= 3) sec.querySelector('.m_arrows').classList.add('hide');
        if (!window.Swiper) return;
        new Swiper(sec.querySelector('.trend_slide'), {
            slidesPerView: 'auto',
            spaceBetween: 12,
            loop: n > 3,
            loopedSlides: n,
            autoplay: n > 1 ? {delay: 3500, disableOnInteraction: false} : false,
            navigation: {prevEl: sec.querySelector('.m_arrows .prev'), nextEl: sec.querySelector('.m_arrows .next')},
            breakpoints: {1025: {spaceBetween: 24}}
        });
    }
    document.addEventListener('after-morenvy-banner-area', init);
    window.addEventListener('load', init);
    init();
})();

/* 게시판 글쓰기 · 수정 */
(function () {
    var row = document.querySelector('.post_meta_row');
    if (!row) return;
    var form = row.closest('.bd_form'), ta = form.querySelector('textarea[name="content"]');
    var place = form.querySelector('.meta_place'), start = form.querySelector('.meta_start'), end = form.querySelector('.meta_end');

    /* 에디터 입력 영역 */
    function editable() {
        var el = form.querySelector('[contenteditable="true"]');
        if (el) return el;
        function inFrames(doc) {
            var frames = doc.querySelectorAll('iframe');
            for (var i = 0; i < frames.length; i++) {
                try {
                    var d = frames[i].contentDocument;
                    if (!d || !d.body) continue;
                    if (d.body.isContentEditable || d.designMode === 'on') return d.body;
                    var r = inFrames(d);
                    if (r) return r;
                } catch (e) {}
            }
            return null;
        }
        return inFrames(form);
    }
    function toInput(v) { return v ? v.txt.replace(/\./g, '-') : ''; }
    var base = {place: '', start: '', end: ''};
    function fill(m) {
        place.value = base.place = m.place;
        start.value = base.start = toInput(m.start);
        end.value = base.end = toInput(m.end);
        dates();
    }
    var RE = /<p[^>]*class="?[^">]*post_meta[^>]*>[\s\S]*?<\/p>\s*/i;

    function dates() {
        [start, end].forEach(function (d) { d.classList.toggle('is_empty', !d.value); });
        end.min = start.value;
    }
    [start, end].forEach(function (d) {
        d.addEventListener('click', function () { try { if (d.showPicker) d.showPicker(); } catch (e) {} });
        d.addEventListener('change', dates);
    });
    dates();

    var filled = false, tries = 0;
    function take(root) {
        if (!root) return null;
        var el = mPostMeta.find(root), m = el ? mPostMeta.parse(el.textContent) : mPostMeta.fromTpl(root);
        if (m && !filled) { fill(m); filled = true; }
        return el;
    }
    if (ta && ta.value && take(new DOMParser().parseFromString(ta.value, 'text/html').body)) ta.value = ta.value.replace(RE, '');
    (function load() {
        var ed = editable(), el = take(ed);
        if (el) return el.parentNode.removeChild(el);
        if (ed && ed.querySelector('.post_tpl')) return;
        if (++tries < 40) setTimeout(load, 300);
    })();

    /* 칸을 고치면 템플릿의 장소 · 날짜 글자도 같이 바꿈 */
    function day(v) {
        var p = v.split('-'), w = '일월화수목금토'.charAt(new Date(+p[0], p[1] - 1, +p[2]).getDay());
        return p.join('.') + '(' + w + ')';
    }
    function syncTpl(ed) {
        var tp = ed.querySelector('.post_tpl');
        if (!tp) return;
        var ps = tp.querySelector('.tpl_place strong'), ds = tp.querySelector('.tpl_date strong'), pv = place.value.trim();
        if (ps && pv && pv !== base.place) ps.textContent = pv;
        if (ds && start.value && (start.value !== base.start || end.value !== base.end)) ds.textContent = day(start.value) + (end.value ? ' - ' + day(end.value) : '');
    }

    /* 등록 · 수정 : 본문 맨 앞에 한 줄 넣음 */
    document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('.bd_form .btnSubmitFix');
        if (!btn) return;
        var txt = mPostMeta.text(place.value.trim(), start.value, end.value), ed = editable();
        if (ed) {
            var old = mPostMeta.find(ed);
            if (old) old.parentNode.removeChild(old);
            syncTpl(ed);
            if (txt) {
                var p = ed.ownerDocument.createElement('p');
                p.className = 'post_meta';
                p.textContent = txt;
                ed.insertBefore(p, ed.firstChild);
            }
            ed.dispatchEvent(new Event('input', {bubbles: true}));
            if (ta && ed.ownerDocument === document && !ed.closest('iframe')) ta.value = ed.innerHTML;
        } else if (ta) {
            var q = document.createElement('p');
            q.className = 'post_meta';
            q.textContent = txt;
            ta.value = (txt ? q.outerHTML : '') + ta.value.replace(RE, '');
        }
    }, true);
})();

/* 게시판 상세 */
(function () {
    var view = document.querySelector('.bd_read .bd_view');
    if (!view) return;
    var m = location.search.match(/[?&]board_no=(\d+)/) || location.pathname.match(/\/(?:article|board)\/[^\/]+\/(\d+)(?:\/|$)/);
    var no = m ? +m[1] : 0, pre = (location.pathname.match(/^\/skin-[^\/]+/) || [''])[0];
    /* 미리보기 주소 : 카페24가 JS 속 경로에 이미 붙인 경우는 그대로 */
    var path = function (p) { return pre && p.indexOf(pre + '/') !== 0 ? pre + p : p; };

    var list = view.querySelector('.bd_list_btn');
    if (list && !/\/board\/(event|story)\/list\.html/.test(list.getAttribute('href') || '')) {
        if (no === 12 || (no >= 27 && no <= 32)) list.href = path('/board/event/list.html?board_no=') + no + '&category_no=1';
        else if (no === 8) list.href = path('/board/story/list.html?board_no=8');
    }

    var detail = view.querySelector('.detail');
    if (!detail) return;
    var meta = mPostMeta.find(detail);
    if (meta) meta.classList.add('post_meta');

    /* 에디터가 주석을 지우며 남긴 글자 정리 */
    var walk = document.createTreeWalker(detail, NodeFilter.SHOW_TEXT), t, rm = [];
    while ((t = walk.nextNode())) if (/rmString/.test(t.nodeValue)) rm.push(t);
    rm.forEach(function (n) { n.nodeValue = n.nodeValue.replace(/rmString/g, ''); });

    var tpl = detail.querySelector('.post_tpl');
    if (!tpl) return;

    /* 화면 끝까지 · 고정 사진 위치 */
    var header = document.getElementById('header');
    function size() {
        tpl.style.setProperty('--tpl-vw', document.documentElement.clientWidth + 'px');
        if (header) tpl.style.setProperty('--tpl-top', header.offsetHeight + 'px');
    }
    size();
    window.addEventListener('resize', size);

    /* 왼쪽 사진 : 찰나 주소를 링크로 걸면 영상 */
    var vis = tpl.querySelector('.tpl_visual'), clip = vis && vis.querySelector('a[href*="charlla.io/"]');
    if (clip) {
        var id = clip.getAttribute('href').split(/[?#]/)[0].replace(/\/+$/, '').split('/').pop(), im = clip.querySelector('img');
        var v = document.createElement('video');
        v.muted = v.loop = v.autoplay = v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        if (im) v.poster = im.currentSrc || im.src;
        v.src = 'https://player-api.charlla.io/mp4/' + encodeURIComponent(id);
        vis.insertBefore(v, vis.firstChild);
        clip.parentNode.removeChild(clip);
        var pl = v.play();
        if (pl && pl.catch) pl.catch(function () {});
    }

    /* 제목 : 비어 있으면 글 제목 */
    var title = tpl.querySelector('.tpl_title'), h3 = document.querySelector('.bd_view_head h3');
    if (title && !title.textContent.trim() && h3) {
        var c = h3.cloneNode(true);
        [].forEach.call(c.querySelectorAll('span'), function (s) { s.parentNode.removeChild(s); });
        title.textContent = c.textContent.trim();
    }

    /* 아티스트 : 이 게시판의 같은 이름 분류로 링크 */
    var artist = tpl.querySelector('.tpl_artist:not(a)');
    if (artist && no && window.fetch && window.DOMParser) {
        fetch(path('/board/gallery/list.html?board_no=') + no, {credentials: 'same-origin'}).then(function (r) { return r.text(); }).then(function (html) {
            var key = function (t) { return t.replace(/\s+/g, '').toLowerCase(); }, name = key(artist.textContent);
            var op = [].filter.call(new DOMParser().parseFromString(html, 'text/html').querySelectorAll('select#board_category option'), function (o) {
                return o.value && key(o.textContent) === name;
            })[0];
            if (!op) return;
            var a = document.createElement('a');
            a.className = artist.className;
            a.href = path('/board/gallery/list.html?board_no=') + no + '&category_no=' + encodeURIComponent(op.value);
            while (artist.firstChild) a.appendChild(artist.firstChild);
            artist.parentNode.replaceChild(a, artist);
        }).catch(function () {});
    }

    var FOLD = '.tpl_fold, .tpl_hide';
        [].forEach.call(tpl.querySelectorAll('.tpl_more:not(a)'), function (el, i) {
        var target = null, sib = el.closest('.tpl_row, .tpl_head_row');
        while (sib && !target && (sib = sib.nextElementSibling) && !sib.matches('.tpl_row, .tpl_head_row')) target = sib.matches(FOLD) ? sib : sib.querySelector(FOLD);
        if (!target) {
            var box = el.closest('.tpl_card') || el.closest('.tpl_sec');
            target = box && box.querySelector(FOLD);
        }
        if (!target) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = el.className;
        btn.textContent = el.textContent.trim();
        target.id = target.id || 'tplFold' + i;
        target.classList.add('is_fold');
        btn.setAttribute('aria-controls', target.id);
        btn.setAttribute('aria-expanded', 'false');
        el.parentNode.replaceChild(btn, el);
        btn.addEventListener('click', function () {
            var open = target.classList.toggle('is_fold') === false;
            btn.setAttribute('aria-expanded', open);
        });
    });

    /* 영상 : Swiper 로 넘기고, 누르면 재생 */
        [].forEach.call(tpl.querySelectorAll('.tpl_videos'), function (box) {
        var slides = [].slice.call(box.querySelectorAll('.tpl_video'));
        if (!slides.length) return;
        var wrap = document.createElement('div');
        wrap.className = 'swiper-wrapper';
        slides.forEach(function (v) {
            v.classList.add('swiper-slide');
            wrap.appendChild(v);
            var f = v.querySelector('iframe');
            if (!f) return;
            var cover = document.createElement('button');
            cover.type = 'button';
            cover.className = 'tpl_cover';
            cover.setAttribute('aria-label', '영상 재생');
            v.appendChild(cover);
            cover.addEventListener('click', function () {
                var src = f.getAttribute('src') || '';
                if (!/[?&]autoplay=1/.test(src)) f.setAttribute('src', src + (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1');
                v.removeChild(cover);
            });
        });
        while (box.firstChild) box.removeChild(box.firstChild);
        box.appendChild(wrap);
        box.classList.add('swiper');
        var sw = null;
        function edge() {
            box.style.marginRight = '0px';
            box.style.marginRight = -Math.max(0, tpl.getBoundingClientRect().right - box.getBoundingClientRect().right) + 'px';
            if (sw) sw.update();
        }
        edge();
        window.addEventListener('resize', edge);
        if (window.Swiper) sw = new Swiper(box, {slidesPerView: 'auto', spaceBetween: 16, grabCursor: true, slidesOffsetAfter: 16, watchOverflow: true});
    });

    function part(a, cls) {
        var el = a.querySelector('.' + cls);
        if (!el) {
            el = document.createElement('span');
            el.className = cls;
            a.appendChild(el);
        }
        return el;
    }
    [].slice.call(tpl.querySelectorAll('.tpl_notice a[href]'), 0, 10).forEach(function (a) {
        if (!a.querySelector('.tpl_notice_tit')) {
            var txt = a.textContent.trim();
            while (a.firstChild) a.removeChild(a.firstChild);
            part(a, 'tpl_notice_tit').textContent = txt;
        }
        part(a, 'tpl_notice_date');
        if (a.hostname !== location.hostname || !/\/article\/|\/read\.html/.test(a.pathname) || !window.fetch || !window.DOMParser) return;
        var url = pre && a.pathname.indexOf(pre + '/') !== 0 ? pre + a.pathname + a.search : a.href;
        fetch(url, {credentials: 'same-origin'}).then(function (r) { return r.text(); }).then(function (html) {
            var doc = new DOMParser().parseFromString(html, 'text/html'), h = doc.querySelector('.bd_view_head h3');
            if (!h || !h.textContent.trim()) return;
            a.querySelector('.tpl_notice_tit').textContent = h.textContent.trim();
            [].some.call(doc.querySelectorAll('.bd_view_head .bd_info li'), function (li) {
                var m = li.textContent.match(/(\d{4})-(\d{2})-(\d{2})/);
                if (!m) return false;
                var w = '일월화수목금토'.charAt(new Date(+m[1], m[2] - 1, +m[3]).getDay());
                a.querySelector('.tpl_notice_date').textContent = m[1] + '.' + m[2] + '.' + m[3] + '(' + w + ')';
                return true;
            });
        }).catch(function () {});
    });
})();

/* 쿠폰 내역 : 금액 자릿수 구분 */
(function () {
    function run() {
        [].forEach.call(document.querySelectorAll('.xans-myshop-couponlist .notranslate'), function (el) {
            if (el.children.length || !/^\d{4,}(원)?$/.test(el.textContent.trim())) return;
            el.textContent = el.textContent.trim().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
})();
