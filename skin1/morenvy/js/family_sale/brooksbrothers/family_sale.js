/*
 * 브룩스브라더스 패밀리세일 입장코드 - 공통 스크립트 (반응형 스킨 한 벌)
 * 바탕: morenvy-core cafe24-entry-code-sale templates/family_sale.js (오덴세 패밀리세일 때 고친 것을 이어서 고침)
 *
 * 이 파일 하나가 네 곳에서 같이 쓰인다.
 *   1) 입장 화면(family.html)              : 코드 확인 후 쿠키 저장, 봉투 모션 뒤 프로모션으로 이동
 *   2) 프로모션(상품 분류 1242 및 하위)    : 쿠키가 없으면 알럿 후 입장 화면으로 교체
 *   3) 상품 상세                           : 패밀리세일 상품인데 쿠키가 없으면 알럿 후 입장 화면으로 교체
 *   4) 주문서                              : 주문서 추가항목 칸에 입장코드를 넣음
 *
 * 공용 템플릿과 다른 점 (브룩스브라더스 기획안 기준)
 *   - 기간·이동 주소를 배너관리자 대신 아래 설정에서 읽는다.
 *   - 입장 화면 모달 3개(로그인 / 미입력 / 불일치) + 닫기(X). [X]와 ESC는 닫기만 한다.
 *   - 입력칸: 영문 대문자·숫자만, 최대 6자. 로그아웃 상태로 입력칸을 누르면 로그인 모달.
 *   - 정상 코드면 입장 화면의 봉투 모션(#family_wrap .fg_env)을 motionMs 동안 보여 주고 이동한다.
 *     모션 중 화면을 누르면 바로 이동, 동작 줄이기 설정이면 모션 없이 바로 이동.
 *     봉투가 없는 입장 화면이면 모션 없이 바로 이동한다.
 *   - 저장된 코드가 있으면 입장 화면에 다시 들어와도 바로 프로모션으로 이동한다.
 *   - 쿠키는 2일, 단 행사 종료 시각을 넘지 않는다.
 *   - 코드가 없을 때 알럿 문구 "입장 코드가 누락되었습니다." + location.replace(뒤로가기로 재진입 안 됨).
 *   - 하위 분류 번호를 다 적지 못한 경우를 위해, 목록의 경로(브레드크럼)에 패밀리세일 분류가 있으면 같이 막는다.
 *
 * 사이트마다 바꿀 값은 아래 "설정"에만 있다. 그 아래는 고치지 않는다.
 *
 * 2026-12-10 공통 수정 (오덴세·브룩스브라더스·레고트·락포트 같은 내용)
 *   - 쿠키를 www / m / 대표 도메인이 같이 쓴다.
 *   - 주문서에 패밀리세일 상품이 있는데 입장코드가 없으면 알럿 후 입장 화면으로 보낸다.
 *   - 주소 앞에 /skin-skin33/, /shop1/ 같은 폴더가 붙어도 상품 상세·주문서를 알아본다.
 */
