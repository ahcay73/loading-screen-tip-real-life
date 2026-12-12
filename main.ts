// Loading Screen Tip entry for make.fun. Writes the tip to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = "Tip: Put bins out tonight; at 06:12, sprinting in slippers, you'll meet every neighbour you avoided all year.";
if (line.split(/\s+/).length > 25) throw new Error('tip over 25 words');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
