$(document).ready(function(){


    function randomYoutube(){
        var youtubeSrc = new Array();
        youtubeSrc[0] = "https://www.youtube.com/embed/?controls=0";
        youtubeSrc[1] = "https://www.youtube.com/embed/?controls=0";
        var ranSrc = Math.floor(Math.random()*youtubeSrc.length);
        $('.randomYoutube iframe').attr('src' , youtubeSrc[ranSrc]);

    }
    randomYoutube();




});


