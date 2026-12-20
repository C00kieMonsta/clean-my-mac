# Maintainer guide

The repository owner, [@C00kieMonsta](https://github.com/C00kieMonsta), reviews contributions and maintains project settings. The [CODEOWNERS file](../.github/CODEOWNERS) records review ownership.

## Repository settings

Keep `main` as the default branch and Issues enabled. Maintain private vulnerability reporting, secret scanning, and push protection. Private reports are handled through the [security policy](../SECURITY.md).

After the first successful run of the [CI workflow](../.github/workflows/ci.yml) on `main`, configure branch protection or a ruleset to:

- Require the **Frontend** and **Native (macOS)** checks.
- Require review of outside contributions and resolution of review conversations.
- Block force pushes and deletion of `main`.

Choose owner bypass settings that allow maintenance without requiring self-approval. Contributor workflows use read-only permissions and do not need signing secrets. Keep release credentials confined to the packaging and release workflows.

## Issue triage

Use the issue forms to gather reproduction steps and environment details. Ask for synthetic examples when a report contains private paths or files.

| Label | Use |
| --- | --- |
| `bug` | Reproducible incorrect behavior |
| `enhancement` | Proposed behavior or feature improvement |
| `documentation` | Documentation corrections or additions |
| `accessibility` | Accessibility issues and improvements |
| `good first issue` | A scoped task with code pointers, an expected result, and test instructions |
| `help wanted` | A task ready for outside contributions |

Move security-sensitive discussion to private reporting. Follow the [code of conduct](../CODE_OF_CONDUCT.md) for conduct concerns.

## Pull request review

Review the behavior, tests, documentation, and dependency changes together. Changes to cleanup eligibility, source protection, symlinks, or final validation need tests for both eligible and protected paths.

Confirm that contributed code and assets can be redistributed under their stated licenses. Preserve third-party notices. The [contribution guide](../CONTRIBUTING.md) describes submission requirements.

## Dependencies and automation

[Dependabot](../.github/dependabot.yml) checks npm, Cargo, and GitHub Actions dependencies weekly. Compatible npm and Cargo updates are grouped; major updates remain separate. Review automated pull requests and require the same checks as other changes.

GitHub Actions are pinned to commit SHAs. Preserve those pins when updating workflows and verify that replacement SHAs belong to the upstream action repositories.

## Releases

Follow the [build and release guide](RELEASE.md) for version updates, signing, validation, and publishing. Keep signing credentials in secure local storage or repository Actions secrets.
