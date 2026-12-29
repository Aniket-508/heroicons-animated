<?php

namespace HeroiconsAnimated\Laravel;

use HeroiconsAnimated\Laravel\View\Heroicon;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class HeroiconsServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'heroicons-animated');
        Blade::component('heroicon', Heroicon::class);

        $this->publishes([
            __DIR__.'/../resources/css/heroicons-animated.css' => public_path('vendor/heroicons-animated/heroicons-animated.css'),
        ], 'heroicons-animated');
    }
}
