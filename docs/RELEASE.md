# Build and release

Clean My Mac targets macOS 13 and later. This guide covers local bundles, CI artifacts, and signed distribution. See the [contribution guide](../CONTRIBUTING.md) for prerequisites and development setup.

Run commands from the repository root.

## Local builds

Install dependencies and run the full check suite:

```sh
pnpm install --frozen-lockfile
pnpm check
```

Build and open a development app bundle:

```sh
pnpm desktop:app
```

The script builds a debug bundle at `apps/desktop/src-tauri/target/debug/bundle/macos/Clean My Mac.app`. It uses ad-hoc signing when no signing identity or certificate is configured.

Build a release-mode disk image for the current architecture:

```sh
APPLE_SIGNING_IDENTITY=- pnpm desktop:build --bundles dmg
```

The DMG is written to `apps/desktop/src-tauri/target/release/bundle/dmg/`. Ad-hoc signing is suitable for local testing. Public distribution uses the signing process below.

### Universal build

To build one installer for Apple silicon and Intel:

```sh
rustup target add aarch64-apple-darwin x86_64-apple-darwin
APPLE_SIGNING_IDENTITY=- pnpm desktop:build --target universal-apple-darwin --bundles app,dmg
```

The DMG is written to `apps/desktop/src-tauri/target/universal-apple-darwin/release/bundle/dmg/`. Replace the ad-hoc signing identity and configure notarization before public distribution.

## GitHub Actions

| Workflow | Trigger | Result |
| --- | --- | --- |
| [CI](../.github/workflows/ci.yml) | Pull requests, pushes to `main`, or manual runs | Frontend checks on Linux and native checks on macOS |
| [Build macOS downloads](../.github/workflows/build-macos.yml) | Manual run | Separate Apple silicon and Intel DMGs attached to the run |
| [Release](../.github/workflows/release.yml) | Push of a `v*` tag, or manual run with an existing tag | Universal DMG, checksum, and third-party notices published as a GitHub Release |

Contributor CI has read-only repository access and does not use Apple signing credentials. The packaging workflow also runs `pnpm check` on Apple silicon before building.

Packaging defaults to ad-hoc signed review artifacts, retained for 14 days. These artifacts are intended for local testing. Gatekeeper may block a downloaded ad-hoc build. The packaging workflow does not create a GitHub Release.

The release workflow publishes the public download. It uploads the DMG as `Clean-My-Mac.dmg`, so this link always serves the latest release:

```text
https://github.com/C00kieMonsta/clean-my-mac/releases/latest/download/Clean-My-Mac.dmg
```

The release workflow signs and notarizes when all Apple secrets below are configured. Otherwise it publishes an ad-hoc signed build and the release notes point users to the README's first-launch steps.

## Signed distribution

Public downloads use an Apple Developer ID Application certificate and notarization. Configure these repository Actions secrets:

| Secret | Value |
| --- | --- |
| `APPLE_CERTIFICATE` | Base64-encoded Developer ID Application certificate in `.p12` format |
| `APPLE_CERTIFICATE_PASSWORD` | Password for the `.p12` file |
| `APPLE_SIGNING_IDENTITY` | Exact Developer ID Application identity name |
| `APPLE_ID` | Apple account used for notarization |
| `APPLE_PASSWORD` | App-specific password for that account |
| `APPLE_TEAM_ID` | Apple Developer team identifier |

Run **Build macOS downloads** with **Sign and notarize for public distribution** enabled, or push a release tag. The workflow checks the required secrets and imports the certificate into the runner keychain. Tauri uses the configured identity and notarization credentials during packaging. Missing or invalid credentials cause the workflow to fail.

For local signed builds, use an installed Developer ID certificate and configure the same signing and notarization environment variables. Follow Tauri's [macOS signing guide](https://v2.tauri.app/distribute/sign/macos/) for credential setup and its [DMG guide](https://v2.tauri.app/distribute/dmg/) for packaging details.

## Third-party notices

`pnpm licenses` runs [scripts/third-party-licenses.mjs](../scripts/third-party-licenses.mjs). It collects the license files of every Rust crate linked into the macOS binary and every npm package in the frontend bundle, and writes them to `apps/desktop/src-tauri/licenses/THIRD_PARTY_LICENSES.txt`.

The app bundle includes `LICENSE` and `THIRD_PARTY_LICENSES.txt` in `Contents/Resources`. The release workflow regenerates the notices before building and attaches them to the release. Regenerate and commit the file after dependency updates so local builds stay current.

## Publishing a release

1. Align the app version in the root `package.json`, `apps/desktop/package.json`, `apps/desktop/src-tauri/Cargo.toml`, and `apps/desktop/src-tauri/tauri.conf.json`. Refresh `Cargo.lock` after changing the native package version.
2. Run `pnpm licenses` and `pnpm check`, then commit and push to `main`.
3. Tag the reviewed revision and push the tag:

   ```sh
   git tag v0.2.3
   git push origin v0.2.3
   ```

4. The release workflow checks that the tag matches `tauri.conf.json`, runs `pnpm check`, builds the universal DMG, and publishes the release.
5. Download the published DMG and test installation and launch on Apple silicon and Intel Macs. Edit the release notes to describe changes and known limitations.

To retry a failed run for an existing tag, delete any partial release, then run **Release** manually with that tag. See the [maintainer guide](MAINTAINING.md) for review policy and repository settings.
