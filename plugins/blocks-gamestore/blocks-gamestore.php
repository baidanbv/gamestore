<?php
/**
 * Plugin Name:       Blocks Gamestore
 * Description:       Example block scaffolded with Create Block tool.
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       blocks-gamestore
 *
 * @package CreateBlock
 */

if (!defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}

define('DYNAMIC_VIEW_PATH', plugin_dir_path(__FILE__) . 'dynamic-view/');

require_once DYNAMIC_VIEW_PATH . 'games-line-view.php';
require_once DYNAMIC_VIEW_PATH . 'recent-news-view.php';

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 */
function create_block_blocks_gamestore_block_init()
{
	register_block_type(__DIR__ . "/build/block-header");
	register_block_type(__DIR__ . "/build/block-hero");



	register_block_type(__DIR__ . "/build/block-games-line", [
		'render_callback' => 'games_line_view',
	]);
	register_block_type(__DIR__ . "/build/block-recent-news", [
		'render_callback' => 'recent_news_view',
	]);

}
add_action('init', 'create_block_blocks_gamestore_block_init');


