jQuery(document).ready(function() {   

    var hideGoodsListHref = ['6350','6381','6377'];
    var hideFl = false;

    $('.xans-myshop-wishlist .xans-myshop-wishlistitem .prd-item').each(function(){
        var cartPrdHref = $(this).find('.thumb a').attr('href');
        console.log(cartPrdHref);
        if(cartPrdHref){  // 해당라인 추가
            var goodsNo = cartPrdHref.split("/");

            if(hideGoodsListHref.indexOf(goodsNo[3]) != "-1" ){
                $(this).addClass('onlyGiftPrd');
                 $(this).append('<div class="preventPay" style="margin-top:10px;color:#000;font-weight:bold">선물하기 상품은 위시리스트 구매가 불가능합니다.</div>');
            }
        }


    });










});