# Design — Your Job in 2027: The Sharpest Line

## The line

> By 2027, my job is approving pull requests from the model that learned to code by reading mine.

One sentence, 95 characters, no setup, no second sentence, no explainer.
It fits the gate (UTF-8 text, 1–140 characters, not only whitespace).

## Why this line

The judge's brief weighs, in order:

1. **Names the job and what AI does to it.** The job is code review —
   approving pull requests. The AI does the writing; the human is left
   holding the approve button.
2. **Insider detail.** "Learned to code by reading mine" is a detail only
   someone who lives in pull requests would reach for: the model was
   trained on the reviewer's own code, so the reviewer is now grading
   their own ghost.
3. **One beat.** The whole joke lands on the reversal in a single clause:
   teacher becomes approver of the student that outgrew them.
4. **Tight language.** No padding, no setup, no second joke crowding the
   first.
5. **True to how the work is really done.** Reviewers already approve
   machine-written diffs; the forecast is an earned extrapolation, not
   generic doom talk.

## The program

`main.ts` is a dependency-free Node program. It writes the line, and only
the line, to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT` when a local
sandbox mounts its output directory elsewhere). It is fully deterministic:
same input, same bytes, every run. It reads no files, touches no network,
and runs in well under a second.

## Alternatives considered and rejected

- A support-agent line ("apologizing for the chatbot's apology") is funny
  but the twist is a wordplay loop, not a detail of the work itself.
- An on-call pager line is vivid but spends half its budget on scene
  setting (3 a.m., the deploy, the bug) before the punch lands.
- A generic "AI took my job" line fails the judge's first criterion outright.
