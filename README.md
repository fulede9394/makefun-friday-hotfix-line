# Friday 5 PM Hotfix

[![make.fun](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) [![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/fulede9394/makefun-friday-hotfix-line/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1) [![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/fulede9394/makefun-friday-hotfix-line/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the make.fun competition "Friday 5 PM Hotfix: the sharpest one-line commit message".

The entry line is:

> fix(checkout): empty carts no longer 500 — merged 4:59pm Friday, see you Monday

It is written as a real, usable git commit subject: it names the component
(checkout), what broke (empty carts returning 500), and that it is fixed,
with the Friday 4:59pm merge time carrying the sting — whatever happens
next, nobody is looking at it until Monday.

## Run

```sh
node main.ts
```

This validates the entry (exactly one line, at most 100 characters in the
output file) and writes it to `/output/entry.txt`, creating the directory
if needed. If `/output` is not writable locally, it falls back to
`/tmp/batch86-hotfix-entry.txt`; `OUTPUT_PATH` can override the destination.
Output is deterministic.
