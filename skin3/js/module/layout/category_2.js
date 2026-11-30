/**
 * 카테고리 마우스 오버 이미지
 * 카테고리 서브 메뉴 출력
 */

$(document).ready(function(){

    var methods = {
        aCategory    : [],
        aSubCategory : {},

        get: function()
        {
			 var sPntNo = new Array();	//대메뉴 카테고리 번호 배열
			 var ssPntNo = new Array();


             $.ajax({
                url : '/exec/front/Product/SubCategory',
                dataType: 'json',
                success: function(aData) {

                    if (aData == null || aData == 'undefined') return;
                    for (var i=0; i<aData.length; i++)
                    {
                        var sParentCateNo = aData[i].parent_cate_no;
						if(sParentCateNo == 1) {
							ssPntNo.push(aData[i].cate_no);
						}

                        if (!methods.aSubCategory[sParentCateNo]) {
                            methods.aSubCategory[sParentCateNo] = [];
							if(sParentCateNo != 1) {
								sPntNo.push(sParentCateNo);
							}
                        }

                        methods.aSubCategory[sParentCateNo].push( aData[i] );
						
                    }
					
					//대메뉴 카테고리 번호 배열수 만큼 포문을 돌려 하위메뉴 생성

					for(var j=0; j <sPntNo.length; j++) {
						methods.show('', sPntNo[j], j);
					}
					
                }
            });
        },

        getParam: function(sUrl, sKey) {

            var aUrl         = sUrl.split('?');
            var sQueryString = aUrl[1];
            var aParam       = {};

            if (sQueryString) {
                var aFields = sQueryString.split("&");
                var aField  = [];
                for (var i=0; i<aFields.length; i++) {
                    aField = aFields[i].  split('=');
                    aParam[aField[0]] = aField[1];
                }
            }
            return sKey ? aParam[sKey] : aParam;
        },


        show: function(overNode, iCateNo, cnt) {
			
			if (methods.aSubCategory[iCateNo].length == 0) {
                return;
            }
		
			var aHtml = [];
			var $bn_img = $('.category_bn > li');
			var _idx = $('.cate_wrap > li').index($('.cate_wrap').find('.cli[data-param$="=' + iCateNo + '"]'));
			
			aHtml.push('<div class="inner"><div class="depth2Area"><ul>');
			$(methods.aSubCategory[iCateNo]).each(function() {
				aHtml.push('<li><a href="/'+this.design_page_url+this.param+'">'+this.name+'</a></li>');
			});
			aHtml.push('</ul></div><div class="cbn topArtist">' + $bn_img.eq(_idx).html() + '</div></div>');
					
			//하위 메뉴 생성 시 li 아이디별로 넣어주기
			overNode = $('#cateList_'+iCateNo);

			$('<div class="depthArea depList"></div>')
				.appendTo(overNode)
				.html(aHtml.join(''));

/*
			//마우스 오버에 대한 스크립트이므로 주석
            var offset = $(overNode).offset();
            $('<div class="sub-category"></div>')
                .appendTo(overNode)
                .html(aHtml.join(''))
                .find('li').mouseover(function(e) {
                    $(this).addClass('over');
                }).mouseout(function(e) {
                    $(this).removeClass('over');
                });
	*/

        },

        close: function() {
            $('.sub-category').remove();
        }
    };

    methods.get();

/*
	//마우스 오버에 대한 스크립트이므로 주석
    $('.xans-layout-category li').mouseenter(function(e) {
          var $this = $(this).addClass('on'),
            iCateNo = Number(methods.getParam($this.find('a').attr('href'), 'cate_no'));

          if (!iCateNo) {
               return;
          }
          methods.show($this, iCateNo);
     }).mouseleave(function(e) {
        $(this).removeClass('on');

          methods.close();
     });

	 */
});
