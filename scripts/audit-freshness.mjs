import { readFileSync } from "node:fs";
import { evaluateQualityGates } from "./quality-gates.mjs";

const data = JSON.parse(readFileSync(new URL("../data/index.json", import.meta.url), "utf8"));
const today = new Date().toISOString().slice(0, 10);
const { metrics, thresholds } = evaluateQualityGates(data, today);
const stale = metrics.stale_entry_repos;
const future = data.entries.filter((entry) => entry.last_checked > today);
console.log(`Review age on ${today} UTC: ${stale.length} of ${data.entries.length} entries over ${thresholds.maximumLastCheckedAgeDays} days.`);
if (data.reviewed_at > today) console.error(`Future index date: ${data.reviewed_at}`);
for (const repo of stale) console.error(`Review due: ${repo}`);
for (const entry of future) console.error(`Future review date: ${entry.repo}`);
if (stale.length || future.length || data.reviewed_at > today) process.exitCode = 1;
