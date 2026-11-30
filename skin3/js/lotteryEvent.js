$(document).ready(function(){
	
	function formatDate(date) {			
        var m = date.getMonth()+1;		
        var d = date.getDate();		
        var h = date.getHours();		
        var i = date.getMinutes();		
        var s = date.getSeconds();		
        return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
    }	
    var getDate = formatDate(new Date());
    
    var startdateFst = "20211011235959"; // 시작예약시간			
    var enddateFst = "20211012235959"; // 첫번째 종료 + 두번째 시작 시간

    var startdateScd = "20211012235959"; // 시작예약시간			
    var enddateScd = "20211013235959"; // 두번째 종료 + 세번째 시작 시간

    var startdateThd = "20211013235959"; // 시작예약시간			
    var enddateThd = "20211014235959"; // 세번째 종료 +네세번째 시작 시간

    var enddateLast = "20211015235959";
	var loginChk = $(".loginChk div").text();
    var loginChkTrim = loginChk.trim();
    
    console.log(loginChkTrim);
    if (loginChkTrim == "로그인" && (getDate >= startdateFst)  &&  (getDate < enddateFst) ) {	
        var text = $('.couponSkinArea').text();
        var eventCount = 0;
        var searchChar = '10/12'; // 찾으려는 문자
        var pos = text.indexOf(searchChar); //pos는 0의 값을 가집니다.

        while (pos !== -1) {
            eventCount++;
            pos = text.indexOf(searchChar, pos + 1); 
        }
        console.log(eventCount);
        if(eventCount < 2){
            alert('이미 이벤트를 참여하셨습니다.');
        }

    } else if (loginChkTrim == "로그인" && (getDate >= enddateFst)  &&  (getDate < enddateScd) ) {	
        var text = $('.couponSkinArea').text();
        var eventCount = 0;
        var searchChar = '10/13'; // 찾으려는 문자
        var pos = text.indexOf(searchChar); //pos는 0의 값을 가집니다.

        while (pos !== -1) {
            eventCount++;
            pos = text.indexOf(searchChar, pos + 1); 
        }
        console.log(eventCount);
        if(eventCount < 2){
            alert('이미 이벤트를 참여하셨습니다.');
        }
  
    }else if (loginChkTrim == "로그인" && (getDate >= enddateScd)  &&  (getDate < enddateLast) ) {		
        var text = $('.couponSkinArea').text();
        var eventCount = 0;
        var searchChar = '10/14'; // 찾으려는 문자
        var pos = text.indexOf(searchChar); //pos는 0의 값을 가집니다.

        while (pos !== -1) {
            eventCount++;
            pos = text.indexOf(searchChar, pos + 1); 
        }
        console.log(eventCount);
        if(eventCount < 2){
            alert('이미 이벤트를 참여하셨습니다.');
        }
 
    }
 
    var nameArr = ["50%", "40%", "30%", "20%", "10%"];
    var nameArrLength = nameArr.length;
    var $start = $('.g-btn-start');
    var $randomName = $('.g-name');

    var timeout;

    $('.g-btn-start').click(function(){
        if($start.text() != '참여하기') {
            // $start.text('Start').removeClass('s-move');
            randomNameHide();
        } else if($start.text() != '멈추기') {
            randomNameShow();
            // $start.text('Stop').addClass('s-move');
        }
    });

    function randomNameShow() {
        $start.text('멈추기').addClass('s-move');

        $randomName.show();
		 
        timeout = setInterval(function() {
            var random = parseInt(Math.random() * nameArrLength);
            var randomName = nameArr[random];
            $randomName.text(randomName);
        }, 10);
      
    }

    function randomNameHide() {
        $start.text('참여완료');
      
        $('.g-btn-start').addClass('endEvent');
		$('.g-btn-start').unbind('click');
        
        
        // $randomName.hide();

        clearInterval(timeout);

        for(var i=1; i<=19; i++) {
            (function(j) {
               setTimeout(function() {
                    if (Math.random() > 0.6){
                        var random = '4'
                    } else if(Math.random() > 0.2){
                        var random ='3'
                    }else if(Math.random() > 0.1){
                       var random = '2'
                    } else if(Math.random() > 0.08){
                       var random = '1'
                    } else{
                        var random ='0'
                    }

                    var randomName = nameArr[random];
                    $randomName.text(randomName);
                   if(j == '19'){
                       setTimeout(function() {
 
                           var resultNum = $('.g-name').text();
                           console.log(getDate);
                           if ( (getDate >= startdateFst)  &&  (getDate < enddateFst) ) {	
                               alert('할로윈 기념 이벤트 첫째날 ' + resultNum +'쿠폰에 당첨되셨습니다.');	
                           } else if ( (getDate >= enddateFst)  &&  (getDate < enddateScd) ) {	
                               alert('할로윈 기념 이벤트 둘째날' + resultNum +'쿠폰에 당첨되셨습니다.');		
                           }else if ( (getDate >= enddateScd)  &&  (getDate < enddateLast) ) {		
                               alert('할로윈 기념 이벤트 셋째날' + resultNum +'쿠폰에 당첨되셨습니다.');		
                           }

                           
                           /*
                           if(resultNum == "10%"){
                               location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6070669952700000253");
                           }else if(resultNum == "20%"){
                               location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6070669951100000252");
                           }else if(resultNum == "30%"){
                               location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6070669948400000251");
                           }else if(resultNum == "40%"){
                               location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6070669945500000250");
                           }else if(resultNum == "50%"){
                               location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6070669942000000249");
                           }
                           */
         
                       }, 1000);
                   }
                }, j * j * 15);
               
            })(i);
        }
    
    }

});