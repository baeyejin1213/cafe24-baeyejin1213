$(document).ready(function(){
var noneUserID = $("#admin_id_chk").text();
    var noneUserID2 = $.trim(noneUserID);
    console.log(noneUserID2);
    if ( noneUserID2 != "ygnext")  { 
		$("#BoardDelForm .ec-base-button .gRight").remove();
    }
    var timer = null;

    var curr = new Date();
    // 2. UTC 시간 계산
    var utc = 
        curr.getTime() + 
        (curr.getTimezoneOffset() * 60 * 1000);

    // 3. UTC to KST (UTC + 9시간)
    var KR_TIME_DIFF = 9 * 60 * 60 * 1000;
    var kr_curr =  new Date(utc + (KR_TIME_DIFF));


    var attrStart = $("#eventWinnerWrap").attr('startTime'),
        dateStart = new Date(attrStart).getTime(),  
        dateNow =   kr_curr.getTime();	
    if(dateStart > 0){
        console.log(dateStart);
        console.log(dateNow);
        if ( (dateNow >= dateStart) )  { 
            $("#eventWinnerWrap").show();
        }else{
            $(this).remove();
        }
    }

    if($("#prizeLayer").length > 0){
        $("#prizeLayer").remove();
    }

    function YG_formatDate(date) {
        var m = date.getMonth()+1;
        var d = date.getDate();
        var h = date.getHours();
        var i = date.getMinutes();
        var s = date.getSeconds();
        return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);

    }


    function parseDate(str) {
        var y = parseInt(str.substr(0, 4), 10);
        var m = parseInt(str.substr(4, 2), 10) - 1; // 월은 0부터 시작합니다.
        var d = parseInt(str.substr(6, 2), 10);
        var h = parseInt(str.substr(8, 2), 10);
        var min = parseInt(str.substr(10, 2), 10);
        var sec = parseInt(str.substr(12, 2), 10);
        return new Date(y, m, d, h, min, sec);
    }

    if($("#eventWinnerWrap").length == "0"){
        $(".fr-view table").prevAll(".boardTitBg").remove().end().prevAll().find(".boardTitBg").remove();
        $(".fr-view table").prevAll("#boardTit").remove().end().prevAll().find("#boardTit").remove();
        $(".fr-view table").prevAll("pre").remove().end().prevAll().find("pre").remove();
        $(".fr-view").find("table").remove();
    }else{
        // 3. UTC to KST (UTC + 9시간)
        var YG_KR_TIME_DIFF = 9 * 60 * 60 * 1000;
        var YG_kr_YG_curr =  new Date(utc + (YG_KR_TIME_DIFF));  
        var YG_getDate = YG_formatDate(YG_kr_YG_curr);
        var _optDateChk = $("#eventWinnerWrap").attr("starttime"),
            givenDate = new Date(_optDateChk),
            winnerLimitTime =  new Date(givenDate.getTime() + 7 * 24 * 60 * 60 * 1000),
            YG_dateNow = parseDate(YG_getDate);   
        console.log(winnerLimitTime);


        if ( YG_dateNow >= winnerLimitTime )  { 
            console.log("7일지난 게시물");
            $(".fr-view table").prevAll(".boardTitBg").remove().end().prevAll().find(".boardTitBg").remove();
            $(".fr-view table").prevAll("#boardTit").remove().end().prevAll().find("#boardTit").remove();
            $(".fr-view table").prevAll("pre").remove().end().prevAll().find("pre").remove();
            $(".fr-view").find("table").remove();
        }else{
            console.log("7일 안지난 게시물임");
        }


    }


});
