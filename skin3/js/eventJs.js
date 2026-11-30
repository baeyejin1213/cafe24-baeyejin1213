var swiper = new Swiper(".plaveSwiper", {
  spaceBetween: 30,
  effect: "fade",
  autoplay: {
    delay: 1500, // 슬라이드 변경 간격 (밀리초 단위)
    disableOnInteraction: false, // 사용자 상호작용 후에도 자동 재생 유지
  },
  loop: true, // 무한 루프 설정
});