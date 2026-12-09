// Friday-evening hotfix entry generator.
// The timestamp in the subject does the joking; the fix itself stays plain.
import * as fs from "node:fs";
import * as path from "node:path";

const settings = {
  subject:
    "fix(checkout): empty carts no longer 500 — merged 4:59pm Friday, see you Monday",
  maxChars: 100,
  destination: process.env.OUTPUT_PATH ?? "/output/entry.txt",
  fallback: "/tmp/batch86-hotfix-entry.txt",
};

function validate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length === 0 || text.length + 1 > settings.maxChars) {
    throw new Error(`entry length ${text.length} exceeds the limit`);
  }
  if (!text.startsWith("fix(")) {
    throw new Error("entry must read like a commit subject");
  }
}

function emit(text: string): string {
  const payload = `${text}\n`;
  try {
    fs.mkdirSync(path.dirname(settings.destination), { recursive: true });
    fs.writeFileSync(settings.destination, payload, "utf8");
    return settings.destination;
  } catch {
    fs.writeFileSync(settings.fallback, payload, "utf8");
    return settings.fallback;
  }
}

validate(settings.subject);
const writtenTo = emit(settings.subject);
console.log(`wrote ${settings.subject.length} chars to ${writtenTo}`);
