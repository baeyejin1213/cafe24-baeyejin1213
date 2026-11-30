$(document).ajaxComplete(function(){
    var attendRefer= document.referrer;
    console.log(attendRefer);
    if(attendRefer.indexOf('newcoupon') != "-1"){
        location.replace("/myshop/coupon/coupon.html");
    }else{
        $('body').css('opacity', '1');
    }
});

$(document).ready(function(){
    
    var random_no = Math.floor(Math.random() * 10) + 1;            
celeb_tab_init( jQuery(".artistTabWrap ul li:nth-child("+random_no+")") );
    
    
    var mainRandomBn = Math.floor(Math.random() * $('.main_ran_banner li').length);
	$('.main_ran_banner li').hide().eq(mainRandomBn).show();
    
	/* 우측 퀵 */
    $('#quick:visible').floatBanner();

	/* 아티스트 설정 : 비로그인 s */
	var myArtist = Cookies.get('aId');
	var recmdArtistId = Cookies.get('recmdId'); // 랜덤 배너 선택
	//console.log(myArtist);

	j1113(document).on("click", "#tempId", function() {
		var artistId = $(this).attr("data-artistid");
		Cookies.set('aId', artistId ,{ expires: 1, path: '/' });
	});

	// 랜덤 배너 선택
	$(".recmdArtist").each(function(){
		$(this).children("div").children("a").click(function(){
			var dataId = $(this).attr("data-artistid");
			Cookies.set('recmdId', dataId ,{ expires: 1, path: '/' });
		});
	});

	$(".artistTabWrap > ul > li").each(function(){
		
		if ( jQuery.type(recmdArtistId) != 'undefined' ) {
            
          
			if ( $(this).attr("data-artistid") == recmdArtistId ) {
                $(this).trigger("click");
				$(this).addClass("active");
			}
			$.cookie('recmdId', null);
		} else {
			if ( $(this).attr("data-artistid") == myArtist ) {
                $(this).trigger("click");
                console.log(myArtist);
				$(this).addClass("active");
			} else {
				if ( !$(this).hasClass("active") ) {
					//$(this).remove();
				}
			}
		}
		$(".loader").remove();

	});
	/* 아티스트 설정 : 비로그인 e */
    
    

});

/* 아티스트 설정 : 로그인시 회원정보 연동 s */
function artistChange(artistId,memId) {
	$.ajax({
		url: "https://zina.kr/Yg/Front/Artist/ArtistSettingMember",
		type: 'POST',
		cache: false,
		data: 'mem_id=' + memId + '&artist_id=' + artistId,
		success: function (result) {
			console.log("rst = " + result);
			if(result == 'suc') {
				location.href="./index.html";
			}else {
				alert("아티스트 선택에 오류가 발생하였습니다.");
				return false;
			}
		},
		error: function (request, status, error) {
			console.log(' Error!'+ error);
		}
	});
}
/* 아티스트 설정 : 로그인시 회원정보 연동 e */


/* 아티스트 설정 : 비로그인 s */
function artistSelect() {
	var myArtist = Cookies.get('aId');
	$(".artistTabWrap > ul > li").each(function(){
		
		if ( $(this).attr("data-artistid") == myArtist ) {
            console.log(myArtist);
			$(this).addClass("on");
		}
	});
}
/* 아티스트 설정 : 비로그인 e */

/* 로그인시 개발서버에서 호출되는 스크립트 */
function mainArtistSelect(artistId) {
	/*해당 아티스트 상품 호출 스크립트*/
	artistSet(artistId);
}
/* 로그인시 개발서버에서 호출되는 스크립트 */

/*해당 아티스트 상품 호출 스크립트*/
function artistSet(artistId) {
	var $designId = artistId;
	var tempCookie = Cookies.get('recmdId'); 
    
 


	$(".artistTabWrap > ul > li").each(function(){
		if ( $(this).attr("data-artistid") == $designId ) {
     
			$(this).addClass("on");
		}
	});	
	$(".artistTabWrap > ul > li").each(function(){
       
		if(typeof tempCookie != 'undefined') {
			if ( $(this).attr("data-artistid") == tempCookie ) {
                console.log(tempCookie);
                $(this).trigger("click");
				$(this).addClass("active");
			}
			$.cookie('recmdId', null);
		}else {
			if ( $(this).attr("data-artistid") == $designId ) {
                 console.log($designId);
                $(this).trigger("click");
				$(this).addClass("active");
			}
		}
		$(".loader").remove();
		
	});
}
/*해당 아티스트 상품 호출 스크립트*/



   

    jQuery(".artistTabWrap ul li").click(function () {
        celeb_tab_init( jQuery(this) );
    })

    function celeb_tab_init( start_li ) {
        jQuery(".artistTabWrap ul li").removeClass("active");
        start_li.addClass("active");
        jQuery(".artistPrdWrap").hide()
        var activeproductTab = start_li.attr("rel");
        jQuery("#" + activeproductTab).fadeIn()
    }