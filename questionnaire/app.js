// The patient questionnaire: one step at a time, in the middle of the screen.
// The answers live only in this phone's browser. The page cannot send them
// anywhere: its Content-Security-Policy sets connect-src 'none'. The doctor
// reads them from the QR code the last step shows.
import { ADULT, CHILD, ILLNESSES_ADULT, ILLNESSES_CHILD, VERSION } from "./questions.js";
import { LANGUAGES, UI } from "./ui-text.js";
import { FLAGS } from "./flags.js";
import { decodeConfig } from "./config.js";
import qrcode from "./qrcode.mjs";

const STORE = "lospor-questionnaire";
const KEEP_MS = 48 * 60 * 60 * 1000;
const ITEM = 48; // wheel row height, px; matches .wheel li in style.css
const LIMITS = { text: 200, meds: 400 };

const app = document.getElementById("app");
const config = decodeConfig(ADULT, CHILD, location.hash);

// ---- state -----------------------------------------------------------------

function fresh() {
  return { v: 1, code: config?.code ?? null, startedAt: Date.now(), savedAt: null, at: "lang", lang: null, age: undefined, who: null, sex: null, height: null, weight: null, answers: {}, ill: [], other: "", meds: "" };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (!saved || saved.v !== 1) return null;
    if (Date.now() - (saved.savedAt ?? saved.startedAt) > KEEP_MS) { localStorage.removeItem(STORE); return null; }
    return saved;
  } catch {
    return null;
  }
}

function persist() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* private mode: the page still works, it just does not remember */ }
}

let state = load();
// A new hospital code starts a new questionnaire unless one is already saved.
if (state && !state.savedAt && config && state.code !== config.code) state = null;
if (!state && config) state = fresh();

// ---- the steps -------------------------------------------------------------

const t = () => UI[state.lang ?? "bg"];
const text = value => value[state.lang] ?? value.en;

function population() {
  if (state.age != null) return state.age < 18 ? "CHILD" : "ADULT";
  return state.who === "child" ? "CHILD" : "ADULT";
}

function questionsFor() {
  const child = population() === "CHILD";
  const list = child ? CHILD : ADULT;
  const enabled = child ? config.child : config.adult;
  return list.filter(q => {
    if (!enabled.has(q.key)) return false;
    if (q.minAge) {
      if (state.age != null && state.age < q.minAge) return false;
      if (state.age == null && child) return false;
    }
    if (q.female && state.sex === "M") return false;
    return true;
  });
}

function questionSteps() {
  const out = [];
  const walk = q => {
    out.push({ id: `q:${q.key}`, kind: "question", q });
    if (state.answers[q.key] === "Y") q.follow.forEach(walk);
  };
  questionsFor().forEach(walk);
  return out;
}

function steps() {
  const list = [{ id: "lang" }, { id: "age" }];
  if (state.age === null) list.push({ id: "who" });
  list.push({ id: "sex" }, { id: "height" }, { id: "weight" });
  list.push(...questionSteps());
  list.push({ id: "ill" }, { id: "meds" }, { id: "done" });
  return list;
}

function go(delta) {
  const list = steps();
  const index = Math.max(0, list.findIndex(step => step.id === state.at));
  const next = list[Math.min(list.length - 1, Math.max(0, index + delta))];
  state.at = next.id;
  persist();
  render();
}

// ---- small builders ----------------------------------------------------------

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key === "html") node.innerHTML = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) if (child != null && child !== false) node.append(child);
  return node;
}

function pill(label, selected, onPick, extra = "") {
  return el("button", { type: "button", class: `pill${selected ? " selected" : ""}${extra}`, "aria-pressed": selected ? "true" : "false", onclick: event => {
    event.currentTarget.classList.add("selected");
    setTimeout(onPick, 140);
  } }, label);
}

