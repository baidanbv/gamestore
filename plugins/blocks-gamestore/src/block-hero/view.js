document.addEventListener('DOMContentLoaded', function () {

	const gamestoreHeroSlider = new Swiper('.hero-slider .slider-container', {

		loop: true,
		slidesPerView: 7,
		spaceBetween: 135,
		autoplay: {
			delay: 2500,
			disableOnInteraction: false,
		},
		speed: 1500,
		grabCursor: true,
		mousewheelControl: true,
		keyboardControl: true,
	})
});
