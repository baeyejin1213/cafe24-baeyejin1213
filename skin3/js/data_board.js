$(document).ready(function(){
 
    var adminChk = $("#admin_id_chk").length;
    var _nowBoard = $(".titleArea h2").text();
    if(_nowBoard.indexOf("MY SELECT + VIDEO") != "-1" && adminChk == "0"){
        window.location.href="/index.html", '_blank';
    }
    adminChage('#admin_id_chk', function(){ 
        var _nowBoard = $(".titleArea h2").text();
        var noneUserID = $("#admin_id_chk").text();

        var noneUserID2 = $.trim(noneUserID);
        console.log(adminChk);
        console.log(_nowBoard);
        console.log(noneUserID2);
        console.log("asdasd");
        if((_nowBoard.indexOf("MY SELECT + VIDEO") != "-1" && noneUserID2 != "ygnext")){
            window.location.href="/index.html", '_blank';
        }else{
            $("body").css("opacity","1");
        }
    });



});

function adminChage(selector, callback) {
    var input = $(selector);
    var oldvalue = input.text();
    setInterval(function(){
        if (input.text()!=oldvalue){
            oldvalue = input.text();
            callback();
        }
    }, 100);
}
