
$(document).ready(function(){

    var totalNumbPrice = 0;

    EC$("#setLoadBtn").bind("click", function(){        
        EC$('.productSet ul.product > li').each(function(){
            var _thisSelect = EC$(this).find('.option select');
            var choosenOpt = EC$(this).find('.option select option:nth-child(2)').val();
            var setNameChk = $('.xans-product-detail .headingArea h2').text();
            var originPrice = $(this).find('.information > p.price strong').text().replace(",","").replace("원","");
            var orginNumb = Number(originPrice); 

            totalNumbPrice += orginNumb;

            //$(this).find('.option select option:nth-child(2)').attr('selected','selected');
            select_option( _thisSelect, choosenOpt);
            //EC$(this).find('.option select').val(choosenOpt);

            function select_option( selector, value ){        
                EC$(selector).find('option[value="' + value + '"]').prop('selected', true).trigger('change');	
            }

            EC$(document).on("change", _thisSelect, function() {
                setTimeout(function (){
                    $('#totalProducts tbody tr td:nth-child(1)').children('p').text(setNameChk);
                },500);
            });
        });	
    });
    function percentageCul(target, salePriceEl) {
        var iCustomPrice = target,
            iPrice = salePriceEl,
            iOfftoFixed = 0, // 할인율 소수점자릿수
            sSaleText = '',



            sSaleText = (((iCustomPrice - iPrice) / iCustomPrice) * 100).toFixed(iOfftoFixed) + '% OFF';
        if(sSaleText != "0% OFF"){
            $('.prdTable').prepend('<strike class="ec-origin-rate"> ' + target + '원</strike>');
            $('.prdTable').append('<span class="ec-sale-rate"> ' + sSaleText + '</span>');
        }


    }


    var setNameChk = $('.xans-product-detail .headingArea h2').text();
    
    if(setNameChk.indexOf('[POP-UP LIMITED]') != "-1"){
         alert("[POP-UP LIMITED] 상품은 팝업 현장에서 인증을 통해 모바일로 구매 가능합니다.");
        location.replace("/index.html");
    }else{
        $(".xans-product-detail,#header,#topBanner,#quick").css("opacity","1");
    }
    
	if(setNameChk.indexOf('[CUSTOM]') != "-1"){
        alert("커스텀 상품은 POP-UP메뉴를 통해 커스텀 작업 후 구매 가능합니다.");
        location.replace("/popup.html#/edit/product/1?categoryId=1");
    }
    $('tr[rel="세트상품 여부"]').remove();
    console.log(setNameChk);
    if(setNameChk.indexOf('(SET)') != "-1"){
        //percentageCul(oPriceInfoEl, salePriceEl);
        var saleNumb = $('#setPriceChk').text().replace(",","").replace("원","");
        var saleNumbPrice = Number(saleNumb); 
        setTimeout(function (){ 
            EC$("#setLoadBtn").click();
            $('.xans-product-detail').addClass('setActive');
            console.log(totalNumbPrice);
            console.log(saleNumbPrice);
            percentageCul(totalNumbPrice, saleNumbPrice);
        },500);

    }
});


$(document).ready(function(){
    var detailEvLink= $("#detailEventLink").text();
    var detailHtChk= $("#detailHtChk").text();

    var goodsName = $('.xans-product-detail .headingArea h2').text();
    survey('#totalPrice', function(){ 
        var currentVal = $('#option_box1_quantity').val();

        if(currentVal > 5 && goodsName.indexOf('(SET)') != "-1"){
            alert('세트상품은 5개까지만 구매가능합니다.');
            $('.xans-product-detail .infoArea .xans-product-action').addClass('displaynone');
        }else{
            $('.xans-product-detail .infoArea .xans-product-action').removeClass('displaynone');
        }



    }); 

    function survey(selector, callback) {
        var input = $(selector);
        var oldvalue = input.text();
        setInterval(function(){
            if (input.text()!=oldvalue){
                oldvalue = input.text();
                callback();
            }
        }, 100);
    }
	if(detailHtChk.length > 0){
        $(".add-description").prepend("<img src='/web/detail_page/YG SELECT_chart_20240725.jpg' style='width:100%;margin-bottom:40px'>");
    }

    console.log(detailEvLink);
    if(detailEvLink.length > 0){
        $.ajax({
            type : "GET", 
            url : detailEvLink,
            dataType : "text",
            context: this, 
            success : function(Parse_data){
                var ajaxBoard = $(Parse_data).find('.boardContWrap');
                var ajaxBoard2 = $(Parse_data).find('.fr-view');
                if(ajaxBoard.length > 0){
                    $("#prdDetail").prepend(ajaxBoard);
                    console.log("기존");
                }else{
                    $("#prdDetail").prepend(ajaxBoard2);
                    $(".fr-view").append("<a href='"+detailEvLink+"' style='display:inline-block;margin-top:10px;'>[ EVENT GO ▶ ]</a>");
                    console.log("신버전");
                }
            }
        }); 
    }
});