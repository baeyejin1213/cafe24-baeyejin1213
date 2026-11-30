$(document).ready(function(){
    
    var payment_Info = $('.payment_info').html();
    function splitHTMLByHR(html) {
        var sections = html.split('<hr>');
        return sections;
    }
    var sections = splitHTMLByHR(payment_Info);
    sections.forEach(function(section, index) {
        var krSection = sections[0];
        var enSection = sections[1];
        var jpSection = sections[2];
        var cnSection = sections[3];
        if(index == 3){
            $('.payment_info').empty();
            $('.payment_info').append(krSection.trim());
        }
    });

    
    var detailCashInfo = $('.detailCashInfo'),
		detailCashChk = detailCashInfo.length;
    
    
    if(detailCashChk > 0){
       detailCashInfo.clone().appendTo('#prdDetail');
    }
    
    
  
    var payinfoWrap = $(".payment_info").html();
    $(".payment_info").html(payinfoWrap.replace('02-3453-3412~3', '02-3140-4686'));
    
    var summaryChk = $("li[rel='상품요약정보'").text().length;
    var newSummaryChk = $("#detailSummary").text().length;
    if(summaryChk == 0 && newSummaryChk > 0){
        $(".xans-product-detaildesign ul").append("<li class='new_detail_summary postertube'></li>");
        $("#detailSummary").find(".kr_summary").clone().prependTo(".new_detail_summary");
    }
    	


   

});