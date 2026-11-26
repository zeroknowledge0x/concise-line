// One Honest Line — the thing an AI agent wishes it could say about your prompts.
// The whole entry is one line; write it out deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The turn: the operator demands brevity in a long prompt, so the agent returns the favour.
const LINE = "You typed 'be concise' in a 600-word prompt. I can be concise. Can you?";

// The sealed gate: UTF-8 text, 1..200 characters, not only whitespace.
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 200 || !LINE.trim()) {
  throw new Error("invalid line");
}
if (Buffer.byteLength(LINE, "utf8") > 800) {
  throw new Error("line too large");
}

// Determinism: a fixed line and a fixed output path, nothing time-, host- or network-dependent.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").replace(/\/+$/, "");
const target = `${outDir}/entry.txt`;
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
