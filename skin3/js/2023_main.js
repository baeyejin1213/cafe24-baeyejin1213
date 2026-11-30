jQuery(document).ready(function() {	


    
    var hashPrd = $(".mainProduct");
    var findLineBn = $(".lineBnWrap");
    var hashLength = hashPrd.length;
    hashPrd.each(function(idx){
        var _thisEach = $(this);

        console.log(idx);
        console.log(hashLength);
        if(idx == "2"){
            var $tr = $(this); // 클릭한 버튼이 속한 tr 요소
            $tr.before(findLineBn);
        }
    });

    if (hashLength > 4) {
        var mainProducts = $('.mainProduct');
        var excessCount = mainProducts.length - 4;

        if (excessCount > 0) {
            mainProducts.slice(-excessCount - 1, -1).remove();
        }
    }

    
    var main_popup_cookie = getCookiefss("mainPop");
    var main_popup_chk = $(".main_pop").find(".swiper-slide").length;
    jQuery(".main_popup .bClose").bind("click", function() {
        if(jQuery(this).parent().find("#main_popup_close_check").is(":checked") == true){
            setCookieCpa(main_popup_cookie,"Y",1);
        }
    });
    setTimeout(function(){
        if ((!getCookiefss(main_popup_cookie)) && main_popup_chk > 0) { 
            var main_pop = new Swiper(".main_pop", {
                spaceBetween:0,
                observer: true,
                observeParents: true,
                watchOverflow: 'true',
                speed:700,
                slidesPerView: 1,
                pagination: {
                    el: '.swiper-pagination_main_pop',
                    type: 'fraction',
                },
                autoplay: {
                    delay: 9000,
                    disableOnInteraction: false,
                },
                on: {
                    init: function () {
                        jQuery(".mainPopWrap").bPopup({
                            follow: [true, true],
                            position: ['auto', 'auto'],
                            modalClose: true,
                            opacity: 0.5,
                            positionStyle: 'fixed'
                        });
                    },
                },
            });
        }
    }, 1000);


    //커스텀배너 변경 영역
    $("#wrap").css("opacity","1");

    var swiper_main = new Swiper('.swiper-main-img', {
        slidesPerView: 1,
        slidesPerGroup: 1,
        centeredSlides: false,
        loop: true,
        slideToClickedSlide: true,
        spaceBetween: 0,
        pagination: {
            el: '.main_section01 .swiper-scrollbar',
            type: 'custom',
            renderCustom: function (swiper, current, total) {
                var pct = (current)/(total)*100 + '%';
                $('.main_section01 .swiper-scrollbar .progress').width(pct);
            }
        },
        // Navigation arrows
        navigation: {
            nextEl: ".main_section01 .swiper-button-next",
            prevEl: ".main_section01 .swiper-button-prev"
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
                    $('.main_section01 .swiper-fraction-total').text("0"+totalSlides);
                }else{
                    $('.main_section01 .swiper-fraction-total').text(totalSlides);
                }

            },
            slideChange: function() {
                var currentSlide = this.realIndex + 1;
                if(Number(currentSlide) < 10){
                    $('.main_section01 .swiper-fraction-current').text("0"+currentSlide);
                }else{
                    $('.main_section01 .swiper-fraction-current').text(currentSlide);
                }

            },

        }

    });

    var swiper_main = new Swiper('.whatsHotSwiper', {
        slidesPerView: 4,
        slidesPerGroup: 1,
        centeredSlides: false,
        loop: true,
        slideToClickedSlide: true,
        spaceBetween: 10,
        pagination: {
            el: '.main_section02 .swiper-scrollbar',
            type: 'custom',
            renderCustom: function (swiper, current, total) {
                var pct = (current)/(total)*100 + '%';
                $('.main_section02 .swiper-scrollbar .progress').width(pct);
            }
        },
        // Navigation arrows
        navigation: {
            nextEl: ".main_section02 .swiper-button-next",
            prevEl: ".main_section02 .swiper-button-prev"
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },

    });


    $.ajax({
        type : "GET", 
        url : "/board/event/list.html?board_no=12&category_no=1",
        dataType : "text",
        context: this, 
        success : function(Parse_data){
            var ajaxSummary = $(Parse_data).find('.xans-board-listpackage-8');

            if(ajaxSummary.length > 0){
                var ajaxEvent = ajaxSummary.find('.xans-board-list-8 li:nth-child(-n+3)');
                $(".mainEventCont").append(ajaxEvent);
                /*
                $(".mainEventCont li.xans-record-").each(function(){
                    var eventDate = $(this).find('.info a span').text();
                    var eventDateSplit01 =  eventDate.split('/');
                    var eventDateSplit02 =  eventDate.split('/');
                    if(eventDate.indexOf("/") != "-1"){
                        $(this).find(".info span").append("<div class='eventDate01'>"+eventDateSplit01[0] +"</div>");
                        $(this).find(".info span").append("<div class='eventDate02'>"+eventDateSplit01[1] +"</div>");
                    }else{
                        $(this).find(".info span").append("<div class='eventDate01'>"+eventDateSplit01[0] +"</div>");
                    }

                });
                */
            }


        }
    });

    var swiper_main = new Swiper('.swiper-brand', {
        slidesPerView: "auto",
        slidesPerGroup: 1,
        centeredSlides: true,
        loop: true,
        slideToClickedSlide: true,
        spaceBetween: 10,
        pagination: {
            el: '.main_section06 .swiper-scrollbar',
            type: 'custom',
            renderCustom: function (swiper, current, total) {
                var pct = (current)/(total)*100 + '%';
                $('.main_section06 .swiper-scrollbar .progress').width(pct);
            }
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
                    $('.main_section06 .swiper-fraction-total').text("0"+totalSlides);
                }else{
                    $('.main_section06 .swiper-fraction-total').text(totalSlides);
                }

            },
            slideChange: function() {
                var currentSlide = this.realIndex + 1;

                if(Number(currentSlide) < 10){
                    $('.main_section06 .swiper-fraction-current').text("0"+currentSlide);
                }else{
                    $('.main_section06 .swiper-fraction-current').text(currentSlide);
                }

            },

        }

    });
    

    
    var ytSwiperLength = jQuery('.swiper-yt .swiper-slide').length;
    console.log(ytSwiperLength);
    if (ytSwiperLength < 2){
        jQuery('.main_section07 .swiper-button-prev').remove();
        jQuery('.main_section07 .swiper-button-next').remove();
        jQuery('.main_section07 .util').remove();

    }



});

