const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const page = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const moduleSource = fs.readFileSync(path.join(__dirname, "..", "practical-labs.js"), "utf8");
const stylesheet = fs.readFileSync(path.join(__dirname, "..", "black-ghost-responsive.css"), "utf8");
const root = {
  innerHTML: "",
  listeners: {},
  addEventListener(name, handler) {
    this.listeners[name] = handler;
  },
  querySelector() {
    return null;
  }
};

global.document = {
  documentElement: { lang: "es" },
  getElementById(id) {
    return id === "practicalLabs" ? root : null;
  }
};

const labs = require("../practical-labs.js");

function assertLocalized(value, location = "content") {
  if (Array.isArray(value)) {
    if (value.length === 6 && value.every(item => typeof item === "string")) {
      value.forEach((translation, index) => {
        assert.ok(translation.trim(), `${location} is missing ${labs.languages[index]}`);
      });
    } else if (value.every(item => typeof item === "string") && !location.endsWith(".flags")) {
      assert.fail(`${location} has ${value.length} entries instead of six localized strings`);
    } else {
      value.forEach((item, index) => assertLocalized(item, `${location}[${index}]`));
    }
  } else if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) assertLocalized(nested, `${location}.${key}`);
  }
}

function renderedControls(tagName, action) {
  const expression = new RegExp(`<${tagName}\\b[^>]*>`, "g");
  return [...root.innerHTML.matchAll(expression)].map(([tag]) => {
    const attributes = Object.fromEntries(
      [...tag.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)]
        .filter(([, name]) => !name.startsWith("<"))
        .map(([, name, value]) => [name, value || ""])
    );
    if (attributes["data-action"] !== action) return null;
    const dataset = Object.fromEntries(
      Object.entries(attributes)
        .filter(([name]) => name.startsWith("data-"))
        .map(([name, value]) => [
          name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()),
          value
        ])
    );
    return {
      attributes,
      dataset,
      checked: Object.hasOwn(attributes, "checked"),
      value: attributes.value || "",
      closest(selector) {
        return selector === "[data-action]" ? this : null;
      }
    };
  }).filter(Boolean);
}

function dispatchRendered(eventName, tagName, action, selector = {}, properties = {}) {
  const control = renderedControls(tagName, action).find(candidate =>
    (selector.value === undefined || candidate.dataset.value === String(selector.value)) &&
    (selector.filter === undefined || candidate.dataset.filter === selector.filter)
  );
  assert.ok(control, `rendered ${tagName} for ${action} ${JSON.stringify(selector)} should exist`);
  Object.assign(control, properties);
  root.listeners[eventName]({ target: control });
  return control;
}

function click(action, value) {
  return dispatchRendered("click", "button", action, { value });
}

function pressed(action, value) {
  return renderedControls("button", action)
    .find(control => control.dataset.value === String(value))
    ?.attributes["aria-pressed"];
}

function change(action, dataset = {}, properties = {}) {
  const tagName = action === "hardening-priority" || action === "logs-filter" ? "select" : "input";
  return dispatchRendered("change", tagName, action, dataset, properties);
}

test("keeps all seven original labs and adds five complete translated labs", () => {
  for (let number = 1; number <= 7; number++) {
    assert.match(page, new RegExp(`LAB 0${number}`));
  }
  assert.deepEqual(labs.labIds, ["soc", "phishing", "hardening", "logs", "escape"]);
  for (const language of labs.languages) {
    for (const [key, translations] of Object.entries(labs.copy)) {
      assert.equal(translations.length, 6, `UI translation ${key} should include six languages`);
      assert.ok(translations[labs.languages.indexOf(language)].trim(), `${key} missing ${language}`);
    }
    assert.match(root.innerHTML, /LAB 08/);
    for (const id of labs.labIds) {
      assert.ok(root.innerHTML.includes(`id="lab${String(labs.labIds.indexOf(id) + 8).padStart(2, "0")}-`));
    }
    document.documentElement.lang = language;
    global.renderPracticalLabs();
    assert.match(root.innerHTML, /lab12-escape/);
  }
  assertLocalized(labs.content);
  assert.doesNotMatch(moduleSource, /\b(localStorage|sessionStorage|fetch|XMLHttpRequest|WebSocket)\b/);
});

