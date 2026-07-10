import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://agreement-is-not-confidence.test/", {
      headers: { accept: "text/html", host: "agreement-is-not-confidence.test" },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete research report", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Agreement Is Not Confidence \| Wesley Junwei Su<\/title>/i);
  assert.match(html, /Agreement is not confidence\./i);
  assert.match(html, /27\/30/);
  assert.match(html, /Held-out confirmation/i);
  assert.match(html, /What this study does not establish/i);
  assert.match(html, /\/og\.png/);
  assert.doesNotMatch(html, />WJS</);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/i);
});

test("removes starter-only assets and metadata", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
  ]);

  assert.match(page, /Confidence needs diversity with consequences/);
  assert.match(layout, /generateMetadata/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app\/_sites-preview", root)));
});