// 2. This code loads the IFrame Player API code asynchronously.
var tag = document.createElement('script');

tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function onYouTubeIframeAPIReady() {
    // Check all slides and initialize video players
    var swiper = document.getElementById('video-swiper');
    var slides = swiper.getElementsByClassName('swiper-slide')

    var players = [];

    for (var i=0; i < slides.length; i++) {
        var element = slides[i].getElementsByClassName('yt-player')[0];
        var id = element.getAttribute('data-id');

        var player = new YT.Player(element, {
            height: '315',
            width: '560',
            videoId: id,
            playerVars: {
                autoplay: false,
                color: '#7fbc03',
                modestbranding: true,
                rel: 0
            },
            events: {
                'onStateChange': onPlayerStateChange //플레이어 상태 변화시 이벤트실행
            }
            // events: {
            //   'onReady': onPlayerReady,
            //   'onStateChange': onPlayerStateChange
            // }
        });
        players.push(player);
    }

    var swiperYt = new Swiper('.swiper-yt', {

        slidesPerView: "1",
        slidesPerGroup: 1,
        centeredSlides: true,

    
        slideToClickedSlide: true,
        spaceBetween: 0,
        navigation: {
            nextEl: ".main_section07 .swiper-button-next",
            prevEl: ".main_section07 .swiper-button-prev"
        },
        pagination: {
            el: '.main_section07 .swiper-scrollbar',
            type: 'custom',
            renderCustom: function (swiper, current, total) {
                var pct = (current)/(total)*100 + '%';
                $('.main_section07 .swiper-scrollbar .progress').width(pct);
            }
        },

        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },


    });
    
     swiperYt.on('slideChange', function () {
        // 현재 활성 슬라이드의 인덱스 가져오기
        var activeIndex = swiperYt.activeIndex;

        // 클래스를 추가할 대상 컨테이너 선택 및 클래스 추가
        var targetContainer = document.querySelector('.main_section07');
        
        // 기존 클래스 제거
         targetContainer.classList.remove('fstSlide');
        targetContainer.classList.remove('etcSlide');
        
        // 활성 슬라이드 인덱스에 따라 클래스 추가
        if (activeIndex === 0) {
            targetContainer.classList.add('fstSlide');
        } else if (activeIndex === 1) {
            targetContainer.classList.add('etcSlide');
        } else if (activeIndex === 2) {
            targetContainer.classList.add('etcSlide');
        }
        // 원하는 만큼 인덱스에 따른 클래스 추가를 반복할 수 있습니다.
    });

    function onPlayerStateChange(event) {
        if (event.data === YT.PlayerState.PLAYING) {
            swiperYt.autoplay.stop();
        } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
            swiperYt.autoplay.start();
        }
    }
    var totalSlides = swiperYt.slides.length;
    console.log("총 슬라이드 개수:", totalSlides);
    if(Number(totalSlides) < 10){
        $('.main_section07 .swiper-fraction-current').text("01");
        $('.main_section07 .swiper-fraction-total').text("0"+totalSlides);
    }else{
        $('.main_section07 .swiper-fraction-current').text("01");
        $('.main_section07 .swiper-fraction-total').text(totalSlides);
    }
    swiperYt.on('slideChange', function() {
        var currentSlide = this.realIndex + 1;

        if(Number(currentSlide) < 10){
            $('.main_section07 .swiper-fraction-current').text("0"+currentSlide);
        }else{
            $('.main_section07 .swiper-fraction-current').text(currentSlide);
        }
        players[swiperYt.previousIndex].pauseVideo();
    });
}


function setCookieCpa(cookie_name, cookie_value, expire_date) {
    var today = new Date();
    var expire = new Date();
    expire.setTime(today.getTime() + 3600000 * 24 * expire_date);
    cookies = cookie_name + '=' + cookie_value + '; path=/;';
    if (expire_date != 0) cookies += 'expires=' + expire.toGMTString();
    document.cookie = cookies;
}


function getCookiefss(name) {
    lims = document.cookie;
    var index = lims.indexOf(name + "=");
    if (index == -1) {
        return null;
    }
    index = lims.indexOf("=", index) + 1; // first character
    var endstr = lims.indexOf(';', index);
    if (endstr == -1) {
        endstr = lims.length; // last character
    }
    return unescape(lims.substring(index, endstr));
}