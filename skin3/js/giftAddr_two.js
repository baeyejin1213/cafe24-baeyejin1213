$(document).ajaxComplete(function(){
    var nowAddrInput = $("#ec-shop-deliveryInfoZipcode").text();
    var giftPrdChk = $("#ec-jigsaw-title-shippingInfo").text();
    if(nowAddrInput == "00000" && giftPrdChk != "선물 받는 사람 정보"){
         $('#orderFixItem').addClass('displaynone');
        if($('.preventPay').length == 0){
            $('.btHelpArea').prepend('<span class="preventPay">선물하기 전용 주소입니다.<br>(The address you just entered is for gift only that can not be accepted.)</span>');
        }
    }


});




survey3('#rzipcode1', function(){ 
    $('#orderFixItem').removeClass('displaynone');
    $('.preventPay').addClass('displaynone');
}); 

function survey3(selector, callback) {
    var input = $(selector);
    var oldvalue = input.val();
    setInterval(function(){
        if (input.val()!=oldvalue){
            oldvalue = input.val();
            callback();
        }
    }, 100);
}

survey2('#ec-shippingInfo-recentAddressText', function(){ 
    var thisvalue = $('#ec-shop-deliveryInfoZipcode').text();
    var arrTmp = ['00000'];
    var thisvalueFilter = thisvalue;
    var giftPrdChk = $("#ec-jigsaw-title-shippingInfo").text();
    var tabNowChk = $("#ec-jigsaw-tab-shippingInfo-recentAddress").css('display');
    var tabNowChk2 = $("#ec-shippingInfo-recentAddressText").css('display');
    
    console.log(tabNowChk2);
    if(arrTmp.indexOf(thisvalueFilter) != "-1" && giftPrdChk.indexOf('선물 받는 사람 정보') == "-1" && tabNowChk == "flex" && tabNowChk2 == "block"){  
     	alert("선물하기 전용 주소입니다. \n새로운 주소를 입력해주세요.");
      
        if($('.preventPay').length == 0){
            $('.btHelpArea').prepend('<span class="preventPay">선물하기 전용 주소입니다.<br>(The address you just entered is for gift only that can not be accepted.)</span>');
        }
       $('#orderFixItem').addClass('displaynone');
       $('.preventPay').removeClass('displaynone');  
       $('.payMethod').removeClass('giftPayWrap');
    }else{
       $('#orderFixItem').removeClass('displaynone');
       $('.preventPay').addClass('displaynone');
    }
}); 

function survey2(selector, callback) {
    var input = $(selector);
    var oldvalue = input.css('display');
    setInterval(function(){
        if (input.css('display')!=oldvalue){
            oldvalue = input.css('display');
            callback();
        }
    }, 100);
}


survey('#ec-jigsaw-title-shippingInfo', function(){ 

    var giftPrdChk = $("#ec-jigsaw-title-shippingInfo").text();
    console.log(giftPrdChk);
    if(giftPrdChk.indexOf('선물 받는 사람 정보') != "-1"){   
        $('.preventPay').addClass('displaynone');
        $('.payMethod').addClass('giftPayWrap');
        $('#orderFixItem').removeClass('displaynone');
        $("#paymethod-new").trigger('click');

     
        console.log($("#ec-payment-recentPaymethodText").text());
        if($("#ec-payment-recentPaymethodText").text() == "에스크로(가상계좌)"){
            $(".ec-paymethod-recentArea").addClass('displaynone');
        }

        $('#ec-jigsaw-area-shippingInfo').append('<div class="giftOrderNotice">*선물 보내 실 연락처(핸드폰 번호)는 정확히 기재해 주세요. (오기재로 인한 문자발송 오류/ 선물 오배송에 대해서는 책임지지 않습니다.)<br>*선물 발송 후 7일 내 선물 받으신 분이 주소 입력하지 않을 경우에는 자동 취소됩니다.<br>*선물하기 상품은 가상 결제 이용이 불가능합니다.</div>');
    }
}); 

function survey(selector, callback) {
    var input = $(selector);
    var oldvalue = input.text();
    setInterval(function(){
        if (input.text()!=oldvalue){
            oldvalue = input.text();
            callback();
        }
    }, 100);
}


survey4('#ec-jigsaw-tab-shippingInfo-recentAddress', function(){ 
    var nowAddrInput = $("#ec-shop-deliveryInfoZipcode").text();
    var giftPrdChk = $("#ec-jigsaw-title-shippingInfo").text();
    setTimeout(function() {
        if($("#ec-jigsaw-tab-shippingInfo-recentAddress").hasClass('selected') != 0 && nowAddrInput == "00000" && giftPrdChk != "선물 받는 사람 정보"){
            $('#orderFixItem').addClass('displaynone');
            $('.preventPay').removeClass('displaynone');
            $('.payMethod').removeClass('giftPayWrap');
            
        }
    }, 500);

}); 

function survey4(selector, callback) {
    var input = $(selector);
    var oldvalue = input.attr('class');
    setInterval(function(){
        if (input.attr('class')!=oldvalue){
            oldvalue = input.attr('class');
            callback();
        }
    }, 100);
}
