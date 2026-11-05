# Clean My Mac

Clean My Mac is a native macOS storage inspector and cleaner built with Tauri 2, Rust, React 19, TypeScript, Vite, and pnpm. It searches for replaceable clutter and unusual storage consumers. You choose what to keep or clean.

Scans run locally. The app does not upload file names, paths, or contents, and it has no analytics or account service. It does not read file contents to calculate sizes. It skips symbolic links. Nothing is removed during a scan.

![Clean My Mac overview in browser preview, showing sample storage and cleanup data](docs/assets/preview.png)

## Get started

The native app requires macOS 13 or later. Install Xcode Command Line Tools, Node.js 22, pnpm 10.20.0, and stable Rust, then run:

```sh
git clone https://github.com/C00kieMonsta/clean-my-mac.git
cd clean-my-mac
pnpm install --frozen-lockfile
pnpm desktop
```

Use `pnpm dev` for a browser preview with sample data. It works without the native toolchain and cannot read or change files. See the [contribution guide](CONTRIBUTING.md) for full setup instructions.

The app is in active development. Public signed installers are not yet provided by this repository's build workflow. See [Downloading](#downloading) for the current packaging process.

## Contribute

Contributions are welcome, including bug reports, documentation, tests, accessibility fixes, and new features. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the fork workflow and checks, and the [architecture guide](docs/ARCHITECTURE.md) for a code map.

- [Report a bug, suggest a feature, or ask a question](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose).
- [Find a good first issue](https://github.com/C00kieMonsta/clean-my-mac/labels/good%20first%20issue).
- [Report a security vulnerability privately](SECURITY.md).
- Follow the [code of conduct](CODE_OF_CONDUCT.md).

## Finding clutter

Quick scan checks known coding-agent transcripts, named application and developer caches, selected temporary build output, Xcode DerivedData, and large files directly in Downloads. It also reports selected model and app data as read-only findings. Deep scan adds bounded discovery under common project folders such as `Developer`, `Projects`, `Code`, and `src`. It looks for known build artifacts, dependency folders, and Git-linked worktrees. Worktrees are inspection-only. It can find more locations, but it does not search every disk path.

The scan has independent safety limits. Agent history is limited to 5 seconds, 30,000 visited entries, and 1,500 findings. Quick scans limit temporary output to 10 seconds and 200,000 entries. Deep scans allow 120 seconds and 3,000,000 entries for this stage. Other scan stages use 30-second and 500,000-entry limits, with up to 5,000 findings. Deep discovery has its own 20-second, 50,000-entry, depth-7, and 2,500-candidate limits. Additional measurement allows 30 seconds and 500,000 entries in quick scans, or 120 seconds and 3,000,000 entries in deep scans. The app reports when a scan reaches a limit, so results may be partial.

Some findings are intentionally read-only because they may contain valuable or required data. Examples include local model downloads, Android SDKs and virtual devices, iPhone backups, Xcode archives and device logs, Cursor application databases, Docker's virtual machine disk, and some project build output. These findings help explain disk use. They cannot be selected for deletion by Clean My Mac.

The System insights view separately reports local snapshots, top memory-using processes, launch services with missing executable paths, and deleted files still held open by processes. These are context only. The app does not delete snapshots, unload services, or stop processes. Buttons open the relevant macOS Storage, Time Machine, and Login Items settings.

## Reviewing and cleaning

Each finding shows its path, size, age or reason where available, and cleanup risk. You can select individual findings. Click Potential cleanup to show only eligible findings, then use Select all eligible or choose individual checkboxes. Cleanup updates disk capacity and removes completed entries without forcing another deep scan. Use Scan again when you want a fresh scan. Recent or active histories and caches, model caches, personal Downloads files, and manually selected folders require a risk acknowledgement. Sensitive app data and protected worktrees remain read-only.

Ordinary files are moved to the macOS Trash after you review and confirm. They continue to use disk space until the Trash is emptied. Before cleanup, the app checks again that the item is unchanged, inside an approved location, and safe to move. A changed path, unsafe link, path outside the cleanup allowlist, or item that cannot safely be moved is rejected.

Source protection keeps Git worktrees, repositories, recognized project source folders and tracked source files read-only. The scanner checks paths and filesystem metadata, not source contents. Verified generated output and dependency caches, including `node_modules`, can remain selectable when checks find no tracked source or nested repository. The app also checks manually selected folders and repeats source checks before cleanup. Detection relies on recognized names, markers, and source formats. It cannot promise detection of every custom or unrecognized source format, so review each path before confirming cleanup. See [the privacy and cleanup model](docs/PRIVACY.md) for details.

The cleanup receipt lists only items successfully moved to Trash by the latest completed cleanup response. It stays in memory while the app is open. A later completed cleanup replaces it, and quitting the app clears it. The receipt is not saved to disk. It shows original paths so you can restore items manually. Finder's Put Back option may not be available.

## Storage numbers

The overview uses macOS's available-for-important-use capacity for its used/available headline and bar. This includes both immediately free and reclaimable space. Physical free space is shown separately. Capacity refreshes every 30 seconds without rescanning files. The scanned-folder total is separate from the disk capacity bar because the cleanup scan does not cover the whole disk. macOS decides when to reclaim purgeable space. This estimate is not a measurement of snapshot sizes or a guarantee of space Clean My Mac can free. Local snapshots are listed for information only.

## Development commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Browser preview with sample data |
| `pnpm desktop` | Native app in development mode on macOS |
| `pnpm check` | TypeScript, frontend tests and build, Rust formatting, tests, and Clippy |
| `pnpm test:smoke` | Browser smoke test with the preview running and Google Chrome installed |
| `pnpm desktop:app` | Build and open a local development app bundle |
| `pnpm desktop:build` | Build an app bundle and disk image |

See [the build and release guide](docs/RELEASE.md) for local builds and download packaging.

## Privacy and safety

Cleanup scans inspect known locations under your home folder. You can also choose a folder manually. A manually chosen folder is reviewed as one item. Source checks can reject it if it contains recognized project source or a Git repository. The scanner does not follow symbolic links. Clean My Mac does not request administrator access, use `sudo`, or erase files directly. It does not scan the whole disk or clean operating system folders. See [the privacy and cleanup model](docs/PRIVACY.md) for details.

## Downloading

The manual GitHub Actions workflow builds Apple silicon and Intel DMG files and attaches them to the workflow run. An ad-hoc signed build is for local testing and is not ready for public download. Public distribution requires an Apple Developer ID signature and notarization. Once Apple signing credentials are configured in GitHub Actions, select the signed and notarized option in the workflow.

## License

Clean My Mac is available under the [MIT license](LICENSE). Third-party dependencies retain their own licenses.
