$(document).ready(function() {    
    document.getElementById("allRefresh").addEventListener("click", function() {
        var divElement = document.getElementById('boardCopy');
        divElement.innerHTML = '';
    });
    document.getElementById("copyButton").addEventListener("click", function() {
        var divElement = document.getElementById('boardCopy');
        if (divElement) {
            var childNodes = divElement.childNodes;
            var allChildTagCount = 0;
            for (var i = 0; i < childNodes.length; i++) {
                var currentNode = childNodes[i];
                if (currentNode.nodeType === 1) {
                    allChildTagCount++;
                }
            }
            if(allChildTagCount > 0){
                var htmlContent = document.getElementById('boardCopy').outerHTML;
                var textarea = document.createElement('textarea');
                textarea.innerHTML = htmlContent;
                textarea.style.position = 'fixed';
                textarea.style.opacity = 0;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);

                alert("코드 복사완료");
            }else{
                alert("복사할 코드가 없습니다.");
            }
        }
    });

    document.getElementById("copyButton2").addEventListener("click", function() {
        var divElement = document.getElementById('boardCopy');
        if (divElement) {
            var childNodes = divElement.childNodes;
            var allChildTagCount = 0;
            for (var i = 0; i < childNodes.length; i++) {
                var currentNode = childNodes[i];
                if (currentNode.nodeType === 1) {
                    allChildTagCount++;
                }
            }
            if(allChildTagCount > 0){
                var iframe = $('#content_IFRAME', parent.document);
                var textElement = iframe.contents().find('#content_BODY');
                var htmlContent = document.getElementById('boardCopy').outerHTML;
                textElement.html(htmlContent);
                if (textElement) {
                    textElement.focus();
                    $(".btnSubmitFix").focus();
                    setTimeout(function(){
                        //BOARD_WRITE.form_submit('boardWriteForm');
                    }, 500);
                } else {
                    console.log("요소를 찾을 수 없음.");
                }
                $('.boardPanel', parent.document).removeClass("open");
                $('#black_mask', parent.document).fadeOut("slow");

                alert("코드 적용 완료");
            }else{
                alert("적용할 코드가 없습니다.");
            }
        }
    });
});

function addElement(){
    const addimg = document.createElement("img");
    addimg.src = getValue("src");
    addimg.id = 'keyVisual';
    addimg.style.display = 'block'; 	
    if(getValue("src").length > 0){
        document.getElementById("boardCopy").append(addimg);
    }else{
        alert("이미지 주소를 입력해 주세요.");
    }
}

function addElement2(){
    var type = getValue("tagName2");
    var newElement2 = create(type);
    var newElementBr = create("br");
    newElement2.id = 'boardTit';
    newElement2.innerText = getValue("innerText2");
    newElement2.style.color = getValue("fontColor2");
    newElement2.style.backgroundColor = getValue("bgColor2");
    newElement2.style.display = 'inline-block'; 	
    newElement2.style.fontSize = getValue("fontSize2") + "px";
    newElement2.style.marginTop = "40px";
    newElement2.style.marginBottom = "20px";
    newElement2.style.paddingTop = '5px';
    newElement2.style.paddingRight = '10px'; 
    newElement2.style.paddingBottom = '5px'; 
    newElement2.style.paddingLeft = '10px';
    if(getValue("innerText2").length > 0){
        document.getElementById("boardCopy").append(newElement2);
        document.getElementById("boardCopy").append(newElementBr);
    }else{
        alert("이벤트 서브 제목을 입력해 주세요.");
    }
}

function addElement3(){
    var type = getValue("tagName3");
    var newElement3 = create(type);
    newElement3.innerText = getValue("innerText3");
    newElement3.style.color = getValue("fontColor3");
    newElement3.style.fontSize = getValue("fontSize3") + "px";

    if(getValue("innerText3").length > 0){
        document.getElementById("boardCopy").append(newElement3);
    }else{
        alert("이벤트 내용을 입력해 주세요.");
    }
}

function addElement4(){
    var type = getValue("tagName4");
    var newElement4 = create(type);
    var newElement4_tit = create(type);
    newElement4.innerText = getValue("innerText4");
    newElement4.style.color = getValue("fontColor4");
    newElement4.style.fontSize = getValue("fontSize4") + "px";
    newElement4_tit.innerText = getValue("innerTit4");
    newElement4_tit.style.color = getValue("fontColor4");
    newElement4_tit.style.fontSize = getValue("fontSize4") + "px";
    newElement4.style.marginBottom = "30px";
    newElement4_tit.style.marginTop = "20px";
    newElement4_tit.style.marginBottom = "2px";
    if(getValue("innerText4").length > 0){
        document.getElementById("boardCopy").append(newElement4_tit);
        document.getElementById("boardCopy").append(newElement4);
    }else{
        alert("이벤트 유의사항을 입력해 주세요.");
    }
}

function addElement5(){
    var aTag = document.createElement('a');
    aTag.className = 'showPc';
    aTag.href =  getValue("shopLink");
    var imgTag = document.createElement('img');
    imgTag.src = 'https://ygselect.com/web/EVENT/button/shopnow_pc.jpg';
    aTag.appendChild(imgTag);

    var aTag2 = document.createElement('a');
    aTag2.className = 'showMo';
    aTag2.href = getValue("shopLink");
    var imgTag2 = document.createElement('img');
    imgTag2.src = 'https://ygselect.com/web/EVENT/button/shopnow_mobile.jpg';
    aTag2.appendChild(imgTag2);

    if(getValue("shopLink").length > 0){
        document.getElementById("boardCopy").appendChild(aTag);
        document.getElementById("boardCopy").appendChild(aTag2);
    }else{
        alert("샵나우 링크를 입력해 주세요.");
    }
}

function addElement6(){
    const addimg = document.createElement("img");
    addimg.src = getValue("src2");
    addimg.style.display = 'block'; 	
    addimg.style.marginBottom = getValue("imageMargin") + "px";
    if(getValue("src2").length > 0){
        document.getElementById("boardCopy").append(addimg);
    }else{
        alert("이미지 주소를 입력해 주세요.");
    }
}

function addElement0(){
    var type = getValue("tagName0");
    var newElement0 = create(type);
    var boardTitle = getValue("boardTitle");
    var boardDate1 = getValue("boardDate1").replace(/-/g, '.');
    var boardDate2 = getValue("boardDate2").replace(/-/g, '.');

    if(getValue("boardTitle").length > 0){
        if(boardDate1 && boardDate2){
            $('#subject', parent.document).val(boardTitle+"<span>"+boardDate1+" ~ "+boardDate2+"</span>");
            alert("설정되었습니다.");
        }else if(boardDate1 ){
            alert("종료 설정이 누락되었습니다.");
        }else if(boardDate2){
            alert("시작 설정이 누락되었습니다.");
        }else{
            $('#subject', parent.document).val(boardTitle);
            alert("설정되었습니다.");
        }

    }else{
        alert("이벤트 제목을 입력해 주세요.");
    }
}

function getValue(id){
    var value = document.getElementById(id).value;
    return value;
}

function create(type){
    return document.createElement(type);
}