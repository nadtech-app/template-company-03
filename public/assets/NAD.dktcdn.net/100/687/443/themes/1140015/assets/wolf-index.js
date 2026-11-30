/*Slider*/
var swiper_slider = new Swiper(".main-slider", {
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	slidesPerView: 1,
	mousewheel: false,
	navigation: {
		nextEl: ".main-slider .swiper-button-next",
		prevEl: ".main-slider .swiper-button-prev",
	},
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	}
}); 
/*End Slider*/