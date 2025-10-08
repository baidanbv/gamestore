<?php
function games_line_view($attributes)
{
	$count = isset($attributes['count']) ? max(1, (int) $attributes['count']) : 12;

	$args = [
		'post_type' => 'product',
		'posts_per_page' => $count,
		'orderby' => 'date',
		'order' => 'DESC',
	];

	$games_query = new WP_Query($args);

	ob_start();
	echo '<div ' . get_block_wrapper_attributes() . '>';

	if ($games_query->have_posts()) {
		echo '<div class="games-line-slider">';
		echo '  <div class="slider-container swiper">';
		echo '    <div class="game-slider-wrapper swiper-wrapper">';

		while ($games_query->have_posts()) {
			$games_query->the_post();
			$product = wc_get_product(get_the_ID());

			echo '<div class="game-item swiper-slide">';
				echo '<a class="game-card" href="' . esc_url(get_permalink()) . '">';
					echo $product->get_image('full');
				echo '</a>';
			echo '</div>';
		}

		echo '    </div>'; // .swiper-wrapper
		echo '  </div>';   // .slider-container.swiper
		echo '</div>';     // .games-line-container
	} else {
		echo '<p>' . esc_html__('No games found.', 'block-gamestore') . '</p>';
	}

	echo '</div>'; // block wrapper
	wp_reset_postdata();

	return ob_get_clean();
}
