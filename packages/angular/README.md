# @heroicons-animated/angular

Animated [Heroicons](https://heroicons.com) for Angular with two animation engines:

- `mode="css"` (default) — pure CSS keyframes, no extra setup.
- `mode="motion"` — `@angular/animations` (requires `provideAnimations()`).

## Installation

```bash
pnpm add @heroicons-animated/angular
```

For `mode="motion"`, enable the animation provider once in your app:

```ts
import { provideAnimations } from "@angular/platform-browser/animations";

bootstrapApplication(App, { providers: [provideAnimations()] });
```

## Usage

```ts
import { Component } from "@angular/core";
import { BeakerIcon } from "@heroicons-animated/angular";

@Component({
  imports: [BeakerIcon],
  template: `
    <ha-beaker [size]="32" color="orange" [strokeWidth]="2.5" />
    <!-- or, JS-driven animation -->
    <ha-beaker [size]="32" mode="motion" />
  `,
})
export class AppComponent {}
```

Icons animate on hover by default. Pass `[animate]="true"` to run the animation on its own.

## License

MIT
