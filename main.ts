// Your Fridge's Worst Advice
// One line, at most 280 characters: terrible advice a smart home device
// gives its owner. The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "That yogurt expired three weeks ago, but expiration dates are just the manufacturer's opinion. Eat it — what's the worst that could happen? Besides, the bin is full and I'm not opening it again.";

if (line.length > 280) {
  process.stderr.write(`advice: line is ${line.length} characters, over the 280 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`advice: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
