$(document).ready(function(){



    var loginChk = $(".loginChk div").text();
    var loginChkTrim = loginChk.trim();
 
      
        
        $("#allAgree").change(function(){
            var ageChk01 = $(this).is(':checked');
            if(ageChk01){
                $("#orderAgeChk").attr('checked',true);
                $(".noneMbBlock").css("display","none");
            }else{
                $("#orderAgeChk").attr('checked',false);
                $(".noneMbBlock").css("display","block");
            }
        });

        $("#orderAgeChk").change(function(){
            var ageChk02 = $(this).is(':checked');
            if(ageChk02){
                $(".noneMbBlock").css("display","none");
            }else{
                $(".noneMbBlock").css("display","block");
            }
        });

   

    function formatDate(date) {			
        var m = date.getMonth()+1;		
        var d = date.getDate();		
        var h = date.getHours();		
        var i = date.getMinutes();		
        var s = date.getSeconds();		
        return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
    }	
    var curr = new Date();
    // 2. UTC 시간 계산
    var utc = 
        curr.getTime() + 
        (curr.getTimezoneOffset() * 60 * 1000);

    // 3. UTC to KST (UTC + 9시간)
    var KR_TIME_DIFF = 9 * 60 * 60 * 1000;
    var kr_curr =  new Date(utc + (KR_TIME_DIFF));

    var getDate = formatDate(kr_curr);
  
    
    

    var noneMbPw = $("#order_password_msg").text();

    console.log(noneMbPw);

    if(noneMbPw.length > 0 ){
        $("#order_password_msg").text("(영문대소문자/숫자/특수문자 중 2가지 이상 조합, 8자~16자)");
    }

    var model_name = jQuery(".mutual_name").next().find('a');
    jQuery(model_name).each(function(){
        var prd_no = jQuery(this).attr('href').replace(/^\/skin-[^\/]+/, '').split("/");
        var this_mutual = jQuery(this).parent().siblings(".mutual_name");
        var this_pick = jQuery(this).parent().siblings(".pick_name");
        var this_only = jQuery(this).parent().siblings(".only_name");
        var this_time = jQuery(this).parent().siblings(".prd_time");
        var this_limit = jQuery(this).parent().siblings(".mutual_limit");
        myAjaxChk_model( this_mutual, prd_no[3], this_pick, this_only, this_time, this_limit );
    });



    var orderPrd = $('.mutual_name');
    var orderPrdCnt = $(".mutual_name").length;
    var orderPrdCnt123 = $(".mutual_name ").length;
    var mtPrdChk = true;
    var mtTrueChk = true;
    var mutualPrdCnt = 0;   
    var mtAlertText = "";
    var mtMaxText = "";
    var onlyMutualOrder = $('input[name="onlyMutualOrder"]');
    var onlyMutualOrderVal = $('input[name="onlyMutualOrder"]').val();
    var onlyMutualOrderLength = onlyMutualOrder.length;
    var mutualNum = 0;
    var onlyPrdCnt = 0;
    var onlyPrdChk = true;
    var onlyTrueChk = true;
	 var prdTimeChk = true;

	console.log(orderPrdCnt123);


    if(onlyMutualOrderVal){
        mutualTextChange('.mutual_name', function(){ 
            var mutualPrdCnt2= 0;   
            $(".mutual_name").each(function(){
                var testtest123 = $(this).text().length;
                if(testtest123 > 0){
                    mutualPrdCnt2++;
                }

            });
            console.log(orderPrdCnt);
            if(mutualPrdCnt2 == orderPrdCnt){
                onlyMutualOrder.each(function(){
                    var mtVal = $(this).val();
                    var mtAlert = $(this).attr('placeholder');
                    var mtMax = $(this).attr('size');
                    orderPrd.each(function(chkIndex){
                        var prdSupChk2 = $(this).text();
                        var pickSupChk2 = $(this).siblings('.pick_name').text();
                        var prdItemCnt = $(this).siblings('.prdQnt').text();
                        var prdItemTotalCnt = Number(pickSupChk2) * Number(prdItemCnt);
                        console.log(prdSupChk2);
                        var supChkTrue04 = prdSupChk2 == mtVal;
                         var onlyPrdChk2 =  $(this).siblings('.only_name').text();
						 var onlyPrdTrue = onlyPrdChk2 == mtVal;
                        var enddate = $(this).siblings('.prd_time').text(); 
                        if(supChkTrue04 == true  && mtTrueChk == true){
                            mutualNum+=prdItemTotalCnt;
                            mtPrdChk = false;
     
                            mtAlertText = mtAlert;
                            mtMaxText = mtMax;
                            console.log("있따");
                        }
                        if(onlyPrdTrue == true  && onlyTrueChk == true){
                       
                            onlyPrdChk = false;
                            onlyPrdCnt ++; 
                            mtAlertText = mtAlert;
                            mtMaxText = mtMax;
                            console.log("테스트");
                           
                        }
                          if ( enddate.length > 0) {
                            console.log("123");
                            console.log(getDate);
                            console.log(enddate);
                            if ( getDate >= enddate ) {		
                               prdTimeChk = false;
                                console.log("주문취소 상품 존재함");

                            }else{
                                console.log("주문취소 상품 존재안함");		

                            } 
                        }else{
                            console.log("주문취소 상품 존재안함");		

                        } 

                    });
                    if(mutualPrdCnt > 0){
                        mtTrueChk = false;
                    }
                    if(onlyPrdCnt > 0){
                        onlyTrueChk = false;
                    }
                });
            }
            console.log(orderPrdCnt);
            console.log(mutualNum);
            console.log(mtMaxText);
            
          
            
            if(prdTimeChk == false){
                alert("구매 기한이 지난 상품이 존재합니다.");
                window.history.back();       
            }
       


        }); 


    }


});


