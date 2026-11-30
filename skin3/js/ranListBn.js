$(document).ready(function(){
    var ranBnLinkList = ['31','739','697','622','565','540','525','479','448','508','521','607','588','547','577','567','556','561','581','555','760','761','791'];
    /* var blLiskList = ['43','753','744','729','724','720','690','649','610','611','605','613','586','579','574','552','559','538','505']; */
    
    var blLiskList = ['24','43','753','744','729','724','720','690','649','610','611','605','613','586','579','574','552','559','538','505','592','745','723','719','712','710','664','659','625','612','606','793','1116'];
    
    var sUrl = location.search;;
    var aUrl = sUrl.split('=');
	var nHref = window.location.pathname;
    var nHrefNum = nHref.split('/');
  	
    /*
    if(ranBnLinkList.indexOf(aUrl[1]) != "-1" || ranBnLinkList.indexOf(nHrefNum[3]) != "-1"){
        $(".title-image .banner.origin").remove();
        $(".main_ran_line_banner").show();

        var mainLineRandom = Math.floor(Math.random() * $('.main_ran_line_banner li').length);
        $('.main_ran_line_banner li').hide().eq(mainLineRandom).show();

        console.log('위너');
        //$(".title-image .banner.origin").css('opacity', '1');
    }else if(blLiskList.indexOf(aUrl[1]) != "-1" || blLiskList.indexOf(nHrefNum[3]) != "-1"){
		$(".title-image .banner.origin").remove();
        $(".main_bl_line_banner").show();
        console.log('블핑');

    }else{
        $(".title-image .banner.origin").css('opacity', '1');
    }
    */

});


$(document).ajaxComplete(function(){
    var _thisCate = $(".menuCategory > li.selected > a").text();
	var _cateChk = $("#productClass .brandLeft ul.menuCategory li.first a.ygcategory").text();
    console.log(_thisCate);
    console.log(_cateChk);
    
    
    if(_thisCate.indexOf('BIGBANG') != "-1" ){
        console.log('BIGBANG');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.BIGBANG").show();
    }else if(_thisCate.indexOf('SECHSKIES') != "-1" ){
        console.log('SECHSKIES');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.SECHSKIES").show();
    }else if(_thisCate.indexOf('WINNER') != "-1" ){
        console.log('WINNER');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.WINNER").show();
        /*랜덤 노출*/
        $(".main_line_banner.WINNER .main_ran_line_banner").show();
        var mainLineRandom = Math.floor(Math.random() * $('.main_line_banner.WINNER .main_ran_line_banner li').length);
        $('.main_line_banner.WINNER .main_ran_line_banner li').hide().eq(mainLineRandom).show();
        
    }else if(_thisCate.indexOf('iKON') != "-1" ){
        console.log('iKON');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.iKON").show();
    }else if(_thisCate.indexOf('BLACKPINK') != "-1" ){
        console.log('BLACKPINK');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.BLACKPINK").show();
    }else if(_thisCate.indexOf('AKMU') != "-1" ){
        console.log('AKMU');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.AKMU").show();
    }else if(_thisCate.indexOf('TREASURE') != "-1" ){
        console.log('TREASURE');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.TREASURE").show();
    }else if(_thisCate.indexOf('SOMI') != "-1" ){
        console.log('SOMI');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.SOMI").show();
    }else if(_thisCate.indexOf('VIINI') != "-1" ){
        console.log('VIINI');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.VIINI").show();
    }else if(_thisCate.indexOf('JANG') != "-1" ){
        console.log('JANG KI YONG');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.JANG").show();
    }else if(_thisCate.indexOf('KRUNK') != "-1" ){
        console.log('KRUNK');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.KRUNK").show();
    }else if(_thisCate.indexOf('OTHER') != "-1" ){
        console.log('OTHER');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.OTHER").show();
    }else if(_thisCate.indexOf('BABYMONSTER') != "-1" ){
        console.log('BABYMONSTER');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.BABYMONSTER").show();
    }else if(_cateChk != "CATEGORY"){
        console.log('ARTIST');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.ARTIST").show();
    }else if(_cateChk != "MUSIC"){
        console.log('MUSIC');
        $(".title-image .banner.origin").remove();
        $(".main_line_banner.MUSIC").show();
    }
});



    // JavaScript를 사용하여 rel 속성 값이 "flag"인 li 요소를 숨깁니다. 공간 뜨는 거 없애기
    document.addEventListener('DOMContentLoaded', function() {
      var FlagElements = document.querySelectorAll('li[rel=" Flag"]');
      
      FlagElements.forEach(function(element) {
        element.style.display = 'none';
      });
    });
