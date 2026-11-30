$(document).ready(function(){
    
    $(".quizWrap").append("<div class='eventPreventBlock'><div class='event-prevent-icon-wrap'><div class='event-prevent-icon'><i class='far fa-grin-hearts'></i></div><span>종료된 이벤트입니다.</span></div></div>");
    
    var loginChk = $(".loginChk div").text();
    var loginChkTrim = loginChk.trim();
    if (loginChkTrim == "로그인") {	
        var text = $('.couponSkinChk').text();
        var eventCount = 0;
        var searchChar = '11.30'; // 바꿔되는 문자(오늘 날짜)
        var pos = text.indexOf(searchChar); 

        while (pos !== -1) {
            eventCount++;
            pos = text.indexOf(searchChar, pos + 1); 
        }
        console.log(eventCount);
        if(eventCount == 0){
            // 텍스트 박스 readonly 처리
            $("#quizQusetion").attr("readonly",true);
            // disabled 처리
            $("#quizQusetion").attr("disabled",true);
            if($('.eventPreventBlock').length == 0){
                
            }
        }
        
        $.ajax({
            type : "GET", 
            url : "/myshop/coupon/coupon.html",
            dataType : "text",
            context: this, 
            success : function(Parse_data){
                var ajaxSummary = $(Parse_data).find('#frmCouponlist .ec-base-table tr.xans-record-');
                ajaxSummary.each(function(){ 
                    var _this = $(this).find('strong').text();
                    console.log(_this);
                    if(_this.indexOf(searchChar) != "-1"){
                        $("#quizQusetion").attr("readonly",true);
                        // disabled 처리
                        $("#quizQusetion").attr("disabled",true);
                        if($('.eventPreventBlock').length == 0){
                            $(".quizWrap").append("<div class='eventPreventBlock'><div class='event-prevent-icon-wrap'><div class='event-prevent-icon'><i class='far fa-grin-hearts'></i></div><span>다음 이벤트에 참여해 주세요!</span></div></div>");  
                        }
                    }

                });

            }
        });

    } 

});

/*

function evt_logout_chk() {
    alert("로그인 후 이벤트를 참여해주세요.");
    window.location.href="/member/login.html", '_blank';
}

function printName()  {
    const quizInputText = document.getElementById('quizQusetion').value;
    if( quizInputText == ""){
        alert("정답을 입력해주세요.");
    }else if(quizInputText == "타임딜" || quizInputText == "TIMEDEAL" || quizInputText == "Timedeal" || quizInputText == "timedeal" || quizInputText == "TIME DEAL" || quizInputText == "Time deal" || quizInputText == "time deal"){ // 바꿔되는 문자(쿠폰 시리얼넘버)
        alert("축하합니다!\n정답입니다.");
        location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6071126703200000370"); // 바꿔되는 문자(쿠폰 시리얼넘버)
    }else{
        alert("오답입니다.\n다시 도전해 주세요!");
    }
}

function enterkey() {
    if (window.event.keyCode == 13) {
        const quizInputText = document.getElementById('quizQusetion').value;
        if( quizInputText == ""){
            alert("정답을 입력해주세요.");
        }else if(quizInputText == "타임딜" || quizInputText == "TIMEDEAL" || quizInputText == "Timedeal" || quizInputText == "timedeal" || quizInputText == "TIME DEAL" || quizInputText == "Time deal" || quizInputText == "time deal"){ // 바꿔되는 문자(쿠폰 시리얼넘버)
            alert("축하합니다!\n정답입니다.");
            location.replace("/exec/front/newcoupon/IssueDownload?coupon_no=6071126703200000370"); // 바꿔되는 문자(쿠폰 시리얼넘버)
        }else{
            alert("오답입니다.\n다시 도전해 주세요!");
        }

    }
}
*/
