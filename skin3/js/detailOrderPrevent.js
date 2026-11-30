$(document).ready(function(){
    var order_cancel_date = $("#order_buy_date");
    var order_cancel_date_length = order_cancel_date.val().length;
    console.log(order_cancel_date_length);
    if(order_cancel_date_length > 0){
        var ajaxFind = $('#order_buy_date');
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

        var curr = new Date();
        // 2. UTC 시간 계산
        var utc = 
            curr.getTime() + 
            (curr.getTimezoneOffset() * 60 * 1000);

        // 3. UTC to KST (UTC + 9시간)
        var KR_TIME_DIFF = 9 * 60 * 60 * 1000;
        var kr_curr =  new Date(utc + (KR_TIME_DIFF));

        var getDate = formatDate(kr_curr);
        var enddate = ajaxDate;
        var enddateY = enddate.substr(0, 4);
        var enddateM = enddate.substr(4, 2);
        var enddateD = enddate.substr(6, 2);
        var enddateH = enddate.substr(8, 2);
        var enddateMI = enddate.substr(10, 2);
        var endDateTotal = enddateY + "년 " + enddateM + "월 " + enddateD + "일 " + enddateH + "시 " + enddateMI + "분까지";

        if ( enddate != "") {
            if ( getDate >= enddate ) {		
                alert("구매 기한이 지난 상품입니다.");
                window.location.href="/index.html", '_blank';
                console.log("주문취소 상품 존재함");

            }else{
                console.log("주문취소 상품 존재안함");		

            } 
        }else{
            console.log("주문취소 상품 존재안함");		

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
            var enddate = ajaxDate;

            if ( enddate != "") {
                if ( getDate == enddate ) {				
                    location.reload();
                }
            } 
        }, 1000);  
    }

});