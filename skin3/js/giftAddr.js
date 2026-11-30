$(document).ajaxComplete(function(){
    var nowAddrInput = $("#rzipcode1").val();
    var giftPrdChk = $("#order .addrInputWrap .delivery tr:nth-child(1) th .wmOrder").text();
    if(nowAddrInput == "00000" && giftPrdChk != "선물 메시지"){
        $('.payBtnWrap .total').addClass('displaynone');
        if($('.preventPay').length == 0){
            $('.payBtnWrap').append('<span class="preventPay">선물하기 전용 주소입니다.<br>(The address you just entered is for gift only that can not be accepted.)</span>');
        }
    }


});

$('.addrInputBtnWrap input').change(function () {  
    setTimeout(function() {
        var thisvalue = $('#rzipcode1').val();
        //var fstDelValue = $(".shippingArea input:radio[name=delivcompany]:checked").val();
        var arrTmp = ['00000'];
        var thisvalueFilter = thisvalue;   
        var giftPrdChk = $("#order .addrInputWrap .delivery tr:nth-child(1) th .wmOrder").text();
        if(arrTmp.indexOf(thisvalueFilter) != "-1" && giftPrdChk != "선물 메시지"){      
            if($('.preventPay').length == 0){
                $('.payBtnWrap').append('<span class="preventPay">선물하기 전용 주소입니다.<br>(The address you just entered is for gift only that can not be accepted.)</span>');
            }
            alert("선물하기 전용 주소입니다. \n새로운 주소를 입력해주세요.");
            //$("#sameaddr1").trigger("click");
			$('.payBtnWrap .total').addClass('displaynone');
            $('.preventPay').removeClass('displaynone');
            $('.payBtnWrap').removeClass('giftPayWrap');
        }else{
            $('.preventPay').addClass('displaynone');
            $('.payBtnWrap .total').removeClass('displaynone');
        }
    }, 500);


}); 


survey('input[name=rzipcode1]', function(){ 

    var giftPrdChk = $("#order .addrInputWrap .delivery tr:nth-child(1) th .wmOrder").text();

    if(giftPrdChk == "선물 메시지"){      
        $('.preventPay').addClass('displaynone');
        $('.payBtnWrap').addClass('giftPayWrap');
        $('.payBtnWrap .total').removeClass('displaynone');
     	$('.orderFormArea .rightOrder').append('<div class="giftOrderNotice">*선물 보내 실 연락처(핸드폰 번호)는 정확히 기재해 주세요. (오기재로 인한 문자발송 오류/ 선물 오배송에 대해서는 책임지지 않습니다.)<br>*선물 발송 후 7일 내 선물 받으신 분이 주소 입력하지 않을 경우에는 자동 취소됩니다.<br>*선물하기 상품은 가상 결제 이용이 불가능합니다.</div>');
    }
}); 

function survey(selector, callback) {
    var input = $(selector);
    var oldvalue = input.val();
    setInterval(function(){
        if (input.val()!=oldvalue){
            oldvalue = input.val();
            callback();
        }
    }, 100);
}
