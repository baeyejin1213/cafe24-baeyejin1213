$(function(){
  var tries = 0;
  function run(){
    var $list = $('.prdList > li');
    if($list.length === 0 && tries < 20){ tries++; return setTimeout(run, 100); }
    $list.each(function(){
      var v = $(this).find('.description li[rel="검색미노출"]').text().split(':').pop().trim().toUpperCase();
      if(v === 'Y'){ $(this).hide(); }
    });
    var visible = $('.prdList > li:visible').length;
    if(visible === 0){
      $('.noData').removeClass('displaynone');
      $('.searchArea, .searchResult, .xans-search-paging').addClass('displaynone');
    }else{
      $('.noData').addClass('displaynone');
      $('.searchArea, .searchResult, .xans-search-paging').removeClass('displaynone');
    }
    $('.search-wrap').css('opacity','1');
  }
  run();
});