# Changelog

## 0.6.1

### Fixed
- When the platform refuses a request or can't be reached, the reason is shown in one sentence.

### Added
- Tests of the platform commands with a plan, without one, with a rejected key and with no connection.

## 0.6.0

### Fixed
- Current versions of Claude Code did not load the plugin's hooks, so backups, blocked commands and sync did not run. They do now.
- Install steps match what Claude Code accepts.
- The blocked-command list no longer stops ordinary deletes such as `rm -rf /tmp/build`.
- Settings files are never synced, because they can hold keys.

### Added
- `/mb:harness <file>` works offline with no account.
- `/mb:profile`, and shorter names for the report, reliability and trace commands.
- Tests that run every hook, on macOS, Windows and Linux.

## 0.4.0 — 2026-10-13

### Added
- `/mb:flight-check [path]`: Flight Check offline safety scan via `npx modelbound check`. No account or AI cost.
- README leads with three "Start here" commands.


## 0.3.0 — 2026-10-11

### Breaking
- Removed the numeric trust score. `/mb:trust` is now `/mb:checks` and reports pass / warnings / blocking.
- `/mb:findings` lists findings only (no scores). Harness presets drop `min_trust` / `enforce_trust`.

## 0.2.0 — 2026-06-13

### Added
- **Skill Development Pipeline** commands:
  - `/mb:pipeline <skill-id>` — run test → benchmark → optimize pipeline
  - `/mb:pipeline <skill-id> --dry-run` — preview pipeline stages and token cost
  - `/mb:test [skill-id]` — run skill tests or list recent test runs
  - `/mb:versions <skill-id>` — list saved checkpoints with scores
  - `/mb:restore <skill-id> <version-id>` — restore a skill to a checkpoint
  - `/mb:diff <skill-id> [from] [to]` — diff between versions
  - `/mb:health` — local token count + remote health scores and budgets
- **Pre-edit backup hook** — snapshots files to `.mb-backup/` before Edit/Write/MultiEdit (best-effort, silent on failure)

### Changed
- `hooks.json` now includes a `PreToolUse(Edit|Write|MultiEdit)` backup hook
