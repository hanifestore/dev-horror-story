# The One-Sentence Dev Horror Story

[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/hanifestore/dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/hanifestore/dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

An entry for [The One-Sentence Dev Horror Story](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9) on make.fun — one horror story for developers, 200 characters or fewer, in a single sentence. Prize pool $2 across 3 places; entries close 11 Dec 2026, 07:10 WIB.

## The story

> I pushed our AWS root key to a public repo at 02:14, and by 02:19 a cryptominer had already spent $4,800 of it.

One nightmare (a cloud credential committed to a public repo), two minute-precise timestamps five minutes apart, and a final clause that lands the scare with a new fact: the key was not just exposed, it was already being spent.

## Run

```sh
node main.ts        # writes /output/entry.txt (111 characters, one sentence)
```

Requires Node 22+. The program validates its own output against the bounty gate (UTF-8, 1–200 characters, exactly one sentence, no links or wallet-like tokens) before writing.
