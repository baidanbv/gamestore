<?php 
/**
 * Plugin Name: Core-gamestore
 * Description: Core plugin for gamestore functionality
 * Version: 1.0.0
 * Author: gamestore Aps
 * Author URI: https://gamestore.dk
 * License: GPL2
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: core-gamestore
 * Domain Path: /languages
 */

define('gamestore_PLUGIN_URL', plugin_dir_url(__FILE__));
define('gamestore_PLUGIN_PATH', plugin_dir_path(__FILE__));



/**
 * 
 * Register the block category and move to top
 */
function gamestore_new_blocks_category($categories)
{
  $new_category = array(
    'slug' => 'gamestore',
    'title' => 'GAMESTORE BLOCKS',
  );

  array_unshift($categories, $new_category);

  return $categories;
}
add_filter('block_categories_all', 'gamestore_new_blocks_category');