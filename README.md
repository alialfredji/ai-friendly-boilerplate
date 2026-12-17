# ai-friendly-boilerplate

A TypeScript starter for Node.js backend apps, set up so AI coding assistants can work in it safely.

- For starting a new backend project with strict TypeScript, tests, linting, git hooks and CI already in place.
- `AGENTS.md` and `docs/ai/` tell AI tools how the code is laid out and how to make changes.
- Built on [hook-app](https://www.npmjs.com/package/hook-app): each feature is a small module that talks to others through hooks.
- This is a GitHub template repo. Click **Use this template** to start your own.

Backend only. For the version meant to add a React frontend, see [ai-friendly-boilerplate-with-frontend](https://github.com/alialfredji/ai-friendly-boilerplate-with-frontend).

## Quick start

Needs Node.js (CI uses 22) and pnpm 10.

```bash
pnpm install
pnpm dev      # run with tsx
pnpm check    # type-check, tests and lint
```

Build and run the compiled app:

```bash
pnpm build
pnpm start
```

## Usage

- Add a feature: create `src/features/<name>/index.ts` and register it in `src/index.ts`. See [Adding a new feature](docs/project-guide.md#adding-a-new-feature).
- Tests: `pnpm test`, `pnpm test:watch`, `pnpm test:coverage`.
- Lint and format: `pnpm lint`, `pnpm lint:fix`, `pnpm format`.
- Before each commit, a Husky hook runs lint-staged: Biome, type-check, tests and secretlint.
- CI on GitHub Actions runs install, type-check, lint, format check, tests and build.

## What's inside

- TypeScript (strict), Vitest, Biome
- Husky and lint-staged, secretlint
- `AGENTS.md` for any AI coding tool, `opencode.json` for OpenCode

## Docs

- [Project guide](docs/project-guide.md): layout, all scripts, how hook-app features work
- [AI setup](docs/ai/README.md) and the guides in [docs/ai/](docs/ai/)
- [AGENTS.md](AGENTS.md): instructions for AI assistants
- [TASKS.md](TASKS.md): task list

## License

ISC (declared in `package.json`).
