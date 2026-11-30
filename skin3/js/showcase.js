//250117 플레이브 포커스 자바스크립트
document.addEventListener('DOMContentLoaded', function () {
    var swiperContainer = document.querySelector(".plaveSwiper");

    if (swiperContainer) { // 요소가 존재할 때만 실행
        var swiper = new Swiper(".plaveSwiper", {
            speed: 600,
            parallax: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
    } else {
        console.warn("Swiper 요소가 존재하지 않음");
    }
});


  (function(d) {
    var config = {
      kitId: 'elv1cci',
      scriptTimeout: 3000,
      async: true
    },
    h=d.documentElement,t=setTimeout(function(){h.className=h.className.replace(/\bwf-loading\b/g,"")+" wf-inactive";},config.scriptTimeout),tk=d.createElement("script"),f=false,s=d.getElementsByTagName("script")[0],a;h.className+=" wf-loading";tk.src='https://use.typekit.net/'+config.kitId+'.js';tk.async=true;tk.onload=tk.onreadystatechange=function(){a=this.readyState;if(f||a&&a!="complete"&&a!="loaded")return;f=true;clearTimeout(t);try{Typekit.load(config)}catch(e){}};s.parentNode.insertBefore(tk,s)
  })(document);

//241210 트레져 포커스 자바스크립트
  tsParticles.load("particles-section5", {
            fullScreen: { enable: false }, // 특정 섹션만 활성화
            particles: {
                number: {
                    value: 100, // 입자 수
                    density: { enable: true, area: 800 }, // 밀도 영역
                },
                color: { value: "#ffffff" }, // 입자 색상 (금색)
                shape: { type: "circle" }, // 입자 모양
                opacity: {
                    value: 0.5, // 기본 투명도
                    animation: {
                        enable: true, // 애니메이션 활성화
                        speed: 2, // 반짝이는 속도
                        minimumValue: 0.1, // 최소 투명도
                        startValue: "random", // 시작 투명도를 무작위로 설정
                        sync: false, // 입자별로 비동기 애니메이션
                    },
                },
                size: { value: 5, random: true }, // 입자 크기
                move: {
                    enable: false, // 입자 이동 비활성화
                },
            },
            detectRetina: true, // 고해상도 화면 지원
        });


document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.treasure_lastnight .tab');
    const groups = document.querySelectorAll('.image-container .group');
    const activeTabs = 10; // 현재 활성화된 탭의 수

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (index < activeTabs) {
                // 모든 그룹 숨기기
                groups.forEach(group => {
                    group.classList.remove('fade-up');
                    group.classList.add('hidden-t');
                });

                // 클릭한 그룹 활성화
                const activeGroup = document.getElementById(`group-${index + 1}`);
                if (activeGroup) {
                    activeGroup.classList.remove('hidden-t');
                    activeGroup.classList.add('fade-up');
                }

                // 탭 활성화
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            } else {
                alert('조금만 기다려 주세요! 곧 공개됩니다.');
            }
        });
    });
});



document.addEventListener('DOMContentLoaded', function () {
  $('.tresure_lastnight .swiper').each(function (index) {
    const t = $(this);
    const isRTL = t.attr('dir') === 'rtl';

    new Swiper(t[0], {
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
      speed: 5000,
      loop: true,
      loopAdditionalSlides: 1,
      slidesPerView: 5, // 기본값
      spaceBetween: 10,
      direction: 'horizontal', // 모든 슬라이더를 수평으로
      rtl: true, // rtl 슬라이더 설정

      // 반응형 설정
      breakpoints: {
        1024: {
          slidesPerView: 4, // 타블렛
        },
        768: {
          slidesPerView: 3, // 모바일
        },
        480: {
          slidesPerView: 2, // 작은 화면
        },
      },
    });
  });
});



//241101 베몬 정규 포커스 슬라이드 Swiper 설정
var swiper = new Swiper('.event3 .swiper-container', {
    slidesPerView: 2,
    spaceBetween: 44,
    autoplay: {
        delay: 300, // 3초 간격으로 슬라이드 전환
        disableOnInteraction: false, // 사용자 상호작용 후에도 자동 재생 유지
        pauseOnMouseEnter: true // 마우스 올렸을 때 자동 재생 일시 중지
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 4.5,
            spaceBetween: 44,
        },
    },
});