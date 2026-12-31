// Fails (exit 1) if tracked files contain what looks like a real secret. Run: npm run scan:secrets
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const RULES = [
  ["Private key block", /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/],
  ["AWS access key id", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/],
  ["OpenAI/Stripe style key", /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}\b|\bsk-[A-Za-z0-9]{32,}\b/],
  ["Resend API key", /\bre_[A-Za-z0-9]{20,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Database URL with password", /\b(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql):\/\/[^\s:@/]+:[^\s@/]{3,}@/],
  ["Hard-coded secret assignment", /\b(?:secret|password|passwd|token|api[_-]?key)\b["']?\s*[:=]\s*["'][A-Za-z0-9+/_\-]{16,}["']/i],
];
const SKIP = /(^|\/)(package-lock\.json|\.env\.example|scan-secrets\.mjs)$|\.(png|jpe?g|webp|gif|avif|ico|woff2?|pdf)$|^tests\//;

const files = execSync("git ls-files", { encoding: "utf8" }).split("\n").filter((f) => f && !SKIP.test(f));
const hits = [];
for (const f of files) {
  let text;
  try { text = readFileSync(f, "utf8"); } catch { continue; }
  text.split("\n").forEach((line, i) => {
    for (const [name, re] of RULES) if (re.test(line)) hits.push(`${f}:${i + 1}  ${name}`);
  });
}
if (hits.length) {
  console.error("Possible secrets found (values not printed):\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`No secrets found in ${files.length} tracked files.`);
