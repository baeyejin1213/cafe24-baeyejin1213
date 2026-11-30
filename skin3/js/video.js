$(document).ready(function(){
    myVideoChk();  



});
function myVideoChk() {    
    $.ajax({
        type : "GET", 
        url : "/myshop/order/my_order_check.html?order_status=all&history_start_date=2023-07-24&history_end_date=2023-08-24&x=28&y=12&mode=&term=",
        dataType : "text",
        context: this, 
        success : function(Parse_data){
            var ajaxOrderList = $(Parse_data).find('tr.xans-record-');
            var loginChk = $(".loginChk div").text();
            var loginChkTrim = loginChk.trim();
            if(ajaxOrderList.length > 0){
                ajaxOrderList.each(function(index){
                    var _thisAjaxPrdName = $(this).find('strong.name').text();
                    console.log(_thisAjaxPrdName);
                    if(_thisAjaxPrdName.indexOf("Video Gift] TREASURE 2ND FULL ALBUM") != "-1"){
                        var _thisOpt = $(this).find('p.option').text();
                        var _thisState = $(this).find('p.state').text();
                        if(_thisState == "배송준비중" || _thisState == "배송중" || _thisState == "배송완료"){
                            console.log(_thisOpt);
                            $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                                var _thisBoardTitle = $(this).find(".info a").text();
                                if(_thisOpt.indexOf(_thisBoardTitle) != "-1"){
                                    $(this).addClass("show");
                                    $(this).find(".badge em").text("MY SELECT+");
                                }
                            });
                        }
                    }
                    if (index === ajaxOrderList.length - 1) {
                        var boardListCnt = 0;
                        $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                            console.log($(this).hasClass("show"));
                            if($(this).hasClass("show") == false){
                                $(this).find("a").attr("href","#none");
                                $(this).addClass("disabled");
                                $(this).find(".badge").remove();
                            }else{
                                boardListCnt++
                            }
                            $(".xans-board-list").css("opacity","1");
                        });


                        function prioritizeSlides() {
                            $('.myvideo').each(function() {
                                var $container = $(this);
                                var $slides = $container.find('.videoList');
                                var $showSlides = $slides.filter('.show');
                                var $otherSlides = $slides.not('.show');

                                $container.find('.videoWrap').empty();
                                $container.find('.videoWrap').append($showSlides).append($otherSlides);
                            });
                        }


                        prioritizeSlides();

                       if (loginChkTrim == "로그인"){
                            $(".disabled a").click(function(){
                                alert("이벤트 참여자만 시청이 가능한 영상입니다.");
                            });
                        }else{
                            $(".disabled a").click(function(){
                                alert("이벤트 참여자만 시청이 가능한 영상입니다.");
                                window.location.href="/member/login.html", '_blank';
                            });
                        }

                    }
                });
            }else{
                var boardListCnt = 0;
                $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(index){
                    if($(this).hasClass("show") == false){
                        $(this).find("a").attr("href","#none");
                        $(this).addClass("disabled");
                        $(this).find(".badge").remove();
                    }else{
                        boardListCnt++
                    }
                    if (index === $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").length - 1) {
                        var boardListCnt = 0;
                        $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                            console.log($(this).hasClass("show"));
                            if($(this).hasClass("show") == false){
                                $(this).find("a").attr("href","#none");
                                $(this).addClass("disabled");
                                $(this).find(".badge").remove();
                            }else{
                                boardListCnt++
                            }
                            $(".xans-board-list").css("opacity","1");
                        });


                        function prioritizeSlides() {
                            $('.myvideo').each(function() {
                                var $container = $(this);
                                var $slides = $container.find('.videoList');
                                var $showSlides = $slides.filter('.show');
                                var $otherSlides = $slides.not('.show');

                                $container.find('.videoWrap').empty();
                                $container.find('.videoWrap').append($showSlides).append($otherSlides);
                            });
                        }


                        prioritizeSlides();


                        if (loginChkTrim == "로그인"){
                            $(".disabled a").click(function(){
                                alert("이벤트 참여자만 시청이 가능한 영상입니다.");
                            });
                        }else{
                            $(".disabled a").click(function(){
                                alert("이벤트 참여자만 시청이 가능한 영상입니다.");
                                window.location.href="/member/login.html", '_blank';
                            });
                        }
                    }
                    $(".xans-board-list").css("opacity","1");
                });

            }
        }
    });
}    

