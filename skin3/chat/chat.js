//색상타입 가져오는 코드 추가

(function(CAFE24API) {
    // CAFE24API 객체를 통해 SDK 메소드를 사용할 수 있습니다.

})(CAFE24API.init({
    client_id : 'FlnnSrqCExaueUaVVgQWvA',  // 사용할 앱의 App Key를 설정해 주세요.
    version : '2022-12-01'   // 적용할 버전을 설정해 주세요.
}));




// 샵넘버 가져오기
var shop_no  = CAFE24API.SHOP_NO;



// 몰아이디 가져오기
var mall_id  = CAFE24API.MALL_ID;
var theme_color;
var xhr = new XMLHttpRequest();

// API URL 설정
var apiURL = "https://mi-chatbot-app.cafe24.com/cogi/chatbot/get_projectID?mall_id="+mall_id+"&shop_no="+shop_no; 
// 요청 설정
xhr.open("GET", apiURL, false);  // 마지막 파라미터는 비동기 여부 (true: 비동기, false: 동기)

// 응답 처리
xhr.onreadystatechange = function () {
 
        if (xhr.status === 200) {
            // API 응답이 성공한 경우
            var response = JSON.parse(xhr.responseText);  // 응답 데이터 파싱
            // 응답 데이터를 사용하여 원하는 작업 수행
            // 실제 응답 데이터를 가져올 필요에 따라 수정
            theme_color = response.theme_color;

            // 오른쪽 : Right, 왼쪽 :Left , 아예 값이 없을때는 빈값
            iconPosition = response.chat_location;
            // 보임 : showY  안보임:showN, 아예 값이 없을때는 빈값
            iconShow = response.iconShow;

            // language_Code 가져오기
            // US, JP, CN ,TW
            language_code = response.language_code;
            chat_show = response.chat_show;

            console.log("요기" + chat_show);

            var chatPosition;
            var chatTextShow;
            var chat_bg_color01;
            var chat_bg_color02;
            var chat_Intro_text;
            var chat_Intro_width;
            var chat_display;

            if (chat_show === "Y") {
                chat_display = "flex";
            } else {
                chat_display = "none";
            }
            if (language_code === "US") {
                chat_Intro_text = "NEED ANY HELP?";
                chat_Intro_width = "190px";
            } else if (language_code === "JP") {
                chat_Intro_text = "お問い合わせはこちら！";
                chat_Intro_width = "240px";
            } else if (language_code === "CN") {
                chat_Intro_text = "需要帮助吗？";
                chat_Intro_width = "170px";
            } else if (language_code === "TW") {
                chat_Intro_text = "需要幫助嗎？";
                chat_Intro_width = "170px";
            } else {
                chat_Intro_text = "궁금한게 있으시면 챗봇을 눌러주세요!";
                chat_Intro_width = "300px";
            }

            if (iconPosition === "Right") {
                chatPosition = "@media only screen and (max-width: 768px) {"+"\n"+
                    "#chatbot-container{display:" + chat_display + ";position: fixed; z-index:100; align-items: center;width:60px!important;height:60px!important;cursor:pointer!important;box-shadow:0 0 10px rgba(0,0,0,0);box-shadow:0 0 4px rgba(0,0,0,.14),0 4px 8px rgba(0,0,0,.28)!important;transition:all ease-in-out 200ms;border-radius:50px!important;box-sizing:border-box; bottom: 30px !important; right: 15px !important;}" +
                    "}"+
                    "\n"+
                    "@media only screen and (min-width: 768px) {"+"\n"+
                    "#chatbot-container{display:" + chat_display + ";position: fixed; z-index:100; align-items: center;width:60px!important;height:60px!important;cursor:pointer!important;box-shadow:0 0 10px rgba(0,0,0,0);box-shadow:0 0 4px rgba(0,0,0,.14),0 4px 8px rgba(0,0,0,.28)!important;transition:all ease-in-out 200ms;border-radius:50px!important;box-sizing:border-box; bottom: 20px !important; right: 30px !important;}" +
                    "}"+
                    "\n"+
                    "#chatbot-container .txt-wrap{display:flex;position:absolute;right:0;top:0;width:58px;height:62px;overflow:hidden;border-radius:500px;transition:all .5s ease-in-out;align-items:center;z-index:1;opacity:0}" +
                    "#chatbot-container .txt-wrap .tit{display:block;position:absolute;width:" + chat_Intro_width + ";padding:5px 58px 5px 20px;font-size:14px;color:#fff;line-height:18px;font-weight:400;box-sizing:border-box;text-align:left!important;white-space:normal;letter-spacing:-.05em}";
            } else {
                chatPosition = "@media only screen and (max-width: 768px) {"+"\n"+
                    "#chatbot-container{display:" + chat_display + ";position: fixed; z-index:100; align-items: center;width:60px!important;height:60px!important;cursor:pointer!important;box-shadow:0 0 10px rgba(0,0,0,0);box-shadow:0 0 4px rgba(0,0,0,.14),0 4px 8px rgba(0,0,0,.28)!important;transition:all ease-in-out 200ms;border-radius:50px!important;box-sizing:border-box;bottom: 30px !important; left: 15px !important;}" +
                    "}"+
                    "\n"+
                    "@media only screen and (min-width: 768px) {"+"\n"+
                    "#chatbot-container{display:" + chat_display + ";position: fixed; z-index:100; align-items: center;width:60px!important;height:60px!important;cursor:pointer!important;box-shadow:0 0 10px rgba(0,0,0,0);box-shadow:0 0 4px rgba(0,0,0,.14),0 4px 8px rgba(0,0,0,.28)!important;transition:all ease-in-out 200ms;border-radius:50px!important;box-sizing:border-box;bottom: 20px !important; left: 30px !important;}" +
                    "}"+
                    "\n"+
                    "#chatbot-container .txt-wrap{display:flex;position:absolute;left:0;top:0;width:58px;height:62px;overflow:hidden;border-radius:500px;transition:all .5s ease-in-out;align-items:center;z-index:1;opacity:0}" +
                    "#chatbot-container .txt-wrap .tit{display:block;position:absolute;width:" + chat_Intro_width + ";text-align:right;padding:5px 20px 5px 58px;font-size:14px;color:#fff;line-height:18px;font-weight:400;box-sizing:border-box;white-space:normal;letter-spacing:-.05em}";
            }

            if (iconShow === "showN") {
                chatTextShow = "#chatbot-container .txt-wrap{display:none !important;}#chatbot-text{display:none !important;}#chatbot-icon{display:block !important;}"
            }else{
                chatTextShow = "";
            }


            if (theme_color == "themeA") {
                chat_bg_color01 = "background:#685FA8;";
                chat_bg_color02 = "background-color:rgba(104,95,168,0.6);";
            } else if (theme_color == "themeB") {
                chat_bg_color01 = "background:#f3544f;";
                chat_bg_color02 = "background-color:rgba(243,84,79,0.6);";
            } else if (theme_color == "themeC") {
                chat_bg_color01 = "background:#0381bc";
                chat_bg_color02 = "background-color:rgba(3,129,188,0.6);";
            }

            var chatCssAdd = "#chatbot-text{display:none;margin:0 auto;width:40px!important;height:40px!important;" + chat_bg_color01 + "border-radius:50px;font-size:10px;color:#fff;z-index:9;text-align:center;transition:all .5s ease-in-out;line-height:40px;font-size:14px;font-weight:700}"
                + "#chatbot-container{" + chat_bg_color01 + "}"
                + "#chatbot-container .txt-wrap{" + chat_bg_color02 + "}"
                + "#chatbot-container.on #chatbot-text,#chatbot-container:hover #chatbot-text{display:block}"
                + "#chatbot-container.on #chatbot-icon,#chatbot-container:hover #chatbot-icon{display:none}"
                + "#chatbot-container.on .txt-wrap,#chatbot-container:hover .txt-wrap{width:" + chat_Intro_width + ";max-width:100vw;transition:all .5s ease-in-out;opacity:1}"
                + "#chatbot-container:hover .txt-wrap{opacity:1}"
                + "#chatbot-icon{-webkit-animation:parlor-button-animation 5s infinite;animation:parlor-button-animation 5s infinite;-webkit-animation-delay:1.5s;animation-delay:1.5s;margin:0 auto;width:44px!important;height:44px!important;transition:all .5s ease-in-out}"
                + "@keyframes parlor-button-animation {"
                + "    5%{transform:scale(1)}"
                + "    13%{transform:scale(1.1)}"
                + "    16%{transform:scale(0.9)}"
                + "    20%{transform:scale(1)}"
                + "}";

            // 여기에 원하는 동작을 추가
            console.log(theme_color);
            if (theme_color == "themeA") {
                // 아이콘 및 텍스트 컨테이너를 문서에 추가
                document.body.insertAdjacentHTML('beforeend', "<style>" + chatPosition + chatCssAdd + chatTextShow +"\n"+
                    " @import url('https://fonts.googleapis.com/earlyaccess/notosanskr.css');" +"\n"+
                    "#chatbot-text,#chatbot-container .txt-wrap .tit{  font-family: 'Noto Sans KR', sans-serif !important;}"+"\n"+
                    "</style>" +"\n"+
                    "<div id='chatbot-container' class='on'>" +
                    " <div class='txt-wrap' onclick='openPopup()'><span class='tit' id='cbMsgNew'>" + chat_Intro_text + "</span></div>" +
                    " <img id='chatbot-icon' src='https://stage.coginsight.net/secure/service/storage/a531260c-8055-4507-bb60-d91b124e1033' onclick='openPopup()' style='width: 50px; height: 50px; cursor: pointer; box-shadow: 0 0 10px rgba(0, 0, 0, 0);'>" +
                    " <div id='chatbot-text' onclick='openPopup()'>BOT</div>" +
                    "</div>"
                );
            } else if (theme_color == "themeB") {
                // 아이콘 및 텍스트 컨테이너를 문서에 추가
                document.body.insertAdjacentHTML('beforeend', "<style>" + chatPosition + chatCssAdd + chatTextShow +"\n"+
                    " @import url('https://fonts.googleapis.com/earlyaccess/notosanskr.css');" +"\n"+
                    "#chatbot-text,#chatbot-container .txt-wrap .tit{  font-family: 'Noto Sans KR', sans-serif !important;}"+"\n"+
                    "</style>" +"\n"+
                    "<div id='chatbot-container' class='on'>" +
                    " <div class='txt-wrap' onclick='openPopup()'><span class='tit' id='cbMsgNew'>" + chat_Intro_text + "</span></div>" +
                    " <img id='chatbot-icon' src='https://stage.coginsight.net/storage/01d0a7ab-ae9b-4cca-a0ba-870314bb402e' onclick='openPopup()' style='width: 50px; height: 50px; cursor: pointer; box-shadow: 0 0 10px rgba(0, 0, 0, 0);'>" +
                    " <div id='chatbot-text' onclick='openPopup()'>BOT</div>" +
                    "</div>"
                );
            } else if (theme_color == "themeC") {
                // 아이콘 및 텍스트 컨테이너를 문서에 추가
                document.body.insertAdjacentHTML('beforeend', "<style>" + chatPosition + chatCssAdd + chatTextShow +"\n"+
                    " @import url('https://fonts.googleapis.com/earlyaccess/notosanskr.css');" +"\n"+
                    "#chatbot-text,#chatbot-container .txt-wrap .tit{  font-family: 'Noto Sans KR', sans-serif !important;}"+"\n"+
                    "</style>" +"\n"+
                    "<div id='chatbot-container' class='on'>" +
                    " <div class='txt-wrap' onclick='openPopup()'><span class='tit' id='cbMsgNew'>" + chat_Intro_text + "</span></div>" +
                    " <img id='chatbot-icon' src='https://stage.coginsight.net/storage/79c5fd38-17c5-4898-bda8-244f079ff986' onclick='openPopup()' style='width: 50px; height: 50px; cursor: pointer; box-shadow: 0 0 10px rgba(0, 0, 0, 0);'>" +
                    " <div id='chatbot-text' onclick='openPopup()'>BOT</div>" +
                    "</div>"
                );
            }
        } else {
            // API 요청이 실패한 경우
            console.error("API error:", xhr.status, xhr.statusText);
        }
  
};


