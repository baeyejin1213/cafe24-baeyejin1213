
$(document).ready(function(){

    $("#ec-product-searchdata-keyword,#keyword").change(function() {
        var upperCaseValue = $(this).val().toUpperCase();
        $(this).val(upperCaseValue);
    });
    
    jQuery(".spec").each(function() {
        var $spec = jQuery(this);
        var startDateStr = null;
        var endDateStr = null;

        $spec.find(".xans-record-").each(function() {
            var rel = jQuery(this).attr("rel");
            if (rel === "아이콘시작일") {
                startDateStr = jQuery(this).find("> span").text().trim();
            } else if (rel === "아이콘종료일") {
                endDateStr = jQuery(this).find("> span").text().trim();
            }
        });

        if (startDateStr && endDateStr) {
            var nowUtcTimestamp = new Date().getTime();

            var startYear = startDateStr.substring(0, 4);
            var startMonth = startDateStr.substring(4, 6);
            var startDay = startDateStr.substring(6, 8);
            var startDateKstTimestamp = new Date(startYear + '-' + startMonth + '-' + startDay + 'T00:00:00+09:00').getTime();

            var endYear = endDateStr.substring(0, 4);
            var endMonth = endDateStr.substring(4, 6);
            var endDay = endDateStr.substring(6, 8);
            var endDateKstTimestamp = new Date(endYear + '-' + endMonth + '-' + endDay + 'T23:59:59+09:00').getTime();

            if (nowUtcTimestamp >= startDateKstTimestamp && nowUtcTimestamp <= endDateKstTimestamp) {
                var $promotionDiv; 

                if ($spec.attr("rel") === "상세페이지추가항목") {
                    $promotionDiv = jQuery(".headingArea .icon");
                } else {
                    $promotionDiv = $spec.siblings("div.icon").find("div.promotion");
                }

                // 5. 타겟($promotionDiv)에 아이콘 추가
                if ($promotionDiv && $promotionDiv.length > 0) {
                    if ($promotionDiv.find('img[src*="custom_817061466766420"]').length === 0) {
                        $promotionDiv.append('<img src="/web/upload/custom_817061466766420.png" alt="">');
                    }
                }

            } else {
                console.log("기간 외 상품입니다 (한국 시간 기준).");
            }
        }
    });

    
var frmUrl = location.href;
var frmPath = location.pathname;
var frmSearch = location.search;
var frmPathSearch = location.pathname + location.search;
    
    var _videoChkLength = $(".videoCont").length;
	console.log(frmUrl);
    if(frmUrl.indexOf('board') != "-1" && frmUrl.indexOf('my_select_plus') == "-1" &&  _videoChkLength == "1"){
		console.log("없음ㄷㄷ");
        window.location.href="/index.html", '_blank';
    }
	/* 메인 : ALL ABOUT 더보기 
	$(".more-product-list").each(function(){	
		var _this = $(this);
		_this.find("li").slice(0, 25).show();		
		$(".more .btn_moreGray").click(function(){	
			_this.find("li:hidden").slice(0, 25).show();
			if ( _this.find("li:hidden").length == 0){	
				$(this).hide();
			}		
		});	
	});*/

	/* 상품 사용자추가 표시설정 : Flag icon */
	$(".mainProduct .mainList ul li .ico .tx, .xans-product-listnormal .prdList .thumbnail .prdImg .ico .tx").each(function(){
		if ( $(this).text().length > 0 ) {
			$(this).parent(".f-klre").css({"display":"block"});
		} else {
			$(this).parent(".f-klre").remove();
		}
	});

	/* 최상단 배너 */
	$("#topBanner").each(function(){
		if ( $(this).hasClass("xans-record-") ) {
			if ( $(this).find("div").hasClass(".bannermanage2-none-info") )	{
				$(this).remove();
			} else {
				$(this).addClass("on");
				$(this).find(".bnnr_bx").show();
			}
		} else {
			$(this).remove();
		}
	});

	$("#header .headerTop .topRight .langSel .defalutLang").click(function(){
		$(this).parent(".langBox").toggleClass("langOn");
	});


	/* 상단 검색창 */			
	$("#header .searchBox").each(function(){			
		var $this = $(this);		
		
		// : 배경 문구
		$(this).find("#keyword").focus(function(){		
			$this.find("fieldset").removeClass("on");	
		}).focusout(function(){		
			if(  $(this).val().length > 0 ){	
				$this.find("fieldset").removeClass("on");
			}else{	
				$this.find("fieldset").addClass("on");
			}	
		});
		// : 토글
		$("#header .headerGnb .rightMenu .searchToggle").click(function(){	
			if(  $this.find("#keyword").val().length > 0 ){	
				$this.find("fieldset").removeClass("on");
			}else{	
				$this.find("fieldset").addClass("on");
			}	
		});		
	});	
    
    /* 검색 페이지 : 검색 창 작동 멈춤 
	$(".search-wrap").each(function(){
		$("#header .headerGnb .inner .rightMenu ul li a.ico_search").remove();
	});
	*/

	/* 우측 퀵 */
	$("#quick").each(function(){
		//: 감춤
		if ( frmPath.match("/member/") || frmPath.match("/order/") || frmPath.match("/board/consult/") || frmPath.match("/board/urgency/") || frmPath.match("/artist_setting.html") || frmPath.match("/read.html") ) {
			$(this).css({"visibility":"hidden"});
		} else {
			$(this).css({"visibility":"visible"});
		}
		//: 최근 본 상품 개수
		$("#quick .viewList").each(function(){

			$("#quick .viewList .listSec > li").each(function(){
				var $moreBtn = $("#quick .viewList li.moreView");	
				if ( $("#quick .viewList .listSec > li").size() <= 4 ) {
					$moreBtn.hide();
				} else {
					$moreBtn.show();
					$moreBtn.click(function(e){
						e.preventDefault();	
						$("#quick .viewList .listSec > li:hidden").slice(0, 4).show();	
						if ($("#quick .viewList .listSec > li:hidden").length == 0){	
							$moreBtn.hide();
						}	
					});	
				}				
			});
			var moreCnt = $(this).find(".listSec").children("li:hidden").size();
			if ( moreCnt < 5 ) {
				$(this).find(".viewCount").html(moreCnt);
			} else {
				$("#quick .viewList .listSec > li.displaynone").remove();
				$(this).find(".viewCount").html(4);
			}
		});
	});


	/* 상품 목록 : 좌측 분류 select */
	$(".xans-product-menupackage .menuCategory > li").each(function(){
		if ( $(this).find("ul").length > 0 ) {
			$(this).addClass("on");
		}
		// 2차 분류
		$(".xans-product-menupackage .menuCategory > li > ul > li").each(function(){
			if ( $(this).hasClass("selected") == true ) {
				$(this).parent("ul").show().parent("li").addClass("selected");
			}	
		});
	});

	/* 상품 목록 : 좌측 분류 추가 링크 및 분류 감춤,표시 */						
	$("#productClass .path ol").each(function(i){
		
		var _cate = $(this).children("li").eq(1).find("a").text();
		var _left = $(".brandLeft");
		var _firstMenu = $(".brandLeft .first");
		//console.log(_cate);
		
		if ( _cate == "ARTIST" ) {

			// 좌측 카테고리 숨김처리
			//_left.remove();
			//$("#productClass .prd-list-wrap").css({"width":"100%"}).show();
			//$(".ec-base-product .prdList").removeClass("grid4").addClass("grid5");

			_left.show();
			$("#productClass .prd-list-wrap").show();
			_firstMenu.find(".artist").show().siblings("a").remove(); 
			if ( _firstMenu.find(".artist").attr("href") == frmPathSearch )	{
				_firstMenu.find(".artist").addClass("active");
			} else {
				_firstMenu.find(".artist").removeClass("active");
			}

		} else {

			_left.show();
			$("#productClass .prd-list-wrap").show();
			if ( _cate == "CATEGORY" ) {
				_firstMenu.find(".ygcategory").show().siblings("a").remove(); 
				if ( frmPath.match("ygcategory.html") )	{
					_firstMenu.find(".ygcategory").addClass("active");
				} else {
					_firstMenu.find(".ygcategory").removeClass("active");
				}
			} else if ( _cate == "SELECT" ) {
				$(".brandLeft .first").find(".allselect").show().siblings("a").remove();
				if ( frmPath.match("allselect.html") )	{
					_firstMenu.find(".allselect").addClass("active");
				} else {
					_firstMenu.find(".allselect").removeClass("active");
				}
			} else {
				_firstMenu.remove();
			}
		}
	});

	/* 상품 목록 : 더보기 */
	$(".xans-product-listnormal .prdList").each(function(){
		var slideNum = 100;
		if ( $(".xans-product-listnormal .prdList > li").length <= slideNum ) {
			$(".product-more").hide();
		} else {
			$(".product-more").show();
		}	
		$(".product-more > a").click(function(e){
			e.preventDefault();	
			$(".xans-product-listnormal .prdList > li:hidden").slice(0, slideNum).css({"display":"inline-block","opacity":"1"});

			var visibleLiCount = $(".xans-product-listnormal .prdList > li:visible").length;
			Cookies.set('listnormalCout', visibleLiCount ,{ expires: 1, path: '/' });			

			if ($(".xans-product-listnormal .prdList > li:hidden").length == 0){	
				$(".product-more").hide();
			} 
		});
		if( Cookies.get('listnormalCout') > 0 ){	
			var cookNum = Cookies.get('listnormalCout');
			$(".xans-product-listnormal .prdList > li:hidden").slice(0, cookNum).css({"display":"inline-block","opacity":"1"});	
			if ($(".xans-product-listnormal .prdList > li:hidden").length == 0){	
				$(".product-more").hide();
			} 
		} else {			
			$(".xans-product-listnormal .prdList > li:hidden").slice(0, slideNum).css({"display":"inline-block","opacity":"1"});		
		}
	});

	/* 상품 목록 : 상단 꾸미기 */
	$(".artist-top > div").each(function(){

		if ( frmPath.match("/product/") ) {

			var firstNo = frmSearch.lastIndexOf("cate_no=");
			var lastNo = ("cate_no=").length + firstNo + 3;
			var _cateNo = frmSearch.slice(firstNo,lastNo);
			var _cateNo = _cateNo.replace("cate_no=","cate");
			
			if ( $(this).attr("id") == _cateNo ) {
				$(this).show();
				console.log(_cateNo)
			} 
		}
	});


	/* 메인 상품 , 상품 상세 , 상품 목록 , 상품 검색 : 할인가 있는 판매가 처리 */
	$(".detailArea .prdTable li[rel='할인판매가'], .ec-base-product .spec li[rel='할인판매가']").each(function(){
		$(this).siblings("li[rel='판매가']").addClass("dc");
	});
	$(".xans-product-recentlist.ec-base-table.typeList table td.price .sale_price, .mainProduct .mainList > ul > li .description .product-sale").each(function(){
		if ( !$(this).hasClass("displaynone") ) {
			$(this).siblings(".price").addClass("dc");
		}
	});
	/* 상품 상세 : 마일리지 표시 */
	$(".detailArea .infoArea .mileage").each(function(){
		if ( $(this).children("span").text() == 0 | $(this).children("span").text() == null ) {
			$(this).hide();
		} else {
			$(this).show();			
		}
	});
	/* 상품 상세 : 상세 이미지 롤링 */
	$(".detailArea .thumb-slide").each(function(){
		if ( $(this).find("li").hasClass("addImg1") ) {
			$(this).show();
			$(".keyImg").remove();
		} else {
			$(this).remove();
			$(".keyImg").show();
		}
	});
	/* 상품 상세 : 관련 상품 개수 제한 */
	$("#prdRelated .relation .prdList > li").each(function(){		
		var itemIdx = $(this).index();
		if ( itemIdx >= 40 ) {
			$(this).remove();
		}
	}); 
	/* 상품 상세 : 탭버튼 */
	$(".xans-product-additional .detail-tab .menu > li").each(function(i){
		$(".xans-product-additional .detail-tab .menu > li").eq(i).children("a").click(function(e){
			$(this).parent("li").addClass("on").siblings("li").removeClass("on");
			$(this).parents(".menu").siblings(".datail-cont").children("div").eq(i).show().siblings("div").hide();	
		});		
	});	
	/* 상품 상세 : 상품정보 더보기 */
	$(".xans-product-additional .datail-cont #prdInfo").each(function(){
		var $cont = $(this).find(".cont");
		var $contH = $cont.height();
		var $infoH = $(this).find(".payment_info").height();
		var moreBtn = $(this).find(".detail-cont-more").children("span");
		
		moreBtn.hide();
		if ( $contH < $infoH ) {
			moreBtn.show();
			moreBtn.click(function(){
				if ( !moreBtn.hasClass("open") ) {
					$cont.animate( {height:$infoH} , { duration : 400  , complete : function(){
						moreBtn.addClass("open").html("[닫기]"); } 
					});
				} else {
					$cont.animate( {height:$contH} , { duration : 400  , complete : function(){
						moreBtn.removeClass("open").html("[더보기]"); } 
					});
				}
			});
		}
	});
	/*
	$(".guideArea").each(function(){
		$(".size_guide_info").click(function(){
			var $sizeGuide = $(".xans-product-sizeguide").html();
			$(".guideAreaDiv").html($sizeGuide);
			$(".xans-product-sizeguide .close").trigger("click");
		});		
	});*/


	/* 로그인 : 브릿지 */
	$(".xans-member-login").each(function(){
		$(".bridge").hide();
		/*
		if ( frmSearch.match("returnUrl=") ) {
			$(".bridge").show();

			if ( frmSearch == "?returnUrl=%2Fmyshop%2Fwish_list.html" ) {
				$(".returnTitle").html("HEART");
			} else if ( frmSearch == "?noMemberOrder&returnUrl=%2Fmyshop%2Findex.html" ) {
				$(".returnTitle").html("MY PAGE");
				$(".xans-myshop-orderhistorynologin").hide();
			} else if ( frmSearch == "?returnUrl=%2Fboard%2Fconsult%2Flist.html%3Fboard_no%3D9" ) {
				$(".returnTitle").html("1:1문의");
			} else if ( frmSearch.match("noMemberOrder") ) {
				$(".bridge").hide();
				$("#simpleLogin").addClass("nologin");
			} else if ( frmSearch.match("returnUrl=/order/orderform.html") ) {
				$(".bridge").hide();
			}
		}*/
	});
	/* 로그인 : 비회원 주문 input placeholder */				
	$(".xans-myshop-orderhistorynologin .ec-base-desc dd").each(function(){				
		var $this = $(this);			
					
		$(this).find("input").keydown(function(){			
			$this.removeClass("on");		
		}).focusout(function(){			
			if(  $(this).val().length > 0 ){		
				$this.removeClass("on");	
			}else{		
				$this.addClass("on");	
			}		
		});			
	}); 

	/* 회원가입 : 마케팅 수신 checkbox : 연결선택  */
	$(".join-contract-box .marketing input[type='checkbox']").click(function(){		
		if ( $(this).attr("id") == "is_sms0" ) {
			if ( $(this).is(":checked") ) {
				$("#is_news_mail0").attr("checked", $(this).is(":checked"));
				$("#is_news_mail0").parent("label").next(".checkbox").addClass("on");
			} else {
				$("#is_news_mail0").attr("checked", false);
				$("#is_news_mail0").parent("label").next(".checkbox").removeClass("on");
			}
		}
	});		

	/* 회원가입 : 마케팅 수신 checkbox 디자인 */
	$(".join-contract-box input[type='checkbox']").click(function(){
		if( $(this).attr("id") == "sAgreeAllChecked" ) {
			if ( $(this).is(":checked") ) {
				$(".check1 em").addClass("on");
			} else {
				$(".check1 em").removeClass("on");
			}
		} else {
			if ( $(this).is(":checked") ) {
				$(this).parents(".check1").find("em").addClass("on");
			} else {
				$(this).parents(".check1").find("em").removeClass("on");
			}
		}
	});
	/* 회원가입 & 회원수정 : 아티스트선택 radio 디자인 */
	$(".add-form input[type='radio']").each(function(){
		if ( $(this).is(":checked") ) {
			$(this).parent("label").addClass("on").siblings().removeClass("on");
		} else {
			$(this).parent("label").removeClass("on");
		}
		$(this).click(function(){
			if ( $(this).is(":checked") ) {
				$(this).parent("label").addClass("on").siblings().removeClass("on");
			} else {
				$(this).parent("label").removeClass("on");
			}			
		});
	});
	/* 상뭎 상세 : 국내배송 & 해외배송 ridio 디자인 */
	$(".detailArea .delivery label").each(function(){
		$(".delivery label:first-child").addClass("on");
		$(this).click(function(){
			$(this).addClass("on").siblings().removeClass("on");		
		});
	});


	/* 장바구니 : 비었을때 구매 버튼 감춤 */
	$(".xans-order-basketpackage").each(function(){	
		if ( $(this).find("div").hasClass("no-data") ) {
			$(this).find(".btn-order-ctrl").remove();
		} else {
			$(this).find(".btn-order-ctrl").show();
		}
	}); 
	/* 장바구니 : 전체선택/해제 checkbox */
	$(".xans-order-basketpackage .xans-order").each(function(){
		var _this = $(this); 

		_this.find(".chkBasketlist").children("em").click(function(){
			var _checked = _this.find(".chkBasketlist").children("input").is(":checked");
			var _checked2 = _this.find("input").is(":checked");

			if ( $(this).attr("class") == "chkAll" ) {
				if ( !_checked ) {
					_this.find("input").attr("checked", true);

					_this.find("input").click(function(){
						if ( !_checked2 ) {
							_this.find(".chkBasketlist").children("input").attr("checked", false);
						}
					}); 
				}
			} else {
				_this.find(".chkBasketlist").children("input").attr("checked", false);
				_this.find("input").attr("checked", false);
			}
			
		});		
	});


	/* 관심상품 페이지 : 전체선택/해제 checkbox */
	$(".wishList").each(function(){
		var _allChecked = $(".wishList .wishlistbutton input").is(":checked");
		$(".wishList .wishlistbutton em").click(function(){
			if ( $(this).attr("class") == "chkAll" ) {
				if ( !_allChecked ) {
					$(".wishList .wishlistbutton input").attr("checked", true);
					$(".wishList .prd-list .prd-cont .prd-item dd.check-Box input").attr("checked", true).parents(".check-Box").next(".thumb").addClass("active");
					nowCount();
				}
			} else {
				$(".wishList .wishlistbutton input").attr("checked", false);
				$(".wishList .prd-list .prd-cont .prd-item dd.check-Box input").attr("checked", false);
				$(".wishList .prd-list .prd-cont .prd-item .thumb").removeClass("active");
			}
			nowCount();
		}); 
		$(".wishList .prd-list .prd-cont .prd-item dd.check-Box input").click(function(){
			if ( $(this).is(":checked") ) {
				$(this).parents(".check-Box").next(".thumb").addClass("active");
			} else {
				$(this).parents(".check-Box").next(".thumb").removeClass("active");
				$(".wishList .wishlistbutton input").attr("checked", false);
			}
			nowCount();
		}); 
		// 체크 카운트
		function nowCount() {
			var acount = $(".prd-cont").find(".active").size();
			$(".nowSelect .nowCount").html(acount);
		}
	}); 


	/* heart 작동 : 찜 카운트(관심상품) */
	function heartCount() {
		var _countText = $("#header .ico_heart .xans_myshop_main_interest_prd_cnt").text();
        var _headerHeart = $("#header .ico_heart img");
		var _headerCount = $("#header .ico_heart span.count");

		if ( _countText == 0 ) {
			_headerCount.hide();
			_headerHeart.show().removeClass("heartOn").attr("src",_headerHeart.attr("src").replace("_on.png","_off.gif"));
			//$(".wishList .titleArea h2 .count").hide();
		} else {
			_headerCount.show();
			_headerHeart.show().addClass("heartOn").attr("src",_headerHeart.attr("src").replace("_off.png","_on.gif"));
			//$(".wishList .titleArea h2 .count").show();
		}
	}
	setTimeout(function(){
		heartCount();
	}, 400);

	/* heart 작동 : 관심 버튼 클릭 시 */
	$(".xans-product-detail .infoArea .heart .wish a").click(function(){
		setTimeout(function(){
			$("#header .ico_heart .count").show();
			$("#header .ico_heart img").show().addClass("heartOn").attr("src",$("#header .ico_heart img").attr("src").replace("_off.png","_on.gif"));
		}, 400);
	});


	/* 마이페이지 메뉴 활성 */
	$(".mypageList > ul > li").each(function(){	
		if ( frmPath != "/myshop/index.html" ) {
			$(this).removeClass("on");
			if ( frmPath.match("/consult/") ) {
				$(this).find(".mym2mboard").parent("li").addClass("on");
			} else if ( frmPath.match("/coupon/") ) {
				$(this).find(".mycoupon").parent("li").addClass("on");
			} else if ( frmPath.match("/mileage/") ) {
				$(this).find(".myreserve").parent("li").addClass("on");
			} else if ( frmPath.match("/attend/") ) {
				$(this).find(".myattendance").parent("li").addClass("on");
			} else if ( frmPath.match("/deposits/") ) {
				$(this).find(".myemoney").parent("li").addClass("on");
			} else if ( frmPath.match("/order/list.html") ) {
				$(this).find(".myorder").parent("li").addClass("on");
			} else if ( frmPath.match("/order/list_past.html") ) {
				$(this).find(".myorderpast").parent("li").addClass("on");
			} else if ( frmPath.match("/product/recent_view_myshop.html") ) {
				$(this).find(".recently").parent("li").addClass("on");
			}
		}
	}); 
	/* 마이페이지 : 쿠폰 배경 문구 */	
	$("#myCoupon .leftInfoForm .cformBox").each(function(){			
		var $this = $(this);
				
		$(this).find("#coupon_code").focus(function(){		
			$this.find("fieldset").removeClass("on");	
		}).focusout(function(){		
			if(  $(this).val().length > 0 ){	
				$this.find("fieldset").removeClass("on");
			}else{	
				$this.find("fieldset").addClass("on");
			}	
		});	
	});
	/* 마이페이지 : 주문내역 유무 */	
	$("#myOrder").each(function(){
		var $orderListWrap = $(this).find(".orderListWrap"),
			$myshopOrderHistory	= $("#myOrder .myshop-order-history");

		$orderListWrap.hide();
		setTimeout(function(){
		$("#myOrder .ec-base-tab .menu .tab_class").each(function(){
			if ( $(this).hasClass("selected") ) {
				$(this).addClass("test");
				$("#myOrder .ec-base-table p.message").each(function(){
					if ( !$(this).hasClass("displaynone") ) {
						$orderListWrap.show();
						$myshopOrderHistory.hide();
					} else {
						$orderListWrap.hide();
						$myshopOrderHistory.show();
					}
				});
			}
		});
		}, 400);
		/*$("#myOrder .ec-base-tab .menu .tab_class_cs").each(function(){
			if ( $(this).hasClass("selected") ) {
				$orderListWrap.hide();
			}
		});*/
	});


	/* YGCATEGORY & ALLSELECT 페이지 - more */
	$("#productClass").each(function(){
		var $moreBtn = $(".more > a");	
		if ( $(this).hasClass("ygcategory") || $(this).hasClass("allselect") ) {
			$moreBtn.click(function(e){
				e.preventDefault();
				$(".prd-list ul > li:hidden").slice(0, 12).show();
				if ($(".prd-list ul > li:hidden").length == 0){
					$moreBtn.hide();
				}
			});
		} 
	});

	/* 1:1 문의 답변 체크 */
	$(".xans-board-9").each(function(){
		$(".ec-base-table .reText").each(function(){
			var $thisText = $(this).text(); 

			if( $thisText == "X" ){  
				$thisText = String($thisText.replace("X","처리중"));
				$(this).html($thisText).css({"color":"#106fd0"});
				$("#inquiry .leftInfoForm .tit").html("<p>현재 <span class='fc-red'>처리중인</span><br/>문의 내역이 있습니다.</p>");			

			} else if ( $thisText == "O" ) {
				$thisText = String($thisText.replace("O","답변완료"));
				$(this).html($thisText).css({"color":"#fa2c1b"});
			}
		});
	});


	/* 게시판 글보기 : pc/mobile */
	$(".xans-board-readpackage").each(function(){
		$(".yg_board_pc").show();
		$(".yg_board_mobile").remove();
	});

	/* 이벤트 게시판 : 진행/종료 */
	$(".event-board").each(function(){
		$(".event-board .thumb .badge").each(function(){
			var $thisTx = $(this).find(".tx").text(); 
			console.log($thisTx);

			if( $thisTx == "진행중" ){  
				$(this).show().addClass("wait");		

			} else if ( $thisTx == "종료" ) {
				$(this).show().addClass("end");
                $(this).prev().addClass("end grayscale");
			} else if ( $thisTx == "당첨자 발표" ) {
				$(this).show().addClass("result");
			}
		});
			
	});

	/* 공지 & FAQ 게시판 : 검색창 */			
	$(".board-search.xans-board-search").each(function(){			
		var $this = $(this);		
		
		// : 배경 문구
		$(this).find("#search").focus(function(){		
			$this.find("fieldset").removeClass("on");
		}).focusout(function(){		
			if(  $(this).val().length > 0 ){	
				$this.find("fieldset").removeClass("on");
			}else{	
				$this.find("fieldset").addClass("on");
			}	
		});	

		/* 게시판 : 검색어 가져오기 */ 
		$(".notice-board .board-search.xans-board-search #search").each(function(){	

			if( $(this).val().length > 0 ){	
				$this.find("fieldset").removeClass("on");
				boardSearch();
			}else{	
				$this.find("fieldset").addClass("on");				
			}	
		});
		function boardSearch() {
			$(".notice-board .board-search.xans-board-search #search").each(function(){
				var searchTxt = $(this).val().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
				$(".xans-board .total-count .search-txt").html("<span class='fc-red'>" + searchTxt + "</span> 관련 ");
				$(".xans-board .total-count .search-dec").html("검색결과가");
			});
		}

	});	

	/* 공지 게시판 : 게시글 총 개수 쿠키 */
	$(".notice-board .ec-base-table .xans-board-list").each(function(){

		if ( frmSearch.match("&page=1") ) {
			var listCnt = $(this).children("tr").eq(0).find(".board-no").text();
			Cookies.set('totalCount', listCnt ,{ expires: 1, path: '/' });
		}
		if ( Cookies.get('totalCount') > 0 ) {	
			var cookNum = Cookies.get('totalCount');
			$(".notice-board .total-count .cnt").text(cookNum);
		}

	});

	/* FAQ 게시판 : 카테고리 탭 활성 */
	$("#board-category .menu > li").each(function(){
		
		var firstNo = frmSearch.lastIndexOf("category_no=");
		var lastNo = ("category_no=").length + firstNo + 1;
		var _cateNo = frmSearch.slice(firstNo,lastNo);
		var _cateNo = _cateNo.replace("category_no=","cate");
		
		if ( $(this).hasClass(_cateNo) ) {
			$(this).addClass("now").siblings("li").removeClass("now");
		} 
	});

	/* FAQ 게시판 : 질문-답 펼침 */
	$(".faq-board .faq-list > tr").each(function(){
		$(this).find(".qu").click(function() {
			if ( $(this).parents("tr").hasClass("on") ) {
				$(this).parents("tr").removeClass("on");
			} else {
				$(this).parents("tr").addClass("on");
				$(this).parents("tr").siblings("tr").removeClass("on");
			}
		});
	});

	/* 굿즈 제안 & 파트너 제휴 게시판 */
	$(".offer-board").each(function(){
		
		$(".agree-check input[type='checkbox']").click(function(){

			if ( $(this).is(":checked") ) {
				$(this).parents(".agree-check").find("em").addClass("on");
				$(".offer-board .rightInfoList .btn-foot .goods-check").hide();
			} else {
				$(this).parents(".agree-check").find("em").removeClass("on");
				$(".offer-board .rightInfoList .btn-foot .goods-check").show();
			}
		}); 

		$(".offer-board.proposition .rightInfoList .btn-foot .goods-check").click(function(){
			alert("굿즈 제안 이용 동의를 해주세요.");
		});  

		$(".offer-board.partner .rightInfoList .btn-foot .goods-check").click(function(){
			alert("파트너사 제휴 제안 이용 동의를 해주세요.");
		}); 
	});


	/* 주문서 : 주문상품 개수 */
	$("#order").each(function(){
		var trCount = $(this).find(".order-normallist").children("tr").size();
		$(this).find(".ntotal").find(".count").html(trCount);
	});


	/* 첨부 파일 디자인 변경 */
	$(".consult-board, .offer-board, .xans-mall-urgencycall").each(function(){	
		$(this).find("input[type='file']").change(function(){					
			var str = $(this).val();
			var fileVal = str.substr(str.lastIndexOf("\\")+1);	
			$(this).siblings(".fileVal").val(fileVal);

		});
		$(".attachFile").click(function(){
			$(this).siblings("input[type='file']").trigger("click");
		});
	});


	$(".consult-board .ec-base-table table tbody #subject").focus(function(){				
		$(this).siblings("label").hide();
	}).focusout(function(){				
		if(  $(this).val().length > 0 ){			
			$(this).siblings("label").hide();		
		}else{			
			$(this).siblings("label").show();		
		}			
	});		

	/* 출석체크 달력 */
	$(".xans-attend-calendarpackage .xans-attend-calendar tbody td p img").each(function(){
		if ( $(this).attr("alt") == "출석" ) {
			$(this).parents("td").addClass("on");
		}
		var idx = $(this).parents("tbody").find(".on").size();
		$("#myAttendance .leftInfoForm .tit p em").html(idx);

	});


	/* 쇼핑 큐레이션 */
	$(".search-wrap #searchSticky.searchData .searchArea .xans-product-searchfilterlist").each(function(){
		var shopTitle = $(this).find(".title").children("span").text();
		if ( shopTitle == "색상" ) {
			$(this).find(".title").children("span").html("COLOR");
		} else if ( shopTitle == "브랜드" ) {
			$(this).find(".title").children("span").html("ARTIST");
		} else if ( shopTitle == "카테고리" ) {
			$(this).find(".title").children("span").html("CATEGORY");
		} else if ( shopTitle == "사이즈" ) {
			$(this).find(".title").children("span").html("SIZE");
		} else if ( shopTitle == "해시태그" ) {
			$(this).find(".title").children("span").html("HASHTAG");
		}

		$(".search-wrap .xans-product-searchdata .xans-product-searchconditiondata .list li").each(function(){
			var selectText = $(this).children("span").text();
			var strArray = selectText.split(':');
			var reText = strArray[1];
			$(this).children("span").html(reText);
		});
	});


});	


/* 상품 상세 : 빅 이미지 이전,다음버튼 페이드 */
var showButton =  function(_this, flag) {
	 if(flag == 'show')
	 	$(_this).find(".bx-controls-direction").fadeIn();
	 else
	 	$(_this).find(".bx-controls-direction").fadeOut();
};