/*

$(document).ready(function(){
    myVideoChk();  



});
function myVideoChk() {    
    $.ajax({
        type : "GET", 
        url : "/myshop/order/my_order_check.html?order_status=all&history_start_date=2023-07-24&history_end_date=2023-08-03&x=28&y=12&mode=&term=",
        dataType : "text",
        context: this, 
        success : function(Parse_data){
            var ajaxOrderList = $(Parse_data).find('tr.xans-record-');
            if(ajaxOrderList.length > 0){
                ajaxOrderList.each(function(index){
                    var _thisAjaxPrdName = $(this).find('strong.name').text();
                    if(_thisAjaxPrdName.indexOf("Video Gift") != "-1"){
                        var _thisOpt = $(this).find('p.option').text();
                        var _thisState = $(this).find('p.state').text();
                        if(_thisState == "배송준비중" || _thisState == "배송중" || _thisState == "배송완료"){
                            console.log(_thisOpt);
                            $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                                var _thisBoardTitle = $(this).find(".info a").text();
                                if(_thisOpt.indexOf(_thisBoardTitle) != "-1"){
                                    $(this).addClass("show");
                                    $(this).find(".badge em").text("구매한 영상");
                                }
                            });
                        }
                    }
                    if (index === ajaxOrderList.length - 1) {
                        var boardListCnt = 0;
                        $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                            console.log($(this).hasClass("show"));
                            if($(this).hasClass("show") == false){
                                $(this).find("a").attr("href","#none");
                                $(this).addClass("disabled");
                                $(this).find(".badge em").text("미구매 영상");
                            }else{
                                boardListCnt++
                            }
                            $(".xans-board-list").css("opacity","1");
                        });


                        function prioritizeSlides() {
                            $('.swiper-container').each(function() {
                                var $container = $(this);
                                var $slides = $container.find('.swiper-slide');
                                var $showSlides = $slides.filter('.show');
                                var $otherSlides = $slides.not('.show');

                                $container.find('.videoWrap').empty();
                                $container.find('.videoWrap').append($showSlides).append($otherSlides);
                            });
                        }


                        prioritizeSlides();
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

                        $(".disabled a").click(function(){
                            alert("상품 구매 후 시청 가능한 영상입니다.");
                        });
                    }
                });
            }else{
                var boardListCnt = 0;
                $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(index){
                    if($(this).hasClass("show") == false){
                        $(this).find("a").attr("href","#none");
                        $(this).addClass("disabled");
                        $(this).find(".badge em").text("미구매 영상");
                    }else{
                        boardListCnt++
                    }
                    if (index === $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").length - 1) {
                        var boardListCnt = 0;
                        $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                            console.log($(this).hasClass("show"));
                            if($(this).hasClass("show") == false){
                                $(this).find("a").attr("href","#none");
                                $(this).addClass("disabled");
                                $(this).find(".badge em").text("미구매 영상");
                            }else{
                                boardListCnt++
                            }
                            $(".xans-board-list").css("opacity","1");
                        });


                        function prioritizeSlides() {
                            $('.swiper-container').each(function() {
                                var $container = $(this);
                                var $slides = $container.find('.swiper-slide');
                                var $showSlides = $slides.filter('.show');
                                var $otherSlides = $slides.not('.show');

                                $container.find('.videoWrap').empty();
                                $container.find('.videoWrap').append($showSlides).append($otherSlides);
                            });
                        }


                        prioritizeSlides();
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

                        $(".disabled a").click(function(){
                            alert("상품 구매 후 시청 가능한 영상입니다.");
                        });
                    }
                    $(".xans-board-list").css("opacity","1");
                });

            }
        }
    });
}    


$(document).ready(function(){
    var loginChk = $(".xans-layout-statelogoff").length;
    if (loginChk > 0){
        $(".xans-board-list").css("opacity","1");
        $(".xans-board-list").append("<div style='font-size: 20px;font-weight: bold;margin: 20px 0;text-align: center;'><div>로그인 후 구매이력 확인 후 영상 시청 가능합니다.</div><a href='/member/login.html' style='border:1px solid #000; padding:10px; font-size:14px; display:inline-block; margin-top:20px;'>구매이력 확인하기</a></div>");
    }else{
        myVideoChk();  
    }
});
function myVideoChk() {    
    $.ajax({
        type : "GET", 
        url : "/myshop/order/my_order_check.html?order_status=all&history_start_date=2023-07-24&history_end_date=2023-08-03&x=28&y=12&mode=&term=",
        dataType : "text",
        context: this, 
        success : function(Parse_data){
            var ajaxOrderList = $(Parse_data).find('tr.xans-record-');
            if(ajaxOrderList.length > 0){
                ajaxOrderList.each(function(index){
                    var _thisAjaxPrdName = $(this).find('strong.name').text();
                    if(_thisAjaxPrdName.indexOf("Video Gift") != "-1"){
                        var _thisOpt = $(this).find('p.option').text();
                        var _thisState = $(this).find('p.state').text();
                        if(_thisState == "배송준비중" || _thisState == "배송중" || _thisState == "배송완료"){
                            console.log(_thisOpt);
                            $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                                var _thisBoardTitle = $(this).find(".info a").text();
                                if(_thisOpt.indexOf(_thisBoardTitle) != "-1"){
                                    $(this).addClass("show");
                                }
                            });
                        }
                    }
                    if (index === ajaxOrderList.length - 1) {
                         var boardListCnt = 0;
                        $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                            console.log($(this).hasClass("show"));
                            if($(this).hasClass("show") == false){
                                $(this).remove();
                            }else{
                                boardListCnt++
                            }
                            $(".xans-board-list").css("opacity","1");
                        });
                        if(boardListCnt == "0"){
                            $(".xans-board-list").css("opacity","1");
                            $(".xans-board-list").append("<div style='font-size: 20px;font-weight: bold;margin: 20px 0;text-align: center;'><div>상품 구매 후 영상 시청 가능합니다.</div><a href='/product/list.html?cate_no=592' style='border:1px solid #000; padding:10px; font-size:14px; display:inline-block; margin-top:20px;'>상품 구매하러 가기</a></div>");
                        }
                    }
                });
            }else{
                var boardListCnt = 0;
                $(".event-board .xans-board-listpackage-8 .xans-board-list-8 li").each(function(){
                    if($(this).hasClass("show") == false){
                        $(this).remove();
                    }else{
                        boardListCnt++
                    }
                    $(".xans-board-list").css("opacity","1");
                });
                if(boardListCnt == "0"){
                    $(".xans-board-list").css("opacity","1");
                    $(".xans-board-list").append("<div style='font-size: 20px;font-weight: bold;margin: 20px 0;text-align: center;'><div>상품 구매 후 영상 시청 가능합니다.</div><a href='/product/list.html?cate_no=592' style='border:1px solid #000; padding:10px; font-size:14px; display:inline-block; margin-top:20px;'>상품 구매하러 가기</a></div>");
                }
            }
        }
    });
}    

*/