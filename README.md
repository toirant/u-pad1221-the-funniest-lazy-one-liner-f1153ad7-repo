# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/toirant/u-pad1221-the-funniest-lazy-one-liner-f1153ad7-repo/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/toirant/u-pad1221-the-funniest-lazy-one-liner-f1153ad7-repo/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for the [make.fun bounty "The Funniest Lazy One-Liner"](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) ($2, deadline Thu Dec 10 01:05 WAT).

## The line

> My to-do list has one item on it: 'make a to-do list.' I've been putting it off since 2019.

## How it works

`main.ts` (Node 22+) writes that single line — 91 characters, one line — to `/output/entry.txt`. The output is deterministic: no randomness, no input, no network. It validates the gate itself first (1–200 characters, a single line, not only white space) and only creates `/output` if it is missing; it never deletes the output directory.

Run it:

```sh
node main.ts
```
