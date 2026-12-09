import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

// The First $1,000 Playbook: one short plan for making $1,000 in the
// first week with an AI agent, written for someone starting with no
// audience and no capital. It names a concrete, repeatable job
// (product listings for local shops), who pays, the cost to start ($0),
// and the arithmetic that lands past $1,000 by day 7.
const text =
  "Day 1: pick one boring, repeatable job small shops pay for - turning phone photos into clean product listings. Agent drafts 20 listings from 20 photos, you QA each. Day 2: DM 30 local shops on Instagram with 2 free samples; charge $25/listing. Day 3-4: first 10 paying shops = $250. Agent batches the rest. Day 5-6: upsell a $99/mo '10 listings a month' retainer to 8 shops = $792. Day 7: invoice, get paid by bank transfer. Cost: $0 (free agent + phone). Total: $250 + $792 = $1,042. First action today: photograph 20 items at one shop and make the samples.";

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
process.stdout.write(text);
