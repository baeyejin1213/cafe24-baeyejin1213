/*
jQuery(window).scroll(function(){
    var scrTop = jQuery(window).scrollTop();
    if ( scrTop >= 685 ) {
        jQuery("#blk_scroll_wings").addClass("fix");
    } else {
        jQuery("#blk_scroll_wings").removeClass("fix");
    }
});
*/

jQuery(document).ready(function(){

    //상단 배너 열기/닫기
    jQuery(".bt_closeBanner").click(function(){
        if ( jQuery(this).attr("action") == "off" ){
            jQuery("#topBanner .bnnr_bx").css("height","550px");
            jQuery("#topBanner").removeClass("bn_close").addClass("bn_open");
            jQuery("#topBanner .txt_close").fadeOut();
            jQuery("#topBanner .txt_open").fadeIn();
            jQuery("#topBanner").animate({"height":"550px"},300);
            jQuery(".scrollBodyArea").addClass("bnLong");
            jQuery(this).attr("action","on");
        } else {
            jQuery("#topBanner .bnnr_bx").css("height","80px");
            jQuery("#topBanner").removeClass("bn_open").addClass("bn_close");
            jQuery("#topBanner .txt_open").fadeOut();
            jQuery("#topBanner .txt_close").fadeIn();
            jQuery("#topBanner").animate({"height":"80px"},300);
            jQuery(".scrollBodyArea").removeClass("bnLong");
            jQuery(this).attr("action","off");
        }
        
    });

    //gnb
    var jQuerygnb = jQuery('.tmenu');
    var jQuerymenu = jQuerygnb.find(' > li > a');
    //var jQuerydepth = jQuerygnb.find('.depthArea');
    var jQuerydepthList = jQuerygnb.find('.depList');

    gnb();

    function gnb() {

        jQuerymenu.mouseenter(function(e){
			//$(this).addClass("test");
			
            var gnbActive = jQuerygnb.find('.active').length;
            jQuerygnb.find('> li').removeClass('active');
            if (jQuery(this).next().css("display") == "none") {
                $('.depthArea').hide();
                if(gnbActive == 0) {
                    jQuery(this).next().slideDown();
                } else {
                    jQuery(this).next().show();
                }
            }
            jQuery(this).parent().addClass('active');
            if (jQuery(this).next().length == 0){
                jQuerygnb.find('> li').removeClass('active');
                $('.depthArea').slideUp();
            }
        }); 
        jQuerygnb.mouseleave(function(e){
            jQuerygnb.find('> li').removeClass('active');
            $('.depthArea').slideUp();
        });
    }

    //gnb image banner
    jQuery(".topArtist ul").each(function(){
        if ( jQuery(this).find("li").length == 1 ) {
            jQuery(this).find("li dt").css("width","530px");
        } else if ( jQuery(this).find("li").length == 2 ) {
            jQuery(this).find("li dt").css("width","260px");
        }
    });
    
    //검색바 toggle
    jQuery(".searchToggle").click(function(){
        jQuery(".headerSrch").slideToggle(300);
    });
    
    //radio custom
    jQuery('.label_radio').click(function(){
	    setupLabel('.label_radio');
    });
    jQuery('.label_check').click(function(){
        setupLabel('.label_check');
    });
	
	// CS교환/반품 안내 팝업
    jQuery(".btnDelivery").click(function(){
        jQuery("#ly_delivery, #ly_mask").fadeIn();
    });
    jQuery("#ly_close").click(function(){
        jQuery("#ly_delivery, #ly_mask").fadeOut();
    });   

    jQuery(".bridge_close").click(function(){
        jQuery(".bridge").hide();
    });	

    //이용약관 팝업
    //var termsCont = jQuery(".privercy-contract").detach();
    //jQuery("#ly_terms .termsBox").html(termsCont);
    jQuery(".chk_open1").click(function(e){
        e.preventDefault();
        jQuery("#ly_terms .termsBox textarea").attr("wrap","");
        jQuery("#ly_terms").fadeIn(300);
        jQuery("#joinMask").fadeIn(300);
    });
    jQuery("#ly_terms .lyClose").click(function(){
        jQuery("#ly_terms").fadeOut(300);
        jQuery("#joinMask").fadeOut(300);
    });
    
    //개인정보 수집 및 이용안내 팝업
    //var agreeCont = jQuery(".contract-tbl:eq(0), .contract-tbl:eq(1)").detach();
    //jQuery("#ly_agreement .agreeBox").html(agreeCont);
    jQuery(".chk_open2").click(function(e){
        e.preventDefault();
        jQuery("#ly_agreement").fadeIn(300);
        jQuery("#joinMask").fadeIn(300);
    });
    jQuery("#ly_agreement .lyClose").click(function(){
        jQuery("#ly_agreement").fadeOut(300);
        jQuery("#joinMask").fadeOut(300);
    });
    
    //개인정보 제3자 제공
    //var agreeCont2 = jQuery("#agree_uidC").next(".contract-tbl").detach();
    //jQuery("#ly_agreement2 .agreeBox").html(agreeCont2);
    jQuery(".chk_open3").click(function(e){
        e.preventDefault();
        jQuery("#ly_agreement2").fadeIn(300);
        jQuery("#joinMask").fadeIn(300);
    });
    jQuery("#ly_agreement2 .lyClose").click(function(){
        jQuery("#ly_agreement2").fadeOut(300);
        jQuery("#joinMask").fadeOut(300);
    });
    
    //개인정보 처리위탁
    //var agreeCont3 = jQuery("#agree_uidD").next(".contract-tbl").detach();
    //jQuery("#ly_agreement3 .agreeBox").html(agreeCont3);
    jQuery(".chk_open4").click(function(e){
        e.preventDefault();
        jQuery("#ly_agreement3").fadeIn(300);
        jQuery("#joinMask").fadeIn(300);
    });
    jQuery("#ly_agreement3 .lyClose").click(function(){
        jQuery("#ly_agreement3").fadeOut(300);
        jQuery("#joinMask").fadeOut(300);
    });

}); 

//radio custom
function setupLabel(cls){
    if ( jQuery(cls + ' input').length ) {
        jQuery(cls).each(function(){ 
            jQuery(this).removeClass(cls.substring(1)+'_on');
        });
        jQuery(cls + ' input:checked').each(function(){ 
            jQuery(this).parent('label').addClass(cls.substring(1)+'_on');
        });
        jQuery(cls + ' input:disabled').each(function(){ 
            jQuery(this).parent('label').removeClass(cls.substring(1)+'_on');
            jQuery(this).parent('label').addClass(cls.substring(1)+'_disable');
        }); 
        jQuery(cls + ' input:enabled').each(function(){ 
            jQuery(this).parent('label').removeClass(cls.substring(1)+'_disable');
        });	
    }
}