# COVID-19 Cases — Brazil

A mobile-first dashboard built with Ionic + React that shows real-time COVID-19 statistics for each Brazilian state.

## Stack

- [Bun](https://bun.sh) — package manager and test runner
- [React 18](https://reactjs.org) + [TypeScript 5](https://www.typescriptlang.org/)
- [Ionic 8](https://ionicframework.com/) — mobile UI framework
- [Capacitor 7](https://capacitorjs.com/) — Android/iOS packaging
- [React Router 6](https://reactrouter.com/) — routing
- [Axios 1](https://axios-http.com/) — HTTP client
- [Covid19 Brasil API](https://github.com/devarthurribeiro/covid19-brazil-api) — data source

## Getting started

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
| `bun run build` | Production build |
| `bun run android:init` | Generate the `android/` platform folder (run once) |
| `bun run android:sync` | Rebuild web and sync to Android |
| `bun run android:open` | Open project in Android Studio |

## License

MIT — by Lucas Juan
