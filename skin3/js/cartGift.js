jQuery(document).ready(function() {   

    
     $('input[name*="basket_product_normal_type"], .chkBasketlist > em, .chkBasketlist').click(function(){
        var onlyMygoosArray = $('input[name="onlyMygoodsProductNo"]').val();
        if(onlyMygoosArray){
            var hideGoodsList = onlyMygoosArray.split(",");
            var hideFl = false;
            var goodsArray = [];
            var goodsNameList = [];
            var msg = '';
            var myOtherFl = false;
            var test01= false;
            var test02= false;

            $('input[name*="basket_product_normal_type"]').each(function(index){
                if($(this).is(":checked")){
                    var thisHref = $(this).closest("tr").find('.ec-product-name').text();
                    if(thisHref.indexOf(onlyMygoosArray) != "-1"){
                        console.log('나만의굿즈');
                        //$(".onlyMyGoodsBtn").removeClass('displaynone');
                        //$(".normalBuyBtn").addClass('displaynone');
                        test01 = true;
                    }else{
                        test02 = true;
                        console.log('일반굿즈');
                        //$(".onlyMyGoodsBtn").addClass('displaynone');
                        //$(".normalBuyBtn").removeClass('displaynone');

                    }
                }
            });

            $('input[name*="basket_product_normal_type_supplier"]').each(function(index){
                if($(this).is(":checked")){
                    var thisHref = $(this).closest("tr").find('.ec-product-name').text();
                    if(thisHref.indexOf(onlyMygoosArray) != "-1"){

                        console.log('나만의굿즈');
                        //$(".onlyMyGoodsBtn").removeClass('displaynone');
                        //$(".normalBuyBtn").addClass('displaynone');
                        test01 = true;
                    }else{
                        console.log('일반굿즈');
                        test02 = true;
                        //$(".onlyMyGoodsBtn").addClass('displaynone');
                        //$(".normalBuyBtn").removeClass('displaynone');

                    }

                }

            });
            if(test01 == true && test02==true){
                $(".onlyMyGoodsBtn").removeClass('displaynone');
                $(".normalBuyBtn").addClass('displaynone');
            }else{
                $(".onlyMyGoodsBtn").addClass('displaynone');
                $(".normalBuyBtn").removeClass('displaynone');

            }
            console.log(test01);

        }   
    });
    
    var hideGoodsListHref = ['6350','6381','6377'];
    var hideFl = false;

    $('.orderListArea .xans-order .ec-base-prdInfo-wrap .xans-record-').each(function(){
        var cartPrdHref = $(this).find('a.ec-product-name').attr('href');
        var cartPrdName = $(this).find('.ec-product-name').text();
        
         if(cartPrdName.indexOf("[CUSTOM]") != "-1"){
         	console.log("커스텀 존재");
             $(this).addClass("customPrd");
         }

        if(cartPrdHref){  // 해당라인 추가
            var goodsNo = cartPrdHref.split("/");

            if(hideGoodsListHref.indexOf(goodsNo[3]) != "-1" ){
                $(this).addClass('onlyGiftPrd');
            }
        }

/**
      var goodsName = $(this).find('a.ec-product-name').text();


            var currentVal = $(this).find('.ec-base-qty input').val();

            if(currentVal > 5 && goodsName.indexOf('(SET)') != "-1"){
                alert('세트상품은 5개까지만 구매가능합니다.');
				 $(this).addClass('setPrdPrevent');
                 $(this).find('.base-chk').addClass('displaynone');
                 $('body').addClass('setPrdPrevent');
                
            }else{
				 
            }

**/
    });
    

   







});