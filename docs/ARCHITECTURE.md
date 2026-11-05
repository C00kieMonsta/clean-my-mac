# Architecture

Clean My Mac is a pnpm workspace with a React frontend, shared TypeScript definitions, and a Tauri native backend. The native app targets macOS 13 and later. A browser preview uses sample data through the same frontend.

## Repository layout

| Path | Responsibility |
| --- | --- |
| [`apps/desktop/src/App.tsx`](../apps/desktop/src/App.tsx) | Scan views, selection, review, and cleanup results |
| [`apps/desktop/src/components/`](../apps/desktop/src/components/) | Shared interface components |
| [`apps/desktop/src/styles.css`](../apps/desktop/src/styles.css) | Interface styles |
| [`apps/desktop/src/lib/bridge.ts`](../apps/desktop/src/lib/bridge.ts) | Native commands and browser-preview fallback |
| [`apps/desktop/src/lib/demo.ts`](../apps/desktop/src/lib/demo.ts) | Synthetic preview data |
| [`packages/core/src/index.ts`](../packages/core/src/index.ts) | Shared types, formatting, and selection rules |
| [`apps/desktop/src-tauri/src/lib.rs`](../apps/desktop/src-tauri/src/lib.rs) | Command registration, scan orchestration, cleanup policy, and validation |
| [`apps/desktop/src-tauri/src/discovery.rs`](../apps/desktop/src-tauri/src/discovery.rs) | Bounded discovery of project output and caches |
| [`apps/desktop/src-tauri/src/source_guard.rs`](../apps/desktop/src-tauri/src/source_guard.rs) | Source-file and repository protection |
| [`apps/desktop/src-tauri/src/worktrees.rs`](../apps/desktop/src-tauri/src/worktrees.rs) | Git worktree inspection |
| [`apps/desktop/src-tauri/src/insights.rs`](../apps/desktop/src-tauri/src/insights.rs) | Read-only system diagnostics |
| [`apps/desktop/src-tauri/tauri.conf.json`](../apps/desktop/src-tauri/tauri.conf.json) | Bundle, window, and content-security settings |
| [`apps/desktop/src-tauri/capabilities/`](../apps/desktop/src-tauri/capabilities/) | Tauri capability configuration |

## Frontend and native boundary

The frontend calls functions in `bridge.ts`. In the native app, these invoke Rust commands registered in `lib.rs`. In a browser, the bridge returns demo data and prevents native cleanup.

Rust owns filesystem access and cleanup authorization. Frontend selection controls support review, while the backend validates every cleanup request. Shared types in `packages/core` describe the frontend data contract. Changes to serialized fields must update both the TypeScript definitions and Rust structures.

## Scan and cleanup flow

1. The backend discovers candidates and measures filesystem metadata within path, time, depth, and entry limits.
2. Each finding receives eligibility and risk information. The backend registers candidates and their metadata fingerprints.
3. The frontend presents findings for selection and confirmation.
4. The backend revalidates selected candidates before moving eligible items to the macOS Trash.

Validation covers the registered candidate, metadata fingerprint, path, cleanup policy, and source protection. Read-only findings, including worktrees and sensitive application data, remain ineligible. New scan locations and cleanup types must preserve these checks.

The [privacy and cleanup model](PRIVACY.md) defines coverage, limits, and expected behavior.

## Tests and development

Frontend tests use Vitest and jsdom. They live beside the code in `*.test.ts` and `*.test.tsx` files and mock the native bridge.

Rust unit tests live in their modules and use temporary filesystem fixtures. Diagnostics that inspect the real home folder are ignored by default. The optional browser smoke test is [`apps/desktop/qa/smoke.mjs`](../apps/desktop/qa/smoke.mjs).

See the [contribution guide](../CONTRIBUTING.md) for setup and test commands, and the [release guide](RELEASE.md) for packaging.
