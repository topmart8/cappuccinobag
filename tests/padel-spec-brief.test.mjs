import test from "node:test";
import assert from "node:assert/strict";
import { BRIDGE_KEY, RFQ_HREF, buildSpecBrief, consumeSpecDraft, fields } from "../lib/padel-spec-brief.mjs";

const selections = Object.fromEntries(Object.entries(fields).map(([key, options]) => [key, options[1]]));
const options = { ...selections, style: "S001", quantity: "300" };
const now = Date.now();
function store(draft) {
  const slots = new Map([[BRIDGE_KEY, JSON.stringify(draft)]]);
  return { getItem: k => slots.get(k), removeItem: k => slots.delete(k) };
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

test("Padel visual brief expires and is consumed once", () => {
  const fresh = store({created:now, options});
  assert.match(consumeSpecDraft(fresh,now), /Reference style: S001/);
  assert.equal(consumeSpecDraft(fresh,now), null);
  assert.equal(consumeSpecDraft(store({created:now-900001,options}),now),null);
  assert.equal(consumeSpecDraft(store({created:now+1000,options}),now),null);
  assert.equal(consumeSpecDraft({getItem(){throw Error("blocked")}},now),null);
});
