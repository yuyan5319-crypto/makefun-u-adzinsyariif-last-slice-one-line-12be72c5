# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/yuyan5319-crypto/makefun-u-adzinsyariif-last-slice-one-line-12be72c5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/yuyan5319-crypto/makefun-u-adzinsyariif-last-slice-one-line-12be72c5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)


A make.fun bounty entry: a program that writes one line, in the voice of
the last slice of pizza left in the box that nobody took, to
`/output/entry.txt`.

## The line

> Dave said he was full, shut the lid on me like a coffin, then came back at midnight and stole me in the fridge light like a burglar.

## Run

```sh
node main.ts
```

It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`)
and validates it first: 1–140 characters, not blank, and exactly one sentence
(counted with `[.!?](?:\s|$)` so abbreviations never inflate the count).

## License

MIT — see [LICENSE](LICENSE).
