$(function(){

	//마우스 우클릭을 했을때 브라우저 기본 이벤트 제어 (우클릭 방지)
	if (window.addEventListener) {
		window.addEventListener('contextmenu', function(e) { try { if (typeof e != 'undefined') { e.preventDefault(); return false; } else { return false; }} catch(e) {} } , false);
	} else {
		window.attachEvent('oncontextmenu', function(e) { try { if (typeof e != 'undefined') { e.preventDefault(); return false; } else { return false; }} catch(e) {} } );
	}

	//클릭 이벤트핸들러
	var handlemouseEvent = function(e) {

		try {

			if (typeof e == 'undefined') {
				if (window.event.button && window.event.button == "2") {

					return false;
				}
			} else if ((e.which && e.which == 3) || (e.button && e.button == 2)) {

				e.preventDefault();
				return false;
			} else if (e.keyCode == 123) { //F12
			
				e.preventDefault();
				return false;
			}else if(e.keyCode == 73){ // ctrl+shift+i
				
				e.preventDefault();
				return false;
			}

		} catch (e) {

		}
	};
	window.onkeydown = handlemouseEvent;
	window.onkeyup = handlemouseEvent; 
});