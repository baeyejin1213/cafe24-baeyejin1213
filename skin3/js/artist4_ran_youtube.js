$(document).ready(function(){


    function randomYoutube4(){
        var youtubeSrc = new Array();
        youtubeSrc[0] = "https://www.youtube.com/embed/zJVv4aOFHeQ?controls=0";
        youtubeSrc[1] = "https://www.youtube.com/embed/zJVv4aOFHeQ?controls=0";
        var ranSrc = Math.floor(Math.random()*youtubeSrc.length);
        $('.randomYoutube4 iframe').attr('src' , youtubeSrc[ranSrc]);

    }
    randomYoutube4();
    
    var mainLineRandom = Math.floor(Math.random() * $('.main_ran_line_banner li').length);
	$('.main_ran_line_banner li').hide().eq(mainLineRandom).show();

});


