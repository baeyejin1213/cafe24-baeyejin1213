
/* 250418 하지인 게시판 카테고리 버튼 커스텀 제작 */
$(document).ready(function () { // 시작 코드블럭
    /* 정렬 옵션의 value 값 받기 */
    jQuery('.boardSort #board_category option').each(function () { // 셀렉 박스에 모든 옵션을 확인 
        var sortIndex = jQuery(this).index(); // 해당 옵션의 인덱스 값
        var sortValue = jQuery(this).val(); // 해당 옵션의 벨류 값
        var sortText = jQuery(this).text(); // 해당 옵션의 텍스트 값


        // console.log(sortIndex); // 값 확인
        // console.log(sortValue); // 값 확인

        /* 카테고리 만큼 자동 추가 : 분류 이름은 관리자 입력값이라 글자로만 넣음 */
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


    jQuery('.board_cate_wrap button').click(function () { // 커스텀한 버튼을 클릭하면
        var changeValue = jQuery(this).attr('value'); // 커스텀 버튼의 벨류값
        jQuery('#board_category').val(changeValue).trigger('change'); // 셀렉 박스에 벨류 값 집어넣고 강제 실행
    });


    /* FAQ */
    (function () {
        var faq = document.querySelector('.bd_faq');
        if (!faq) return;

        /* 분류 : 전체 → 전체보기, 고른 분류가 보이게 가로 스크롤 */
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

        /* 검색 : 기간 전체 · 제목으로 (카페24 기본값 '일주일'이면 예전 FAQ가 안 찾아짐) */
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



    /* 커스텀 카테고리 스와이퍼 */
	var swiper_board_cate = new Swiper('.swiper_board_cate', {
		observer: true,
		observeParents: true,
		watchOverflow: true, // 슬라이드가 부족할 때 스와이프 기능을 끄는 옵션
		slidesPerView: 'auto',
		spaceBetween: 4,
		loop: false,
		on: {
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

}); // 시작 코드블럭 종료


