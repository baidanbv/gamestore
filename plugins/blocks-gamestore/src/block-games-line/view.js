document.addEventListener('DOMContentLoaded', function () {

	const gamestoreGamesLineSlider = new Swiper('.games-line-slider .slider-container', {

		loop: true,
		slidesPerView: 'auto',
		autoplay: {
			delay: 1,
			disableOnInteraction: false,
		},
		speed: 3500,
		grabCursor: true,
		mousewheelControl: true,
	})
});
