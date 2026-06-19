# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
# Start dev server (choose platform interactively)
npx expo start

# Start for specific platform
npx expo start --android
npx expo start --ios
npx expo start --web

# Lint
npx expo lint

# Reset to blank project (moves starter code to app-example/)
npm run reset-project
```

There is no test runner configured. To add one, follow the [Expo unit testing guide](https://docs.expo.dev/develop/unit-testing/).

## Architecture

This is an **Expo SDK 56** app using **expo-router** for file-based navigation. The entry point is `expo-router/entry` (set in `package.json`). React Compiler is enabled via `experiments.reactCompiler: true` in `app.json`.

### Directory layout

- `src/app/` — screens and layouts (expo-router file-based routing). `_layout.tsx` is the root layout wrapping all tabs.
- `src/components/` — shared UI components
- `src/constants/theme.ts` — design tokens: `Colors`, `Fonts`, `Spacing`, `BottomTabInset`, `MaxContentWidth`
- `src/hooks/` — `useTheme()` and `useColorScheme()` hooks
- `src/layout/` — layout-level components (e.g. `headers/`)
- `assets/` — images and icons

### Path aliases

`@/*` maps to `src/*`, and `@/assets/*` maps to `assets/*` (configured in `tsconfig.json`).

### Theming pattern

Colors come from `Colors.light` / `Colors.dark` in `src/constants/theme.ts`. Components consume them via `useTheme()` which resolves the current color scheme. `ThemedText` and `ThemedView` accept a `themeColor` prop typed as `ThemeColor` (a key of `Colors.light`). Spacing uses a named scale (`Spacing.one` = 4px, `Spacing.two` = 8px, … `Spacing.six` = 64px).

### Platform-specific files

Files with `.web.tsx` suffix override the native version on web (e.g. `animated-icon.web.tsx`, `app-tabs.web.tsx`, `use-color-scheme.web.ts`). Use `Platform.select()` for inline per-platform style differences.

### Navigation

Tabs are declared in `src/app/_layout.tsx` via `NativeTabs` from `expo-router/unstable-native-tabs`. Tab screens live directly in `src/app/` (`index.tsx` = Home, `explore.tsx` = Explore).
