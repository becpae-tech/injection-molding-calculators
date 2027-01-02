<?php
// Run on an isolated test machine with the path to WordPress wp-includes/shortcodes.php.
// Use core shortcode parsing and dispatch, with no database or theme.
define('ABSPATH', __DIR__);
function plugins_url($name, $file) { return 'https://wp.test/plugins/sujiao-calculators/' . $name; }
function add_query_arg($args, $url) { return $url . '?' . http_build_query($args); }
function wp_enqueue_script(...$args) { $GLOBALS['script'] = $args; }
function esc_attr($text) { return htmlspecialchars($text, ENT_QUOTES, 'UTF-8'); }
function esc_url($text) { return esc_attr($text); }
function apply_filters($hook, $value) { return $value; }
require $argv[1];
require $argv[2];
foreach (json_decode(stream_get_contents(STDIN), true) as $code) {
    if (!preg_match('/' . get_shortcode_regex() . '/s', $code, $match)) {
        throw new Exception('Shortcode did not parse');
    }
    $html = do_shortcode_tag($match);
    if ($GLOBALS['script'][1] !== plugins_url('resize.js', '') || !$GLOBALS['script'][4]) {
        throw new Exception('Missing resize helper');
    }
    echo $html, "\n";
}
