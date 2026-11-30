$(document).ready(function() {
    $(".sidePanelBtn").click(function(){
        $(".boardPanel").toggleClass("open");
        $(this).toggleClass("open");
        if($(".boardPanel").hasClass("open")){
            $(".sidePanelBtn").text("이벤트 도우미 닫기");
            $("#black_mask").fadeIn("slow");
        }else{
            $(".sidePanelBtn").text("이벤트 도우미 열기");
            $("#black_mask").fadeOut("slow");
        }
    });
    
    $("#black_mask").click(function(){
    	 $(".boardPanel").toggleClass("open");
        $(this).toggleClass("open");
        if($(".boardPanel").hasClass("open")){
            $(".sidePanelBtn").text("이벤트 도우미 닫기");
            $("#black_mask").fadeIn("slow");
        }else{
            $(".sidePanelBtn").text("이벤트 도우미 열기");
            $("#black_mask").fadeOut("slow");
        }
    });
});