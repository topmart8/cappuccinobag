import test from "node:test";
import assert from "node:assert/strict";
import { BRIDGE_KEY, RFQ_HREF, buildSpecBrief, readSpecDraft, insertSpecDraft, claimAutomaticInsert, fields } from "../lib/padel-spec-brief.mjs";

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
  assert.equal(insertSpecDraft(fresh, "", true, now).status, "confirm");
  assert.equal(insertSpecDraft(fresh, "", true, now + 900001).status, "expired");
  assert.equal(readSpecDraft(store({created: now + 1000, options}), now), null);
  assert.equal(readSpecDraft({getItem(){throw Error("blocked")}}, now), null);
});

test("Edited blocks cannot be duplicated; removed blocks require explicit confirmation", () => {
  const fresh = store({created: now, options, applied: true});
  const edited = "Buyer notes.\n\n" + buildSpecBrief(options).replace("300 pieces", "500 pieces");
  assert.equal(insertSpecDraft(fresh, edited, true, now).status, "edited");
  assert.equal(insertSpecDraft(fresh, "", true, now).status, "confirm");
  const secondClick = insertSpecDraft(fresh, edited, true, now, true);
  assert.equal(secondClick.status, "edited");
  assert.equal(insertSpecDraft(fresh, "", true, now, true).text, buildSpecBrief(options));
  assert.equal(insertSpecDraft(fresh, "", true, now + 900000, true).status, "expired");
});

test("Shared auto-insert claim is once per opaque ID and expires, with no brief stored", () => {
  const shared = store(null);
  const draft = {created: now, id: "5d61e4aa-a2af-4eed-8fed-f555a94233da", options};
  assert.equal(claimAutomaticInsert(shared, draft, now), true);
  assert.equal(claimAutomaticInsert(shared, {...draft}, now), false);
  assert.equal(claimAutomaticInsert(shared, draft, now + 900000), false);
  assert.equal(claimAutomaticInsert({getItem(){throw Error("blocked")}}, draft, now), false);
  assert.doesNotMatch(shared.getItem("cappuccino:padel-spec-auto:v1"), /S001|300|options/);
});

test("Extended buyer options describe targets rather than tested specifications", () => {
  const selected = {...options,Capacity:"55 L target","Shoe fit":"EU 47 target","Racket count":"3 rackets","Ball tube":"Separate ball-tube pocket","Carry system":"Modular straps (attachment to review)",Zipper:"YKK (series and sourcing to review)",Material:"Recycled polyester (RPET; verify evidence)","Racket storage":"Insulated zone (test required)"};
  const text = buildSpecBrief(selected);
  for (const value of Object.values(selected)) assert.ok(text.includes(value));
  assert.match(text, /requested, not confirmed/);
});


test("Phase 04 custom targets validate and serialize as buyer requests", () => {
  const custom = {...options, Capacity:"Custom capacity", capacityLitres:"46.5", "Racket count":"Custom racket count", racketQuantity:"5"};
  const text = buildSpecBrief(custom);
  assert.match(text, /Capacity: 46\.5 L target/);
  assert.match(text, /Racket count: 5 target/);
  for (const value of ["", "0", "1e2", "42.12", "1000", "<script>"]) assert.equal(buildSpecBrief({...custom,capacityLitres:value}),null);
  for (const value of ["", "0", "1.5", "1e2", "1000"]) assert.equal(buildSpecBrief({...custom,racketQuantity:value}),null);
  assert.match(buildSpecBrief({...options,quantity:"2000", Capacity:"60 L target", Material:"Premium PU (material and finish to review)"}), /2000 pieces[\s\S]*60 L target[\s\S]*Premium PU/);
});
test("Phase 03 drafts remain readable across a Phase 04 preview update", () => {
  const old = {...options, Capacity:"Full-size 55–65 L target", Material:"Coated fabric", "Racket count":"4 or more (fit to review)"};
  assert.match(readSpecDraft(store({created:now, options:old}), now).brief, /Coated fabric/);
});
test("Even whitespace-only input is never replaced by automatic prefill", () => {
  const existing = " \n";
  const fresh = store({created:now, options});
  assert.equal(insertSpecDraft(fresh,existing,false,now).status,"retained");
  assert.ok(insertSpecDraft(fresh,existing,true,now).text.startsWith(existing+"\n\n"));
});
