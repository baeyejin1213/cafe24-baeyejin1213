$(document).ready(function(){



    $(".timeCheck").click(function(){
        var _winnerTime = $("#time").val();
        var _timeSet = _winnerTime.replace(/-/g, '/');
        var _timeSet2 = _timeSet.replace("T"," ");
        var _timeSetReal =_timeSet2+":00";
        var _winnerContents = $("#winnerContents").html();
        var _winnerTitle = $("#winnerTitle").val();

        var cloneWinner = 
            ' <div id="eventWinnerWrap" starttime="'+_timeSetReal+'">'+'\n'
        +     '<div class="boardTitBg">'+_winnerTitle+'</div>'+'<div style="height:20px"></div>'
        +_winnerContents+'</div>';
        
         var iframe = document.getElementById("content_IFRAME");
        // <iframe>의 contentWindow를 사용하여 내부 문서에 접근합니다.
        var iframeDocument = iframe.contentWindow.document;
        // 내부 문서에서 특정 요소를 찾거나 삽입합니다.
        var textElement = iframeDocument.getElementById("content_BODY");
          var targetTag = iframeDocument.getElementById('keyVisual');
        var appendTag =  iframeDocument.getElementById("eventWinnerWrap");
        if (appendTag) {
            appendTag.innerHTML = cloneWinner;
        }else{
        	targetTag.insertAdjacentHTML('afterend', cloneWinner);
        }
        // 텍스트 값을 삽입합니다.
        if (textElement) {
           
            textElement.focus();
            $(".btnSubmitFix").focus();
            setTimeout(function(){
                //BOARD_WRITE.form_submit('boardWriteForm');
            }, 500);


        } else {
            console.log("요소를 찾을 수 없음.");
        }

        
        
        console.log(cloneWinner);
    });
});