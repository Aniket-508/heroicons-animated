# Heroicons Animated for Nuxt

The module makes every icon of [`@heroicons-animated/vue`](https://www.heroicons-animated.com/docs/frameworks/vue) a component you can use without importing it. Only the icons you use end up in your app.

## Install

```bash
npm i @heroicons-animated/nuxt
```

```ts
export default defineNuxtConfig({
  modules: ["@heroicons-animated/nuxt"],
});
```

You don't need to install the Vue package too.

## Usage

```vue
<template>
  <BeakerIcon :size="32" />
</template>
```

The props, triggers and states are those of the [Vue package](https://www.heroicons-animated.com/docs/frameworks/vue).

## Options

If the names clash with your own components, give them a prefix. This makes `<HeroBeakerIcon>`:

```ts
export default defineNuxtConfig({
  heroiconsAnimated: { prefix: "Hero" },
  modules: ["@heroicons-animated/nuxt"],
});
```

## License

MIT
