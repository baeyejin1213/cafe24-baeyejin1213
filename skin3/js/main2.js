$(document).ready(function(){
	/* 우측 퀵 */
    $('#quick:visible').floatBanner();
});	

/* 아티스트 설정 : 비로그인 s */
$(document).ready(function(){
	
	var myArtist = Cookies.get('aId');
	var recmdArtistId = Cookies.get('recmdId'); // 랜덤 배너 선택
	console.log(myArtist);

	// 아이프레임 자동 높이 조절
	window.addEventListener('message', function(e) {
		var height = e.data.childData;
		$("#myiframe").css({ height: height, 'min-height': height });
		$("html, body").scrollTop(0);
	});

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

	$(".state_logoff").each(function(){

		if ( jQuery.type(recmdArtistId) != 'undefined' ) { // 랜덤 배너
			$(this).find("#myiframe").attr("src","/yg_artist/" + recmdArtistId + ".html" );	
			$.cookie('recmdId', null);
		} else {
			if ( jQuery.type(myArtist) != 'undefined' ) { // 아티스트 쿠키
				$(this).find("#myiframe").attr("src","/yg_artist/" + myArtist + ".html" );	
			} else {
				$(this).find("#myiframe").attr("src","/yg_artist/NEW.html" );
			}
		}
		$(".loader").remove();

	});

});

//setting 화면 버튼 활성
function artistSelect() {
	var myArtist = Cookies.get('aId'); //쿠키로 받기
	$(".artistList .state_logoff ul li dt > a").each(function(){
		
		if ( $(this).attr("data-artistid") == myArtist ) {
			$(this).addClass("on");
		}
	});
}
/* 아티스트 설정 : 비로그인 e */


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

// 개발서버에서 호출되는 스크립트
function mainArtistSelect(artistId) {
	//해당 아티스트 상품 호출 스크립트
	artistSet(artistId);
}

// 해당 아티스트 상품 호출 스크립트
function artistSet(artistId) {
	var $designId = artistId;
	var tempCookie = Cookies.get('recmdId'); 

	//setting 화면 버튼 활성
	$(".artistList .state_logon ul li dt > a").each(function(){
		if ( $(this).attr("data-artistid") == $designId ) {
			$(this).addClass("on");
		}
	});	
	$(".state_logon").each(function(){
		if(typeof tempCookie != 'undefined') {
			if ( $(this).attr("data-artistid") == tempCookie ) {
				$(this).addClass("active").siblings("div").removeClass("active").remove();
			}
			$.cookie('recmdId', null);
		}else {
			if ( $(this).attr("data-artistid") == $designId ) {
				$(this).addClass("active").siblings("div").removeClass("active").remove();
			}
		}
		$(".loader").remove();
		
	});
}
/* 아티스트 설정 : 로그인시 회원정보 연동 e */