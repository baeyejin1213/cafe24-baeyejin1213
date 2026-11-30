var userAgent = navigator.userAgent.toLowerCase();
var isInApp = userAgent.includes("cafe24plus");
var body = document.querySelector('body');
if (isInApp) {
} else {
    body.classList.add('chatWebType');
}

// 현재 URL 및 도메인 가져오기
var currentURL = window.location.href;
var absoluteDomain = new URL(currentURL).origin;

// HTML 요소 가져오기
const chatContentWrapiframe = document.getElementById('chatContentWrap-iframe');
const chatBtn = document.getElementById('chatBtn');
const viewElement = chatBtn.querySelector('.view');
const closeElement = chatBtn.querySelector('.close');
const closeBtn = document.getElementById('fixedCloseButton');
const chatContentWrap = document.getElementById('chatContentWrap');

// 현재 페이지의 레퍼러를 가져오기
var chkReferrer = document.referrer;
// xans-layout-statelogon 클래스를 가진 모든 요소 가져오기
var logOnClass = document.getElementsByClassName("xans-layout-statelogon");

// 클래스를 가진 요소의 개수 확인
var logOnClassChk = logOnClass.length;
var chatText = document.getElementById('chatbot-text');
var intervalId = setInterval(function() {
    chatText.classList.toggle("on");
}, 5000);
var chatFadeEffect = true;
document.addEventListener('DOMContentLoaded', function() {
    chatBtn.style.opacity = 1;
    setTimeout(function() {
        chatBtn.classList.remove("on");

        chatText.addEventListener("mouseover", function() {
            clearInterval(intervalId);
        });
        chatText.addEventListener("mouseout", function() {
            intervalId = setInterval(function() {
                if (chatBtn.classList.contains("before") && chatFadeEffect) {
                    chatText.classList.toggle("on");
                }
            }, 5000);
        });

    }, 3000); 
});

var chatReturnFalse = true;
// 클릭 이벤트 리스너 등록
chatBtn.addEventListener('click', function () {
    var chatContentWrapiframe = document.getElementById('chatContentWrap-iframe');
    if (chatContentWrapiframe && chatContentWrapiframe.src !== '' && chatReturnFalse) {
        loadchatbot();
        if (viewElement.classList.contains('chatIcoOff')) {
            // 클래스 제거 및 추가
            chatBtn.classList.remove("on");
            viewElement.classList.remove('chatIcoOff');
            viewElement.classList.add('chatIcoOn');
            closeElement.classList.remove('chatCloseOff');
            closeElement.classList.add('chatCloseOn');
            chatBtn.classList.add('active');
            chatBtn.classList.remove('before');
            // 클래스 제거
            document.body.classList.add('chatScrollHidden');
            chatContentWrap.classList.remove('chatFrameHidden');
            chatContentWrap.classList.add('active');
            chatText.classList.remove("on");
            clearInterval(intervalId);
        } else {
            // 클래스 제거 및 추가
            viewElement.classList.remove('chatIcoOn');
            viewElement.classList.add('chatIcoOff');
            closeElement.classList.remove('chatCloseOn');
            closeElement.classList.add('chatCloseOff');
            chatBtn.classList.remove('active');
            chatBtn.classList.add('before');
            // 클래스 추가
            document.body.classList.remove('chatScrollHidden');
            chatContentWrap.classList.add('chatFrameHidden');
            chatContentWrap.classList.remove('active');
            intervalId = setInterval(function() {
                if (chatBtn.classList.contains("before")) {
                    chatText.classList.toggle("on");
                }
            }, 5000);
        }
        chatContentWrapiframe.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('bot-loading-wrap').style.opacity = "0";
                document.getElementById('bot-loading-wrap').remove();
                chatContentWrapiframe.style.opacity = "1";
            }, 1500); 
        });
    }else{
        if (viewElement.classList.contains('chatIcoOff')) {
            // 클래스 제거 및 추가
            viewElement.classList.remove('chatIcoOff');
            viewElement.classList.add('chatIcoOn');
            closeElement.classList.remove('chatCloseOff');
            closeElement.classList.add('chatCloseOn');
            chatBtn.classList.add('active');
            chatBtn.classList.remove('before');
            // 클래스 제거
            document.body.classList.add('chatScrollHidden');
            chatContentWrap.classList.remove('chatFrameHidden');
            chatContentWrap.classList.add('active');
            chatText.classList.remove("on");
            clearInterval(intervalId);
        } else {
            // 클래스 제거 및 추가
            viewElement.classList.remove('chatIcoOn');
            viewElement.classList.add('chatIcoOff');
            closeElement.classList.remove('chatCloseOn');
            closeElement.classList.add('chatCloseOff');
            chatBtn.classList.remove('active');
            chatBtn.classList.add('before');

            // 클래스 추가
            document.body.classList.remove('chatScrollHidden');
            chatContentWrap.classList.add('chatFrameHidden');
            chatContentWrap.classList.remove('active');
            intervalId = setInterval(function() {
                if (chatBtn.classList.contains("before")) {
                    chatText.classList.toggle("on");
                }
            }, 5000);
        }
    }

    chatFadeEffect = false;
});

closeBtn.addEventListener('click', function () {
    viewElement.classList.remove('chatIcoOn');
    viewElement.classList.add('chatIcoOff');
    closeElement.classList.remove('chatCloseOn');
    closeElement.classList.add('chatCloseOff');
    chatBtn.classList.remove('active');
    chatBtn.classList.add('before');
    document.body.classList.remove('chatScrollHidden');
    chatContentWrap.classList.add('chatFrameHidden');
    chatContentWrap.classList.remove('active');
    clearInterval(intervalId);
});

window.onload = function() {
    var currentURL = window.location.href;
    if (currentURL.endsWith("index.html")) {
        if (chkReferrer.indexOf("/exec/front/Member/login/") !== -1 && logOnClassChk > 0) {
            loadchatbot();
            chatBtn.classList.remove("on");
            viewElement.classList.remove('chatIcoOff');
            viewElement.classList.add('chatIcoOn');
            closeElement.classList.remove('chatCloseOff');
            closeElement.classList.add('chatCloseOn');
            chatBtn.classList.add('active');
            chatBtn.classList.remove("on");
            chatContentWrap.classList.add('active');
            chatBtn.classList.remove('before');
            document.body.classList.add('chatScrollHidden');
            chatContentWrap.classList.remove('chatFrameHidden');
            chatBtn.style.opacity = 1;
            chatText.classList.remove("on");
            clearInterval(intervalId);

            chatContentWrapiframe.addEventListener('load', function() {
                setTimeout(function() {
                    document.getElementById('bot-loading-wrap').style.opacity = "0";
                    document.getElementById('bot-loading-wrap').remove();
                    chatContentWrapiframe.style.opacity = "1";
                }, 1500); 
            });

        }
    }
};


function loadchatbot(){
    var chatboturl = "/chat/chat.html";
    document.getElementById('chatContentWrap-iframe').setAttribute('src', chatboturl);
    chatReturnFalse = false;
}