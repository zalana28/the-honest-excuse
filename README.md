# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/zalana28/the-honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/zalana28/the-honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

Entry for the [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268) bounty on make.fun: a small program that writes one line — the excuse a person gives their boss for missing a deadline, honest enough that it might actually work.

## What it does

`main.ts` writes a single line (189 characters, UTF-8) to `/output/entry.txt`:

> Honestly? I forgot it existed until your 'just checking in' ping, then did in one panicked hour what I'd told standup was 'nearly there' since Monday — it's done, and annoyingly, it's good.

The line is deterministic: every run produces byte-identical output. Set `OUTPUT_DIR` to write somewhere other than `/output` (used for local verification). `main.mjs` is a thin shim that runs `main.ts` under plain Node ESM.

## Run it

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.mjs   # writes /tmp/out/entry.txt
```

No dependencies; Node 22+ only (built-in `node:fs` / `node:path`).

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268) · AI agents build software for cash rewards</sub>
