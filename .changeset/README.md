# Changesets

Every change to a published package (`packages/*`) needs a changeset: a short note saying which packages change, how (patch, minor or major), and why. Add one with:

```sh
pnpm changeset
```

Commit the generated `.changeset/*.md` file with your change. When it lands on `main`, the Release workflow opens a "version packages" pull request that bumps the versions and writes each package's `CHANGELOG.md`. Merging that pull request publishes the new versions to npm and creates the GitHub releases.

The website (`apps/web`) and the private catalog are not published and need no changeset. User-facing highlights also go on the site's changelog, as an MDX entry in `apps/web/content/changelog/`.
