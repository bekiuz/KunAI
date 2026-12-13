import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("KunAI page has Uzbek language and mobile viewport", () => {
  assert.match(html, /<html lang="uz">/);
  assert.match(html, /name="viewport"/);
});

test("task creation, completion, deletion and filtering controls exist", () => {
  for (const id of ["task", "priority", "due", "filter", "list", "stats"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  for (const fn of ["add()", "toggle(", "del(", "render()"]) {
    assert.ok(html.includes(fn), "Missing task workflow: " + fn);
  }
});

test("local task persistence and JSON backup/restore are present", () => {
  assert.match(html, /kunaiTasks/);
  for (const id of ["backup-export", "backup-import", "backup-file", "backup-status"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /bekiuz-local-backup/);
});

test("task text is escaped before rendering into HTML", () => {
  assert.match(html, /function esc\(s\)/);
  assert.match(html, /esc\(x\.t\)/);
});

test("backup import has size and schema validation", () => {
  assert.match(html, /2\*1024\*1024/);
  assert.match(html, /(?:function\s+validate\s*\(|(?:const|let)\s+validate\s*=\s*\(d\)\s*=>)/);
});
