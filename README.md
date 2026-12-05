[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/tanakatsu33/greenchecks-repo/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/tanakatsu33/greenchecks-repo/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

# greenchecks-repo

`main.ts` writes this contest entry, a single line, to `entry.txt` in the output directory. The directory is taken from the `MAKEFUN_OUTPUT_DIR` environment variable and defaults to `/output`. Before writing, the program checks that the entry is non-empty, not just whitespace, free of line breaks, and at most 140 characters (counted by code point).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Requires Node 22.18+ (or Node 22.6+ with `--experimental-strip-types`) to run TypeScript directly.

Bounty page: https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49
