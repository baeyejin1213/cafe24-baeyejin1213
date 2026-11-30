$(document).ready(function(){


    function randomImage(){
        var bannerImages = new Array();
        bannerImages[0] = "/web/EVENT/2022_valentine/220214_coupon_200x200_1.png";
        bannerImages[1] = "/web/EVENT/2022_valentine/220214_coupon_200x200_2.png";
        var ranNum = Math.floor(Math.random()*bannerImages.length);
        $('img.ran_cp_image').attr('src' , bannerImages[ranNum]);

    }

    $(".detailCouponList").each(function(){
        var couponIsChk = $(this).find('.couponNameChk').text();
        if(couponIsChk.indexOf('SWEET') != "-1" && Math.random() <= 0.5){
            console.log("쿠폰발급가능");
            setTimeout(function() {
                $(".detailCouponWrap").addClass('active');
                randomImage();
            }, 300);
        }else{
            console.log("쿠폰발급불가");
        }


    });




});