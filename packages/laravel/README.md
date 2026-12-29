# Heroicons Animated for Laravel

`<x-heroicon>` renders an icon as inline SVG on the server. Its motion is CSS.

## Install

The package isn't on Packagist yet. Copy [`packages/laravel`](https://github.com/Aniket-508/heroicons-animated/tree/main/packages/laravel) into your project, for example to `packages/heroicons-animated`, and install it from there:

```bash
composer config repositories.heroicons-animated path packages/heroicons-animated
composer require heroicons-animated/laravel:@dev
php artisan vendor:publish --tag=heroicons-animated
```

It needs PHP 8.1 and Laravel 10 or later. Add the stylesheet to your layout:

```blade
<link rel="stylesheet" href="{{ asset('vendor/heroicons-animated/heroicons-animated.css') }}">
```

## Usage

```blade
<button data-heroicon-trigger>
    <x-heroicon name="bell" size="20" /> Alerts
</button>

<x-heroicon name="wrench" :state="$job->status" label="Build" class="text-red-500" />
```

An icon plays when the pointer is over it. To play it from a button around it, put `data-heroicon-trigger` on the button.

## Options

| Option | Default |  |
| --- | --- | --- |
| `size` | 24 | Width and height. |
| `color` | `currentColor` | The colour of the lines. |
| `stroke-width` | 1.5 | The width of the lines. |
| `trigger` | hover | `hover`, `mount` or `none`: what plays the icon. |
| `state` | idle | What the icon shows. |
| `label` | None | What screen readers say. Without it they skip the icon. |

Other attributes go to the `<svg>`. A name, trigger or state that doesn't exist throws an exception.

## States

24 icons, such as `wrench` and `lock-closed`, can show what the thing they stand for is doing: `waiting`, `working`, `failed` or `done`. An icon without states stays idle. See [Icon states](https://www.heroicons-animated.com/docs/guides/states).

## Reduced motion

Icons don't play for people who ask their system for less motion. A waiting or working icon only fades in and out.

## License

MIT