test("scoring engines reward complete safe analysis and penalize hints or mistakes", () => {
  assert.equal(labs.scoreSOC("compromise", "contain", false).percent, 100);
  assert.ok(labs.scoreSOC("maintenance", "ignore", true).percent < 50);

  const answers = labs.content.phishing.emails.map(mail => ({
    suspicious: mail.suspicious,
    flags: mail.flags,
    hintUsed: false
  }));
  assert.equal(labs.scorePhishing(answers).percent, 100);
  assert.ok(labs.scorePhishing([{ suspicious: false, flags: [], hintUsed: true }], [labs.content.phishing.emails[0]]).percent < 50);

  const controls = labs.content.hardening.controls.map(control => control.id);
  assert.equal(labs.scoreHardening(controls, "patches").percent, 100);
  assert.ok(labs.scoreHardening(controls.slice(1), "mfa").percent < 100);

  const relevantLogs = labs.content.logs.events.filter(event => event.relevant).map(event => event.id);
  assert.equal(labs.scoreLogs(relevantLogs).percent, 100);
  assert.ok(labs.scoreLogs([...relevantLogs, "l1"], labs.content.logs.events, 1).percent < 100);

  const solvedStages = labs.content.escape.stages.map(() => ({ correct: true }));
  assert.equal(labs.scoreEscape(solvedStages).percent, 100);
  assert.ok(labs.scoreEscape([{ correct: true, mistakes: 2, hints: 1 }]).percent < 50);
});

test("SOC validates rendered selections, scores both decisions, and retries", () => {
  document.documentElement.lang = "en";
  global.renderPracticalLabs();

  click("soc-hint");
  assert.match(root.innerHTML, new RegExp(labs.content.soc.hypothesisHint[1]));
  click("soc-submit-hypothesis");
  assert.match(root.innerHTML, new RegExp(labs.copy.selectOne[1]));
  assert.equal(renderedControls("button", "soc-action").length, 0);

  const hypothesis = click("soc-hypothesis", "compromise");
  assert.equal(hypothesis.dataset.value, "compromise");
  assert.equal(pressed("soc-hypothesis", "compromise"), "true");
  click("soc-submit-hypothesis");
  assert.ok(renderedControls("button", "soc-action").length > 0);
  assert.equal(renderedControls("button", "soc-hypothesis").length, 0);

  const action = click("soc-action", "contain");
  assert.equal(action.dataset.value, "contain");
  assert.equal(pressed("soc-action", "contain"), "true");
  click("soc-submit-action");
  assert.match(root.innerHTML, /Score: 90%/);
  assert.match(root.innerHTML, new RegExp(labs.content.soc.diagnosis[1]));

  click("soc-retry");
  assert.equal(renderedControls("button", "soc-hypothesis").length, labs.content.soc.hypotheses.length);
  click("soc-hypothesis", "compromise");
  click("soc-submit-hypothesis");
  click("soc-action", "contain");
  click("soc-submit-action");
  assert.match(root.innerHTML, /Score: 100%/);
});

test("escape room requires a correct answer before advancing and retries cleanly", () => {
  document.documentElement.lang = "en";
  global.renderPracticalLabs();
  const stage = labs.content.escape.stages[0];
  const wrongIndex = (stage.correct + 1) % stage.options.length;

  click("escape-hint");
  assert.match(root.innerHTML, new RegExp(stage.hint[1]));
  const wrongChoice = click("escape-choice", String(wrongIndex));
  assert.equal(wrongChoice.dataset.value, String(wrongIndex));
  assert.equal(pressed("escape-choice", wrongIndex), "true");
  click("escape-check");
  assert.match(root.innerHTML, /Stage 1\/3/);
  assert.equal(renderedControls("button", "escape-next").length, 0);

  const forgedNext = {
    dataset: { action: "escape-next" },
    closest(selector) {
      return selector === "[data-action]" ? this : null;
    }
  };
  root.listeners.click({ target: forgedNext });
  assert.match(root.innerHTML, /Stage 1\/3/);

  const correctChoice = click("escape-choice", String(stage.correct));
  assert.equal(correctChoice.dataset.value, String(stage.correct));
  assert.equal(pressed("escape-choice", stage.correct), "true");
  click("escape-check");
  assert.equal(renderedControls("button", "escape-next").length, 1);
  click("escape-next");
  assert.match(root.innerHTML, /Stage 2\/3/);
  for (let index = 1; index < labs.content.escape.stages.length; index++) {
    const nextStage = labs.content.escape.stages[index];
    click("escape-choice", String(nextStage.correct));
    click("escape-check");
    click("escape-next");
  }
  assert.match(root.innerHTML, /Score: 90%/);
  click("escape-retry");
  assert.match(root.innerHTML, /Stage 1\/3/);
  assert.doesNotMatch(root.innerHTML, new RegExp(stage.hint[1]));
});

