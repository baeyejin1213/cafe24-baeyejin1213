$(document).ready(function(){

    function randomYoutube7(){
        var youtubeSrc = new Array();
        youtubeSrc[0] = "https://www.youtube.com/embed/EtiPbWzUY9o?controls=0";
        youtubeSrc[1] = "https://www.youtube.com/embed/EtiPbWzUY9o?controls=0";
        var ranSrc = Math.floor(Math.random()*youtubeSrc.length);
        $('.randomYoutube7 iframe').attr('src' , youtubeSrc[ranSrc]);
    }
    randomYoutube7();




});


