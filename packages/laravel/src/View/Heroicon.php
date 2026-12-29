<?php

namespace HeroiconsAnimated\Laravel\View;

use HeroiconsAnimated\Laravel\Heroicons;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;
use InvalidArgumentException;

class Heroicon extends Component
{
    public function __construct(
        public string $name,
        public string|int|float $size = 24,
        public string $color = 'currentColor',
        public string|int|float $strokeWidth = 1.5,
        public string $trigger = 'hover',
        public string $state = 'idle',
        public ?string $label = null,
    ) {
        if (! in_array($trigger, Heroicons::TRIGGERS, true)) {
            throw new InvalidArgumentException("\"{$trigger}\" is not a trigger: use ".implode(', ', Heroicons::TRIGGERS).'.');
        }
        if (! in_array($state, Heroicons::STATES, true)) {
            throw new InvalidArgumentException("\"{$state}\" is not a state: use ".implode(', ', Heroicons::STATES).'.');
        }
    }

    public function render(): View
    {
        return view('heroicons-animated::heroicon', [
            'body' => Heroicons::body($this->name, $this->state),
            'shown' => $this->state !== 'idle' && Heroicons::hasStates($this->name) ? $this->state : null,
        ]);
    }
}
