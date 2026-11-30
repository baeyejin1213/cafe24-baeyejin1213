$(document).ready(function(){
    $(".timeCheck").click(function(){
        var _winnerTime = $("#time").val();
        var _timeSet = _winnerTime.replace(/-/g, '/');
        var _timeSet2 = _timeSet.replace("T"," ");
        var _timeSetReal =_timeSet2+":00";
        var _winnerContents = $("#winnerContents").html();
        var _winnerTitle = $("#winnerTitle").val();
        var iframe = document.getElementById("content_IFRAME");
        var iframeDocument = iframe.contentWindow.document;
        var textElement = iframeDocument.getElementById("content_BODY");
        var targetTag = iframeDocument.getElementById('keyVisual');
        var appendTag =  iframeDocument.getElementById("eventWinnerWrap");
        var appendStyle =  iframeDocument.getElementById("boardTit").cloneNode(true);
        var cloneWinner = 
            ' <div id="eventWinnerWrap" starttime="'+_timeSetReal+'">'+'\n'
        +     '<div id="boardTitBg"></div>'
        +_winnerContents+'</div>';

        if (appendTag) {
            appendTag.innerHTML = cloneWinner;
            appendStyle.textContent = _winnerTitle;
            iframeDocument.getElementById("boardTitBg").appendChild(appendStyle);
        }else{
            targetTag.insertAdjacentHTML('afterend', cloneWinner);
            appendStyle.textContent = _winnerTitle;
            iframeDocument.getElementById("boardTitBg").appendChild(appendStyle);
        }

        if (textElement) {
            textElement.focus();
            $(".btnSubmitFix").focus();
            setTimeout(function(){
                //BOARD_WRITE.form_submit('boardWriteForm');
            }, 500);
        } else {
            console.log("요소를 찾을 수 없음.");
        }
    });
});