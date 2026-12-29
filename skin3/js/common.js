//window popup script
function winPop(url) {
    window.open(url, "popup", "width=300,height=300,left=10,top=10,resizable=no,scrollbars=no");
}
/**
 * document.location.href split
 * return array Param
 */
function getQueryString(sKey)
{
    var sQueryString = document.location.search.substring(1);
    var aParam       = {};

    if (sQueryString) {
        var aFields = sQueryString.split("&");
        var aField  = [];
        for(var i=0; i<aFields.length; i++){
            aField = aFields[i].split('=');
            aParam[aField[0]] = aField[1];            
        }
    }

    aParam.page = aParam.page ? aParam.page : 1;
    return sKey ? aParam[sKey] : aParam;
};

/**
  *  구매버튼
*/
var globalBuyBtnScrollFunc = function() {
    // 구매버튼 관련변수
    var sFixId = $('#orderFixItem').length > 0  ? 'orderFixItem' : 'fixedActionButton',
        $area = $('#orderFixArea'),
        $item = $('#' + sFixId + '').not($area);

    $(window).scroll(function(){
        try {
             // 구매버튼 관련변수
            var iCurrentHeightPos = $(this).scrollTop() + $(this).height() - 57,
                iButtonHeightPos = $item.offset().top;

            if (iCurrentHeightPos > iButtonHeightPos || iButtonHeightPos < $(this).scrollTop() + $item.height() + 57) {
                if (iButtonHeightPos < $(this).scrollTop() - $item.height() + 57) {
                    $area.addClass("on");
                } else {
                    $area.removeClass("on");
                }
            } else {
                $area.addClass("on");
            }
        } catch(e) { }
    });
};

$(function(){
    // tab
    $.eTab = function(ul) {
        $(ul).find('a').on('click', function() {
            var _li = $(this).parent('li').addClass('selected').siblings().removeClass('selected'),
                _target = $(this).attr('href'),
                _siblings = '.' + $(_target).attr('class');
            $(_target).show().siblings(_siblings).hide();
            return false
        });
    }
    if ( window.call_eTab ) {
        call_eTab();
    };
    globalBuyBtnScrollFunc();
});


/* 품절 옵션 : 목록엔 회색으로 남기고, 골라도 선택되지 않게 (상품 상세 · 장바구니 옵션 변경 · 옵션 선택 레이어) */
(function () {
    var SEL = 'select[product_type="product_option"], select[option_select_element]';
    var SOLD = /\[(품절|sold\s*out)\]/i;
    function json(v) {
        try { return (typeof v === 'string' ? JSON.parse(v) : v) || {}; } catch (e) { return {}; }
    }
    /* 재고 데이터(품목 코드 기준)로 먼저 보고, 없으면 옵션 글자의 [품절] · [SOLD OUT] */
    function isSoldout(opt) {
        if (!opt || opt.value === '*' || opt.value === '**') return false;
        var code = json(window.option_value_mapper)[opt.value] || opt.value;
        var d = json(window.option_stock_data)[code];
        if (d && (d.is_selling === 'F' || (d.use_stock && d.use_soldout === 'T' && Number(d.stock_number) <= 0))) return true;
        return SOLD.test(opt.textContent || '');
    }
    function target(e) {
        var t = e.target;
        return t && t.closest ? t.closest(SEL) : null;
    }
    /* 목록을 열 때 회색 표시 + 되돌릴 값 기억 (장바구니 팝업 · 2단 옵션은 나중에 새로 그려짐) */
    function ready(e) {
        var sel = target(e);
        if (!sel) return;
        Array.prototype.forEach.call(sel.options, function (o) { o.classList.toggle('opt_soldout', isSoldout(o)); });
        if (!isSoldout(sel.options[sel.selectedIndex])) sel.setAttribute('data-prev', sel.value);
    }
    ['mousedown', 'touchstart', 'focusin'].forEach(function (t) {
        document.addEventListener(t, ready, {capture: true, passive: true});
    });
    /* 캡처 단계라 카페24 옵션 스크립트보다 먼저 받아 막음 */
    document.addEventListener('change', function (e) {
        var sel = target(e);
        if (!sel || e.target !== sel) return;
        if (isSoldout(sel.options[sel.selectedIndex])) {
            e.stopImmediatePropagation();
            sel.value = sel.getAttribute('data-prev') || '*';
            if (sel.selectedIndex < 0) sel.value = '*';
            return;
        }
        sel.setAttribute('data-prev', sel.value);
    }, true);
})();
