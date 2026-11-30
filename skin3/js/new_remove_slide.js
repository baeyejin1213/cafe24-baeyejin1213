$(document).ready(function(){

    var timer = null;

    var curr = new Date();
    // 2. UTC 시간 계산
    var utc = 
        curr.getTime() + 
        (curr.getTimezoneOffset() * 60 * 1000);

    // 3. UTC to KST (UTC + 9시간)
    var KR_TIME_DIFF = 9 * 60 * 60 * 1000;
    var kr_curr =  new Date(utc + (KR_TIME_DIFF));



    $(".swiper-main-img > .swiper-wrapper >.swiper-slide").each(function(){

        var attrStart = $(this).attr('startTime'),
            attrEnd = $(this).attr('endTime'),
            dateStart = new Date(attrStart).getTime(),  
            dateEnd =   new Date(attrEnd).getTime(),   	
            dateNow =   kr_curr.getTime();	
        if(dateStart > 0){
            console.log(dateStart);
            console.log(dateNow);
            if ( (dateNow >= dateStart)  &&  (dateNow < dateEnd) )  { 

            }else{
                console.log("배너 오픈 기간 지남");
                $(this).remove();

            }
        }
        $(".main_section01").css("opacity","1");
    });

    $(".main_section04 a").each(function(){

        var attrStart = $(this).attr('startTime'),
            attrEnd = $(this).attr('endTime'),
            dateStart = new Date(attrStart).getTime(),  
            dateEnd =   new Date(attrEnd).getTime(),   	
            dateNow =   kr_curr.getTime();	
        if(dateStart > 0){
            console.log(dateStart);
            console.log(dateNow);
            if ( (dateNow >= dateStart)  &&  (dateNow < dateEnd) )  { 
            }else{
                $(this).remove();
            }
        }

    });

    $(".main_section07 a").each(function(){

        var attrStart = $(this).attr('startTime'),
            attrEnd = $(this).attr('endTime'),
            dateStart = new Date(attrStart).getTime(),  
            dateEnd =   new Date(attrEnd).getTime(),   	
            dateNow =   kr_curr.getTime();	
        if(dateStart > 0){
            console.log(dateStart);
            console.log(dateNow);
            if ( (dateNow >= dateStart)  &&  (dateNow < dateEnd) )  { 
            }else{
                $(this).remove();
            }
        }

    });

    $(".main_pop > .swiper-wrapper >.swiper-slide").each(function(){

        var attrStart = $(this).attr('startTime'),
            attrEnd = $(this).attr('endTime'),
            dateStart = new Date(attrStart).getTime(),  
            dateEnd =   new Date(attrEnd).getTime(),   	
            dateNow =   kr_curr.getTime();	
        if(dateStart > 0){
            console.log(dateStart);
            console.log(dateNow);
            if ( (dateNow >= dateStart)  &&  (dateNow < dateEnd) )  { 
            }else{
                $(this).remove();
            }
        }        
    });


});
