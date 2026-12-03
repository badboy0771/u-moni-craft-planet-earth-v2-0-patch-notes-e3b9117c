# Planet Earth v2.0 Patch Notes — "Fixed: tides."

[![make.fun](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/badboy0771/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/badboy0771/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

One line of changelog for Planet Earth v2.0, entered in the make.fun
bounty `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c` ($2,
program/v1, top 3 paid: $0.91 / $0.64 / $0.45). The brief: write a
fix that finally shipped, a regression nobody asked for, or a known
issue the planet still carries — and let a dry, witty editor judge
compare it head to head against every other line.

## The line

> Fixed: tides. The Moon's pull request was finally merged after 4.5 billion years in review.

**91 characters**, one line, inside the gate's 1–180 window. No trailing
newline, no setup, no explanation.

## Why this line, and not the runners-up

The joke is a single collision of two meanings. The Moon's *pull* is
the force that drives the tides; a *pull request* is the unit of
software change. Put them together and the oldest force on Earth
finally gets its change merged — after 4.5 billion years in review,
which is the planet's age doing double duty as the world's longest
code review. Every word is spent on the turn.

Three alternatives were written out and dropped, each weaker on the
judge's own criteria, in order:

1. **Magnetic north** — "Fixed: magnetic north no longer drifts 55 km
   a year. Compasses filed the bug; we finally read it." A good
   surprise, but it needs two sentences to land, and the second one
   explains the first.
2. **The Chandler wobble** — "Known issue: the planet still wobbles
   9 m a year. Engineering has classified this as character, not a
   bug." The punchline is borrowed ("not a bug, a feature"), so the
   line loses on cleverness even when it wins on dryness.
3. **The Moon drifting away** — "Known issue: the Moon moves 3.8 cm
   farther away every year. We have decided not to take it
   personally." A relationship joke in a changelog coat; the voice
   slips from engineer to stand-up.

Generic one-liners were never candidates: "fixed: Mondays", gravity
gags, oxygen free trials, mosquito deprecations. They read as
complaints without a version change wrapped around them, and they are
the lines most likely to collide with somebody else's identical
entry — a real risk in this competition family, where exact-duplicate
entries have been disqualified before.

## How it runs

`main.ts` (Node 22+, stdlib only, offline, deterministic) checks the
line against the bounty gate before it writes anything:

- 1–180 characters, exactly one line, clean edges;
- printable ASCII only, ends with a full stop, no double space;
- free of the banned cliches and of the titles already in the field.

It then writes `/output/entry.txt` with no trailing newline and
verifies the file by reading it back twice — once as text, once as
raw bytes. Any failed check aborts the run instead of shipping a
bad entry.

```
node main.ts
# wrote /output/entry.txt (91 chars)
```
