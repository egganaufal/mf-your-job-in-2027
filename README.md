# Your Job in 2027: The Sharpest Line

A dependency-free Node program for the make.fun bounty
`u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287`.

## What it does

Running `main.ts` writes a single line — a prediction about what AI does
to a code reviewer's job by 2027 — to `/output/entry.txt`:

> By 2027, my job is approving pull requests from the model that learned to code by reading mine.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). No
dependencies, no network, no input files. The output path can be
overridden for local testing with `MAKEFUN_OUTPUT`:

```sh
MAKEFUN_OUTPUT=/tmp/out/entry.txt node main.ts
```

## Files

- `main.ts` — the entrypoint; writes the line to `/output/entry.txt`.
- `DESIGN.md` — why this line, against the judge's brief.
- `LICENSE` — MIT license (SPDX-License-Identifier: MIT).
