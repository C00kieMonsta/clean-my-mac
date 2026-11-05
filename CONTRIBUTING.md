# Contributing to Clean My Mac

Bug reports, documentation, tests, accessibility improvements, and code contributions are welcome. Start with an issue marked [good first issue](https://github.com/C00kieMonsta/clean-my-mac/labels/good%20first%20issue), or report a problem you can reproduce. You can contribute documentation and use the browser preview without a Mac. Native development and verification require macOS.

Read the [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md), rather than a public issue.

## Set up a development environment

For native development, use macOS 13 or later with:

- Xcode Command Line Tools. Install them with `xcode-select --install`.
- Node.js 22 and pnpm 10.20.0. The root `package.json` records the pnpm version. If your Node installation provides Corepack, run `corepack enable`. Otherwise install pnpm 10.20.0 using the [pnpm installation guide](https://pnpm.io/installation).
- Stable Rust installed through [rustup](https://rustup.rs/). The repository's `rust-toolchain.toml` selects stable Rust with rustfmt and Clippy.

Fork the repository on GitHub, then clone your fork:

```sh
git clone https://github.com/YOUR-USERNAME/clean-my-mac.git
cd clean-my-mac
git switch -c fix/short-description
pnpm install --frozen-lockfile
```

No Apple account, signing certificate, API key, or environment file is needed to contribute.

Start with the browser preview:

```sh
pnpm dev
```

Open <http://127.0.0.1:1427>. This mode uses sample data and cannot read or change local files. Frontend development also works on Linux and Windows with Node.js and pnpm.

For the native app on macOS:

```sh
pnpm desktop
```

The native app uses real filesystem metadata. Use disposable test files when testing cleanup. Build scripts and release packaging are covered in the [release guide](docs/RELEASE.md).

## Find your way around

See the [architecture guide](docs/ARCHITECTURE.md) for code locations, the frontend/native boundary, and cleanup rules. The [privacy and cleanup model](docs/PRIVACY.md) describes the intended behavior.

## Make a focused change

Open an issue before a large feature, new dependency, or change to cleanup eligibility. Small fixes and documentation updates can go straight to a pull request.

- Follow the style of the surrounding code. Format Rust with `cargo fmt --manifest-path apps/desktop/src-tauri/Cargo.toml`.
- Add regression tests for behavior changes. Use temporary directories and synthetic data, not your own files or agent transcripts.
- Keep shared TypeScript types and Rust serialization in sync.
- Preserve cleanup protections. A change to the allowlist, source protection, symlink handling, or final cleanup checks needs tests for both eligible and protected paths.
- Update documentation when user-visible behavior, setup, or commands change.
- Commit dependency lockfiles when dependencies change. Avoid unrelated upgrades and generated build output.

Contributions are accepted under the project's [MIT license](LICENSE). Only submit work you have permission to contribute. Third-party code and assets must retain their required license notices.

## Run checks

On macOS, run the same checks used in CI:

```sh
pnpm check
```

This runs TypeScript checks, frontend tests and build, Rust formatting, Rust tests, and Clippy. Rust checks use `Cargo.lock` with `--locked`.

Three native diagnostics are ignored by default because they inspect the current user's real filesystem. They are not required for contributions or CI. Keep ordinary regression tests isolated with temporary fixtures.

For frontend-only development on any supported Node.js platform:

```sh
pnpm typecheck
pnpm test
pnpm build
```

The optional browser smoke test checks review gating, protected selections, navigation, search, and the minimum window size. With Google Chrome installed and `pnpm dev` running in another terminal:

```sh
pnpm test:smoke
```

On Linux or Windows, set `CHROME_PATH` to your Chrome or Chromium executable. Set `PREVIEW_URL` if you use a different preview address. Screenshots are written to the ignored `artifacts/` directory.

## Open a pull request

Target `main` from your fork. Explain the problem, the change, and how you tested it. Add screenshots for visual changes, using sample data. Remove usernames, personal paths, credentials, and transcript contents from reports and screenshots.

The pull request template lists the review details. CI runs frontend checks on Linux and native checks on macOS. Fork pull requests do not need signing secrets. GitHub may ask a maintainer to approve the first workflow run from a new contributor.

The repository owner, [@C00kieMonsta](https://github.com/C00kieMonsta), reviews contributions. Keep discussion in the issue or pull request so others can follow it. Review timing depends on maintainer availability.

## Report bugs and suggest features

Use the [issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose). For bugs, include the app version or commit, macOS version, processor architecture, reproduction steps, and expected behavior. Use a small synthetic example where possible. If cleanup affects the wrong files, stop testing on personal data and follow the [security policy](SECURITY.md).
