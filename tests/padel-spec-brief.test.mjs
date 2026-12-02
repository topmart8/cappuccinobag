import test from "node:test";
import assert from "node:assert/strict";
import { BRIDGE_KEY, RFQ_HREF, buildSpecBrief, readSpecDraft, insertSpecDraft, fields } from "../lib/padel-spec-brief.mjs";

const selections = Object.fromEntries(Object.entries(fields).map(([key, options]) => [key, options[1]]));
const options = { ...selections, style: "S001", quantity: "300" };
const now = Date.now();
function store(draft) {
  const slots = new Map([[BRIDGE_KEY, JSON.stringify(draft)]]);
  return { getItem: k => slots.get(k), setItem: (k, value) => slots.set(k, value) };
}

test("Padel visual brief includes every requested specification", () => {
  const text = buildSpecBrief(options);
  assert.match(text, /S001/);
  assert.match(text, /300 pieces/);
  assert.match(text, /Samples assessed separately/);
  for (const [key, value] of Object.entries(selections)) assert.ok(text.includes(`${key}: ${value}`));
  assert.equal(RFQ_HREF, "/inquiry?product=Padel%20Bags");
});

test("Padel visual brief rejects sub-MOQ, decimals and unlisted input", () => {
  for (const quantity of ["299","300.5","3e2","","10000000"]) assert.equal(buildSpecBrief({...options,quantity}),null);
  assert.equal(buildSpecBrief({...options,style:"__proto__"}),null);
  assert.equal(buildSpecBrief({...options,Material:"<script>"}),null);
  assert.equal(buildSpecBrief({...options,"Shoe storage":"unlisted"}),null);
});

test("RFQ preserves restored buyer text until the buyer explicitly inserts the draft", () => {
  const fresh = store({created: now, options});
  const handwritten = "Buyer notes are already here.";
  assert.deepEqual(insertSpecDraft(fresh, handwritten, false, now), {status: "retained"});
  assert.match(readSpecDraft(fresh, now).brief, /Reference style: S001/);
  const inserted = insertSpecDraft(fresh, handwritten, true, now);
  assert.equal(inserted.status, "inserted");
  assert.ok(inserted.text.startsWith(handwritten + "\n\n"));
  assert.deepEqual(insertSpecDraft(fresh, inserted.text, true, now), {status: "present"});
});
test("RFQ auto-prefills once, offers recovery on reload and expires", () => {
  const fresh = store({created: now, options});
  assert.equal(insertSpecDraft(fresh, "", false, now).status, "inserted");
  assert.equal(insertSpecDraft(fresh, "", false, now).status, "retained");
  assert.equal(insertSpecDraft(fresh, "", true, now).status, "inserted");
  assert.equal(insertSpecDraft(fresh, "", true, now + 900001).status, "expired");
  assert.equal(readSpecDraft(store({created: now + 1000, options}), now), null);
  assert.equal(readSpecDraft({getItem(){throw Error("blocked")}}, now), null);
});
