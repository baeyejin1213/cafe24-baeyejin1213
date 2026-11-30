$(function(){

    //마우스 우클릭을 했을때 브라우저 기본 이벤트 제어 (우클릭 방지)
    if (window.addEventListener) {
        window.addEventListener('contextmenu', function(e) { try { if (typeof e != 'undefined') { e.preventDefault(); return false; } else { return false; }} catch(e) {} } , false);
    } else {
        window.attachEvent('oncontextmenu', function(e) { try { if (typeof e != 'undefined') { e.preventDefault(); return false; } else { return false; }} catch(e) {} } );
    }

    //클릭 이벤트핸들러
    var handlemouseEvent = function(e) {

        try {

            if (typeof e == 'undefined') {
                if (window.event.button && window.event.button == "2") {

                    return false;
                }
            } else if ((e.which && e.which == 3) || (e.button && e.button == 2)) {

                e.preventDefault();
                return false;
            } else if (e.keyCode == 123) { //F12

                e.preventDefault();
                return false;
            }else if(e.keyCode == 73){ // ctrl+shift+i

                e.preventDefault();
                return false;
            }

        } catch (e) {

        }
    };
    window.onkeydown = handlemouseEvent;
    window.onkeyup = handlemouseEvent; 
});

$(document).ready(function(){

    var loginChk = $(".xans-layout-statelogoff").length;
    console.log(loginChk);
    if (loginChk > 0){
        alert("이벤트 참여자만 시청이 가능한 영상입니다.");
        window.location.href="/index.html", '_blank';
    }

});
myVideoChk();    
function myVideoChk() {    
    $.ajax({
        type : "GET", 
        url : "/myshop/order/my_order_check.html?order_status=all&history_start_date=2023-07-24&history_end_date=2023-08-24&x=28&y=12&mode=&term=",
        dataType : "text",
        context: this, 
        success : function(Parse_data){
            var ajaxOrderList = $(Parse_data).find('tr.xans-record-');
            var orderTrueChk = false;
            ajaxOrderList.each(function(index){
                var _thisAjaxPrdName = $(this).find('strong.name').text();

                if(_thisAjaxPrdName.indexOf("Video Gift] TREASURE 2ND FULL ALBUM") != "-1" && !orderTrueChk){
                    var _thisOpt = $(this).find('p.option').text();    
                    var _thisState = $(this).find('p.state').text();	
                    var _thisBoardTitle = $(".optChk").text();
                    console.log(_thisOpt);
                    console.log(_thisBoardTitle);
                    if(_thisState == "배송준비중" || _thisState == "배송중" || _thisState == "배송완료"){
                        if(_thisOpt.indexOf(_thisBoardTitle) != "-1"){
                            orderTrueChk = true
                        }
                    }



                }
                if (index === ajaxOrderList.length - 1) {
                    console.log(orderTrueChk);
                    if(orderTrueChk){
                        $("body").css("opacity","1");
                    }else{
                        alert("이벤트 참여자만 시청이 가능한 영상입니다.");
                        window.location.href="/index.html", '_blank';
                    }
                }

            });

        }
    });
}    


