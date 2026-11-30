$(document).ready(function(){
    var giftSlideChk = $(".giftEventWrap").length;
    if(giftSlideChk > 0){

        var $layer = $('#car'),
            $close = $layer.find('.close'),
            dimLayer = $('.dimAct');

        $('.quizLayerBtn').click(function() {
            if($layer.css("opacity") === "0"){  
                $('html, body').addClass('hidden2');
                $(".layer-popup").fadeIn("fast", function() {
                    $(this).addClass('show');
                });
            }  
        });

        $close.bind('click',function(){  
            if($layer.css("opacity") === "1"){  
                $('html, body').removeClass('hidden2');
                $(".layer-popup").fadeOut("fast", function() {
                    $(this).removeClass('show');
                });
            }  
            return false;    
        });  
    }




});