(function () {
	'use strict';

	if (window.__familySale) return;
	window.__familySale = true;

	/* ===================== 설정 (사이트마다 여기만 고친다) ===================== */
	var SET = {
		/* 입장코드 목록 파일. 새 목록을 받으면 파일 이름을 바꿔 올리고 여기도 바꾼다. */
		codeFile: '/collection/familycode/familycode_261207.json',

		/* 행사 기간 (한국 시간). 이 기간 밖이면 입장 화면에 "패밀리세일 진행 기간이 아닙니다." */
		saleStart: '2026-12-15T00:00:00',
		saleEnd: '2026-12-21T23:59:59',

		/* 패밀리세일 상품 분류 번호. 1242 및 하위 분류를 모두 적는다. */
		saleCategoryNos: ['1242', '1300', '1299', '1305', '1243', '1288'],

		/* 목록 경로(브레드크럼)의 링크. 여기에 위 분류가 있으면 하위 분류 페이지로 보고 막는다. 비우면('') 검사 안 함 */
		breadcrumbSelector: '.path-wrap ol a',

		/* 패밀리세일 상품을 알아보는 글자. 상품명에 이 글자가 있으면 패밀리세일 상품으로 본다. 비우면('') 상품명 검사 안 함 */
		productNameKeyword: 'family',

		/* 상품 상세에서 상품명이 들어 있는 자리. (og:title 메타도 같이 본다) */
		productNameSelector: '.headingArea h1',

		/* 주문서 추가항목 이름. 관리자 화면에 만든 항목명과 글자가 같아야 한다. */
		orderItemLabel: '입장코드',

		/* 주소는 도메인 없이 / 로 시작하게 적는다. */
		introUrl: '/family2026.html',
		saleUrl: '/product/list.html?cate_no=1242',
		loginUrl: '/member/login.html',

		/* 로그인하지 않았을 때만 화면에 있는 요소 */
		logoffSelector: '.xans-layout-statelogoff:not(.displaynone)',

		/* 입장코드를 기억하는 기간(일). 행사 종료 시각이 더 빠르면 그때 지워진다. */
		cookieDays: 2,
		cookieName: 'family_code',

		codeMaxLength: 6,

		/* 봉투 모션 전체 길이(ms). 길게 느껴지면 1500으로 줄인다. CSS 애니메이션 길이도 이 값을 따라간다. */
		motionMs: 2100,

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

	function reducedMotion() {
		return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
	}

	/* 주소에서 분류 번호 찾기: ?cate_no=123, /category/이름/123/, /product/이름/45/category/123/display/1/ */
	function categoryNoOf(href) {
		var q = href.match(/[?&]cate_no=(\d+)/);
		if (q) return q[1];
		var p = href.match(/\/category\/(?:[^\/?#]+\/)?(\d+)(?:[\/?#]|$)/);
		return p ? p[1] : null;
	}

	function isSaleNo(no) {
		return !!no && SET.saleCategoryNos.map(String).indexOf(String(no)) !== -1;
	}

	function isSaleCategory() {
		if (isSaleNo(categoryNoOf(location.pathname + location.search))) return true;
		if (!SET.breadcrumbSelector || location.pathname.indexOf('/product/') === -1) return false;
		var links = document.querySelectorAll(SET.breadcrumbSelector);
		for (var i = 0; i < links.length; i++) {
			if (isSaleNo(categoryNoOf(links[i].getAttribute('href') || ''))) return true;
		}
		return false;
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

	/* ---------- 2) 프로모션, 3) 상품 상세 ---------- */
	function guardPages() {
		if (document.getElementById('family_wrap')) return; /* 입장 화면은 검사하지 않는다 */
		if (hasCode()) return;

		var guarded = isSaleCategory() || !!document.querySelector('.family_guard');
		if (!guarded && isDetailPage() && SET.productNameKeyword) {
			guarded = productName().indexOf(SET.productNameKeyword) !== -1;
		}
		if (guarded) goIntro();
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

	/* 봉투 모션: 끝나거나 화면을 누르면 go()를 한 번만 부른다 */
	function playMotion(wrap, go) {
		var env = wrap.querySelector('.fg_env');
		var done = false;
		function finish() {
			if (done) return;
			done = true;
			document.removeEventListener('pointerdown', finish, true);
			go();
		}
		if (!env || reducedMotion()) return finish();

		/* 프로모션 페이지를 미리 불러 둔다 */
		var link = document.createElement('link');
		link.rel = 'prefetch';
		link.href = SET.saleUrl;
		document.head.appendChild(link);

		if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
		window.scrollTo(0, 0);

		var parts = wrap.querySelectorAll('.fg_m');
		for (var i = 0; i < parts.length; i++) parts[i].style.animationDuration = SET.motionMs + 'ms';
		wrap.classList.add('is_motion');

		setTimeout(finish, SET.motionMs);
		setTimeout(function () {
			document.addEventListener('pointerdown', finish, true);
		}, 0);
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

		/* 이미 입장한 사람은 바로 프로모션으로 */
		if (hasCode()) {
			location.replace(SET.saleUrl);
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
					playMotion(wrap, function () {
						location.href = SET.saleUrl;
					});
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
			if (!e.target || !e.target.closest) return;

			/* [X]: 닫기만 */
			if (e.target.closest('.fg_modal_close')) {
				e.preventDefault();
				closeModal();
				return;
			}

			var btn = e.target.closest('.fg_modal_btn');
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

		/* 뒤로가기로 돌아오면 봉투를 닫힌 처음 상태로, 잠금을 풀고 다시 입력할 수 있게 */
		window.addEventListener('pageshow', function (e) {
			if (!e.persisted) return;
			locked = false;
			wrap.classList.remove('is_lock', 'is_motion');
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
	});
})();
