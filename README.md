# COVID-19 Cases — Brazil

A mobile-first dashboard built with Ionic + React that shows real-time COVID-19 statistics for each Brazilian state.

## Stack

- [Bun](https://bun.sh) — package manager and test runner
- [React 19](https://react.dev) + [TypeScript 6](https://www.typescriptlang.org/)
- [Ionic 9](https://ionicframework.com/) — mobile UI framework
- [Capacitor 8](https://capacitorjs.com/) — Android/iOS packaging
- [React Router 7](https://reactrouter.com/) — routing
- [Axios 1](https://axios-http.com/) — HTTP client
- [Playwright](https://playwright.dev) — end-to-end tests
- [Covid19 Brasil API](https://github.com/devarthurribeiro/covid19-brazil-api) — data source

## Getting started

Requires [Bun](https://bun.sh) 1.4+ and Node.js 22+ (Vite, Playwright and the Capacitor CLI run on Node).

```bash
bun install
bun start
```

## Architecture

State management uses a single React Context (`CovidProvider` in `src/contexts/data.tsx`). All data fetching happens there on mount; components consume it via the `useCovid()` hook.

```
App → Routes (CovidProvider wraps everything)
         └── Home
               ├── Header           ← decorative image with gradient overlay
               ├── StateSelector    ← compact button → searchable modal (IonSearchbar)
               └── Cards            ← 2×2 stat grid, single useMemo find
```

## Scripts

| Command | Description |
|---|---|
| `bun start` | Start dev server |
| `bun run build` | Type-check and production build |
| `bun run lint` | ESLint + Prettier check |
| `bun test` | Unit tests (bun test + happy-dom + Testing Library) |
| `bun run test:e2e` | End-to-end tests with Playwright (run `bunx playwright install chromium` once) |
| `bun run android:init` | Generate the `android/` platform folder (run once) |
| `bun run android:sync` | Rebuild web and sync to Android |
| `bun run android:open` | Open project in Android Studio |

## Security note

`package.json` forces `tar` to `^8.0.0` through `overrides`. `@capacitor/cli` still asks for `tar ^7.5.3`, and tar 7.5.5 to 7.x is affected by GHSA-4pf9-5fpx-xmr6, GHSA-3wwj-8j6r-q339 and GHSA-jmj2-9c5q-vw73. Remove the override once Capacitor depends on tar 8.

## License

MIT — by Lucas Juan
