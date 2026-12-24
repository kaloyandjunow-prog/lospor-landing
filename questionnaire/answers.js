// Which questions the patient is asked, and the answers the QR code carries.
// No page here, so it can be tested (test/answers.test.mjs).
import { ADULT, CHILD, VERSION } from "./questions.js";

export function populationOf(state) {
  if (state.age != null) return state.age < 18 ? "CHILD" : "ADULT";
  return state.who === "child" ? "CHILD" : "ADULT";
}

function questionsFor(state, config) {
  const child = populationOf(state) === "CHILD";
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

export function questionSteps(state, config) {
  const out = [];
  const walk = q => {
    out.push({ id: `q:${q.key}`, kind: "question", q });
    if (state.answers[q.key] === "Y") q.follow.forEach(walk);
  };
  questionsFor(state, config).forEach(walk);
  return out;
}

/** Every key of a list, follow-ups after their question, in a fixed order. */
export function flatKeys(list) {
  const out = [];
  const walk = q => { out.push(q.key); q.follow.forEach(walk); };
  list.forEach(walk);
  return out;
}

/**
 * What the doctor's app reads. Yes/No/Don't know answers are one character
 * each (Y, N, U; "." unanswered), in the order of flatKeys for the population
 * and question VERSION; other answers (text, number, choice) go by key in x.
 * Only the questions asked now count: an answer left from before the patient
 * changed Yes to No, or corrected the age or sex, is not in the code.
 */
export function buildPayload(state, config) {
  const child = populationOf(state) === "CHILD";
  // A9_PREVIOUS_TRANSFUSION is not asked: the app sets it from A9_TRANSFUSION_HISTORY.
  const asked = new Set(questionSteps(state, config).map(step => step.q.key));
  let marks = "";
  const other = {};
  for (const key of flatKeys(child ? CHILD : ADULT)) {
    const value = asked.has(key) ? state.answers[key] : undefined;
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
