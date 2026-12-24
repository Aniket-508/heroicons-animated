# Contributing

We welcome contributions to our project! Please follow these steps to contribute:

1. Fork the repository on GitHub.

2. Clone your forked repository to your local machine:

   ```bash
   git clone https://github.com/Aniket-508/heroicons-animated.git
   ```

3. Navigate to the project directory:

   ```bash
   cd heroicons-animated
   ```

4. Create a new branch for your feature or bug fix:

   ```bash
   git checkout -b your-branch-name
   ```

5. Install the project dependencies:

   ```bash
   pnpm install
   ```

6. After implementing your changes, build the project to check for errors:

   ```bash
   pnpm build
   ```

7. Test the application to ensure your changes work as expected:

   ```bash
   pnpm lint
   ```

8. If you changed a published package (anything under `packages/`), add a changeset saying which packages change and how. CI checks for one:

   ```bash
   pnpm changeset
   ```

9. Commit your changes, with the changeset:

   ```bash
   git commit -m "Add [animation-type] animation to [icon-name]"
   ```

10. Push your changes to your fork:

    ```bash
    git push origin your-branch-name
    ```

11. Open a pull request on the original repository with a clear description of the animation you've implemented.

## Icons

Each icon is one spec, `icons/<name>.json`: its drawing and its animation as Motion values (see `packages/shared/src/spec.ts`). Two React outputs are generated from the specs:

- the npm package's icons, played by the shared player (`packages/shared`);
- the shadcn registry's items (`apps/web/public/r`), each one a standalone Motion for React component. They share two modules, written by hand: `packages/react/src/hooks/use-icon-trigger.ts`, which the npm package uses too, and `packages/react/src/registry/icon-state.tsx`.

An icon with [states](https://www.heroicons-animated.com/docs/guides/states) also has a `states` entry in its spec, and a `waiting`, `working`, `failed` and `done` variant on each animated part.

```bash
pnpm icons:react                # regenerate packages/react/src/icons after editing a spec
pnpm build-registry             # regenerate the shadcn registry
pnpm icons:check                # both are current
pnpm icons:compare              # check, in Chrome, that each plays as Motion for React would
pnpm icons:compare --registry   # the same for the registry's components
pnpm icons:compare --states     # move the icons with states through each state
pnpm icons:bench                # time mounting every React icon
```

## Releases

Releases run on [Changesets](https://github.com/changesets/changesets). When a pull request with changesets lands on `main`, the Release workflow opens a "version packages" pull request that bumps versions and writes each package's `CHANGELOG.md`. Merging it publishes to npm, with provenance, and creates the GitHub releases. Notable releases also get an entry on the [site changelog](https://www.heroicons-animated.com/changelog), written in `apps/web/content/changelog/`.

Thank you for contributing to our project!
