# Contributing

Contributions to Clean My Mac are welcome, including bug reports, documentation, tests, accessibility improvements, and code changes. Browse [good first issues](https://github.com/C00kieMonsta/clean-my-mac/labels/good%20first%20issue) for scoped tasks, or report a problem you can reproduce.

All participants must follow the [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md).

## Development setup

| Requirement | Browser preview | Native app |
| --- | --- | --- |
| Operating system | macOS, Linux, or Windows | macOS 13 or later |
| Node.js | 22 | 22 |
| pnpm | 10.20.0 | 10.20.0 |
| Rust | Not required | Stable, with rustfmt and Clippy |
| Xcode Command Line Tools | Not required | Required |

The root `package.json` pins pnpm. If your Node.js installation includes Corepack, enable it with `corepack enable`. Otherwise, install the pinned version using the [pnpm installation guide](https://pnpm.io/installation).

For native development, install Xcode Command Line Tools with `xcode-select --install` and Rust through [rustup](https://rustup.rs/). The repository's `rust-toolchain.toml` selects stable Rust and the required components.

Fork the repository on GitHub. Replace `YOUR-USERNAME` below with your GitHub username:

```sh
git clone https://github.com/YOUR-USERNAME/clean-my-mac.git
cd clean-my-mac
git switch -c fix/short-description
pnpm install --frozen-lockfile
```

Local development does not require an Apple account, signing certificate, API key, or environment file.

## Local development

Start the browser preview:

```sh
pnpm dev
```

Open <http://127.0.0.1:1427>. The preview uses sample data and cannot read or change local files.

On macOS, start the native app:

```sh
pnpm desktop
```

The native app reads real filesystem metadata. Use disposable files when testing cleanup. See the [architecture guide](docs/ARCHITECTURE.md) for the code map and the [privacy model](docs/PRIVACY.md) for expected behavior.

## Tests

Run the full check suite on macOS:

```sh
pnpm check
```

This runs TypeScript checks, frontend tests and build, Rust formatting, Rust tests, and Clippy. Cargo uses `--locked` to preserve dependency resolution. Native diagnostics that inspect the current user's filesystem are ignored by default and are not required for CI.

For frontend development on any supported platform:

```sh
pnpm typecheck
pnpm test
pnpm build
```

For the browser smoke test, install Google Chrome and keep `pnpm dev` running in another terminal:

```sh
pnpm test:smoke
```

The smoke test covers cleanup review, protected selections, navigation, search, and the minimum window size. Set `CHROME_PATH` if Chrome or Chromium is outside the default macOS location. Set `PREVIEW_URL` to test a different preview address. Screenshots are written to the ignored `artifacts/` directory.

To refresh the README screenshot, copy `artifacts/overview.png` to `docs/assets/preview.png` after a successful smoke test with sample data.

## Change guidelines

Open an issue before a large feature, new dependency, or change to cleanup eligibility. Small fixes and documentation updates can go straight to a pull request.

- Follow the surrounding code style. Format Rust with `cargo fmt --manifest-path apps/desktop/src-tauri/Cargo.toml`.
- Add regression tests for behavior changes. Use temporary directories and synthetic data.
- Keep shared TypeScript types and Rust serialization in sync.
- Test both eligible and protected paths when changing cleanup policy, source protection, symlink handling, or final validation.
- Update documentation when behavior, setup, or commands change.
- Include lockfile changes when updating dependencies. Keep unrelated upgrades and generated output out of the pull request.

## Pull requests

Target `main` from your fork and complete the pull request template. Describe the problem, resulting behavior, and validation. For visual changes, include screenshots made with sample data. Remove personal paths, credentials, and transcript contents from all reports and screenshots.

CI checks the frontend on Linux and the native backend on macOS. Fork pull requests do not use signing secrets. GitHub may require maintainer approval before running a new contributor's workflow.

The repository owner, [@C00kieMonsta](https://github.com/C00kieMonsta), reviews contributions. Keep technical discussion in the issue or pull request. Review timing depends on maintainer availability.

## Bug reports and feature requests

Use the [issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose). Bug reports should include the app version or commit, operating system, processor architecture, reproduction steps, and expected behavior. Prefer a small example with synthetic files.

If cleanup affects protected files or exposes local data, stop testing on personal files and use [private security reporting](SECURITY.md).

## Licensing

Contributions are accepted under the project's [MIT license](LICENSE). Submit only work you have permission to contribute. Preserve required license notices for third-party code and assets.
