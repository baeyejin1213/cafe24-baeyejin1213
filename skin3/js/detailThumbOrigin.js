$(document).ready(function(){
    var detailMainImg = $('.detail_main_img img').attr("src");
    $('.thumb-slide ul li').not('li.addImg1').find('img').attr("src", detailMainImg);
});