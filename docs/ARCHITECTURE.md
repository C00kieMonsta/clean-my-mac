# Architecture

Clean My Mac is a pnpm workspace with a React frontend, shared TypeScript types, and a Tauri native backend. The native app targets macOS 13 and later. The browser preview uses sample data.

## Code map

| Location | Responsibility |
| --- | --- |
| `apps/desktop/src/App.tsx` | Scan views, selection, review, and cleanup results |
| `apps/desktop/src/components/` | Shared interface components |
| `apps/desktop/src/styles.css` | Interface styles |
| `apps/desktop/src/lib/bridge.ts` | Tauri commands and browser-preview fallback |
| `apps/desktop/src/lib/demo.ts` | Synthetic preview data |
| `packages/core/src/index.ts` | Shared frontend types, formatting, and selection rules |
| `apps/desktop/src-tauri/src/lib.rs` | Command registration, scan orchestration, cleanup policy, and validation |
| `apps/desktop/src-tauri/src/discovery.rs` | Bounded discovery of project output and caches |
| `apps/desktop/src-tauri/src/source_guard.rs` | Source-file and repository protection |
| `apps/desktop/src-tauri/src/worktrees.rs` | Git worktree inspection |
| `apps/desktop/src-tauri/src/insights.rs` | Read-only macOS and process diagnostics |
| `apps/desktop/src-tauri/tauri.conf.json` | Bundle settings, window settings, and content security policy |
| `apps/desktop/src-tauri/capabilities/` | Tauri capability configuration |

## Frontend and native boundary

The frontend calls the functions in `bridge.ts`. In the desktop app, these invoke Rust commands registered in `lib.rs`. In a browser, the bridge returns demo data. A browser preview never performs native cleanup.

Rust owns filesystem access and cleanup authorization. Frontend selection controls help users review a request, but cannot replace backend validation. Shared types in `packages/core` describe the data returned by Rust. Changes to serialized fields must update both sides.

## Cleanup rules

Scanning gathers candidates and filesystem metadata within defined path, time, depth, and entry limits. Findings include eligibility and risk information. Some findings, including worktrees and sensitive app data, are inspection-only.

Before cleanup, the backend checks the selected item against the scan's registered candidate and safety fingerprint. It repeats path, source, and allowlist checks before moving an eligible item to the macOS Trash. Preserve these checks when adding scan locations or cleanup types. Use [the privacy model](PRIVACY.md) as the behavior reference.

## Tests

Frontend tests live beside the code in `*.test.ts` and `*.test.tsx` files. Vitest uses jsdom and mocks the native bridge. Rust unit tests live in their modules and use temporary fixtures for filesystem behavior. The optional browser smoke test is `apps/desktop/qa/smoke.mjs`.

See [CONTRIBUTING.md](../CONTRIBUTING.md) for setup and commands.
