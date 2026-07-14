import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("exports the complete research report for GitHub Pages", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");

  assert.match(html, /<title>Agreement Is Not Confidence \| Wesley Junwei Su<\/title>/i);
  assert.match(html, /Agreement is not confidence\./i);
  assert.match(html, /27 \/ 30/);
  assert.match(html, /Held-out confirmation/i);
  assert.match(html, /What this study does not establish/i);
  assert.match(html, /https:\/\/wesleyjunweisu\.github\.io\//);
  assert.match(html, /\/_next\//);
  assert.doesNotMatch(html, /\/codegen-uncertainty-research\//);
  assert.doesNotMatch(html, /chatgpt\.site|Sign in with ChatGPT|codex-preview/i);
});

test("keeps navigation intentionally sparse", async () => {
  const html = await readFile(new URL("out/index.html", root), "utf8");
  const links = html.match(/<a\b/gi) ?? [];

  assert.ok(links.length <= 2, `expected at most 2 links, found ${links.length}`);
  assert.doesNotMatch(html, /href=["']#/i);
});
