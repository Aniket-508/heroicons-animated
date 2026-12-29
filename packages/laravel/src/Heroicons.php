<?php

namespace HeroiconsAnimated\Laravel;

use InvalidArgumentException;

final class Heroicons
{
    public const STATES = ['idle', 'waiting', 'working', 'failed', 'done'];

    public const TRIGGERS = ['hover', 'mount', 'none'];

    /** @var array<string, array{body: string, states?: array<string, string>}>|null */
    private static ?array $icons = null;

    /** @return list<string> */
    public static function names(): array
    {
        return array_keys(self::icons());
    }

    public static function hasStates(string $name): bool
    {
        return isset(self::icon($name)['states']);
    }

    /** The drawing inside the SVG, in a state if the icon has it. */
    public static function body(string $name, string $state = 'idle'): string
    {
        $icon = self::icon($name);

        return $icon['states'][$state] ?? $icon['body'];
    }

    /** @return array{body: string, states?: array<string, string>} */
    private static function icon(string $name): array
    {
        return self::icons()[$name]
            ?? throw new InvalidArgumentException("There is no Heroicon named \"{$name}\".");
    }

    /** @return array<string, array{body: string, states?: array<string, string>}> */
    private static function icons(): array
    {
        return self::$icons ??= require __DIR__.'/../resources/icons.php';
    }
}
