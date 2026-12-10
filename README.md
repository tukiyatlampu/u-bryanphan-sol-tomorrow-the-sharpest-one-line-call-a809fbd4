# u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4

[![make.fun · u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![rank](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/tukiyatlampu/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/rank.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![reward](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/tukiyatlampu/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/reward.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)

Entry for the make.fun bounty **SOL Tomorrow: The Sharpest One-Line Call**: one sentence, written by `main.ts` to `entry.txt` in the output directory.

> SOL closes tomorrow, Dec 11, at $64.80: reclaiming today's $63.27 high trips the stop cluster above $64, and covering shorts chase thin offers to $64.80.

153 characters (gate: 1–160), one sentence. Exact level, exact day, and a
single market mechanism: the stop cluster above the prior high forcing
shorts to cover into thin offers.

## How it works

`main.ts` (Node 22+, no dependencies) holds the call, validates it against the gate before writing (UTF-8 text, 1–160 characters, one line, not only white space), writes it atomically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) with mode `0644`, then reads it back and verifies it byte-for-byte. Any gate violation or mismatch exits non-zero with a named error instead of writing a bad entry.

## Quick test

```sh
mkdir -p /tmp/sol-out
MAKEFUN_OUTPUT_DIR=/tmp/sol-out node main.ts
cat /tmp/sol-out/entry.txt
```

Expected: the call printed, exit code 0. See `TEST_RESULTS.md` for the recorded run.
