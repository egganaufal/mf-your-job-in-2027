import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Sharpest Line — "Your Job in 2027".
//
// One line, one sentence, 95 characters: a code reviewer whose job has
// become approving pull requests from the model that learned to code by
// reading the reviewer's own pull requests. Specific job, insider detail
// (pull-request review, training on the reviewer's code), a single beat,
// and a claim that is true to how the work is really done.
const LINE =
  "By 2027, my job is approving pull requests from the model that learned to code by reading mine.";

// The competition's deliverable: the program writes its text to
// /output/entry.txt. The path is fixed by the brief; an environment
// override exists only so the run can be reproduced in a local sandbox
// that mounts its output directory elsewhere.
const OUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
