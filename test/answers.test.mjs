import assert from "node:assert/strict";
import test from "node:test";
import { buildPayload, flatKeys } from "../questionnaire/answers.js";
import { ADULT, CHILD } from "../questionnaire/questions.js";

const config = { adult: new Set(ADULT.map(q => q.key)), child: new Set(CHILD.map(q => q.key)) };
const state = extra => ({ lang: "bg", age: 40, who: null, sex: null, height: null, weight: null, answers: {}, ill: [], other: "", meds: "", ...extra });
const mark = (payload, key) => payload.q[flatKeys(payload.p === "C" ? CHILD : ADULT).indexOf(key)] ?? ".";

test("an allergen written before Yes became No is not in the code", () => {
  const yes = buildPayload(state({ answers: { BASE_ALLERGIES: "Y", BASE_ALLERGIES_DETAIL: "penicillin" } }), config);
  assert.equal(yes.x.BASE_ALLERGIES_DETAIL, "penicillin");
  const no = buildPayload(state({ answers: { BASE_ALLERGIES: "N", BASE_ALLERGIES_DETAIL: "penicillin" } }), config);
  assert.equal(mark(no, "BASE_ALLERGIES"), "N");
  assert.equal(no.x, undefined);
});

test("a pregnancy answered before the sex was corrected to male is not in the code", () => {
  const answers = { A13_PREGNANCY: "Y", BASE_LATEX_ALLERGY: "N" };
  assert.equal(mark(buildPayload(state({ sex: "F", answers }), config), "A13_PREGNANCY"), "Y");
  const male = buildPayload(state({ sex: "M", answers }), config);
  assert.equal(mark(male, "A13_PREGNANCY"), ".");
  assert.equal(mark(male, "BASE_LATEX_ALLERGY"), "N");
});
