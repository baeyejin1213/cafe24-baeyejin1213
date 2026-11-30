$(document).ready(function(){
    var orderPrd = $('.eachPrd tr.xans-record-');
    var eventCount = $(".eachPrd tr.xans-record-").length;
    var eventFalseCount = 0;
    var _thisCnt = 0;
    var _thisCnt2 = 0;
    var _thisCnt3 = 0;
    var supplyBlockText01 = "TREASURE 1st MINI ALBUM [THE SECOND STEP : CHAPTER ONE] (PHOTOBOOK ver.)";
    var supplyBlockText02 = "TREASURE 1st MINI ALBUM [THE SECOND STEP : CHAPTER ONE] (PHOTOBOOK ver.) SET";
    var supplyBlockText03 = "TREASURE 1st MINI ALBUM [THE SECOND STEP : CHAPTER ONE] (DIGIPACK ver.)";
    var supplyBlockText04 = "TREASURE 1st MINI ALBUM [THE SECOND STEP : CHAPTER ONE] (DIGIPACK ver.) SET";
    var supplyBlockText05 = "(온라인 사인회 응모) TREASURE 1st MINI ALBUM [THE SECOND STEP : CHAPTER ONE] (PHOTOBOOK ver.)";
    
    var supplyBlockText06 = "BLACKPINK 2nd ALBUM [BORN PINK] BOX SET ver.";
    var supplyBlockText07 = "(SET) BLACKPINK 2nd ALBUM [BORN PINK] BOX SET ver.";
    
    var _thisCnt4 = 0;
    var supplyBlockText08 = "BLACKPINK 2nd ALBUM [BORN PINK] DIGIPACK ver.";
    var supplyBlockText09 = "BLACKPINK 2nd ALBUM [BORN PINK] DIGIPACK ver. [SET ver.]";
    var chk08 = true;
    var chk09 = true;
    
    var _thisCnt5 = 0;
    var supplyBlockText10 = "TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] (PHOTOBOOK ver.)";
    var supplyBlockText11 = "(SET) TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] PHOTOBOOK ver.";
    var chk10 = true;
    var chk11 = true;
    
    
    var _thisCnt6 = 0;
    var supplyBlockText12 = "TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] (DIGIPACK ver.)";
    var supplyBlockText13 = "(SET) TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] DIGIPACK ver.";
    var chk12 = true;
    var chk13 = true;


    var chk01 = true;
    var chk02 = true;
    var chk03 = true;
    var chk04 = true;
    var chk05 = true;
    
    var chk06 = true;
    var chk07 = true;


    orderPrd.each(function(){
        var prdSupChk = $(this).find('.ec-product-name').text();
        var supChkTrue01 = prdSupChk == supplyBlockText01;
        var supChkTrue02 = prdSupChk == supplyBlockText02;
        var supChkTrue03 = prdSupChk == supplyBlockText03;
        var supChkTrue04 = prdSupChk == supplyBlockText04;
        var supChkTrue05 = prdSupChk == supplyBlockText05;
        
        var supChkTrue06 = prdSupChk == supplyBlockText06;
        var supChkTrue07 = prdSupChk == supplyBlockText07;
        
        var supChkTrue08 = prdSupChk == supplyBlockText08;
        var supChkTrue09 = prdSupChk == supplyBlockText09;
        
        var supChkTrue10 = prdSupChk == supplyBlockText10;
        var supChkTrue11 = prdSupChk == supplyBlockText11;

        var supChkTrue12 = prdSupChk == supplyBlockText12;
        var supChkTrue13 = prdSupChk == supplyBlockText13;

        if(supChkTrue01 == true){
            _thisCnt += parseInt($(this).find('.prdQnt').text());          
            chk01 = false;
        }else if(supChkTrue02 == true){
            _thisCnt += (parseInt($(this).find('.prdQnt').text())) * 2;          
            chk02 = false;
        }else if(supChkTrue03 == true){
            _thisCnt2 += parseInt($(this).find('.prdQnt').text());          
            chk03 = false;
        }else if(supChkTrue04 == true){
            _thisCnt2 += (parseInt($(this).find('.prdQnt').text())) * 12;         
            chk04 = false;
        }else if(supChkTrue05 == true){
            _thisCnt += parseInt($(this).find('.prdQnt').text());      
            chk05 = false;
        }else if(supChkTrue06 == true){
            _thisCnt3 += parseInt($(this).find('.prdQnt').text());      
            chk06 = false;
        }else if(supChkTrue07 == true){
            _thisCnt3 += (parseInt($(this).find('.prdQnt').text())) * 3;         
            chk07 = false;
        }else if(supChkTrue08 == true){
            _thisCnt4 += parseInt($(this).find('.prdQnt').text());      
            chk08 = false;
        }else if(supChkTrue09 == true){
            _thisCnt4 += (parseInt($(this).find('.prdQnt').text())) * 4;         
            chk09 = false;
        }else if(supChkTrue10 == true){
             _thisCnt5 += parseInt($(this).find('.prdQnt').text());        
            chk10 = false;
        }else if(supChkTrue11 == true){
            _thisCnt5 += (parseInt($(this).find('.prdQnt').text())) * 2;         
            chk11 = false;
        }else if(supChkTrue12 == true){
             _thisCnt6 += parseInt($(this).find('.prdQnt').text());        
            chk12 = false;
        }else if(supChkTrue13 == true){
            _thisCnt6 += (parseInt($(this).find('.prdQnt').text())) * 10;         
            chk13 = false;
        }


    });

    if(_thisCnt > 10){
        alert('[THE SECOND STEP : CHAPTER ONE] (PHOTOBOOK ver.)은\n1회 최대 10개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }

    if(_thisCnt2 > 60){
        alert('[THE SECOND STEP : CHAPTER ONE] (DIGIPACK ver.)은\n1회 최대 60개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }
    
    if(_thisCnt3 > 15){
        alert('BLACKPINK 2nd ALBUM [BORN PINK] BOX SET 상품은\n1회 최대 15개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }
    
     if(_thisCnt4 > 20){
        alert('BLACKPINK 2nd ALBUM [BORN PINK] DIGIPACK ver. 상품은\n1회 최대 20개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }
    
    if(_thisCnt5 > 10){
        alert('TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] (PHOTOBOOK ver.) 상품은\n1회 최대 10개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }
    
    if(_thisCnt6 > 50){
        alert('TREASURE 2nd MINI ALBUM [THE SECOND STEP : CHAPTER TWO] (DIGIPACK ver.) 상품은\n1회 최대 50개까지 구매 가능합니다.(단품 수량 기준)\n주문 수량을 조정해주시기 바랍니다.');
        window.history.back();       
    }


    console.log("포토북 상품 수 "+_thisCnt);
    console.log("디지팩 상품 수  "+_thisCnt2);
    console.log("블픽 박스 세트 상품수"+_thisCnt3);




});