# Contributing to AniList Wrapper

Thanks for helping improve `@api-wrappers/anilist-wrapper`.

## Before you start

- Check existing issues and pull requests to avoid duplicate work.
- Open an issue first for new public methods, breaking changes, or larger API design changes.
- Keep method names and response shapes stable unless the change fixes a clear bug.

## Setup

You need [Bun](https://bun.sh), and Node.js 22 or newer for the package check.

```bash
git clone https://github.com/your-username/anilist-wrapper.git
cd anilist-wrapper
bun install
git switch -c feat/short-description
```

Run everything before opening a pull request:

```bash
bun run verify
```

It runs the linter, typecheck, tests, documentation checks, build, and package checks, then installs the packed package in an empty project and runs it. None of it calls AniList. `bun run lint:fix` fixes formatting.

Three more commands use the network. CI runs them every week:

| Command | Purpose |
| --- | --- |
| `bun run codegen` | Updates the generated files from AniList's schema. |
| `bun run test:documents` | Checks every operation against AniList's schema. |
| `bun run test:live` | Sends a few public reads to AniList. |

## Add or change a method

1. Write the operation in the matching file in `graphql/`.
2. Run `bun run codegen`. It creates the operation, its types, and its select types in `src/__generated__/`. Don't edit those by hand.
3. Add the method to the service in `src/services/`, with a one-line comment. Take the options object last.
4. Add tests to `test/`, and types to `test/types.test-d.ts` when they matter.
5. Run `bun run docs:methods` to update [docs/methods.md](docs/methods.md), and `bun run test:documents`.

## Code style

- Keep TypeScript strict. Prefer `unknown` or generated types over `any`.
- Don't rely on Node.js: the package also runs in Bun and browsers.
- Update the README or docs when public behaviour changes. Their code blocks are typechecked by `bun run test:docs`.

## Releases

For changes users notice, run `bun run changeset`. The release workflow opens a version pull request on `main`, and publishes to npm when that is merged. Don't change versions by hand.

## Bugs and ideas

Use the issue forms. For a bug, include the package and runtime versions, a small code sample, and what you expected. Never include a token.

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
