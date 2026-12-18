const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { uniqueByName, normalizeName } = require("../tool-catalog.js");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const source = html.match(/const tools=(\[[\s\S]*?\n\]);/);
assert.ok(source, "the tool catalogue should be present in index.html");
const tools = JSON.parse(source[1]);

test("normalizes case, Unicode compatibility forms, and all whitespace", () => {
  assert.equal(normalizeName("  Cyber Chef\t"), "cyberchef");
  assert.equal(normalizeName("ＴＲＩＶＹ"), "trivy");
});

test("deduplicates the current catalog without dropping distinct tools", () => {
  const unique = uniqueByName(tools);
  const names = unique.map(([name]) => name.toLowerCase());

  assert.equal(unique.length, 23);
  assert.equal(names.filter(name => name === "cyberchef").length, 1);
  assert.equal(names.filter(name => name === "trivy").length, 1);
  assert.ok(names.includes("nmap"));
  assert.ok(names.includes("trivy"));
});

test("repeated rendering filters cannot reintroduce duplicate cards", () => {
  assert.match(html, /function renderTools\(\)\{let q=.*?window\.ToolCatalog\.uniqueByName\(tools\)\.filter/);

  for (const category of new Set(tools.map(([, type]) => type))) {
    const results = uniqueByName(tools).filter(([, type]) => type === category);
    const normalized = results.map(([name]) => normalizeName(name));
    assert.equal(new Set(normalized).size, normalized.length);
  }

  for (const query of ["cyber", "TRIVY", "  "]) {
    const results = uniqueByName(tools).filter(([name, , description]) =>
      `${name} ${description}`.toLowerCase().includes(query.trim().toLowerCase())
    );
    const normalized = results.map(([name]) => normalizeName(name));
    assert.equal(new Set(normalized).size, normalized.length);
  }
});
