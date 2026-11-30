

// 변수 초기화
let storedValue = localStorage.getItem('chatOpen') || 'N'; // 기존 저장된 값 불러오기, 없으면 'Y'로 초기화
// 현재 URL 및 도메인 가져오기
var currentURL = window.location.href;
var absoluteDomain = new URL(currentURL).origin;
console.log(storedValue);
// HTML 요소 가져오기
const chatContentWrapiframe = document.getElementById('chatContentWrap-iframe');
const chatBtn = document.getElementById('chatBtn');
const viewElement = chatBtn.querySelector('.view');
const closeElement = chatBtn.querySelector('.close');
const closeBtn = document.getElementById('fixedCloseButton');
const chatContentWrap = document.getElementById('chatContentWrap');
console.log('현재 저장된 값:', storedValue);
chatContentWrapiframe.addEventListener('load', function () {
      setTimeout(function() {
        var chatbotContainer = document.getElementById("chatBtn");
        chatbotContainer.classList.remove("on");
    }, 3000); // 3초 후에 실행
    if(storedValue == "Y"){



        chatBtn.classList.remove("on");
        setTimeout(function() {
            viewElement.classList.remove('chatIcoOff');
            viewElement.classList.add('chatIcoOn');

            closeElement.classList.remove('chatCloseOff');
            closeElement.classList.add('chatCloseOn');
            chatBtn.classList.add('active');
            chatBtn.classList.remove("on");
            chatContentWrap.classList.add('active');
            document.body.classList.add('chatScrollHidden');
            // 클래스 제거
            chatContentWrap.classList.remove('chatFrameHidden');

            chatBtn.style.opacity = 1;
        }, 1000); // 3초 후에 실행

    }else{
        chatBtn.style.opacity = 1;
        setTimeout(function() {

            chatBtn.classList.remove("on");
        }, 3000); // 3초 후에 실행
    }
});




// iframe 속성 변경
chatContentWrapiframe.src = absoluteDomain + '/chat/chat2.html';

// 클릭 이벤트 리스너 등록
chatBtn.addEventListener('click', function () {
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
        localStorage.setItem('chatOpen', "Y");
        chatContentWrap.classList.add('active');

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
        localStorage.setItem('chatOpen', "N");
        chatContentWrap.classList.remove('active');

    }



});

closeBtn.addEventListener('click', function () {
    viewElement.classList.toggle('chatIcoOff');
    viewElement.classList.toggle('chatIcoOn');

    closeElement.classList.toggle('chatCloseOff');
    closeElement.classList.toggle('chatCloseOn');
    chatBtn.classList.toggle('active');
    chatBtn.classList.toggle('before');
    chatContentWrap.classList.toggle('chatFrameHidden');
    localStorage.setItem('chatOpen', "N");
    chatContentWrap.classList.toggle('active');
    document.body.classList.remove('chatScrollHidden');
});