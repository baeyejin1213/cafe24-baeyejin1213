/* 현재시간 구하기 */
function formatDate(date) {
    var m = date.getMonth()+1;
    var d = date.getDate();
    var h = date.getHours();
    var i = date.getMinutes();
    var s = date.getSeconds();
    return ""+date.getFullYear()+(m>9?m:'0'+m)+(d>9?d:'0'+d)+(h>9?h:'0'+h)+(i>9?i:'0'+i)+(s>9?s:'0'+s);

}

/* 시간예약 첫째 - 예약시간동안만 슬라이드 노출 */
var startdate = "20220824110000";   // slide1 시작예약시간
var enddate = "20220907235959";   // slide1 종료예약시간    
var removeSlideNumber = document.getElementsByClassName("event_slide").length;  // 시간예약 ★첫째★ 빼고 싶은 슬라이드 ID 번호

console.log(removeSlideNumber);


/*현재시간구하기*/
var getDate = formatDate(new Date());
if(removeSlideNumber > 0){


    /*배너 변경하기*/
    if ( (getDate <= startdate)  ||  (getDate >= enddate) )  {

        var list = document.getElementsByClassName("event_slide");
        for(var i = list.length - 1; 0 <= i; i--)
            if(list[i] && list[i].parentElement)
            list[i].parentElement.removeChild(list[i]);

    };

}