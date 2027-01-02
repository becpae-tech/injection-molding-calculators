<?php
/**
 * Plugin Name: SuJiao Mold Calculators
 * Description: Embed any of 16 injection molding calculators using the sujiao_calculator shortcode. Estimates only.
 * Version: 0.9.15
 * Requires PHP: 7.4
 * License: Apache-2.0
 * Plugin URI: https://github.com/becpae-tech/injection-molding-calculators
 */

defined('ABSPATH') || exit;

function sujiao_mold_shortcode($attributes) {
    $defaults = array(
        'tool' => 'C02', 'lang' => 'en', 'theme' => 'light',
        'color' => '0856b4', 'brand' => '0', 'width' => '100%', 'height' => '760',
    );
    $args = shortcode_atts($defaults, $attributes);
    $patterns = array(
        'tool' => '/^C(?:0[1-9]|1[0-6])$/D',
        'lang' => '/^(?:en|zh-cn|de|es|fr|pt-br|ja|it|tr|ko|ru|ar|vi)$/D',
        'theme' => '/^(?:light|dark|auto)$/D',
        'color' => '/^[a-fA-F0-9]{6}$/D',
        'brand' => '/^[01]$/D',
        'width' => '/^(?:100%|[1-9][0-9]{0,3})$/D',
        'height' => '/^[1-9][0-9]{0,3}$/D',
    );
    foreach ($patterns as $key => $pattern) {
        if (!is_string($args[$key]) || !preg_match($pattern, $args[$key])) {
            $args[$key] = $defaults[$key];
        }
    }
    $width = $args['width'] === '100%' ? '100%' : max(280, min(1600, (int) $args['width']));
    $height = max(320, min(2400, (int) $args['height']));
    unset($args['width'], $args['height']);
    $args['fit'] = '1';
    $args['embed'] = '1';
    $src = add_query_arg($args, plugins_url('calculator.html', __FILE__));
    wp_enqueue_script('sujiao-mold-fit', plugins_url('resize.js', __FILE__), array(), '0.9.15', true);
    $name = $args['lang'] === 'zh-cn' ? '注塑计算器' : 'Injection molding calculator';
    return sprintf(
        '<iframe class="sujiao-mold-frame" loading="lazy" referrerpolicy="no-referrer" width="%s" height="%d" style="display:block;max-width:100%%;border:0" title="%s" src="%s"></iframe>',
        esc_attr($width), $height, esc_attr($name . ' ' . $args['tool']), esc_url($src)
    );
}

add_shortcode('sujiao_calculator', 'sujiao_mold_shortcode');