/** A drum like the app's: rows snap to the band in the middle. */
function wheel(values, label, initial, onChange) {
  const list = el("ul", { class: "wheel-list" }, values.map((value, i) => el("li", { "data-i": String(i), onclick: () => scrollTo(i, true) }, label(value))));
  const box = el("div", { class: "wheel", tabindex: "0", role: "listbox", "aria-label": "", onkeydown: event => {
    if (event.key === "ArrowUp") { event.preventDefault(); scrollTo(current - 1, true); }
    if (event.key === "ArrowDown") { event.preventDefault(); scrollTo(current + 1, true); }
  } }, el("div", { class: "wheel-band", "aria-hidden": "true" }), list);
  let current = Math.max(0, Math.min(values.length - 1, initial));
  let timer = 0;
  function mark() {
    list.querySelectorAll("li").forEach((li, i) => li.classList.toggle("on", i === current));
  }
  function scrollTo(i, smooth) {
    current = Math.max(0, Math.min(values.length - 1, i));
    box.scrollTo({ top: current * ITEM, behavior: smooth ? "smooth" : "instant" });
    mark();
    onChange(values[current]);
  }
  box.addEventListener("scroll", () => {
    const i = Math.round(box.scrollTop / ITEM);
    if (i !== current) { current = Math.max(0, Math.min(values.length - 1, i)); mark(); }
    clearTimeout(timer);
    timer = setTimeout(() => onChange(values[current]), 90);
  });
  requestAnimationFrame(() => scrollTo(current, false));
  return box;
}

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Typical height and weight for an age, only to start the drum near the answer.
const TYPICAL = [[70, 8], [76, 10], [87, 12], [95, 14], [102, 16], [110, 18], [116, 21], [122, 23], [128, 26], [133, 29], [138, 32], [143, 36], [149, 40], [156, 45], [163, 50], [167, 55], [170, 60], [172, 63]];
const typical = () => (state.age != null && state.age < 18 ? TYPICAL[state.age] : population() === "CHILD" ? [122, 23] : [170, 75]);

// ---- screens ---------------------------------------------------------------

function frame({ title, hint, body, skip = true, back = true, progress = null, next = null }) {
  const header = el("header", { class: "bar" },
    back ? el("button", { type: "button", class: "back", "aria-label": t().back, onclick: () => go(-1) }, "‹") : el("span"));
  const card = el("section", { class: "card" },
    title ? el("h1", {}, title) : null,
    hint ? el("p", { class: "hint" }, hint) : null,
    body);
  const footer = el("footer", { class: "foot" },
    progress ? el("div", { class: "counter" },
      el("div", { class: "counter-track", "aria-hidden": "true" }, el("div", { class: "counter-fill", "data-n": String(progress.n), "data-total": String(progress.total) })),
      el("span", {}, t().progress(progress.n, progress.total))) : null,
    next ? el("button", { type: "button", class: "primary", onclick: next }, t().next) : null,
    skip ? el("button", { type: "button", class: "skip", onclick: () => onSkip() }, t().skip) : null);
  return [header, el("main", { class: "stage", "data-step": state.at }, card), footer];
}

let onSkip = () => go(1);

function screenLanguage() {
  const grid = el("div", { class: "flags" }, LANGUAGES.map(language => el("button", {
    type: "button", class: `flag${state.lang === language.code ? " selected" : ""}`, lang: language.code,
    onclick: () => { state.lang = language.code; document.documentElement.lang = language.code; go(1); },
  }, el("span", { class: "flag-image", html: FLAGS[language.code] }), el("span", { class: "flag-name" }, language.name))));
  const titles = el("div", { class: "lang-titles" }, LANGUAGES.map(language => el("span", { lang: language.code }, UI[language.code].chooseLanguage)));
  return frame({ body: [titles, grid], skip: false, back: false });
}

function screenWheel({ title, values, label, initial, field, unit }) {
  let picked = state[field] ?? values[initial];
  const drum = wheel(values, label, state[field] != null ? values.indexOf(state[field]) : initial, value => { picked = value; });
  const body = el("div", { class: "drum-row" }, drum, unit ? el("span", { class: "unit" }, unit) : null);
  onSkip = () => { state[field] = null; go(1); };
  return frame({ title, body, next: () => { state[field] = picked; go(1); } });
}

function screenAge() {
  const values = range(0, 110);
  return screenWheel({ title: t().age, values, label: v => (v === 0 ? t().ageUnder1 : String(v)), initial: 40, field: "age", unit: t().years });
}

function screenWho() {
  onSkip = () => { state.who = null; go(1); };
  return frame({ title: t().who, body: el("div", { class: "pills" },
    pill(t().forMe, state.who === "me", () => { state.who = "me"; go(1); }),
    pill(t().forChild, state.who === "child", () => { state.who = "child"; go(1); })) });
}

function screenSex() {
  const child = population() === "CHILD";
  onSkip = () => { state.sex = null; go(1); };
  return frame({ title: t().sex, body: el("div", { class: "pills" },
    pill(child ? t().boy : t().male, state.sex === "M", () => { state.sex = "M"; go(1); }),
    pill(child ? t().girl : t().female, state.sex === "F", () => { state.sex = "F"; go(1); })) });
}

function screenHeight() {
  const values = range(40, 220);
  return screenWheel({ title: t().height, values, label: String, initial: values.indexOf(typical()[0]), field: "height", unit: "cm" });
}

