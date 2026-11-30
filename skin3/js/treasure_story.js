$(document).ready(function(){
    var teuSwiperChk = $(".trStoryWrap").length;
    var teuSwiperChk2 = $(".trStoryWrap2").length;
    if(teuSwiperChk > 0){
        var teuSwiper_01 = new Swiper('.teuSwiper01', {                

            slidesPerView: 1,
            lazy: {
                loadPrevNext: true,
            },
            speed: 600,
            preloadImages: false,
            loop: true,
            slidesPerGroup: 1,
            paginationClickable: true,
            spaceBetween: 0,
            autoHeight : true,
            pagination: {
                el: '.teuSwiper01-pagination',
                clickable: true,
            }, 

        });

        var teuSwiper_02 = new Swiper('.teuSwiper02', {                

            slidesPerView: 1,
            lazy: {
                loadPrevNext: true,
            },
            speed: 600,
            preloadImages: false,
            loop: true,
            slidesPerGroup: 1,
            paginationClickable: true,
            spaceBetween: 0,
            autoHeight : true,
            pagination: {
                el: '.teuSwiper02-pagination',
                clickable: true,
            }, 
        });
    }

    if(teuSwiperChk2 > 0){
        console.log("트레저 스토리 슬라이드");
         var tSwiper = new Swiper('.tStorySwiper', {                

            slidesPerView: 1,
            lazy: {
                loadPrevNext: true,
            },
            speed: 600,
            preloadImages: false,
            loop: true,
            slidesPerGroup: 1,
            paginationClickable: true,
            spaceBetween: 70,
            autoHeight : true,
            pagination: {
                el: '.tStorySwiper-pagination',
                clickable: true,
            }, 

        });
    }



});