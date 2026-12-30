
/* 250418 하지인 게시판 카테고리 버튼 커스텀 제작 */
$(document).ready(function () {
    /* 정렬 옵션의 value 값 받기 */
    jQuery('.boardSort #board_category option').each(function () {
        var sortIndex = jQuery(this).index();
        var sortValue = jQuery(this).val();
        var sortText = jQuery(this).text();


        // console.log(sortIndex); // 값 확인
        // console.log(sortValue); // 값 확인

        /* 카테고리 만큼 자동 추가 */
        var li = document.createElement('li'), btn = document.createElement('button');
        li.className = 'swiper-slide';
        btn.type = 'button';
        btn.value = sortValue;
        btn.textContent = sortText;
        li.appendChild(btn);
        jQuery('.board_cate_wrap').append(li);

        if (jQuery(this).attr('selected') == 'selected') {
            jQuery('.board_cate_wrap li').eq(sortIndex).addClass('selected');
        }
    });


    jQuery('.board_cate_wrap button').click(function () {
        var changeValue = jQuery(this).attr('value');
        jQuery('#board_category').val(changeValue).trigger('change');
    });


    /* FAQ */
    (function () {
        var faq = document.querySelector('.bd_faq');
        if (!faq) return;

        /* 분류 : 전체 */
        var cate = faq.querySelector('.bd_cate .board_cate_wrap');
        if (cate) {
            var all = cate.querySelector('button[value=""]');
            if (all) all.textContent = '전체보기';
            var on = cate.querySelector('li.selected');
            if (on) {
                on.querySelector('button').setAttribute('aria-current', 'true');
                cate.scrollLeft = on.offsetLeft - (cate.clientWidth - on.offsetWidth) / 2;
            }
        }

        /* 검색 : 기간 전체 · 제목으로 */
        var date = faq.querySelector('.bd_sch select[name="search_date"]'), key = faq.querySelector('.bd_sch select[name="search_key"]');
        if (date) date.value = 'all';
        if (key && !/[?&]search_key=/.test(location.search)) key.value = 'subject';
        var input = faq.querySelector('.bd_sch input[name="search"]'), mo = window.matchMedia('(max-width: 1024px)');
        function setHolder() { if (input) input.placeholder = mo.matches ? '검색어를 입력해 주세요.' : '찾고 싶은 FAQ가 있으신가요?'; }
        setHolder();
        if (mo.addEventListener) mo.addEventListener('change', setHolder);

        /* 펼치기 : 하나를 열면 나머지는 닫힘 */
        var list = faq.querySelector('.bd_qa');
        if (!list) return;
        var speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250;
        Array.prototype.forEach.call(list.querySelectorAll('.bd_q_btn'), function (btn, i) {
            var a = btn.closest('li').querySelector('.bd_a');
            btn.id = 'faqQ' + i;
            a.id = 'faqA' + i;
            btn.setAttribute('aria-controls', a.id);
            a.setAttribute('aria-labelledby', btn.id);
        });
        function toggle(btn, open) {
            var li = btn.closest('li'), $a = jQuery(li.querySelector('.bd_a')).stop(true, true);
            btn.setAttribute('aria-expanded', open);
            li.classList.toggle('on', open);
            if (open) {
                $a.prop('hidden', false).hide().slideDown(speed, function () { this.style.display = ''; });
            } else {
                $a.slideUp(speed, function () { this.hidden = true; this.style.display = ''; });
            }
        }
        list.addEventListener('click', function (e) {
            var btn = e.target.closest('.bd_q_btn');
            if (!btn) return;
            var open = btn.getAttribute('aria-expanded') !== 'true';
            Array.prototype.forEach.call(list.querySelectorAll('.bd_q_btn[aria-expanded="true"]'), function (b) {
                if (b !== btn) toggle(b, false);
            });
            toggle(btn, open);
        });
    })();


    /* 커스텀 카테고리 스와이퍼 : 칸 사이는 CSS 값(gap · 칸 오른쪽 margin)으로 계산 */
    var cateGap = function (sw) {
        var w = sw.wrapperEl || (sw.el && sw.el.querySelector('.swiper-wrapper')), li = w && w.querySelector('.swiper-slide:not(:last-child)');
        sw.params.spaceBetween = w ? (parseFloat(getComputedStyle(w).columnGap) || 0) + (li ? parseFloat(getComputedStyle(li).marginRight) || 0 : 0) : 0;
    };
	var swiper_board_cate = new Swiper('.swiper_board_cate', {
		observer: true,
		observeParents: true,
		watchOverflow: true,
		slidesPerView: 'auto',
		spaceBetween: 0,
		loop: false,
		on: {
			beforeInit: function () { cateGap(this); },
			beforeResize: function () { cateGap(this); },
			init: function () {
				// 슬라이드 개수가 0개이면 컨테이너 숨김
				if (this.slides.length === 0) {
					this.el.style.display = 'none';
				} else {
					this.el.style.display = 'block';
				}
			},
		},
	});

    jQuery(".swiper_board_cate .swiper-slide").each(function (index) {
        if (jQuery(this).hasClass("selected")) {
            swiper_board_cate.slideTo(index);
        };
    });

});


