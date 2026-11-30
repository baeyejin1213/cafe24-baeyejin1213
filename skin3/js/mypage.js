
jQuery(document).ready(function() {



    myAjaxChk();    
    function myAjaxChk() {    
        $.ajax({
            type : "GET", 
            url : "/member/modify.html",
            dataType : "text",
            context: this, 
            success : function(Parse_data){
                var ajaxSummary = $(Parse_data).find('.add-form label');
                var ajaxSummary2 = $(Parse_data).find('.ISEGYE input').val();
                console.log(ajaxSummary2);
                if(ajaxSummary2.length > 0){
                    $("#mypageHeader .leftMH .info .myFan div").after("<div style='font-size: 16px;margin-top: 8px;font-weight: bold;'>예매번호 : "+ajaxSummary2+"</div>");
                }
                ajaxSummary.each(function(){
                    var myArtistClass = $(this).find("input[type='radio']:checked").val();
                   
                    if( myArtistClass=="NEW" ){
                        $("#mypage_img").attr("src","/web/2023/ARTIST/NEW.png");
                        $("#artistNm").text("NEW");
                    }else if(myArtistClass=="BIGBANG"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/BIGBANG.png").css("margin-top","-15px");
                        $("#artistNm").text("BIGBANG");
                    }else if(myArtistClass=="SECHSKIES"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/EUNJIWON.png");
                        $("#artistNm").text("EUN JIWON");
                    }else if(myArtistClass=="EUN JIWON"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/EUNJIWON.png");
                        $("#artistNm").text("EUN JIWON");
                    }else if(myArtistClass=="YG FAMILY"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/YGFAMILY.png").css("margin-top","-45px");
                        $("#artistNm").text("YG FAMILY");
                    }else if(myArtistClass=="WINNER"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/WINNER.png").css("margin-top","-45px");
                        $("#artistNm").text("WINNER");
                    }else if(myArtistClass=="BLACKPINK"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/BLACKPINK.png").css("margin-top","-45px");
                        $("#artistNm").text("BLACKPINK");
                    }else if(myArtistClass=="AKMU"){
                        $("#mypage_img").attr("src","/web/2023/ARTIST/AKMU.jpg");
                        $("#artistNm").text("AKMU");
                    }else if(myArtistClass=="TREASURE"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/TREASURE.png").css("margin-top","-40px");
                        $("#artistNm").text("TREASURE");
                    }else if(myArtistClass=="SOMI"){
                        $("#mypage_img").attr("src","/web/2023/ARTIST/SOMI.jpg");
                        $("#artistNm").text("SOMI");
                    }else if(myArtistClass=="KRUNK"){
                        $("#mypage_img").attr("src","/web/2023/ARTIST/KRUNK.jpg");
                        $("#artistNm").text("KRUNK"); 
                    }else if(myArtistClass=="BABYMONSTER"){
                        $("#mypage_img").attr("src","/web/2026/ARTIST/BABYMONSTER.png").css("margin-top","-40px");
                        $("#artistNm").text("BABYMONSTER");    
                    }else if(myArtistClass=="OTHERS"){
                        $("#mypage_img").attr("src","/web/2023/ARTIST/YOO SEUNG HO.jpg");
                        $("#artistNm").text("OTHERS");
                    }

                });
            }
        });
    }    


});

