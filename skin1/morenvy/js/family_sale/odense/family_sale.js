/*
 * 오덴세 패밀리세일 입장코드 - 공통 스크립트 (PC, 모바일 스킨 공용)
 * 바탕: morenvy-core cafe24-entry-code-sale templates/family_sale.js
 *
 * 이 파일 하나가 네 곳에서 같이 쓰인다.
 *   1) 입장 화면(family.html)          : 코드 확인 후 쿠키 저장, 기획전으로 이동
 *   2) 기획전(내부 페이지, 분류 목록)  : 쿠키가 없으면 알럿 후 입장 화면으로 교체
 *   3) 상품 상세                       : 패밀리세일 상품인데 쿠키가 없으면 알럿 후 입장 화면으로 교체
 *   4) 주문서                          : 주문서 추가항목 칸에 입장코드를 넣음
 *
 * 공용 템플릿과 다른 점 (오덴세 기획안 기준)
 *   - 기간·이동 주소를 배너관리자 대신 아래 설정에서 읽는다.
 *   - 입장 화면 모달 3개(로그인 / 미입력 / 불일치), 유의사항 체크 없음.
 *   - 입력칸: 영문 대문자·숫자만, 최대 6자. 로그아웃 상태로 입력칸을 누르면 로그인 모달.
 *   - 쿠키는 2일, 단 행사 종료 시각을 넘지 않는다.
 *   - 코드가 없을 때 알럿 문구 "입장 코드가 누락되었습니다." + location.replace(뒤로가기로 재진입 안 됨).
 *
 * 사이트마다 바꿀 값은 아래 "설정"에만 있다. 그 아래는 고치지 않는다.
 *
 * 2026-12-10 공통 수정 (오덴세·브룩스브라더스·레고트·락포트 같은 내용)
 *   - 쿠키를 www / m / 대표 도메인이 같이 쓴다.
 *   - 주문서에 패밀리세일 상품이 있는데 입장코드가 없으면 알럿 후 입장 화면으로 보낸다.
 *   - 주소 앞에 /skin-skin33/, /shop1/ 같은 폴더가 붙어도 상품 상세·주문서를 알아본다.
 *
 * 2026-12-14 오덴세만
 *   - 상품 검색 결과에서 패밀리세일 상품을 숨긴다. 이 쇼핑몰 검색은 except_keyword(제외검색어)를 처리하지 않아서 스크립트로 한다.
 */
