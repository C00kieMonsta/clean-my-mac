# Clean My Mac

A macOS storage inspector and cleaner built with Tauri, Rust, React, and TypeScript. Find caches, build output, and other large files. Review each finding, then move selected items to the Trash.

Scans run locally. The app has no analytics or account service and does not upload file names, paths, or contents.

**[Download Clean My Mac for macOS](https://github.com/C00kieMonsta/clean-my-mac/releases/latest/download/Clean-My-Mac.dmg)** (universal DMG for Apple silicon and Intel, macOS 13 or later)

![Clean My Mac overview with sample storage and cleanup data](docs/assets/preview.png)

## Features

- **Quick and deep scans.** Inspect known cache locations, agent transcripts, developer output, and large downloads. Deep scan also searches common project folders.
- **Review before cleanup.** See each item's path, size, and risk. Cleanup requires confirmation and moves eligible items to the macOS Trash.
- **Source protection.** Keep recognized source folders, Git repositories, tracked files, and worktrees protected. Verified generated output can remain eligible.
- **System insights.** Inspect snapshots, memory use, launch services, Docker storage, and deleted files held open by processes.

Scans have time and entry limits and may return partial results. Source detection relies on recognized formats and project markers. Review each path before cleanup. See the [privacy and cleanup model](docs/PRIVACY.md) for coverage and limitations.

## Getting started

Native development requires macOS 13 or later, Xcode Command Line Tools, Node.js 22, pnpm 10.20.0, and stable Rust.

```sh
git clone https://github.com/C00kieMonsta/clean-my-mac.git
cd clean-my-mac
pnpm install --frozen-lockfile
pnpm desktop
```

For a browser preview, run `pnpm dev` and open <http://127.0.0.1:1427>. The preview uses sample data and cannot read or change local files. It requires Node.js and pnpm, and also works on Linux and Windows.

The [contribution guide](CONTRIBUTING.md) covers toolchain setup and development workflows.

## Using the app

1. Run a quick scan, or enable **Deep scan** to include common project folders.
2. Review the findings. Select **Potential cleanup** to show eligible items, then select items individually or use **Select all eligible**.
3. Open **Review cleanup**, check the paths, and confirm **Move to Trash**. Some items require a separate risk acknowledgement.
4. Use **Scan again** to refresh findings. Cleanup updates disk capacity and removes completed items without starting another deep scan.

Sensitive app data and protected source folders remain read-only. A manually added folder is reviewed as one item and must pass the same cleanup protections.

Files in the Trash continue to use disk space. The app keeps the latest cleanup receipt in memory with the original paths. Another completed cleanup replaces it, and quitting the app clears it. Finder's **Put Back** option may not be available.

The storage overview includes space macOS considers reclaimable. The scanned-folder total is a partial inventory and is separate from disk capacity. See [storage accounting](docs/PRIVACY.md#storage-accounting) for details.

## Development commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the browser preview |
| `pnpm desktop` | Start the native development app on macOS |
| `pnpm check` | Run TypeScript checks, frontend tests and build, Rust formatting, Rust tests, and Clippy |
| `pnpm test:smoke` | Test the browser preview with Google Chrome |
| `pnpm desktop:app` | Build and open a local development app bundle |
| `pnpm desktop:build` | Build an app bundle and disk image |
| `pnpm licenses` | Regenerate third-party license notices |

The smoke test requires a running preview. Native commands require macOS. See the [build and release guide](docs/RELEASE.md) for packaging and signing.

## Download

1. Download [Clean-My-Mac.dmg](https://github.com/C00kieMonsta/clean-my-mac/releases/latest/download/Clean-My-Mac.dmg) from the latest release. The same file runs on Apple silicon and Intel Macs with macOS 13 or later.
2. Open the DMG and drag **Clean My Mac** to **Applications**.
3. Open the app from **Applications**.

Each [release](https://github.com/C00kieMonsta/clean-my-mac/releases) lists a SHA-256 checksum. To verify the download:

```sh
shasum -a 256 ~/Downloads/Clean-My-Mac.dmg
```

### First launch

Release builds are ad-hoc signed and not notarized by Apple, so macOS blocks the first launch. The release notes state when a build is notarized. To open an ad-hoc signed build:

1. Open the app once and close the warning.
2. Open **System Settings > Privacy & Security**.
3. In the **Security** section, select **Open Anyway** for Clean My Mac and confirm.

If macOS reports that the app is damaged, remove the download quarantine flag and open it again:

```sh
xattr -dr com.apple.quarantine "/Applications/Clean My Mac.app"
```

Only do this for a DMG downloaded from this repository's releases page. You can also build the app from source with the steps above.

## Contributing

Bug reports, documentation, tests, accessibility improvements, and code contributions are welcome. Start with the [contribution guide](CONTRIBUTING.md) or browse [good first issues](https://github.com/C00kieMonsta/clean-my-mac/labels/good%20first%20issue).

Use the [issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose) for bugs, feature requests, and questions. Report vulnerabilities through the [security policy](SECURITY.md). All participants must follow the [code of conduct](CODE_OF_CONDUCT.md).

## Documentation

| Guide | Contents |
| --- | --- |
| [Contributing](CONTRIBUTING.md) | Setup, tests, and pull requests |
| [Architecture](docs/ARCHITECTURE.md) | Code map and frontend/native boundaries |
| [Privacy and cleanup](docs/PRIVACY.md) | Data access, scan limits, and cleanup protections |
| [Build and release](docs/RELEASE.md) | Local bundles, CI artifacts, and signing |
| [Maintainer guide](docs/MAINTAINING.md) | Review, repository settings, and dependency updates |

## License

[MIT](LICENSE). Third-party dependencies retain their own licenses. Their notices are generated into [THIRD_PARTY_LICENSES.txt](apps/desktop/src-tauri/licenses/THIRD_PARTY_LICENSES.txt), shipped inside the app bundle, and attached to each release.