function mutualTextChange(selector, callback) {
    var input = $(selector);
    var oldvalue = input.text();
    setInterval(function(){
        if (input.text()!=oldvalue){
            oldvalue = input.text();
            callback();
        }
    }, 100);
}
function myAjaxChk_model( me, product_no, me2, me3, me4, me5  ) {
    $.ajax({
        type : "GET",
        url : "/product/get_model.html?product_no="+product_no,
        dataType : "text",
        context: this,
        success : function(myAjaxData){
            var mutualName = jQuery(myAjaxData).find('.detail_mutual_name').html();
            var pickName = jQuery(myAjaxData).find('.detail_pick_name').html();
            var onlyName = jQuery(myAjaxData).find('.detail_only_name').html();
             var prdTime = jQuery(myAjaxData).find('.detail_prd_time').html();
            var prdLimit = jQuery(myAjaxData).find('.detail_prd_limit').html();

            if(jQuery(myAjaxData).find('.detail_mutual_name').text().length == "0"){
                jQuery(me).text("테스트");
            }else{
                jQuery(me).html(mutualName);

            }

            jQuery(me2).html(pickName);
             jQuery(me3).html(onlyName);
            jQuery(me4).html(prdTime);
             jQuery(me5).html(prdLimit);
        }
    });
}


function evt_age_chk() {
    alert("만 14세 이상 체크박스에 동의 체크 후 결제 가능합니다.");
}



$(document).ready(function() {
    /*$('#lShippingCompanyLists').each(function() {*/
	$('.ec-area-shipping-companies').each(function() {
        var $method = $(this);
        var $delivCompanyStore = $method.find('#delivcompany_store');

        if ($delivCompanyStore.length && !$delivCompanyStore.is('[disabled="disabled"]')) {
            
            var $orderFormArea = $('#mCafe24Order').addClass('orderStore');
            $delivCompanyStore.trigger('click');
            
            $method.find('[id^="delivcompany"]').filter(function() {
                return this.id.match(/delivcompany\d+/);
            }).parent().hide();

            $delivCompanyStore.parent().siblings('.ec-base-label').each(function() {
                if ($(this).text().trim() === '') {
                    $(this).hide();
                }
            });

            var $inputs = $orderFormArea.find('#ophone2_1, #ophone2_2, #ophone2_3, #oname');
            var idMap = {
                'ophone2_1': '#rphone2_1',
                'ophone2_2': '#rphone2_2',
                'ophone2_3': '#rphone2_3',
                'oname': '#rname'
            };

            if ($inputs.length) {
                $inputs.bind('input change', function() {
                    var targetId = idMap[this.id];
                    if (targetId) {
                        $orderFormArea.find(targetId).val($(this).val());
                    }
                });

                var count = 0;
                var interval = setInterval(function() {
                    $inputs.each(function() {
                        var targetId = idMap[this.id];
                        if (targetId) {
                            if ($(targetId).val() !== $(this).val()) {
                                $(targetId).val($(this).val());
                            }
                        }
                    });
                    count++;
                    if (count >= 5) {
                        clearInterval(interval);
                    }
                }, 1000);

            }
        } else {
            /* $delivCompanyStore.parent().before('<br>');*/
            $delivCompanyStore.parent().addClass('dsStore');
        }
    });
});