(function () {
	'use strict';

	if (window.__familySale) return;
	window.__familySale = true;

	/* ===================== 설정 (사이트마다 여기만 고친다) ===================== */
	var SET = {
		/* 입장코드 목록 파일. 새 목록을 받으면 파일 이름을 바꿔 올리고 여기도 바꾼다. */
		codeFile: '/collection/familycode/familycode_261207.json',

		/* 행사 기간 (한국 시간). 이 기간 밖이면 입장 화면에 "패밀리 세일 기간이 아닙니다." */
		saleStart: '2026-12-15T00:00:00',
		saleEnd: '2026-12-21T23:59:59',

		/* 패밀리세일 기획전 분류 번호. 하위 분류가 있으면 모두 적는다. 예: ['123', '124'] */
		saleCategoryNos: ['1060', '1061', '1062', '1063', '1064', '1065', '1066'],

		/* 패밀리세일 상품을 알아보는 글자. 상품명에 이 글자가 있으면 패밀리세일 상품으로 본다. 비우면('') 상품명 검사 안 함 */
		productNameKeyword: '패밀리세일',

		/* 상품 상세에서 상품명이 들어 있는 자리. PC, 모바일 것을 쉼표로 같이 적는다. (og:title 메타도 같이 본다) */
		productNameSelector: '.imgarea .prd_name, .infoArea .prd_name',

		/* 주문서 추가항목 이름. 관리자 화면에 만든 항목명과 글자가 같아야 한다. */
		orderItemLabel: '입장코드',

		/* 주소는 도메인 없이 / 로 시작하게 적는다. */
		introUrl: '/family2026.html',
		saleUrl: '/product/project.html?cate_no=1060',
		loginUrl: '/member/login.html',

		/* 로그인하지 않았을 때만 화면에 있는 요소 */
		logoffSelector: '.xans-layout-statelogoff:not(.displaynone)',

		/* 입장코드를 기억하는 기간(일). 행사 종료 시각이 더 빠르면 그때 지워진다. */
		cookieDays: 2,
		cookieName: 'family_code',

		codeMaxLength: 6,

		msgMissing: '입장 코드가 누락되었습니다.',
		msgLoadFail: '입장코드를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'
	};
	/* ===================== 설정 끝 ===================== */


	/* 테스트 페이지에서만: data-intro-url / data-sale-url 속성이 있으면 그 주소를 쓴다 */
	(function readOverride() {
		var a = document.querySelector('[data-intro-url]');
		var b = document.querySelector('[data-sale-url]');
		if (a) SET.introUrl = a.getAttribute('data-intro-url');
		if (b) SET.saleUrl = b.getAttribute('data-sale-url');
	})();

	function kst(text) {
		return new Date(text + '+09:00').getTime();
	}

	function isSaleOpen() {
		var now = Date.now();
		return now >= kst(SET.saleStart) && now <= kst(SET.saleEnd);
	}

	/* ---------- 쿠키 ---------- */
	/* www.쇼핑몰.com, m.쇼핑몰.com, 쇼핑몰.com이 쿠키를 같이 쓰게 한다. 카페24 기본 주소(*.cafe24.com)는 그 주소에만 저장한다. */
	function cookieDomain() {
		var host = location.hostname;
		if (/(^|\.)cafe24\.com$/.test(host) || !/\.[a-z]+$/i.test(host)) return '';
		return '; domain=' + host.replace(/^(www|m)\./, '');
	}

	function setCookie(name, value) {
		var until = Math.min(Date.now() + SET.cookieDays * 24 * 60 * 60 * 1000, kst(SET.saleEnd));
		document.cookie = name + '=' + encodeURIComponent(value) + '; path=/; expires=' + new Date(until).toUTCString() + cookieDomain();
	}

	function getCookie(name) {
		var list = document.cookie ? document.cookie.split('; ') : [];
		for (var i = 0; i < list.length; i++) {
			var at = list[i].indexOf('=');
			if (list[i].substring(0, at) === name) {
				try {
					return decodeURIComponent(list[i].substring(at + 1));
				} catch (e) {
					return list[i].substring(at + 1);
				}
			}
		}
		return null;
	}

	function hasCode() {
		return !!getCookie(SET.cookieName) && Date.now() <= kst(SET.saleEnd);
	}

	/* ---------- 공통 ---------- */
	function ready(fn) {
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', fn);
		} else {
			fn();
		}
	}

	function goIntro() {
		alert(SET.msgMissing);
		location.replace(SET.introUrl);
	}

	function isLogoff() {
		return !!(SET.logoffSelector && document.querySelector(SET.logoffSelector));
	}

	/* 주소에서 분류 번호 찾기: ?cate_no=123, /category/이름/123/, /product/이름/45/category/123/display/1/ */
	function getCategoryNo() {
		var q = location.search.match(/[?&]cate_no=(\d+)/);
		if (q) return q[1];
		var p = location.pathname.match(/\/category\/(?:[^\/]+\/)?(\d+)(?:\/|$)/);
		return p ? p[1] : null;
	}

	function isSaleCategory() {
		var no = getCategoryNo();
		return !!no && SET.saleCategoryNos.map(String).indexOf(no) !== -1;
	}

	function productName() {
		var text = '';
		var box = SET.productNameSelector ? document.querySelector(SET.productNameSelector) : null;
		if (box) text += box.textContent || '';
		var og = document.querySelector('meta[property="og:title"]');
		if (og) text += ' ' + (og.getAttribute('content') || '');
		return text;
	}

	function isDetailPage() {
		var path = location.pathname;
		return /\/product\/detail\.html$/.test(path) || /\/product\/[^\/]+\/\d+/.test(path);
	}

	/* ---------- 2) 기획전, 3) 상품 상세 ---------- */
	function guardPages() {
		if (document.getElementById('family_wrap')) return; /* 입장 화면은 검사하지 않는다 */
		if (hasCode()) return;

		var guarded = isSaleCategory() || !!document.querySelector('.family_guard');
		if (!guarded && isDetailPage() && SET.productNameKeyword) {
			guarded = productName().indexOf(SET.productNameKeyword) !== -1;
		}
		if (guarded) goIntro();
	}

	/* ---------- 5) 검색 결과에서 숨기기 ---------- */
	/* 상품명에 productNameKeyword가 있는 상품을 검색 결과에서 빼고, "총 N 개" 숫자도 그만큼 줄인다. 코드가 있어도 숨긴다. */
	function hideFromSearch() {
		if (!/\/product\/search\.html/.test(location.pathname) || !SET.productNameKeyword) return;
		var list = document.querySelector('.xans-search-result .prdList') || document.querySelector('.prdList');
		var count = document.querySelector('.searchResult .record strong');
		var total = count ? parseInt(count.textContent.replace(/[^\d]/g, ''), 10) : NaN;

		function sweep() {
			var items = document.querySelectorAll('li[id^="anchorBoxId"]');
			var removed = 0;
			for (var i = 0; i < items.length; i++) {
				if ((items[i].textContent || '').indexOf(SET.productNameKeyword) !== -1) {
					items[i].parentNode.removeChild(items[i]);
					removed++;
				}
			}
			if (!removed) return;
			if (!isNaN(total)) {
				total = Math.max(total - removed, 0);
				count.textContent = total;
			}
			if (!document.querySelector('li[id^="anchorBoxId"]')) {
				var empty = document.querySelector('.noData, .empty');
				if (empty) empty.classList.remove('displaynone');
			}
		}

		sweep();
		/* 더보기 등으로 나중에 붙는 상품도 숨긴다 */
		if (list && window.MutationObserver) {
			new MutationObserver(sweep).observe(list, { childList: true });
		}
	}

	/* ---------- 4) 주문서 ---------- */
	/* 주문서(주문 완료 화면 제외)에 패밀리세일 상품이 있는지 */
	function hasSaleProductInOrder() {
		if (!/\/order\/orderform/.test(location.pathname) || !SET.productNameKeyword) return false;
		var names = document.querySelectorAll('#mCafe24Order .prdName, #sPrdName');
		for (var i = 0; i < names.length; i++) {
			if ((names[i].value || names[i].textContent || '').indexOf(SET.productNameKeyword) !== -1) return true;
		}
		return false;
	}

	function fillOrderForm() {
		if (location.pathname.indexOf('/order/') === -1) return;
		var code = hasCode() ? getCookie(SET.cookieName) : null;
		if (!code) {
			if (hasSaleProductInOrder()) goIntro(); /* 다른 기기에서 담았거나 쿠키가 끝난 경우 */
			return;
		}

		var tries = 0;
		var timer = setInterval(function () {
			tries++;
			var input = document.querySelector('input[fw-label="' + SET.orderItemLabel + '"]');
			if (input && input.value !== code) {
				input.value = code;
				input.dispatchEvent(new Event('input', { bubbles: true }));
				input.dispatchEvent(new Event('change', { bubbles: true }));
			}
			if (tries >= 20) clearInterval(timer); /* 0.5초마다 10초 동안 */
		}, 500);
	}

	/* ---------- 1) 입장 화면 ---------- */
	function loadCodes() {
		return fetch(SET.codeFile + '?v=' + Date.now(), { credentials: 'same-origin' })
			.then(function (res) {
				if (!res.ok) throw new Error('code file ' + res.status);
				return res.json();
			})
			.then(function (data) {
				var map = {};
				(data || []).forEach(function (item) {
					var code = (typeof item === 'string' ? item : (item && item.familycode)) || '';
					code = String(code).trim();
					if (code) map[code.toUpperCase()] = code; /* 대소문자 구분 없이 비교, 저장은 목록에 적힌 그대로 */
				});
				return map;
			});
	}

	function initIntro() {
		var wrap = document.getElementById('family_wrap');
		if (!wrap) return;

		var input = wrap.querySelector('.fg_input');
		var enterBtn = wrap.querySelector('.fg_enter');
		var lastModal = null;
		var locked = false;

		if (!isSaleOpen()) {
			wrap.classList.add('is_closed');
			return;
		}
		wrap.classList.add('is_open');

		var codes = loadCodes();
		codes.catch(function () {}); /* 실패는 입장 버튼을 누를 때 알린다 */

		function openModal(id) {
			closeModal();
			var m = document.getElementById(id);
			if (!m) return;
			m.classList.add('on');
			document.documentElement.classList.add('fg_modal_on');
			lastModal = id;
			var btn = m.querySelector('.fg_modal_btn');
			if (btn) btn.focus();
		}

		function closeModal() {
			var all = document.querySelectorAll('.fg_modal.on');
			for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
			document.documentElement.classList.remove('fg_modal_on');
		}

		function clean(value) {
			return value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, SET.codeMaxLength);
		}

		function lock() {
			locked = true;
			wrap.classList.add('is_lock');
			if (input) input.readOnly = true;
		}

		function enter() {
			if (locked) return;
			if (isLogoff()) return openModal('fg_modal_login');

			var typed = input ? clean(input.value) : '';
			if (input) input.blur();
			if (typed === '') return openModal('fg_modal_empty');

			codes.then(function (map) {
				if (Object.prototype.hasOwnProperty.call(map, typed)) {
					lock();
					setCookie(SET.cookieName, map[typed]);
					location.href = SET.saleUrl;
				} else {
					openModal('fg_modal_wrong');
				}
			}).catch(function () {
				alert(SET.msgLoadFail);
			});
		}

		if (input) {
			/* 영문은 대문자로, 한글·공백·특수문자는 지움 */
			var fix = function () {
				var v = clean(input.value);
				if (input.value !== v) input.value = v;
			};
			input.addEventListener('input', function (e) {
				if (e.isComposing) return;
				fix();
			});
			input.addEventListener('compositionend', function () {
				setTimeout(fix, 0);
			});

			/* 로그아웃 상태로 입력칸을 누르면 포커스를 풀고 로그인 모달 */
			input.addEventListener('focus', function () {
				if (!isLogoff()) return;
				input.blur();
				openModal('fg_modal_login');
			});

			input.addEventListener('keydown', function (e) {
				if (e.key === 'Enter' && !e.isComposing) {
					e.preventDefault();
					enter();
				}
			});
		}

		if (enterBtn) {
			enterBtn.addEventListener('click', function (e) {
				e.preventDefault();
				enter();
			});
		}

		document.addEventListener('click', function (e) {
			var btn = e.target && e.target.closest ? e.target.closest('.fg_modal_btn') : null;
			if (!btn) return;
			e.preventDefault();
			var id = lastModal;
			closeModal();
			if (id === 'fg_modal_login') {
				location.href = SET.loginUrl + '?returnUrl=' + encodeURIComponent(location.pathname + location.search);
			} else if (input) {
				input.focus(); /* 입력값은 그대로 두고 다시 입력할 수 있게 */
			}
		});

		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && document.querySelector('.fg_modal.on')) closeModal();
		});

		/* 뒤로가기로 돌아오면 잠금을 풀고 다시 입력할 수 있게 */
		window.addEventListener('pageshow', function (e) {
			if (!e.persisted) return;
			locked = false;
			wrap.classList.remove('is_lock');
			if (input) {
				input.readOnly = false;
				input.value = '';
			}
		});
	}

	/* ---------- 실행 ---------- */
	ready(function () {
		initIntro();
		guardPages();
		fillOrderForm();
		hideFromSearch();
	});
})();
