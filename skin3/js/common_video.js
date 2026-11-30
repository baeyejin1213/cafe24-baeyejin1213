$(document).ready(function(){
    if($(".videoSwipe01 .swiper-slide").length > 4){


        var videoSwipe01 = new Swiper('.videoSwipe01', {
            slidesPerView: 4,
            slidesPerGroup: 1,
            centeredSlides: false,
            loop: true,

            spaceBetween: 20,
            pagination: {
                el: '.video01 .swiper-scrollbar',
                type: 'custom',
                renderCustom: function (swiper, current, total) {
                    var pct = (current)/(total)*100 + '%';
                    $('.video01 .swiper-scrollbar .progress').width(pct);
                }
            },
            // Navigation arrows
            navigation: {
                nextEl: ".video01 .swiper-button-next",
                prevEl: ".video01 .swiper-button-prev"
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            on: {
                init: function() {
                    var totalSlides = this.slides.length - this.loopedSlides*2;
                    console.log();
                    if(Number(totalSlides) < 10){
                        $('.video01 .swiper-fraction-total').text("0"+totalSlides);
                    }else{
                        $('.video01 .swiper-fraction-total').text(totalSlides);
                    }

                },
                slideChange: function() {
                    var currentSlide = this.realIndex + 1;
                    if(Number(currentSlide) < 10){
                        $('.video01 .swiper-fraction-current').text("0"+currentSlide);
                    }else{
                        $('.video01 .swiper-fraction-current').text(currentSlide);
                    }

                },

            }


        });
    }else{
    	$(".video01 .util").remove();
        $(".video01 .arrowWrap").remove();
    }
    

    $(".xans-board-list").css("opacity","1");


});
