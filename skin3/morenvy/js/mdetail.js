jQuery(function ($) {

    var isMo = function () { return window.innerWidth < 1025; };


    /* 모바일 뒤로가기 : 이 사이트에서 들어왔으면 이전 페이지, 아니면 메인 */
    (function () {
        var $back = $('.xans-product-detail .h_back').first();
        if (!$back.length) return;
        $back.prependTo('#header .h_left').on('click', function () {
            if (history.length > 1 && document.referrer.indexOf(location.origin + '/') === 0) history.back();
            else location.href = '/';
        });
    })();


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

    /* 대표 이미지 왼쪽 위 배지 : 상품 추가항목 1(#prdFlag), 비면 상품정보 표의 Flag 줄. 글자만 씀 */
    (function () {
        var holder = document.getElementById('prdFlag'), txt = window.mFlagText ? window.mFlagText(holder) : '';
        if (!txt && window.mFlagText) txt = window.mFlagText($('.xans-product-detaildesign tr').filter(function () {
            return (this.getAttribute('rel') || '').trim().toLowerCase() === window.M_FLAG_TITLE;
        }).find('td')[0]);
        if (!txt || /\{\$/.test(txt) || !$keyImg.length || $keyImg[0].querySelector('.prd_flag')) return;
        var b = document.createElement('span');
        b.className = 'prd_flag';
        b.textContent = txt;
        $keyImg[0].appendChild(b);
    })();

    /* 한터차트 안내 이미지 : 추가항목 2(HANTEO) 값이 ht 일 때 */
    if ($.trim($('#detailHtChk').text()).toLowerCase() === 'ht') $('#prdDetail .chart_ban').prop('hidden', false);

    /* 판매 일정 · 배송 일정 : 값이 없으면 숨김 */
    $('.prd_sched dl').each(function () {
        var dd = this.querySelector('dd');
        this.hidden = !(dd && ($.trim(dd.textContent) || dd.querySelector('img')));
    });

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
        if ($pop[0]) $pop[0].offsetHeight; // 처음 열 때도 올라오는 효과가 보이게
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

    /* 쿠폰 받기 완료 팝업이 뜨면 쿠폰 목록 팝업만 닫음 (딤은 유지) */
    if (window.MutationObserver) {
        new MutationObserver(function () {
            if (document.getElementById('couponDownLayer')) $('body > #coupon_pop').removeClass('on');
        }).observe(document.body, {childList: true, subtree: true});
    }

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


    /* 공통 배너 : 배너가 있으면 보이고, 2장 이상이면 자동 넘김 + 번호 */
    (function () {
        var ban = document.querySelector('.detail_ban');
        var area = ban && ban.querySelector('.morenvy-banner-area');
        if (!area) return;
        var done = false;
        function initBan(force) {
            if (done || !(force || area.classList.contains('init'))) return;
            done = true;
            $(area).children().not(':has(img)').remove();
            var cnt = area.querySelectorAll('.morenvy-banner img').length ? area.children.length : 0;
            if (!cnt) return;
            ban.hidden = false;
            if (cnt < 2) return;
            var two = function (n) { return n < 10 ? '0' + n : n; };
            new Swiper(area.parentNode, {
                loop: true,
                speed: 600,
                grabCursor: true,
                autoplay: {delay: 4000, disableOnInteraction: false},
                pagination: {el: '.detail_ban .ban_page', type: 'fraction', formatFractionCurrent: two, formatFractionTotal: two}
            });
        }
        document.addEventListener('after-morenvy-banner-area', function () { setTimeout(initBan, 0); });
        document.addEventListener('after-morenvy-banner', function () { initBan(true); });
        $(window).on('load', function () { setTimeout(function () { initBan(true); }, 1500); });
        initBan();
    })();


    /* 이벤트 안내 : 상품의 "게시판 URL" 글을 가져와 허용한 태그만 새로 그림 */
    (function () {
        var box = document.querySelector('#prdDetail .notice_box');
        var $url = $('#detailEventLink');
        /* 값이 비면 상품정보 표의 "게시판 URL" 줄 */
        if (!$.trim($url.text())) $url = $('.xans-product-detaildesign tr').filter(function () {
            return (this.getAttribute('rel') || '').replace(/\s/g, '').toUpperCase() === '게시판URL';
        }).find('td').first();
        if (!box || !$url.length || !window.fetch || !window.DOMParser || !window.URL) return;

        /* 주소는 그대로 쓰지 않고 게시판 번호·글 번호만 꺼내 다시 만듦 */
        function postPath(v) {
            var u, q;
            try { u = new URL($.trim(v), location.origin); } catch (err) { return ''; }
            if (!/^https?:$/.test(u.protocol) || !(u.hostname === location.hostname || /(^|\.)ygselect\.com$/.test(u.hostname))) return '';
            q = u.pathname.match(/\/article\/[^\/]+\/(\d{1,6})\/(\d{1,12})(?:\/|$)/) || [0, u.searchParams.get('board_no'), u.searchParams.get('no')];
            return /^\d{1,6}$/.test(q[1] || '') && /^\d{1,12}$/.test(q[2] || '') ? '/article/event/' + q[1] + '/' + q[2] + '/' : '';
        }

        var KEEP = /^(P|DIV|SPAN|BR|B|STRONG|I|EM|U|S|UL|OL|LI|TABLE|THEAD|TBODY|TR|TH|TD|A|IMG)$/;
        var DROP = /^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|TEMPLATE|NOSCRIPT|SVG|MATH|FORM|INPUT|BUTTON|SELECT|TEXTAREA|LINK|META|VIDEO|AUDIO)$/;
        var SAFE = /^(https?:\/\/[^\s\\"'<>]+|\/(?![\/\\])[^\s\\"'<>]*)$/i;
        var SHOP = /shop[\s_-]*now/i;
        /* SHOP NOW 버튼 : 글자 또는 버튼 이미지 */
        function isShop(a) {
            var img = a.querySelector('img');
            return SHOP.test(a.textContent) || /^show(Pc|Mo|Mb)$/i.test(a.className) || !!(img && SHOP.test((img.getAttribute('src') || '') + ' ' + (img.getAttribute('alt') || '')));
        }
        /* 글자색 · 배경색 : 어두운 바탕에 맞춰 검정 글자는 흰색, 검정 배경은 흰 배경 + 검정 글자 (게시판 본문과 같은 규칙) */
        function rgb(v) {
            var m = (v || '').match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
            if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
            return {black: [0, 0, 0, 1], white: [255, 255, 255, 1], transparent: [0, 0, 0, 0]}[v] || null;
        }
        function isDark(c) { return !!c && c[3] > 0 && c[0] === c[1] && c[1] === c[2] && c[0] <= 34; }
        function isWhite(c) { return !!c && c[3] > 0 && c[0] === 255 && c[1] === 255 && c[2] === 255; }
        /* 값은 setProperty 로만 넣어 브라우저가 걸러 냄. 돌려주는 값 = 자식이 배경 위에 있는지 */
        function paint(n, el, onBg) {
            var s = n.style, color = s.color || (n.tagName.toUpperCase() === 'FONT' ? n.getAttribute('color') || '' : ''), bg = s.backgroundColor, c, b;
            if (s.display === 'inline-block') el.style.display = 'inline-block';
            ['font-weight', 'font-style', 'text-decoration-line', 'text-align'].forEach(function (k) {
                if (s.getPropertyValue(k)) el.style.setProperty(k, s.getPropertyValue(k));
            });
            ['top', 'right', 'bottom', 'left'].forEach(function (k) {
                var p = s.getPropertyValue('padding-' + k);
                if (/^\d{1,2}(\.\d+)?px$/.test(p)) el.style.setProperty('padding-' + k, p);
            });
            b = rgb(bg);
            if (bg && !(b && b[3] === 0)) {
                el.style.setProperty('background-color', isDark(b) ? '#fff' : bg);
                c = rgb(color);
                el.style.setProperty('color', !color || isDark(c) || (isDark(b) && isWhite(c)) ? '#000' : color);
                return true;
            }
            if (color) {
                c = rgb(color);
                if (!isDark(c)) el.style.setProperty('color', color);
                else if (!onBg) el.style.setProperty('color', '#fff');
            }
            return onBg;
        }
        function copy(from, to, onBg) {
            Array.prototype.forEach.call(from.childNodes, function (n) {
                if (n.nodeType === 3) { to.appendChild(document.createTextNode(n.nodeValue)); return; }
                if (n.nodeType !== 1) return;
                /* 비어 있는 안내 줄 (원본 글에 None 으로 찍힘) */
                if (n.classList.contains('event-notice') && /^(none|null|undefined)?$/i.test($.trim(n.textContent)) && !n.querySelector('img')) return;
                var tag = n.tagName.toUpperCase(), el, v;
                if (DROP.test(tag) || (tag === 'A' && isShop(n))) return;
                if (/^H[1-6]$/.test(tag)) {
                    el = document.createElement('p');
                    el.className = 'n_tit';
                } else if (KEEP.test(tag)) {
                    el = document.createElement(tag);
                    if (n.classList.contains('event-notice')) el.className = 'n_sub';
                } else if (tag === 'FONT') {
                    el = document.createElement('span');
                } else { copy(n, to, onBg); return; }
                if (tag === 'A') {
                    v = $.trim(n.getAttribute('href'));
                    if (SAFE.test(v)) el.setAttribute('href', v);
                }
                if (tag === 'IMG') {
                    v = $.trim(n.getAttribute('src'));
                    if (!SAFE.test(v) || SHOP.test(v)) return;
                    el.setAttribute('src', v);
                    el.setAttribute('alt', n.getAttribute('alt') || '');
                }
                if (tag === 'TH' || tag === 'TD') {
                    ['colspan', 'rowspan'].forEach(function (k) {
                        if (/^\d{1,2}$/.test(n.getAttribute(k) || '')) el.setAttribute(k, n.getAttribute(k));
                    });
                }
                copy(n, el, paint(n, el, onBg));
                to.appendChild(el);
            });
        }
        /* 제목 뒤 빈 줄·빈 태그 정리 */
        function tidy(con) {
            var br;
            while ((br = con.querySelector('.n_tit + br'))) br.parentNode.removeChild(br);
            $(con).find('p, div, span').addBack().each(function () {
                if (this !== con && !$.trim(this.textContent) && !this.querySelector('img, br')) $(this).remove();
            });
        }

        var path = postPath($url.text());
        if (!path) return;
        fetch(path, {credentials: 'same-origin'}).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
            var doc = new DOMParser().parseFromString(html, 'text/html');
            var read = doc.querySelector('.xans-board-read .detail');
            var post = read && (read.querySelector('#boardCopy') || read.querySelector('.fr-view') || read);
            var con = box.querySelector('.notice_con');
            if (!post) return;
            copy(post, con);
            tidy(con);
            if (!$.trim(con.textContent) && !con.querySelector('img')) return;
            box.querySelector('.notice_go').setAttribute('href', path);
            box.hidden = false;
        }).catch(function () {});
    })();

    /* 음반 판매량 집계 안내 : ALBUM 분류 상품만. 분류 경로에 없으면 ALBUM 분류 안에서 상품을 검색 */
    (function () {
        var box = document.querySelector('.chart_box');
        var no = $('.product_seq').val() || '';
        var name = $.trim($('.infoArea .prd_name').text());
        if (!box) return;

        function isAlbum(v) { return $.trim(v).toUpperCase() === 'ALBUM'; }
        function show() { box.classList.add('on'); }

        var path = $('.prd_artist li:not(.displaynone) a').map(function () {
            var href = this.getAttribute('href') || '';
            return {name: $.trim(this.textContent), no: (href.match(/\/category\/[^\/]+\/(\d+)/) || href.match(/cate_no=(\d+)/) || [])[1]};
        }).get();
        if (path.some(function (p) { return isAlbum(p.name); })) return show();
        if (!/^\d+$/.test(no) || !name || !window.fetch || !window.DOMParser || !window.Promise) return;

        var KEY = 'album_chart_' + no, saved = null;
        try { saved = sessionStorage.getItem(KEY); } catch (err) {}
        if (saved) { if (saved === 'Y') show(); return; }

        function get(url) {
            return fetch(url, {credentials: 'same-origin'}).then(function (r) { if (!r.ok) throw r.status; return r.text(); });
        }

        get('/exec/front/Product/SubCategory').then(function (txt) {
            var albums = JSON.parse(txt).filter(function (c) { return isAlbum(String(c.name).replace(/<[^>]*>/g, '')); });
            /* 아티스트를 알면 그 아티스트의 ALBUM 과 최상위 ALBUM 만 */
            if (path.length > 1 && path[0].name.toUpperCase() === 'ARTIST') {
                albums = albums.filter(function (c) {
                    return Number(c.parent_cate_no) === 1 || path.some(function (p) { return p.no === String(c.parent_cate_no); });
                });
            }
            return Promise.all(albums.map(function (c) {
                return get('/product/search.html?category_no=' + Number(c.cate_no) + '&keyword=' + encodeURIComponent(name)).then(function (html) {
                    return !!new DOMParser().parseFromString(html, 'text/html').getElementById('anchorBoxId_' + no);
                });
            }));
        }).then(function (found) {
            var yes = found.indexOf(true) > -1;
            if (yes) show();
            try { sessionStorage.setItem(KEY, yes ? 'Y' : 'N'); } catch (err) {}
        }).catch(function () {});
    })();

    /* MORE VIEW : 안내 + 상세정보를 합친 높이로 판단, 이미지가 늦게 떠도 다시 잼 */
    (function () {
        var view = document.querySelector('#prdDetail .detail_view');
        if (!view) return;
        var con = view.querySelector('.view_con'), btn = view.querySelector('.view_more'), io;
        function check() {
            if (view.classList.contains('open')) return;
            var cut = con.scrollHeight > con.clientHeight + 1;
            view.classList.toggle('cut', cut);
            btn.hidden = !cut;
        }
        btn.addEventListener('click', function () {
            view.classList.add('open');
            view.classList.remove('cut');
            btn.hidden = true;
            if (io) io.disconnect();
        });
        if (window.ResizeObserver) {
            io = new ResizeObserver(check);
            Array.prototype.forEach.call(con.children, function (el) { io.observe(el); });
        }
        $(window).on('load resize', check);
        check();
    })();

    /* 상세 탭 이동 */
    $('.xans-product-additional .detail_menu a').on('click', function (e) {
        var $target = $($(this).attr('href'));
        if (!$target.length) return;
        e.preventDefault();
        var gap = isMo() ? 16 : 24;
        $('html, body').stop().animate({scrollTop: $target.offset().top - ($('#header').outerHeight() || 0) - gap}, 400);
    });

    /* 상품고시정보 : <hr> 로 나뉜 한·영·일·중 중 이 몰의 언어만 남김 (몰 번호 1~4 순서) */
    (function () {
        var info = document.querySelector('#prdInfo .payment_info');
        var hr = info ? info.querySelectorAll('hr') : [];
        var no = Number(window.CAFE24 && CAFE24.SDE_SHOP_NUM) || 1;
        if (hr.length !== 3 || no > 4) return;
        function cut(from, to) {
            var r = document.createRange();
            if (from) r.setStartBefore(from); else r.setStart(info, 0);
            if (to) r.setEndAfter(to); else r.setEnd(info, info.childNodes.length);
            r.deleteContents();
        }
        if (no < 4) cut(hr[no - 1], null);
        if (no > 1) cut(null, hr[no - 2]);
    })();

    /* 안내 펼침 */
    $('#prdInfo .info_t').each(function () {
        var $text = $(this).find('.prdInfo_text');
        if (!$.trim($text.text()) && !$text.find('img').length) $(this).addClass('empty');
    });
    $('#prdInfo .info_t_title').each(function () {
        $(this).attr('aria-expanded', $(this).parent().hasClass('active'));
    }).on('click', function () {
        var $item = $(this).parent(), $text = $item.children('.prdInfo_text').stop(true, true), on = !$item.hasClass('active');
        $(this).attr('aria-expanded', on);
        if (on) {
            $text.hide();
            $item.addClass('active');
            $text.slideDown(300);
        } else {
            $text.css('display', 'block');
            $item.removeClass('active');
            $text.slideUp(300);
        }
    });


    /* 관련상품 */
    var $rel = $('.product_relation');
    if (!$rel.find('.prd_item').length) {
        $rel.hide();
    } else {
        if (window.mStripWon) window.mStripWon($rel[0]);
        new Swiper($rel.find('.prd_slide')[0], {
            slidesPerView: 'auto',
            spaceBetween: 12,
            watchOverflow: true,
            grabCursor: true,
            navigation: {prevEl: $rel.find('.prev')[0], nextEl: $rel.find('.next')[0]},
            breakpoints: {1025: {spaceBetween: 24}}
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
//     var summary = jQuery(".xans-product-detail .infoArea .prd_desc").first().text();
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
