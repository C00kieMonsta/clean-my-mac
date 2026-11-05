# Security policy

## Supported versions

Security fixes target the latest release and the `main` branch. Older releases do not receive separate security backports. Use the latest version when reproducing a report, if it is safe to do so.

## Report a vulnerability privately

Use GitHub's [Report a vulnerability form](https://github.com/C00kieMonsta/clean-my-mac/security/advisories/new). Do not disclose vulnerability details in a public issue or pull request before maintainers have assessed them.

Include:

- The app version or commit, macOS version, and Apple silicon or Intel architecture.
- Reproduction steps using disposable files and synthetic paths.
- Expected behavior, observed behavior, and potential impact.
- A minimal proof of concept or suggested fix, if available.

Remove credentials, personal paths, and agent transcript contents. Do not attach private files. Maintainers will use the private report to discuss reproduction, a fix, and disclosure timing. Response times depend on maintainer availability.

If the private form is unavailable, open a public issue asking for a private security contact. Include no vulnerability details.

## Security-sensitive behavior

Please report bypasses of cleanup confirmation, cleanup allowlists, symlink protection, source or Git worktree protection, or final path validation. Unexpected modification of protected files and exposure of local data also belong in a private report. Stop testing on personal files if cleanup behaves unexpectedly.

Ordinary UI bugs, feature requests, and questions can use the [public issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose).

See the [privacy and cleanup model](docs/PRIVACY.md) for intended behavior and limits.