function screenWeight() {
  const values = range(2, 250);
  return screenWheel({ title: t().weight, values, label: String, initial: values.indexOf(typical()[1]), field: "weight", unit: "kg" });
}

function screenQuestion(step) {
  const { q } = step;
  const all = questionSteps();
  const progress = { n: all.findIndex(s => s.id === step.id) + 1, total: all.length };
  const answer = state.answers[q.key];
  const set = value => { state.answers[q.key] = value; go(1); };
  onSkip = () => { delete state.answers[q.key]; go(1); };
  const title = text(q.text);

  if (q.type === "text") {
    const area = el("textarea", { maxlength: String(LIMITS.text), rows: "3", placeholder: t().writeHere }, answer ?? "");
    return frame({ title, progress, body: area, next: () => { const value = area.value.trim(); if (value) state.answers[q.key] = value; else delete state.answers[q.key]; go(1); } });
  }
  if (q.type === "number") {
    const values = range(q.min, q.max);
    let picked = answer ?? values[Math.floor(values.length / 2)];
    const drum = wheel(values, String, values.indexOf(picked), value => { picked = value; });
    return frame({ title, progress, body: el("div", { class: "drum-row" }, drum, el("span", { class: "unit" }, t().weeks)), next: () => set(picked) });
  }
  if (q.type === "choice") {
    return frame({ title, progress, body: el("div", { class: "pills" }, q.options.map(option => pill(text(option.text), answer === option.value, () => set(option.value)))) });
  }
  if (q.type === "multi") {
    const chosen = new Set(Array.isArray(answer) ? answer : []);
    const body = el("div", { class: "pills" }, q.options.map(option => el("button", {
      type: "button", class: `pill toggle${chosen.has(option.value) ? " selected" : ""}`,
      onclick: event => { chosen.has(option.value) ? chosen.delete(option.value) : chosen.add(option.value); event.currentTarget.classList.toggle("selected"); },
    }, text(option.text))));
    return frame({ title, hint: t().adlHint, progress, body, next: () => { if (chosen.size) state.answers[q.key] = [...chosen]; else delete state.answers[q.key]; go(1); } });
  }
  return frame({ title, progress, body: el("div", { class: "pills" },
    pill(t().yes, answer === "Y", () => set("Y")),
    pill(t().no, answer === "N", () => set("N")),
    pill(t().unknown, answer === "U", () => set("U"), " quiet")) });
}

function screenIllnesses() {
  const child = population() === "CHILD";
  const list = child ? ILLNESSES_CHILD : ILLNESSES_ADULT;
  const chosen = new Set(state.ill);
  const other = el("textarea", { maxlength: String(LIMITS.text), rows: "2", placeholder: t().otherIllness, class: chosen.has("OTHER") ? "" : "hidden" }, state.other);
  const body = el("div", { class: "pills compact" }, list.map(item => el("button", {
    type: "button", class: `pill toggle${chosen.has(item.code) ? " selected" : ""}`,
    onclick: event => {
      chosen.has(item.code) ? chosen.delete(item.code) : chosen.add(item.code);
      event.currentTarget.classList.toggle("selected");
      if (item.code === "OTHER") { other.classList.toggle("hidden", !chosen.has("OTHER")); if (chosen.has("OTHER")) other.focus(); }
    },
  }, text(item.text))), other);
  const save = () => { state.ill = [...chosen]; state.other = chosen.has("OTHER") ? other.value.trim() : ""; };
  onSkip = () => { state.ill = []; state.other = ""; go(1); };
  return frame({ title: child ? t().illnessesChild : t().illnesses, body, next: () => { save(); go(1); } });
}

function screenMedications() {
  const child = population() === "CHILD";
  const area = el("textarea", { maxlength: String(LIMITS.meds), rows: "4", placeholder: t().writeHere }, state.meds);
  onSkip = () => { state.meds = ""; go(1); };
  return frame({ title: child ? t().medicationsChild : t().medications, hint: t().medicationsHint, body: area, next: () => { state.meds = area.value.trim(); go(1); } });
}

function screenDone() {
  return frame({ title: t().doneTitle, hint: t().doneText, skip: false, body: el("button", { type: "button", class: "primary big", onclick: save }, t().save) });
}

// ---- the answer code ---------------------------------------------------------