test("rendered phishing, hardening, log, and escape choices keep their state and scores", () => {
  document.documentElement.lang = "en";
  global.renderPracticalLabs();

  const phishingCases = labs.content.phishing.emails;
  click("phish-hint");
  assert.match(root.innerHTML, new RegExp(phishingCases[0].hint[1]));
  phishingCases.forEach((mail, index) => {
    if (index > 0) click("phish-next");
    const classificationValue = mail.suspicious ? "suspicious" : "legitimate";
    click("phish-classify", classificationValue);
    assert.equal(pressed("phish-classify", classificationValue), "true");
    for (const flag of mail.flags) {
      change("phish-flag", { value: flag }, { checked: true });
    }
    click("phish-check");
    if (index === phishingCases.length - 1) click("phish-next");
  });
  assert.match(root.innerHTML, /Score: 95%/);
  click("phish-retry");
  assert.match(root.innerHTML, /Scenario 1\/3/);

  click("hardening-hint");
  assert.match(root.innerHTML, new RegExp(labs.content.hardening.priorityHint[1]));
  click("hardening-check");
  click("hardening-retry");
  for (const control of labs.content.hardening.controls) {
    change("hardening-control", { value: control.id }, { checked: true });
  }
  change("hardening-priority", {}, { value: "patches" });
  click("hardening-check");
  assert.match(root.innerHTML, /100%/);
  click("hardening-retry");
  assert.equal(renderedControls("input", "hardening-control").filter(control => control.checked).length, 0);

  for (const event of labs.content.logs.events.filter(item => item.relevant)) {
    change("logs-select", { value: event.id }, { checked: true });
  }
  click("logs-check");
  assert.match(root.innerHTML, /100%/);

  for (let index = 0; index < labs.content.escape.stages.length; index++) {
    const stage = labs.content.escape.stages[index];
    const choice = click("escape-choice", String(stage.correct));
    assert.equal(choice.dataset.value, String(stage.correct));
    assert.equal(pressed("escape-choice", stage.correct), "true");
    click("escape-check");
    click("escape-next");
  }
  assert.match(root.innerHTML, /100%/);
});

test("log filters preserve the selected timeline, hints affect score, and retry resets the lab", () => {
  document.documentElement.lang = "en";
  global.renderPracticalLabs();
  const relevantHigh = labs.content.logs.events.find(event => event.relevant && event.severity === "high");
  assert.ok(relevantHigh);

  click("logs-retry");
  click("logs-hint");
  click("logs-hint");
  assert.match(root.innerHTML, new RegExp(labs.content.logs.hintTwo[1]));
  change("logs-select", { value: relevantHigh.id }, { checked: true });
  change("logs-filter", { filter: "severity" }, { value: "high" });
  assert.match(root.innerHTML, new RegExp(`data-value="${relevantHigh.id}"[^>]*checked`));
  change("logs-filter", { filter: "time" }, { value: "after" });
  assert.match(root.innerHTML, new RegExp(relevantHigh.time));
  change("logs-filter", { filter: "time" }, { value: "before" });
  assert.match(root.innerHTML, new RegExp(`data-value="${relevantHigh.id}"[^>]*checked`));

  click("logs-check");
  const expectedScore = labs.scoreLogs([relevantHigh.id], labs.content.logs.events, 2).percent;
  assert.ok(expectedScore < 100);
  assert.match(root.innerHTML, new RegExp(`Score: ${expectedScore}%`));
  click("logs-retry");
  assert.match(root.innerHTML, /value="all" selected/);
  assert.doesNotMatch(root.innerHTML, new RegExp(labs.content.logs.hintTwo[1]));
});

test("changing language re-renders one copy of each practical lab without storage", () => {
  document.documentElement.lang = "en";
  global.renderPracticalLabs();
  click("soc-retry");
  const selected = click("soc-hypothesis", "compromise");
  assert.equal(selected.dataset.value, "compromise");
  assert.equal(pressed("soc-hypothesis", "compromise"), "true");
  document.documentElement.lang = "fr";
  global.renderPracticalLabs();
  assert.equal(pressed("soc-hypothesis", "compromise"), "true");
  for (const id of ["lab08-soc", "lab09-phishing", "lab10-hardening", "lab11-logs", "lab12-escape"]) {
    assert.equal(root.innerHTML.split(`id="${id}"`).length - 1, 1);
  }
  assert.match(root.innerHTML, /LABORATOIRES INTERACTIFS/);
  const ids = [...root.innerHTML.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length);
  const markup = page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const staticIds = [...markup.matchAll(/\bid=["']([^"']+)["']/g)].map(([, id]) => id);
  assert.ok(ids.every(id => !staticIds.includes(id)), "rendered practical labs must not collide with page IDs");
  const localAssets = [
    ...page.matchAll(/<script\s+src=["']([^"']+)["']/gi),
    ...page.matchAll(/<link\s+rel=["']stylesheet["']\s+href=["']([^"']+)["']/gi)
  ].map(([, asset]) => asset);
  assert.ok(localAssets.every(asset => fs.existsSync(path.join(__dirname, "..", asset))));
});

test("selected choices remain visible and touch-friendly at mobile widths", () => {
  assert.match(stylesheet, /\.lab-choice\s*\{[^}]*min-height:\s*44px/s);
  assert.match(stylesheet, /\.lab-choice\[aria-pressed="true"\][^{]*\{[^}]*border-color:\s*var\(--cyan\)/s);
  assert.match(stylesheet, /@media\s*\(max-width:\s*640px\)[\s\S]*?\.practical-grid\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
});
