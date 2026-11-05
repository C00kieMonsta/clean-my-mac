# Security policy

## Reporting

Use GitHub's [private vulnerability report form](https://github.com/C00kieMonsta/clean-my-mac/security/advisories/new). Keep vulnerability details out of public issues and pull requests until maintainers have assessed the report.

Include:

- The app version or commit, macOS version, and processor architecture.
- Reproduction steps using disposable files and synthetic paths.
- Expected behavior, observed behavior, and potential impact.
- A minimal proof of concept or suggested fix, if available.

Remove credentials, personal paths, and transcript contents. Do not attach private files. If the form is unavailable, use the [question form](https://github.com/C00kieMonsta/clean-my-mac/issues/new?template=question.yml) to request a private contact channel without describing the vulnerability.

The maintainer will use the private report to discuss reproduction, fixes, and disclosure. Response times depend on availability.

## Scope

Security reports include:

- Bypasses of cleanup confirmation or the cleanup allowlist.
- Failures in symlink, source-file, repository, or worktree protection.
- Incorrect final path validation or unexpected changes to protected files.
- Exposure of local data.

Stop testing on personal files if cleanup behaves unexpectedly. The [privacy and cleanup model](docs/PRIVACY.md) describes intended behavior and limits.

Use the [public issue forms](https://github.com/C00kieMonsta/clean-my-mac/issues/new/choose) for other bugs, feature requests, and questions.

## Supported versions

Security maintenance targets `main` and the latest published release, when available. Older releases do not receive separate backports. Reproduce reports on the latest code or release when it is safe to do so.
