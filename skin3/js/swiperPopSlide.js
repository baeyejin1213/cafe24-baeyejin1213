var imgViewer = {
    init: function() {

        j1113('.paragraph_form_img .img').each(function(index, el) {
            j1113(this).find('img').on('click', function(e) {
                fnImgViewer(el);
                e.preventDefault();
            });
        });

    }
}

function fnImgViewer(me){
    var j1113parent = j1113(me).closest("section");
    var imgCount = j1113parent.find('.img').length;
    var idx = 0;

    j1113('#imgViewer').remove();
    j1113("body").append(j1113('<section><div class="inner"><a href="javascript:void(0);" class="close">Close</a><div class="count">1/'+imgCount+'</div><div id="imgViewSlider"></div></div></section>').prop({id:"imgViewer"}));

    j1113('#imgViewer .close').off().on('click', function(e) {
        e.preventDefault();
        j1113('#imgViewer').removeClass('show');
    });

    j1113parent.find('.img').each(function(index, el) {
        if(j1113(me).html() == j1113(el).html() ) idx = index;
        j1113('#imgViewSlider').append('<div class="item"><div class="img" oncontextmenu="return false" onselectstart="return false" ondragstart="return false" style="background-image:url('+j1113(this).find('img').attr('src')+')"></div><div class="caption">'+j1113(this).next('.caption').text()+'</div></div>');
    });


    j1113('#imgViewSlider').slick({
        infinite: true,
        arrows: false,
        dots: false,
        slidesToShow: 1,
        slidesToScroll: 1
    });

    j1113('#imgViewSlider').on('beforeChange', function(event, slick, currentSlide, nextSlide){
        j1113('#imgViewer .count').text((nextSlide+1)+'/'+imgCount);
    });


    j1113('#imgViewer').addClass('show');
    j1113('#imgViewSlider').slick('slickGoTo', idx, true);
    j1113(window).resize();


} 

var imgViewer = {
    init: function() {
        var imgCount = j1113('.paragraph_form_img .img').length;

        j1113('#imgViewer').remove();
        j1113("body").append(j1113('<section><div class="inner"><a href="javascript:void(0);" class="close">Close</a><div class="count">1/'+imgCount+'</div><div id="imgViewSlider"></div></div></section>').attr({id:"imgViewer"}));

        j1113('#imgViewer .close').click( function(e) {
            e.preventDefault();
            j1113('#imgViewer').removeClass('show');
        });

        j1113('.paragraph_form_img .img').each(function(index, el) {
            j1113('#imgViewSlider').append('<div class="item"><div class="img" oncontextmenu="return false" onselectstart="return false" ondragstart="return false" style="background-image:url('+j1113(this).find('img').attr('src')+')"></div><div class="caption">'+j1113(this).next('.caption').text()+'</div></div>');

            j1113(this).find('img').click( function(e) {
                e.preventDefault();
                j1113('#imgViewer').addClass('show');
                j1113('#imgViewSlider').slick('slickGoTo', index, true);
                j1113(window).resize();
            });
        });

        j1113('#imgViewSlider').slick({
            infinite: true,
            arrows: false,
            dots: false,
            slidesToShow: 1,
            slidesToScroll: 1
        });

        j1113('#imgViewSlider').on('beforeChange', function(event, slick, currentSlide, nextSlide){
            j1113('#imgViewer .count').text((nextSlide+1)+'/'+imgCount);
        });

    }
}



j1113(document).ready(function(){
    imgViewer.init();

    var imgSlider = new Swiper('.paragraph_form_img .imgSlider', {
        slidesPerView: 2,
        spaceBetween: 10,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

});