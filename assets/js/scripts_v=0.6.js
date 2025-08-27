//datepicker
var pickerLang = 'en-EN';
if($('html').attr('lang') == 'ru')
	pickerLang = 'ru-RU';

if(document.getElementById('rent_date_picker')){
	const picker = new easepick.create({
		element: document.getElementById('rent_date_picker'),
		css: ['/assets/css/easypicker.css'],
		lang: pickerLang,
		plugins: ['RangePlugin','LockPlugin'],
		format: "DD/MM/YYYY",
		LockPlugin: {
			minDate: new Date()
		}
	});

	picker.on('select', (e) => {
		localStorage.setItem('start_date', picker.getStartDate().format('DD/MM/YYYY'));
		localStorage.setItem('end_date', picker.getEndDate().format('DD/MM/YYYY'));
	});

	if(localStorage.getItem('start_date') && localStorage.getItem('end_date')){
		$('#rent_date_picker').val(localStorage.getItem('start_date')+' - '+localStorage.getItem('end_date'));
	}
}	
var windowsSize=function(){
	var wSize = $(window).width();
	if(wSize < 770){
		var swiper = new Swiper(".rentacar_slider.swiper-container", {
			pagination: false,
			navigation: false,
			freeMode: true,
			slidesPerView: 'auto',
			spaceBetween: 12,
		});
	}
};
$(document).ready(windowsSize); 
$(window).resize(windowsSize);

