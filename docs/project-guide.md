# Project guide

## Project Structure

```
ai-friendly-boilerplate/
├── src/
│   ├── index.ts                    # Application entry point
│   └── features/                   # Feature modules
│       └── feature-example/        # Example feature implementation
│           └── index.ts
├── dist/                           # Compiled output (generated)
├── coverage/                       # Test coverage reports (generated)
├── .github/                        # GitHub configuration
├── .husky/                         # Git hooks
├── .vscode/                        # VSCode settings
├── AGENTS.md                       # AI assistant instructions
├── TASKS.md                        # Project task tracking
├── biome.json                      # Biome configuration
├── tsconfig.json                   # TypeScript configuration
├── tsconfig.build.json             # Build-specific TypeScript config
├── tsconfig.test.json              # Test-specific TypeScript config
├── vitest.config.ts                # Vitest configuration
├── .secretlintrc.json              # Secret scanning configuration
└── package.json                    # Project dependencies and scripts
```

## Available Scripts

### Development
- `pnpm dev` - Run application in development mode with tsx
- `pnpm build` - Compile TypeScript to JavaScript
- `pnpm start` - Run compiled application

### Testing
- `pnpm test` - Run tests once
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:ui` - Run tests with Vitest UI
- `pnpm test:coverage` - Generate test coverage report
- `pnpm test:bench` - Run benchmark tests

### Code Quality
- `pnpm type-check` - Run TypeScript type checking
- `pnpm lint` - Lint code with Biome
- `pnpm lint:fix` - Lint and auto-fix issues
- `pnpm format` - Format code with Biome
- `pnpm format:check` - Check code formatting
- `pnpm check` - Run type-check, tests, and linting all at once

### Git Hooks
- `pnpm prepare` - Set up Husky git hooks

## Architecture

### Hook-App Framework

This project uses [hook-app](https://www.npmjs.com/package/hook-app) for a hook-based architecture that allows features to communicate through events.

### Features

Features are self-contained modules that register:
- **Hooks**: Custom events that features can emit
- **Actions**: Handlers that respond to hooks

Example feature structure (see `src/features/feature-example/`):

```typescript
export default ({ registerAction, registerHook }: RegisterContext) => {
  // Register custom hooks
  registerHook({ EXAMPLE_HOOK: 'feature-hook' });

  // Register actions for lifecycle hooks
  registerAction({
    hook: '$INIT_FEATURE',
    name: 'feature-name',
    handler: () => {
      // Initialization logic
    },
  });
};
```

### Lifecycle Hooks

- `$INIT_FEATURE` - Called when feature is being initialized
- `$START_FEATURE` - Called when feature starts (has access to full context)

## Adding a New Feature

1. Create a new directory under `src/features/`:
   ```bash
   mkdir src/features/my-feature
   ```

2. Create an `index.ts` file with your feature logic:
   ```typescript
   import type { RegisterContext } from 'hook-app';

   const FEATURE_NAME = 'my-feature';

   export default ({ registerAction, registerHook }: RegisterContext) => {
     registerAction({
       hook: '$INIT_FEATURE',
       name: FEATURE_NAME,
       handler: () => {
         console.log('[My Feature] Initializing...');
       },
     });
   };
   ```

3. Register the feature in `src/index.ts`:
   ```typescript
   import myFeature from './features/my-feature/index.js';

   hookApp({
     features: [featureExample, myFeature],
     // ... other config
   });
   ```
