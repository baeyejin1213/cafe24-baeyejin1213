$(document).ready(function(){
    
    jQuery(".favorite_artist input").click(function() {
        jQuery(this).parent().addClass("on").siblings().removeClass("on");
        if (jQuery(this).is(":checked")) {
            jQuery(this).parent().addClass('on');
        } else {
            jQuery(this).parent().mouseleave('on');
        }
    });

    jQuery(".favorite_artist input").each(function() {
        var character_checked = jQuery(this).is(":checked");
        if (character_checked == true) {
            jQuery(this).parent().addClass('on');
        }
    });
    
    
    var _myArtistList = $("#favor_art .label_box label");
    _myArtistList.each(function(){
        var myArtistThis = $(this).find("input").val();
        $(this).addClass(myArtistThis);
        console.log(myArtistThis);
    });
});