$(document).ready(function(){
	
	var lang = $('html').attr('lang');
	var apiUrl = '/autocomplete/en.json';
	if(document.getElementById('autoComplete')){
		var autoCompleteJS = new autoComplete({
			selector: "#autoComplete",
			data: {
				src: async () => {
					try {
						const source = await fetch(apiUrl);
						const data = await source.json();
						return data;
					} catch (error) {
						return error;
					}
				},
				keys: ["keyword"],
				cache: true,
				filter: (list) => {
					const filteredResults = Array.from(
						new Set(list.map((value) => value.match))
					).map((item) => {
						return list.find((value) => value.match === item);
					});
		
					return filteredResults;
				}
			},
			threshold: 2,
			resultsList: {
				maxResults: 30
			},
			resultItem: {
				element: (list, data) => {
					list.setAttribute("class", "list-"+data.value.type);
				},
				highlight: true
			},
			events: {
				input: {
					selection: (event) => {
						const selection = event.detail.selection.value;
						autoCompleteJS.input.value = selection.keyword;
	
						if(lang == 'en')
							window.location.href = '/'+selection.url;
						if(lang != 'en')
							window.location.href = '/'+lang+'/'+selection.url;
					},
					focus: () => {
						if (autoCompleteJS.input.value.length) autoCompleteJS.start();
					}
				}
			}
		});
	}
	
	/*- header -*/
	new LC_MODULE_FIXEDHEADER({
		"header" : $('.header'),
		"firePosition" : 1,
		"stateClass" : "header-fixed"
	});
	
	/*- car-slider -*/
	var swiper = new Swiper(".homeSlider.swiper-container", {
		pagination: false,
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
		// autoplay: {
		// 	delay: 5000,
		// },
		slidesPerView: 'auto',
		centeredSlides:true
	});

	var swiper = new Swiper(".car-slider.swiper-container", {
		lazy: true,
		pagination: {
			el: ".swiper-pagination",
			clickable: true,
		},
		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
	});

	$(".drc_slider.swiper-container").each(function(index){
		var $this = $(this);
		var swiper = new Swiper(this, {
			pagination: false,
			navigation: {
				nextEl: ".slide-next-"+index,
				prevEl: ".slide-prev-"+index,
			},
			slidesPerView: 'auto',
			freeMode: true,
			breakpoints: {
				600: {
					touchRatio: 1
				},
				768: {
					touchRatio: 0
				}
			},
		});
	});

	var swiper = new Swiper(".reviews.swiper-container", {
		pagination: false,
		navigation: false,
		slidesPerView: 'auto',
		autoplay: {
			delay: 5000,
		},
		freeMode: true
	});

	var swiper = new Swiper(".rentacar_slider.swiper-container", {
		pagination: false,
		navigation: false,
		slidesPerView: 'auto',
		autoplay: false,
		freeMode: true
	});

	var swiper = new Swiper(".exclusive_partner.swiper-container", {
		pagination: false,
		navigation: false,
		slidesPerView: 'auto',
		autoplay: {
			delay: 5000,
		},
		freeMode: true
	});

	$('.dropdown-btn').on('click', function(e){
		e.preventDefault();
		var $this = $(this).parent().find('.dropdown-content');
    $(".dropdown-content").not($this).removeClass('open');
    $this.toggleClass('open');
    $this.parents('.main-navi').addClass('show');
	})

	$('.menu_head').on('click', function(e){
		e.preventDefault();
		$(this).parents('.main-navi').removeClass('show');
		$(this).parent().removeClass('open');
	})

	$('.all_brand_link').on('click', function(e){
		e.preventDefault();
		$('.categories li.brands').addClass('open');
		$(this).addClass('d-none');
	})

	$('.menu-btn').on('click', function(e){
		e.preventDefault();
		$('body').addClass('modal-open');
		$('.main-navi').addClass('open');
	})

	$('.searchBlockBtn').on('click', function(e){
		e.preventDefault();
		$('.header').toggleClass('openSearch');
	})

	$('.menu-btn').on('click', function(e){
		e.preventDefault();
		$('body').addClass('modal-open');
		$('.main-navi').addClass('open');
	})

	$('.menu-btn-close').on('click', function(e){
		e.preventDefault();
		$('body').removeClass('modal-open');
		$('.main-navi').removeClass('open');
		$('.header').removeClass('openSearch');
	})

	$('.filters-btn').on('click', function(e){
		e.preventDefault();
		$('body').addClass('modal-open');
		$('.cars-result').addClass('show');
	})

	$('.filter_btn').on('click', function(){
		$('.drc_filter-content').toggleClass('open');
	})

	$('.filters-close').on('click', function(e){
		e.preventDefault();
		$('body').removeClass('modal-open');
		$('.cars-result').removeClass('show');
	})

	/*- gl-accordion -*/
	$('.gl-accordion .gl-accordion__description').hide();
    
	$('.gl-accordion > li').on('click', function() {
		if ($(this).hasClass("active")) {
		  $(this).removeClass("active").find(".gl-accordion__description").slideUp();
		} else {
		  $(".gl-accordion > li.active .gl-accordion__description").slideUp();
		  $(".gl-accordion > li.active").removeClass("active");
		  $(this).addClass("active").find(".gl-accordion__description").slideDown();
		}
		return false;
	});

	/*- cars-result__left-col -*/
	var siteToggle = $('.cars-result__map__btn'),
		siteMenu= $('.cars-result__left-col');

	siteToggle.on('click', function(){
		$(this).toggleClass("collapsed");
		  siteMenu.toggleClass("b-close");
		$('body').toggleClass('overflow-hd');
	});

	/*- cars-result__map -*/
	var siteMap = $('.map-btn'),
		siteBtn= $('.cars-result__map');

	siteMap.on('click', function(){
		$('.maps-content').addClass("open-map");
		$('body').addClass('map-open');
	});

	$('.open_map').on('click', function(){
		$('.maps-content').addClass("open-map");
		$('body').addClass('map-open');
	});
	
	$('.close_map').on('click', function(){
		$('.maps-content').removeClass("open-map");
		$('body').removeClass('map-open');
	});

	/*- read-more -*/
	$('.read-more').on('click', function(e) {
		
		if($(this).parent().hasClass('open')) {
			$(this).parent().removeClass('open');
		} else {
			$(this).parent().addClass('open');
		}
		return false;
	});

	/*- read-more -*/
	$('.show-all').on('click', function(e) {
		
		if($(this).parent().hasClass('open')) {
			$(this).parent().removeClass('open');
		} else {
			$(this).parent().addClass('open');
		}
		return false;
	});

	/*- .cars-result__left-col -*/
	var siteText = $('.car-info .show-all'),
		siteBlock= $('.features-list');


	siteText.on('click', function(){
		$(this).toggleClass("collapsed");
		  siteBlock.toggleClass("open");
	});

	$('.backBtn').on('click', function(e){
		e.preventDefault();
		if(localStorage.getItem('back_link'))
			window.location.href = localStorage.getItem('back_link');
	});
	
	$('.mob-info-panel .btn').on('click', function(){
		$('body').addClass('modal-open');
		$('.car-info__form-wrap').addClass('open');
	});

	$('.booking_form_close').on('click', function(){
		$('body').removeClass('modal-open');
		$('.car-info__form-wrap').removeClass('open');
	});

	$('.car-info__list dd a.policy').on('click', function(e) {
		e.preventDefault();
		var _id = $(this).attr('id');
		$('div#'+ _id).addClass('show').css('display','block');
		$('.modal-backdrop').addClass('show');
		$('body').addClass('modal-open');
	})

	$('.modal-dialog .close').on('click', function(e) {
		$('.modal').removeClass('show').hide();
		$('.modal-backdrop').removeClass('show');
		$('body').removeClass('modal-open');
	})

	/*- cars-result__map -*/
	$('.cars-result__map, .cars-result__map__content, .cars-result__map__in').css('height',$(window).height());
	// end document.ready
	$(window).on('resize', function(){
		$('.cars-result__map, .cars-result__map__content, .cars-result__map__in').css('height',$(window).height());
	});

	$('.menu-scrollToTop').on('click', function() {
		$("html, body").animate({ scrollTop: 0 });
  	return false;
	})

	$('.faq-search').on('keyup', function(){
		var text = $(this).val();
		$('.gl-accordion li').hide();
	 	$('.gl-accordion li:contains("'+text+'")').show();
	});

	$('.drc-segmented-control input[type=radio]').on('change', function() {
		$('.drc-segmented-control label').removeClass('after-change');
		$(this).next().next().next().addClass('after-change');
		var price = $(this).parents('.drc-info').next('.home_slider');
		price.find('.price').addClass('d-none');
		if($(this).val() == 'daily')
			price.find('.price.daily_price').removeClass('d-none');
		if($(this).val() == 'weekly')
			price.find('.price.weekly_price').removeClass('d-none');
		if($(this).val() == 'monthly')
			price.find('.price.monthly_price').removeClass('d-none');
	});

	$.expr[":"].contains = $.expr.createPseudo(function(arg) {
		return function( elem ) {
			return $(elem).text().toUpperCase().indexOf(arg.toUpperCase()) >= 0;
		};
	});

	$('.clear_search').on('click', function() {
		$(this).prev().val('');
		searching($(this).prev());
	})

	$('.clear_search_inp').on('click', function() {
		$(this).prev().val('');
	})

	$('.searching input').on('keyup', function() {
		searching($(this));
  });
});

