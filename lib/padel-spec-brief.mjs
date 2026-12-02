export const BRIDGE_KEY = "cappuccino:padel-spec-draft:v1";
export const RFQ_HREF = "/inquiry?product=Padel%20Bags";
export const MOQ = 300;
const CATALOG = [
  ["S001", "S001 · Performance Padel Duffel"],
  ["S002", "S002 · Urban Padel Backpack"],
  ["PDB016", "PDB016 · Weekend Match Carryall"],
];
export const styleOptions = CATALOG.map(row => row[0]);
export const styleLabels = Object.fromEntries(CATALOG);
export const fields = {
  Capacity: ["Use reference capacity", "Compact 28–35 L target", "Mid-size 36–50 L target", "Full-size 55–65 L target"],
  Material: ["Review options", "High-density polyester", "Recycled polyester (verify evidence)", "Coated fabric"],
  Colour: ["Review options", "Black", "Navy", "Graphite", "Custom colour matching"],
  "Shoe storage": ["Review options", "Separate compartment", "Separate ventilated compartment", "Not required"],
  "Racket storage": ["Review options", "Padded single zone", "Two padded zones", "Separate sleeve"],
  "Bottle storage": ["Review options", "External bottle pocket", "Internal bottle pocket", "Not required"],
  "Wet storage": ["Review options", "Separate wet pocket", "Removable wet pouch", "Not required"],
  Zipper: ["Review options", "Standard coil", "Reverse coil", "Custom puller"],
  Logo: ["Review options", "Embroidery", "Rubber patch", "Woven label", "Heat transfer"],
  Packaging: ["Review options", "Retail hangtag", "Dust bag", "Carton packing"],
};
export function buildSpecBrief(input) {
  if (!input || !Object.hasOwn(styleLabels, input.style)) return null;
  if (typeof input.quantity !== "string" || !/^\d{1,7}$/.test(input.quantity) || Number(input.quantity) < MOQ) return null;
  for (const [key, options] of Object.entries(fields)) {
    if (!options.includes(input[key])) return null;
  }
  return [
    "Custom Padel project brief (requested, not confirmed)",
    `Reference style: ${styleLabels[input.style]}`,
    `Quantity requested: ${Number(input.quantity)} pieces`,
    ...Object.keys(fields).map(key => `${key}: ${input[key]}`),
    "New custom MOQ: 300 pieces per style. Do not combine quantities across styles. Samples assessed separately.",
    "Compatibility, specifications, price and lead time require review.",
  ].join("\n");
}
export function readSpecDraft(storage, now = Date.now()) {
  let draft;
  try { draft = JSON.parse(storage.getItem(BRIDGE_KEY) || "null"); }
  catch { return null; }
  if (!Number.isFinite(draft?.created) || draft.created > now || now - draft.created > 15 * 60 * 1000) return null;
  const brief = buildSpecBrief(draft.options);
  return brief ? { draft, brief } : null;
}

export function insertSpecDraft(storage, existing, explicit = false, now = Date.now()) {
  const current = readSpecDraft(storage, now);
  if (!current) return { status: "expired" };
  const { draft, brief } = current;
  if (existing.includes(brief)) return { status: "present" };
  if (!explicit && (existing.trim() || draft.applied)) return { status: "retained" };
  try {
    storage.setItem(BRIDGE_KEY, JSON.stringify({ ...draft, applied: true }));
  } catch { return { status: "unavailable" }; }
  return { status: "inserted", text: existing.trim() ? `${existing}\n\n${brief}` : brief };
}
const events = new Set([
  "product_configuration_start", "feature_hotspot_click", "material_selection",
  "product_comparison", "rfq_prefill",
]);
// Anonymous, session-only aggregate counts. No analytics endpoint and no request payload data.
export function countVisualEvent(name) {
  if (!events.has(name)) return;
  try {
    const key = "cappuccino:padel-visual-counts:v1";
    const current = JSON.parse(window.sessionStorage.getItem(key) || "{}") || {};
    const counters = Object.fromEntries([...events].map(event => [event,
      Number.isInteger(current[event]) && current[event] >= 0 && current[event] <= 9999 ? current[event] : 0]));
    counters[name] = Math.min(9999, counters[name] + 1);
    window.sessionStorage.setItem(key, JSON.stringify(counters));
  } catch {}
}
