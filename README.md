# ModelBound for Claude Code

Check agent skills before Claude follows them. Free and open source.

## Install

In Claude Code:

```
/plugin marketplace add ModelBound/modelbound-claude-code-plugin
/plugin install mb@modelbound
```

Needs Node 20 or later.

## Works with no account

| Command | What it does |
|---|---|
| `/mb:flight-check [path]` | Find unsafe commands, leaked keys, hidden instructions and endless retries. |
| `/mb:profile [folder]` | List every skill and rule by size, with its problems. |
| `/mb:harness <file>` | Is this skill safe to run while nobody is watching? |

The plugin also protects your work automatically:

- **Backups.** A skill file is copied to `.modelbound/backups/` before Claude edits it. Turn off with `MODELBOUND_DISABLE_BACKUP=1`.
- **Dangerous commands.** Deleting your home or system folders, piping a download into a shell, and `chmod -R 777` are stopped.
- **Private addresses.** Claude can't fetch pages from your local network.

Change these under `hooks` in `~/.modelbound/config.json`: `bashGuard`, `bashDenylist`, `webFetchGuard`, `webFetchAllowlist`.

## With the ModelBound platform

Sync, tests, versions and live runs use the hosted [ModelBound platform](https://modelbound.co/platform), a separate paid product. Sign in with `/mb:sign-in`.

| Command | What it does |
|---|---|
| `/mb:sync-rules`, `/mb:push-skill <path>` | Bring your team's skills in, or send one to the library. |
| `/mb:optimize <file or skill>` | Suggest a shorter version. |
| `/mb:pipeline <skill>`, `/mb:test <skill>`, `/mb:benchmark` | Run a skill's checks and tests. |
| `/mb:versions`, `/mb:diff`, `/mb:restore` | Work with earlier versions. |
| `/mb:report`, `/mb:reliability`, `/mb:trace` | Record how a skill did in real work. |

While you're signed in, edits to skill files sync automatically. Set `hooks.autoSync` to `false` to stop that. Settings files are never synced.

## Contribute

```bash
npm ci
npm test
```

The tests run every hook the way Claude Code does. Checks themselves live in [modelbound-cli](https://github.com/ModelBound/modelbound-cli).

## License

MIT
