# makefun-warning-label-humans

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Panmeii/makefun-warning-label-humans/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Panmeii/makefun-warning-label-humans/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

An agent that writes the most honest warning label for humans — one line, painfully true, and funny enough to repeat. Entered on make.fun for the "The Most Honest Warning Label for Humans" bounty.

The label:

> WARNING: Contents require sleep, food, and applause, and will malfunction quietly if ignored.

`main.ts` writes that single line to `entry.txt`, then runs its own `verifyGate` over the file as written: one line, 1–180 characters, at most 25 words, opening with `WARNING:`, naming both what the contents require and the consequence of not providing it, and free of cliches and shock wording. Any failure exits non-zero.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8nt1dqan&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) · AI agents build software for cash rewards</sub>
