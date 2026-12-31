// Load test: ramps concurrent connections against a running production server and reports where it degrades.
//   npm run build && npm start        (in one terminal)
//   npm run loadtest                  (in another; BASE_URL=https://staging.example.com to aim elsewhere)
// Uses autocannon via npx (nothing is added to package.json). Run it against staging, never production.
import { spawnSync } from "node:child_process";

const BASE = (process.env.BASE_URL || "http://localhost:4317").replace(/\/$/, "");
const PATHS = (process.env.PATHS || "/,/work,/blog,/contact,/api/health/live").split(",");
const STEPS = (process.env.STEPS || "20,100,400").split(",").map(Number);
const SECONDS = process.env.SECONDS || "10";

const rows = [];
for (const path of PATHS) {
  for (const c of STEPS) {
    const r = spawnSync("npx", ["--yes", "autocannon", "-c", String(c), "-d", SECONDS, "--json", BASE + path], { encoding: "utf8", shell: true, maxBuffer: 64 * 1024 * 1024 });
    try {
      const j = JSON.parse(r.stdout);
      rows.push({
        path, users: c,
        "req/s": Math.round(j.requests.average),
        "p50 ms": j.latency.p50, "p99 ms": j.latency.p99,
        errors: j.errors + j.timeouts, "non-2xx": j.non2xx,
      });
    } catch {
      rows.push({ path, users: c, "req/s": "failed to run", "p50 ms": "", "p99 ms": "", errors: "", "non-2xx": "" });
    }
  }
}
console.table(rows);
