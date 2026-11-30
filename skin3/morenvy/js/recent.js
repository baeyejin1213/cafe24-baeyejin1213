/* 최근 검색어 : 이 기기에만 저장, 화면에는 글자로만 그림 */
jQuery(function ($) {
    var KEY = 'recent_list';
    var MAX = 10;

    function read() {
        var raw = null;
        try { raw = localStorage.getItem(KEY); } catch (e) { return []; }
        if (!raw) return [];
        var list;
        try { list = raw.charAt(0) === '[' ? JSON.parse(raw) : raw.split(','); } catch (e) { list = []; }
        if (!$.isArray(list)) return [];
        return $.grep(list, function (v) { return typeof v === 'string' && $.trim(v) && v.length <= 50; }).slice(0, MAX);
    }
    function write(list) {
        try {
            if (list.length) localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
            else localStorage.removeItem(KEY);
        } catch (e) {}
    }

    function render() {
        var $ul = $('.search_box .recent_keyword > ul').empty();
        var list = read();
        if (!list.length) {
            $ul.append($('<p class="blank"></p>').text('최근 검색어가 없습니다.'));
            return;
        }
        $.each(list, function (i, word) {
            var $li = $('<li></li>');
            $('<a></a>').attr('href', '/product/search.html?keyword=' + encodeURIComponent(word)).text(word).appendTo($li);
            $('<button type="button" class="del"></button>').attr('data-word', word).text('삭제').appendTo($li);
            $ul.append($li);
        });
    }

    /* 검색 결과 페이지에서 지금 검색어 저장 */
    var now = $('.xans-product-searchdata .searchInput input[name="keyword"]').val() || '';
    if (!now && /\/product\/search\.html$/.test(location.pathname) && window.URLSearchParams) now = new URLSearchParams(location.search).get('keyword') || '';
    now = $.trim(now).replace(/\s+/g, ' ').slice(0, 50);
    if (now) {
        var list = $.grep(read(), function (v) { return v !== now; });
        list.unshift(now);
        write(list);
    }

    $(document).on('click', '.search_box .recent_keyword .del', function () {
        var word = $(this).attr('data-word');
        write($.grep(read(), function (v) { return v !== word; }));
        render();
    });
    $(document).on('click', '.search_box .recent_keyword h3 span', function () {
        write([]);
        render();
    });

    render();
});
/* 쿠키 스크립트 */
function setCookieCpa(cookie_name, cookie_value, expire_date) {
    var today = new Date();
    var expire = new Date();
    expire.setTime(today.getTime() + 3600000 * 24 * expire_date);
    cookies = cookie_name + '=' + cookie_value + '; path=/;';
    if (expire_date != 0) cookies += 'expires=' + expire.toGMTString();
    document.cookie = cookies;
}

function smdelCookieCpa(cookie_name) {
	var _today = new Date();
	var value = '';
	_today.setDate(_today.getDate() - 1);
	document.cookie = cookie_name + "=" + value + '; path=/;' + "; expires=" + _today.toGMTString();
}

function getCookiefss(name) {
    lims = document.cookie;
    var index = lims.indexOf(name + "=");
    if (index == -1) {
        return null;
    }
    index = lims.indexOf("=", index) + 1; // first character
    var endstr = lims.indexOf(';', index);
    if (endstr == -1) {
        endstr = lims.length; // last character
    }
    return unescape(lims.substring(index, endstr));
}