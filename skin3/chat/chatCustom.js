
if (document.getElementById('closeLoginBtn')) {
    document.getElementById('closeLoginBtn').addEventListener('click', function () {
        document.querySelector("#chatbot-box2 iframe").classList.add("hidden");
        document.querySelector("#chatbot-box2").classList.add("hidden");
        document.querySelector("#closeLoginBtn").classList.add("hidden");
        document.querySelector("#chatBackBtn").classList.add("hidden");
        var iframe = document.getElementById('chatLogin');

        // 아이프레임 내부에서 chatBoardRead 아이디를 가진 요소를 선택합니다.
        var iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
        var chatBoardRead = iframeDocument.getElementById('chatBoardRead');

        // 해당 요소의 src 속성을 비웁니다.
        chatBoardRead.src = "";

        // 해당 요소에 hidden 클래스를 추가합니다.
        chatBoardRead.classList.add("hidden");

        window.parent.parent.document.getElementById('fixedCloseButton').style.zIndex = '999';
    });
} 

if (document.getElementById('closeLoginBtn2')) {
    document.getElementById('closeLoginBtn2').addEventListener('click', function () {
        document.getElementById('chatbot-box3').style.display = 'none';
        window.parent.parent.document.getElementById('fixedCloseButton').style.zIndex = '999';
    });
}

/*
function onIframeLoad() {
    console.log("IFrame이 로드되었습니다.");
    openerChk(function(){ 
        console.log("로그인체크 완료");
        window.parent.location.reload();
    });
    function openerChk(callback) {
        var Iframe2 = document.getElementById('chatLogin');
        var childIframe1 = Iframe2.contentDocument.getElementById('loginChk').textContent;
        var loginReturnFalse = true;
        setInterval(function(){
            if (childIframe1.trim() == "로그인" && loginReturnFalse){
                callback();
                loginReturnFalse = false
            }

        }, 300);
    }
}
document.getElementById("chatLogin").addEventListener("load", onIframeLoad);
*/







