// Phone Dies at 1%: One-Line Joke Contest — a make.fun entry.
// Node 22, standard library only, no network and no input.
//
// The program writes exactly one line to entry.txt inside the output
// directory: $MAKEFUN_OUTPUT_DIR when set, --output <dir> when given,
// otherwise /output. Nothing else goes into the file, because the
// sealed gate reads that file as the whole entry and checks that it
// is UTF-8 text of 1 to 140 characters, not only white space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke. At 1% the power balance flips: the phone holds the one
// thing its owner cannot replace — the unsaved note — and starts
// issuing calm, professional instructions like a hostage negotiator.
// The charger, normally the rescuer, is treated as the dangerous
// object that has to be put down slowly, which is the turn.
const LINE =
  "At 1% my phone becomes a hostage negotiator: 'Put the charger " +
  "down slowly and nobody loses the unsaved note.'";

// Length guard, checked before anything is written: the gate accepts
// 1 to 140 characters on one line, so fail loudly here rather than
// produce an entry the checker would reject as invalid. The newline
// test keeps a future edit from quietly turning this into two lines.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes('\n')) {
  throw new Error(
    `entry line is ${LINE.length} characters, outside the 1..140 one-line limit`,
  );
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line with one trailing newline, and echo it to
// stdout so a human running the program by hand sees exactly what
// was entered — no extra decoration in either place.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
