/*
function formatDate(date) {			
	var m = date.getMonth()+1;		
	var d = date.getDate();		
	var h = date.getHours();		
	var i = date.getMinutes();		
	var s = date.getSeconds();		
	return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
}	
var getDate = formatDate(new Date());

$('.quizBtnWrap').each(function(){
    var startdate = ""; // 시작예약시간			
    var enddate = "20210401235959"; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

    if ( enddate != "") {
        if ( (getDate <= startdate) || (getDate >= enddate) ) {				
            $('.quizBtnWrap').html('<a class="cbtn quizLayerBtn2" href="#none" style="cursor:default">종료된 이벤트입니다</a>');					
        }
    } 
});	
*/

function evt_logout_chk() {
    alert("로그인 후 이벤트를 참여해주세요.");
    window.location.href="/member/login.html", '_blank';
}
$(document).ajaxComplete(function() {
    var userIdChk = $("#user_id_chk span").text();
    
    function copyToClipboard(val) {
        var t = document.createElement("textarea");
        document.body.appendChild(t);
        t.value = val;
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
    }
    $('.idCopyBtn').unbind('click').bind('click', function(e) {
        copyToClipboard(userIdChk);
       
        setTimeout(function() {
         alert('아이디가 복사되었습니다.');
        }, 300);
        e.preventDefault;
       
    });     

});
$(document).ready(function() {
    var $layer = $('#car'),
        $close = $layer.find('.close'),
        dimLayer = $('.dimAct');

    $('.quizLayerBtn').click(function() {
        if($layer.css("opacity") === "0"){  
            $('html, body').addClass('hidden2');
            $(".layer-popup").fadeIn("fast", function() {
                $(this).addClass('show');
            });
        }  
    });

    $close.bind('click',function(){  
        if($layer.css("opacity") === "1"){  
            $('html, body').removeClass('hidden2');
            $(".layer-popup").fadeOut("fast", function() {
                $(this).removeClass('show');
            });
        }  
        return false;    
    });  
});

