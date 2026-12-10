# Test results

Gate (from the competition kit RULES.txt): `/output/entry.txt` must be UTF-8
text of 1 to 160 characters, not only white space; the brief asks for one
sentence with an exact SOL/USD price call for tomorrow plus the single
catalyst behind it. Entrypoint `main.ts` at the repo root, Node 22+, no
dependencies. LICENSE is MIT (OSI-approved).

## Local run

Command:

```sh
MAKEFUN_OUTPUT_DIR=<temp dir> node main.ts
```

Result (run locally, Node v24.22.1, exit code 0, zero errors; run again
after a validation-strengthening revision of `main.ts`, same result):

```text
SOL closes tomorrow, Dec 11, at $64.80: reclaiming today's $63.27 high trips the stop cluster above $64, and covering shorts chase thin offers to $64.80.
wrote <temp dir>/entry.txt (153 characters, mode 0644, read-back verified)
```

Checks after the run:

- `cmp` of the written `entry.txt` against the committed `entry.txt`: identical.
- Character count: 153 (gate allows 1–160), 153 bytes, exactly 1 line,
  exactly 1 sentence, not only white space.
- Output file mode: 644 (world-readable for the grader).
- `main.ts` validates the gate plus brief specifics (exact price, named
  day, one sentence) before writing and verifies the file by reading it
  back; a violation or mismatch exits non-zero.
