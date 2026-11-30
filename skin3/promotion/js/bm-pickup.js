/* ════════════════════════════════════════════
   BM PICKUP — bm-pickup.js
   · Sticky tab (sentinel 방식)
   · Tab active: 해당 섹션 top이 탭 하단에 닿는 순간 활성화
   · Swiper 초기화 (CDN 필요)
════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── DOM 준비 대기 ── */
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    initStickyTab();
    initTabActive();
    initSwiper();
  });

  /* ════════════════════════════════════════════
     STICKY TAB
     sentinel가 viewport 상단을 지나는 순간 fixed
  ════════════════════════════════════════════ */
  function initStickyTab() {
    var sentinel = document.getElementById('bmTabSentinel');
    var tabOuter = document.getElementById('bmTabOuter');
    var placeholder = document.getElementById('bmTabPlaceholder');
    if (!sentinel || !tabOuter) return;

    var tabH = tabOuter.offsetHeight;

    function update() {
      var rect = sentinel.getBoundingClientRect();
      if (rect.top <= 0) {
        tabOuter.classList.add('is-sticky');
        if (placeholder) {
          placeholder.style.height = tabH + 'px';
          placeholder.classList.add('is-active');
        }
      } else {
        tabOuter.classList.remove('is-sticky');
        if (placeholder) {
          placeholder.classList.remove('is-active');
          placeholder.style.height = '0px';
        }
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', function () {
      tabH = tabOuter.offsetHeight;
      update();
    });
    update();
  }

  /* ════════════════════════════════════════════
     TAB ACTIVE
     각 섹션의 top이 탭 하단(= tabHeight)에 걸치는 순간 해당 탭 활성화.
     섹션을 완전히 지나가면 비활성.
  ════════════════════════════════════════════ */
  function initTabActive() {
    var tabs = document.querySelectorAll('.bm-pickup-tab-btn');
    if (!tabs.length) return;

    /* data-target 속성으로 섹션 id 매핑 */
    var sectionIds = Array.prototype.map.call(tabs, function (btn) {
      return btn.getAttribute('data-target');
    });

    function getTabH() {
      var el = document.getElementById('bmTabOuter');
      return el ? el.offsetHeight : 48;
    }

    /* 클릭 중 스크롤 판정 억제 플래그 */
    var isClickScrolling = false;
    var clickScrollTimer = null;

    /* 탭 클릭 → 즉시 active 지정 + 해당 섹션으로 스크롤 */
    tabs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-target');
        var sec = document.getElementById(id);
        if (!sec) return;

        /* 클릭한 탭 즉시 active */
        tabs.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');

        /* smooth 스크롤 중 scroll 이벤트가 active를 덮어쓰지 않도록 억제 */
        isClickScrolling = true;
        clearTimeout(clickScrollTimer);
        clickScrollTimer = setTimeout(function () {
          isClickScrolling = false;
        }, 800); /* smooth scroll 최대 소요 시간 */

        var offset = getTabH() + 1;
        var y = sec.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      });
    });

    /* 스크롤마다 active 판정
       기준: 섹션 top이 탭 하단 이상 ~ 다음 섹션 top 미만이면 해당 탭 active */
    function updateActive() {
      /* 탭 클릭으로 스크롤 중일 땐 판정 건너뜀 */
      if (isClickScrolling) return;

      var tabH = getTabH();
      var scrollY = window.pageYOffset;
      var threshold = scrollY + tabH; /* 탭 바로 아래 기준선 */

      var activeIdx = -1;

      sectionIds.forEach(function (id, i) {
        var sec = document.getElementById(id);
        if (!sec) return;
        var secTop = sec.getBoundingClientRect().top + scrollY;
        var secBot = secTop + sec.offsetHeight;

        /* threshold가 섹션 내부에 있으면 active */
        if (threshold >= secTop && threshold < secBot) {
          activeIdx = i;
        }
      });

      tabs.forEach(function (btn, i) {
        btn.classList.toggle('is-active', i === activeIdx);
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* ════════════════════════════════════════════
     SWIPER 초기화
  ════════════════════════════════════════════ */
  function initSwiper() {
    if (typeof Swiper === 'undefined') {
      console.warn('[BM Pickup] Swiper not loaded.');
      return;
    }

    new Swiper('#bmMdSwiper', {
      slidesPerView: 1,
      spaceBetween: 0,
      grabCursor: true,
	   allowTouchMove: true,
      touchRatio: 1,
      simulateTouch: true,
      pagination: {
        el: '#bmMdPagination',
        clickable: true,
        bulletClass: 'swiper-pagination-bullet',
        bulletActiveClass: 'swiper-pagination-bullet-active',
      },
    });
  }

})();