async function deflate(bytes) {
  if (typeof CompressionStream === "undefined") return null;
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

const base64Url = bytes => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");

/** Every key of a list, follow-ups after their question, in a fixed order. */
function flatKeys(list) {
  const out = [];
  const walk = q => { out.push(q.key); q.follow.forEach(walk); };
  list.forEach(walk);
  return out;
}

/**
 * What the doctor's app reads. Yes/No/Don't know answers are one character
 * each (Y, N, U; "." unanswered), in the order of flatKeys for the population
 * and question VERSION; other answers (text, number, choice) go by key in x.
 */
function payload() {
  const child = population() === "CHILD";
  // A9_PREVIOUS_TRANSFUSION is not asked: the app sets it from A9_TRANSFUSION_HISTORY.
  const answers = state.answers;
  let marks = "";
  const other = {};
  for (const key of flatKeys(child ? CHILD : ADULT)) {
    const value = answers[key];
    if (value === "Y" || value === "N" || value === "U") marks += value;
    else { marks += "."; if (value != null) other[key] = value; }
  }
  const out = { v: 1, c: VERSION, l: state.lang, p: child ? "C" : "A", q: marks.replace(/\.+$/, "") };
  if (Object.keys(other).length) out.x = other;
  for (const [key, field] of [["a", "age"], ["s", "sex"], ["h", "height"], ["w", "weight"]]) if (state[field] != null) out[key] = state[field];
  if (state.ill.length) out.i = state.ill;
  if (state.other) out.o = state.other;
  if (state.meds) out.m = state.meds;
  return out;
}

async function answerCode() {
  const json = new TextEncoder().encode(JSON.stringify(payload()));
  const packed = await deflate(json);
  return packed ? `LOSPORQ1D:${base64Url(packed)}` : `LOSPORQ1J:${base64Url(json)}`;
}

async function save() {
  state.code = config?.code ?? state.code;
  state.qr = await answerCode();
  state.savedAt = Date.now();
  // The answers themselves are no longer needed once the code holds them.
  state.answers = {}; state.ill = []; state.other = ""; state.meds = "";
  persist();
  render();
}

function drawQr(textValue) {
  const qr = qrcode(0, "M");
  qr.addData(textValue);
  qr.make();
  const modules = qr.getModuleCount();
  const scale = 8;
  const margin = 4;
  const canvas = el("canvas", { class: "qr", width: String((modules + margin * 2) * scale), height: String((modules + margin * 2) * scale), role: "img", "aria-label": "QR" });
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#000000";
  for (let row = 0; row < modules; row++) {
    for (let col = 0; col < modules; col++) {
      if (qr.isDark(row, col)) context.fillRect((col + margin) * scale, (row + margin) * scale, scale, scale);
    }
  }
  return canvas;
}

async function saveImage(canvas) {
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  const file = new File([blob], "lospor-questionnaire.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch { /* closed: fall back to a download */ }
  }
  const url = URL.createObjectURL(blob);
  el("a", { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function screenQr() {
  const canvas = drawQr(state.qr);
  const erase = () => {
    if (!confirm(t().eraseConfirm)) return;
    localStorage.removeItem(STORE);
    state = config ? fresh() : null;
    render();
  };
  return [
    el("header", { class: "bar" }, el("span"), el("span")),
    el("main", { class: "stage" }, el("section", { class: "card qr-card" },
      el("h1", {}, t().qrTitle),
      canvas,
      el("p", { class: "hint" }, t().qrText),
      el("p", { class: "hint faint" }, t().qrKept))),
    el("footer", { class: "foot" },
      el("button", { type: "button", class: "primary", onclick: () => saveImage(canvas) }, t().saveImage),
      el("button", { type: "button", class: "skip", onclick: erase }, t().erase)),
  ];
}

// ---- render ----------------------------------------------------------------

const SCREENS = { lang: screenLanguage, age: screenAge, who: screenWho, sex: screenSex, height: screenHeight, weight: screenWeight, ill: screenIllnesses, meds: screenMedications, done: screenDone };

function render() {
  app.replaceChildren();
  // No hospital code and nothing saved: only the mark, nothing to read.
  if (!state) { app.className = "logo-only"; app.append(document.getElementById("mark").content.cloneNode(true)); return; }
  app.className = "";
  if (state.lang) document.documentElement.lang = state.lang;
  if (state.savedAt) { app.append(...screenQr()); return; }
  onSkip = () => go(1);
  const step = steps().find(s => s.id === state.at) ?? { id: "lang" };
  const nodes = step.kind === "question" ? screenQuestion(step) : SCREENS[step.id]();
  app.append(...nodes);
  app.querySelector(".stage")?.scrollTo(0, 0);
  const fill = app.querySelector(".counter-fill");
  if (fill) fill.style.width = `${(100 * Number(fill.dataset.n)) / Number(fill.dataset.total)}%`;
}

window.addEventListener("hashchange", () => location.reload());
render();
