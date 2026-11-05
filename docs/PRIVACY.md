# Privacy and cleanup model

This document describes what Clean My Mac reads, how it selects cleanup candidates, and which protections apply before files are moved. For setup and usage, see the [README](../README.md).

## Data access

Clean My Mac runs locally. It does not upload scan results, file names, paths, or contents. It has no analytics or account service.

Cleanup scans use directory entries and filesystem metadata to measure candidate sizes. They do not open file contents for measurement or display. The scanner skips symbolic links. System insights also read local diagnostic information, including launch-service property lists, as described below.

Agent transcripts can contain prompts, tool output, paths, and source code. The app displays their names, paths, sizes, and cleanup reasons. It does not inspect or copy transcript contents for display.

Authentication files, credentials, keychains, browser passwords, cookies, browsing history, and protected application data are excluded from cleanup. Browser cleanup candidates are limited to cache subfolders.

## Scan coverage

**Quick scan** checks known locations in the signed-in user's home folder and temporary directory. These include agent transcripts, application and developer caches, selected developer data, Xcode DerivedData, temporary build output, and large files directly in Downloads.

**Deep scan** includes quick-scan coverage and adds bounded discovery under `~/Developer`, `~/Projects`, `~/Code`, and `~/src`. It looks for recognized generated output, dependency folders, and linked Git worktrees. Worktrees are inspection-only.

Both modes check known application caches, browser-profile cache subfolders, and eligible direct children of `~/Library/Caches` and `~/.cache`. The app does not scan the entire disk or clean operating-system folders.

| Category | Examples |
| --- | --- |
| Agent history | JSONL transcripts in `~/.codex/sessions`, `~/.codex/archived_sessions`, and `~/.claude/projects` |
| Package and build caches | npm, pnpm, Yarn, Bun, Deno, pip, uv, Gradle, Maven, NuGet, Go, pre-commit, Playwright, Puppeteer, Cypress, CocoaPods, Homebrew, SwiftPM, and Xcode caches |
| Application caches | Spotify, Stremio, Chrome, Firefox, Edge, and eligible folders under `~/Library/Caches` or `~/.cache` |
| Developer output | Xcode DerivedData, Rust `target` folders, `node_modules`, framework output, Python environments and bytecode, test reports, QA screenshots, and qualifying `dist` or `build` folders |
| Temporary output | `cdk.out*` and `jest_*` directories directly inside the current user's temporary directory |
| Large downloads | Files of at least 512 MiB directly inside `~/Downloads` |

### Read-only findings

Some findings explain storage use but cannot be selected for cleanup:

- Local model data from Hugging Face, Ollama, LM Studio, and llama.cpp.
- Android SDKs and virtual devices.
- iPhone and iPad backups.
- Xcode archives and device logs.
- Cursor application state and databases.
- Docker's virtual machine disk.
- Protected project output, source folders, repositories, and worktrees.

These locations may contain personal state, backups, offline models, or data required by an application.

### Scan limits

Each stage has its own time and entry limits. These limits are not a single total duration for a scan. The app reports warnings when results may be partial.

| Stage | Quick scan | Deep scan |
| --- | --- | --- |
| Agent history | 5 seconds; 30,000 visited entries; 1,500 findings | Same |
| Temporary output | 10 seconds; 200,000 visited entries | 120 seconds; 3,000,000 visited entries |
| Other primary stages | 30 seconds; 500,000 visited entries per stage | Same |
| Project discovery | Not included | 20 seconds; 50,000 visited entries; depth 7; 2,500 candidates |
| Git discovery for known repositories | Not included | Separate 20-second stage |
| Additional measurement | 30 seconds; 500,000 visited entries | 120 seconds; 3,000,000 visited entries |

The overall scan result is limited to 5,000 findings.

## Source protection

Git repositories, worktrees, tracked files, and recognized project source folders are protected from cleanup. These checks also apply to folders added manually.

Verified generated output and dependency folders can remain eligible. Checks must find no tracked source or nested repository in the candidate. Detection uses paths, recognized manifest names, directory markers, and Git's read-only tracked-file listing. It does not inspect source-file contents.

The app checks candidates during scanning, before accepting a manually selected folder, and again before cleanup. If a required check fails or Git metadata cannot be inspected, cleanup is rejected.

Source detection relies on recognized formats and project markers. It cannot identify every custom source format. Review each path before confirming cleanup.

## Cleanup

Scanning does not change files. Cleanup requires a selection and confirmation. Recent or active histories and caches, model cache data, Downloads files, and manually selected folders require an explicit risk acknowledgement. Read-only findings remain ineligible.

Before moving an item, the app validates its path, cleanup policy, source protection, and metadata fingerprint against the registered scan result. The fingerprint detects changes in measured metadata; it is not a hash of file contents. Changed metadata, unsafe links, paths outside an approved root, and overlapping selections are rejected or skipped.

Eligible files are moved to the macOS Trash. They continue to occupy disk space until the Trash is emptied. The app does not permanently unlink files, request administrator access, or use `sudo`.

A manually selected folder is treated as one item. It must pass source and path checks before it is accepted and before it is moved.

### Cleanup receipts and restoration

The latest completed cleanup response creates an in-memory receipt of successfully moved items, including their original paths and sizes. Another completed response replaces the receipt. Quitting the app discards it. Receipts are not saved to disk.

To restore an item, move it from the Trash to its original folder. Finder's **Put Back** option may not be available.

Agent-session cleanup removes transcript files only. Agent databases and workspace indexes remain intact. An agent may continue to list a removed conversation until its own index refreshes.

## System insights

System insights are read-only. They report:

| Insight | Information read |
| --- | --- |
| Snapshots | Local Time Machine and APFS snapshots, with purgeability when macOS provides it |
| Memory | The 20 processes using the most resident memory |
| Launch services | Launch-agent and launch-daemon labels and executable paths |
| Open deleted files | Files that have been deleted but remain open in a process |
| Docker | Image, container, volume, and build-cache usage from `docker system df` |

Launch-service inspection parses local plist files and extracts the label and `Program` value, or the first `ProgramArguments` entry. The app does not display environment variables or the remaining argument list. A missing executable path suggests a possible orphan; it does not prove that an application was uninstalled.

Docker inspection has a separate eight-second timeout. It does not prune data. An unused volume may still contain a database or other valuable files.

The app does not delete snapshots, unload services, terminate processes, or close open files. It provides links to macOS Storage, Time Machine, Login Items, and Disk Utility for further review.

## Storage accounting

The storage headline and bar use macOS's available-for-important-use capacity. This includes physical free space and space macOS considers reclaimable. The app shows physical free space and the reclaimable portion separately.

Capacity refreshes every 30 seconds without rescanning files or changing the cleanup registry. The scanned-folder total is a separate, partial inventory.

Reclaimable capacity is an operating-system estimate. It is not a measurement of snapshot sizes or a guarantee of space the app can free. macOS decides when to reclaim purgeable space.

Hard-linked files are counted once within each finding. APFS snapshots and shared blocks can cause reported sizes to differ from physical space released.

## Reporting a problem

Report vulnerabilities and cleanup-protection failures through the [security policy](../SECURITY.md). Use the [issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose) for other bugs and questions. Remove personal information from reports and screenshots.
