$(document).ready(function(){
	  /* 상단메뉴 스크롤 고정 */
    jQuery(window).scroll(function() {
        if(jQuery(this).scrollTop() > 65) {
            jQuery('.btnquick').fadeIn(500);
        } else {
            jQuery('.btnquick').fadeOut(500);
        }
    });
    
     function checkOffset() {
        var a = jQuery(document).scrollTop() + window.innerHeight;
        var b = jQuery('#footer').offset().top;
        if (a < b) {
            jQuery('.btnquick').css('bottom', '');
            if($('#chatBtn').length > 0){
                jQuery('#chatBtn').css('bottom', '');
                jQuery('#chatContentWrap').css('bottom', '');
            }

        } else {
            jQuery('.btnquick').css('bottom', (50 + (a - b)) + 'px');
            if($('#chatBtn').length > 0){
                jQuery('#chatBtn').css('bottom', (50 + (a - b)) + 'px');
                jQuery('#chatContentWrap').css('bottom', (50 + (a - b)) + 90 + 'px');
            }
        }
    }
    jQuery(document).ready(checkOffset);
    jQuery(window).scroll(checkOffset);

    	/* morenvy.com 검색창 기본텍스트 추가 */
	jQuery( ".xans-layout-searchheader fieldset" ).each(function() {
		var searchheader_text = jQuery(this).attr('title');
		jQuery('.xans-layout-searchheader #keyword').attr('placeholder',searchheader_text);
	});
    
    

    /* morenvy.com 검색창 슬라이드 */
    jQuery('#top_search_open, #top_search_close').click(function(){
        if (jQuery("#mySearch").is(":hidden")) {
            jQuery("#mySearch").slideDown('normal');
            jQuery("#layer_shadow").addClass('on');
            setTimeout(function(){
                jQuery('.slide_search .inputTypeText').focus();
            }, 500);
        } else {
            jQuery("#mySearch").slideUp('normal');
            jQuery("#layer_shadow").removeClass('on');
        }
    });



    jQuery(window).scroll(function() {
        var mscroll = jQuery(document).scrollTop();
        var topBannerChk = $("#topBanner").hasClass("bn_close");
        if(topBannerChk){
            if (mscroll > 120) {
                jQuery('.headerGnb').addClass('fixed');
            } else {
                jQuery('.headerGnb').removeClass('fixed');
            }
        }else{
            if (mscroll > 590) {
                jQuery('.headerGnb').addClass('fixed');
            } else {
                jQuery('.headerGnb').removeClass('fixed');
            }
        }

    });





});