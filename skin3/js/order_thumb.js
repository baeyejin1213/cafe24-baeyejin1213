$(document).ready(function(){
    console.log("aas");
    if($(".orderListBtnWrap").hasClass("displaynone")){
        $(".orderListBtnWrap").each(function(){
            var _thisHref = $(this).find("a.line").attr("href");
            $.ajax({
                type : "GET",
                url : _thisHref,
                dataType : "text",
                context: this,
                success : function(myAjaxData){
                    var orderThumb = jQuery(myAjaxData).find('.orderThumb .xans-record-');
                    orderThumb.each(function(){
                        var _chageThumb = $(this).find(".thumb img").attr("src");
                        var orderName =  $(this).find('.ec-product-name').text();
                        $(".orderThumb .xans-record-").each(function(){
                            var listOrderThumb = jQuery(this).find('.thumb img');
                            var listOrderName = jQuery(this).find('.ec-product-name').text();
                            console.log(listOrderName);
                            if(listOrderName == orderName){
                                listOrderThumb.attr("src",_chageThumb);
                            }
                        });
                       

                    });
                }
            });
        });
         $("#wrap").css("opacity","1");
    }else{
        $("#wrap").css("opacity","1");
    }

});