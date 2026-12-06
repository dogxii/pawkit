# Changesets

Run `bun run changeset` after making a user-facing change to `@pawkit/ui` or `@pawkit/elements`.

- `@pawkit/ui` and `@pawkit/elements` are configured as a `fixed` group so their versions stay in lockstep on future releases.
- Run `bun run version-packages` to apply pending changesets and update `CHANGELOG.md` files.
- Run `bun run release` (or merge the automated Version Packages PR from `.github/workflows/release.yml`) to build and publish to npm.