// 요청 보내기
xhr.send();





document.addEventListener("DOMContentLoaded", function() {
    setTimeout(function() {
        var chatbotContainer = document.getElementById("chatbot-container");
        chatbotContainer.classList.remove("on");
    }, 3000); // 3초 후에 실행
});

var popupWindow = "";
// 팝업을 띄우는 함수
function openPopup() {

    var icon = document.getElementById('chatbot-icon');
    var rect = icon.getBoundingClientRect();
    var x = window.screenX + rect.left;
    var y = window.screenY + rect.top;
    var currentURL = window.location.href;
    var absoluteDomain = new URL(currentURL).origin;

    if (popupWindow && !popupWindow.closed) {
        popupWindow.focus();
    } else {
        // 자식 윈도우 팝업을 엽니다.
        popupWindow = window.open(absoluteDomain+'/chat/chat.html', 'popup', 'width=450, height=800, top=' + y + ', left=' + x + ', scrolling=no');


    }


    // 팝업 창을 엽니다.
    //popupWindow = window.open('https://doroshglobaltest.cafe24.com/web/upload/appfiles/7aL7R1pfcaJbZPqO9z1liF/b5ddaf7eef5f154c5bdbf76c80ef1bb5.html', 'popup', 'width=450, height=700, top=' + y + ', left=' + x + ', scrolling=no');

    popupWindow.focus();
}


window.addEventListener("beforeunload", function() {
    localStorage.setItem('chatWindow', "N");
});

window.addEventListener('load', function () {


    var currentText = document.querySelectorAll('.xans-layout-statelogoff').length;
    var previousText = localStorage.getItem('previousText');
    var chatWindow = localStorage.getItem('chatWindow');


    if ( previousText != currentText) {
        console.log('텍스트가 변경되었습니다.');
        var icon = document.getElementById('chatbot-icon');
        var rect = icon.getBoundingClientRect();
        var x = window.screenX + rect.left;
        var y = window.screenY + rect.top;
        var currentURL = window.location.href;
        var absoluteDomain = new URL(currentURL).origin;


        if (chatWindow == "Y") {
            popupWindow = window.open(absoluteDomain+'/chat/chat.html', 'popup', 'width=450, height=800, top=' + y + ', left=' + x + ', scrolling=no');
        } 




        // 현재 텍스트를 웹 스토리지에 저장
        localStorage.setItem('previousText', currentText);

    } else {
        console.log('텍스트가 변경되지 않았습니다.');
    }
});