//Searching value
function searching(input){
	var filter, ul, li, a, i, txtValue;
	filter = input.val().toUpperCase();
	ul = input.parents('.dropdown-content.bigger');
	li = ul.find('li');

	for (i = 0; i < li.length; i++) {
		a = $(li[i]).find("a").eq(0);
		txtValue = a.text();
		if (txtValue.toUpperCase().indexOf(filter) > -1) {
			$(li[i]).show();
		} else {
			$(li[i]).hide();
		}
	}
}

// Set Go Back link
function setLink(link) {
	localStorage.setItem('back_link', link);
}

// your custome placeholder goes here!
var searchBar = $('input#autoComplete'),
// placeholder loop counter
phCount = 0;

// function to init animation
function placeholder() {
	$(searchBar).attr("placeholder", "");
	printLetter(searchPlaceholder, searchBar);
}

// function to return random number between
// with min/max range
function randDelay(min, max) {
	return Math.floor(Math.random() * (max-min+1)+min);
}

// function to print placeholder text in a 
// 'typing' effect
function printLetter(string, el) {
	var arr = string.split(''),
		input = el,
		// store full placeholder
		origString = string,
		// get current placeholder value
		curPlace = $(input).attr("placeholder"),
		// append next letter to current placeholder
		placeholder = curPlace + arr[phCount];
		
	setTimeout(function(){
		// print placeholder text
		$(input).attr("placeholder", placeholder);
		// increase loop count
		phCount++;
		// run loop until placeholder is fully printed
		if (phCount < arr.length) {
			printLetter(origString, input);
		}
	// use random speed to simulate
	// 'human' typing
	}, randDelay(50, 90));
}  

placeholder();
sliderHome();

function getModelList(set){
	var select = $('select#modelList');
	select.attr('disabled','disabled');
	$.get("/api/model-list/" + set.value, function( data ) {
		if(data.status == 'success'){
			select.removeAttr('disabled');
			var label = select.data('label');
			select.html($('<option>', { 
				value: '',
				text : label 
			}));
			$.each(data.result, function (i, item) {
				select.append($('<option>', { 
					value: item.id,
					text : item.name 
				}));
			});
		}
	});
}

function sliderHome() {
	let currentPosition = 0; 
  let photo = $('.drc-slide');
  let photoNums = photo.length; 
  
  let speed = 1200;
  let timeout = 8000; 
  $('.retroSlider .drc-slide').eq(0).show();
  
  function move(){
    let nextPhoto = (currentPosition + 1) % photoNums;
    photo.eq(currentPosition).fadeOut(speed);
    photo.eq(nextPhoto).fadeIn(speed);
    currentPosition = nextPhoto;
  }
  setInterval(move,timeout);
}

// Set currency
function setCurrency(currency, e){
	e.preventDefault();
	$.get("/api/set-currency/" + currency, function( data ) {
		if(data == 'success')
			window.location.reload();
	});
}
