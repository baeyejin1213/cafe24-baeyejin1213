$(document).ready(function(){
    $(".cacelPrd").each(function(){
        var _thisPrdUrl = $(this).find("a.ec-product-name").attr("href");
     
        $.ajax({
            type : "GET", 
            url : _thisPrdUrl,
            dataType : "text",
            context: this, 
            success : function(Parse_data){
                var ajaxFind = $(Parse_data).find('#order_cancel_date');
                var ajaxDate = ajaxFind.val();
                console.log(ajaxDate);
                function formatDate(date) {			
                    var m = date.getMonth()+1;		
                    var d = date.getDate();		
                    var h = date.getHours();		
                    var i = date.getMinutes();		
                    var s = date.getSeconds();		
                    return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
                }	
                var getDate = formatDate(new Date());
                var enddate = ajaxDate; // 종료예약시간 : 종료가 없는 경우 "" 로 표기
                var enddateY = enddate.substr(0, 4);
                var enddateM = enddate.substr(4, 2);
                var enddateD = enddate.substr(6, 2);
                var enddateH = enddate.substr(8, 2);
                var enddateMI = enddate.substr(10, 2);
                var endDateTotal = enddateY + "년 " + enddateM + "월 " + enddateD + "일 " + enddateH + "시 " + enddateMI + "분까지";

                if ( enddate != "") {
                    console.log("123");
                    console.log(getDate);
                    console.log(enddate);
                    if ( getDate >= enddate ) {				
                        console.log("주문취소 상품 존재함");
                        $(".check_small input").css("display","block");
                        $(this).find(".check_small input").remove();
                        $(this).find(".check_small").append("<span style='color:#000; font-size:12px; display:block;'>반품 불가 상품</span><a href='#' class='qaAlert'><i class='fas fa-question'></i></a>");
                        console.log(enddate);

                        $(".qaAlert").click(function(){
                            //alert("해당 상품의 취소 기한은 " +endDateTotal+ "입니다.");
                            alert("본 상품은 주문제작 상품으로 단순 변심에 의한 반품이 불가합니다.\n불량 교환이 필요하신 경우 해당 공급사로 문의 부탁드립니다.");
                        });
                    }else{
                        console.log("주문취소 상품 존재안함");		
                        $(".check_small input").css("display","block");
                    } 
                }else{
                    console.log("주문취소 상품 존재안함");		
                    $(".check_small input").css("display","block");
                } 

                setInterval(function(){ 
                    function formatDate(date) {			
                        var m = date.getMonth()+1;		
                        var d = date.getDate();		
                        var h = date.getHours();		
                        var i = date.getMinutes();		
                        var s = date.getSeconds();		
                        return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);		
                    }	
                    var getDate = formatDate(new Date());	
                    var enddate = ajaxDate; // 종료예약시간 : 종료가 없는 경우 "" 로 표기

                    if ( enddate != "") {
                        if ( getDate == enddate ) {				
                            console.log("강제새로고침");
                            location.reload();
                        }
                    } 
                }, 1000);  
            }
        });
    });
});