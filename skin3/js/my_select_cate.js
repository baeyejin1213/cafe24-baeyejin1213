$(document).ready(function(){
    var frmUrl = location.href;
    var frmPath = location.pathname;
    var frmSearch = location.search;
    var frmPathSearch = location.pathname + location.search;

    $(".my_select_cate li").each(function() {
        var firstNo = frmSearch.lastIndexOf("category_no=");
        var lastNo = ("category_no=").length + firstNo + 1;
        var _cateNo = frmSearch.slice(firstNo, lastNo);
        var _cateNo = _cateNo.replace("category_no=", "cate");
		console.log(_cateNo);
        if ($(this).hasClass(_cateNo)) {
            $(this).addClass("now").siblings("li").removeClass("now");
        }else{
        	$(".my_select_cate li:first-child").addClass("now");
        }

    });

});
