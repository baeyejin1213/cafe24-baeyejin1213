function formatDate(date) {			
	var m = date.getMonth()+1;		
	var d = date.getDate();		
	var h = date.getHours();		
	var i = date.getMinutes();		
	var s = date.getSeconds();		
	return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
}	
var getDate = formatDate(new Date());
$(".main-slide .cycle-slideshow > div").each(function(){
	var idxClass = $(this).index() + 1;
	$(this).addClass("sde" + idxClass);
});


/* 메인 슬라이드 배너 예약 */
/* NEW */
$(".new .main-slide").each(function(){

	$(this).find(".sde1").each(function(){
		var startdate = "20201008180000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde2").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde3").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기 	

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	

});

/* BLACKPINK */
$(".blackpink .main-slide").each(function(){

	$(this).find(".sde1").each(function(){
		var startdate = "20201008180000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde2").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기
		
		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde3").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기 	

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	

});

/* TREASURE */
$(".treasure .main-slide").each(function(){

	$(this).find(".sde1").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간	: 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde2").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기 	
		
		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde3").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	

});

/* AKMU */
$(".akmu .main-slide").each(function(){

	$(this).find(".sde1").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간	: 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde2").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기 	
		
		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	
	$(this).find(".sde3").each(function(){
		var startdate = "20200914140000"; // 시작예약시간			
		var enddate = ""; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

		if ( enddate != "") {
			if ( (getDate <= startdate) || (getDate >= enddate) ) {				
				$(this).remove();					
			}
		} 
	});	

});