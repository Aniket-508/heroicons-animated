<?php

namespace HeroiconsAnimated\Laravel\Tests;

use DOMDocument;
use HeroiconsAnimated\Laravel\Heroicons;
use HeroiconsAnimated\Laravel\HeroiconsServiceProvider;
use Illuminate\Support\Facades\Blade;
use Illuminate\View\ViewException;
use Orchestra\Testbench\TestCase;

class HeroiconTest extends TestCase
{
    protected function getPackageProviders($app): array
    {
        return [HeroiconsServiceProvider::class];
    }

    private function svg(string $blade, array $data = []): \DOMElement
    {
        $document = new DOMDocument;
        $this->assertTrue($document->loadXML(trim(Blade::render($blade, $data))));

        return $document->documentElement;
    }

    public function test_it_renders_an_icon_with_defaults(): void
    {
        $svg = $this->svg('<x-heroicon name="beaker" />');

        $this->assertSame('heroicon heroicon-beaker', $svg->getAttribute('class'));
        $this->assertSame('24', $svg->getAttribute('width'));
        $this->assertSame('currentColor', $svg->getAttribute('stroke'));
        $this->assertSame('true', $svg->getAttribute('aria-hidden'));
        $this->assertFalse($svg->hasAttribute('role'));
        $this->assertFalse($svg->hasAttribute('data-trigger'));
    }

    public function test_it_takes_options_and_other_attributes(): void
    {
        $svg = $this->svg('<x-heroicon name="beaker" :size="32" color="red" stroke-width="2" trigger="mount" :label="$label" class="big" id="lab" />', ['label' => 'A & "B"']);

        $this->assertSame('heroicon heroicon-beaker big', $svg->getAttribute('class'));
        $this->assertSame('32', $svg->getAttribute('height'));
        $this->assertSame('red', $svg->getAttribute('stroke'));
        $this->assertSame('2', $svg->getAttribute('stroke-width'));
        $this->assertSame('mount', $svg->getAttribute('data-trigger'));
        $this->assertSame('A & "B"', $svg->getAttribute('aria-label'));
        $this->assertSame('img', $svg->getAttribute('role'));
        $this->assertFalse($svg->hasAttribute('aria-hidden'));
        $this->assertSame('lab', $svg->getAttribute('id'));
    }

    public function test_it_draws_a_state_only_if_the_icon_has_it(): void
    {
        $this->assertStringContainsString('ha-wrench-working', Blade::render('<x-heroicon name="wrench" state="working" />'));
        $this->assertSame('working', $this->svg('<x-heroicon name="wrench" state="working" />')->getAttribute('data-state'));

        $without = current(array_filter(Heroicons::names(), fn ($name) => ! Heroicons::hasStates($name)));
        $this->assertFalse($this->svg("<x-heroicon name=\"{$without}\" state=\"working\" />")->hasAttribute('data-state'));
    }

    public function test_every_icon_is_well_formed(): void
    {
        $this->assertNotEmpty(Heroicons::names());
        foreach (Heroicons::names() as $name) {
            foreach (Heroicons::STATES as $state) {
                $this->svg("<x-heroicon name=\"{$name}\" state=\"{$state}\" />");
            }
        }
    }

    public function test_it_rejects_what_it_does_not_know(): void
    {
        foreach (['name="nope"', 'name="beaker" state="nope"', 'name="beaker" trigger="nope"'] as $attributes) {
            try {
                Blade::render("<x-heroicon {$attributes} />");
                $this->fail("Rendered {$attributes}");
            } catch (ViewException $error) {
                $this->assertStringContainsString('"nope"', $error->getMessage());
            }
        }
    }
}
