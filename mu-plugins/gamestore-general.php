<?php
/**
 * Plugin Name: Gamestore General
 * Description: General functions for Gamestore
 * Version: 1.0.0
 * Author: Gamestore
 * Author URI: https://gamestore.dk
 * License: GPL2
 */

/**
* Remove unnecessary dashboard widgets for a cleaner admin experience.
*/

function gamestore_remove_dashboard_widgets()
{
  global $wp_meta_boxes;

  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_activity']);
  unset($wp_meta_boxes['dashboard']['side']['core']['dashboard_quick_press']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_incoming_links']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_right_now']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_plugins']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_recent_drafts']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_recent_comments']);
  unset($wp_meta_boxes['dashboard']['side']['core']['dashboard_primary']);
  unset($wp_meta_boxes['dashboard']['side']['core']['dashboard_secondary']);
  unset($wp_meta_boxes['dashboard']['normal']['high']['rank_math_dashboard_widget']);
  unset($wp_meta_boxes['dashboard']['normal']['core']['dashboard_site_health']);
}

add_action('wp_dashboard_setup', 'gamestore_remove_dashboard_widgets');







/**
 * Allow SVG file uploads in WordPress.
 *
 * @param array $mimes List of allowed MIME types.
 * @return array Modified list of MIME types including SVG.
 */
function allow_svg_upload($mimes)
{
  // Add SVG MIME type to the allowed list
  $mimes['svg'] = 'image/svg+xml';
  return $mimes;
}
add_filter('upload_mimes', 'allow_svg_upload');

/**
 * Ensure proper handling and display of SVG files.
 *
 * @param array $data File data for upload.
 * @param string $file File path.
 * @param string $filename File name.
 * @param array $mimes Allowed MIME types.
 * @return array Adjusted file data for SVG files.
 */
function fix_svg_display($data, $file, $filename, $mimes)
{
  // Check if the file is an SVG and adjust its type
  if (strpos($filename, '.svg') !== false) {
    $data['ext'] = 'svg';
    $data['type'] = 'image/svg+xml';
  }
  return $data;
}
add_filter('wp_check_filetype_and_ext', 'fix_svg_display', 10, 4);

/**
 * Sanitize SVG content to prevent security risks.
 *
 * @param string $data Uploaded file content.
 * @return string Sanitized SVG content.
 */
function sanitize_svg($data)
{
  // Remove any <script> tags from the SVG file
  if (strpos($data, '<svg') !== false) {
    $data = preg_replace('/<script.*?>.*?<\ /script>/ims', '', $data);
  }
  return $data;
}
add_filter('wp_upload_bits', 'sanitize_svg');

