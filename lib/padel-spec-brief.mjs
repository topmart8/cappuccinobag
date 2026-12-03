export const BRIDGE_KEY = "cappuccino:padel-spec-draft:v1";
export const RFQ_HREF = "/inquiry?product=Padel%20Bags";
export const MOQ = 300;
export const DRAFT_TTL = 15 * 60 * 1000;
export const AUTO_CLAIMS_KEY = "cappuccino:padel-spec-auto:v1";
export const BRIEF_HEADING = "Custom Padel project brief (requested, not confirmed)";
export const QUANTITY_PRESETS = [300, 500, 1000, 2000];
const CATALOG = [
  ["S001", "S001 · Performance Padel Duffel"],
  ["S002", "S002 · Urban Padel Backpack"],
  ["PDB016", "PDB016 · Weekend Match Carryall"],
];
export const styleOptions = CATALOG.map(row => row[0]);
export const styleLabels = Object.fromEntries(CATALOG);
export const fields = {
  Capacity: ["Review reference size", "Compact 28–35 L target", "40 L target", "55 L target", "60 L target", "Custom capacity"],
  Material: ["Review options", "Recycled polyester (RPET; verify evidence)", "Premium nylon (grade to review)", "Technical polyester", "Premium PU (material and finish to review)"],
  Colour: ["Review options", "Black", "Navy", "Graphite", "Custom colour matching"],
  "Shoe storage": ["Review options", "Separate compartment", "Separate ventilated compartment", "Not required"],
  "Shoe fit": ["Review options", ...[42, 43, 44, 45, 46, 47].map(size => `EU ${size} target`)],
  "Racket storage": ["Review options", "Padded zone", "Insulated zone (test required)", "Detachable sleeve (fit to review)", "Insulated zone and detachable sleeve (test required)"],
  "Racket count": ["Review options", "1 racket", "2 rackets", "3 rackets", "Custom racket count"],
  "Ball tube": ["Review options", "Separate ball-tube pocket", "Not required"],
  "Carry system": ["Review options", "Fixed straps", "Modular straps (attachment to review)", "Convertible carry system (layout to review)", "Modular straps and convertible carry (layout to review)"],
  "Bottle storage": ["Review options", "External bottle pocket", "Internal bottle pocket", "Not required"],
  "Wet storage": ["Review options", "Separate wet pocket", "Removable wet pouch", "Waterproof wet pouch requested (test required)", "Not required"],
  Zipper: ["Review options", "Standard coil", "Reverse coil", "YKK (series and sourcing to review)", "Custom puller"],
  Logo: ["Review options", "Embroidery", "Rubber patch", "Woven label", "Heat transfer"],
  Packaging: ["Review options", "Retail hangtag", "Dust bag", "Carton packing"],
};
function customNumber(raw, min, max, decimals = false) {
  if (typeof raw !== "string" || !(decimals ? /^\d{1,3}(?:\.\d)?$/ : /^\d{1,3}$/).test(raw)) return null;
  const value = Number(raw);
  return value >= min && value <= max ? value : null;
}
const legacyChoices = {
  Capacity: ["Mid-size 36–50 L target", "Full-size 55–65 L target"],
  Material: ["High-density polyester", "High-tenacity nylon (grade to review)", "Coated fabric"],
  "Racket count": ["4 or more (fit to review)"],
};
export function buildSpecBrief(input) {
  if (!input || !Object.hasOwn(styleLabels, input.style)) return null;
  if (typeof input.quantity !== "string" || !/^\d{1,7}$/.test(input.quantity) || Number(input.quantity) < MOQ) return null;
  for (const [key, options] of Object.entries(fields)) {
    if (!options.includes(input[key]) && !legacyChoices[key]?.includes(input[key])) return null;
  }
  const customCapacity = input.Capacity === "Custom capacity" ? customNumber(input.capacityLitres, 1, 999, true) : undefined;
  const customRackets = input["Racket count"] === "Custom racket count" ? customNumber(input.racketQuantity, 1, 999) : undefined;
  if (customCapacity === null || customRackets === null) return null;
  return [
    BRIEF_HEADING,
    `Reference style: ${styleLabels[input.style]}`,
    `Quantity requested: ${Number(input.quantity)} pieces`,
    ...Object.keys(fields).map(key => {
      if (key === "Capacity" && customCapacity !== undefined) return `Capacity: ${customCapacity} L target`;
      if (key === "Racket count" && customRackets !== undefined) return `Racket count: ${customRackets} target (fit to review)`;
      return `${key}: ${input[key]}`;
    }),
    "New custom MOQ: 300 pieces per style. Do not combine quantities across styles. Samples assessed separately.",
    "Compatibility, specifications, price and lead time require review.",
  ].join("\n");
}
export function readSpecDraft(storage, now = Date.now()) {
  let draft;
  try { draft = JSON.parse(storage.getItem(BRIDGE_KEY) || "null"); }
  catch { return null; }
  if (!Number.isFinite(draft?.created) || draft.created > now || now - draft.created >= DRAFT_TTL) return null;
  const brief = buildSpecBrief(draft.options);
  return brief ? { draft, brief } : null;
}

// Only opaque claim IDs and expiry times go into shared storage, never brief text.
export function claimAutomaticInsert(storage, draft, now = Date.now()) {
  if (!/^[0-9a-f-]{36}$/.test(draft?.id ?? "") || !Number.isFinite(draft.created) ||
      draft.created > now || draft.created + DRAFT_TTL <= now) return false;
  try {
    const saved = JSON.parse(storage.getItem(AUTO_CLAIMS_KEY) || "{}");
    const claims = Object.fromEntries(Object.entries(saved).filter(([id, expiry]) =>
      /^[0-9a-f-]{36}$/.test(id) && Number.isFinite(expiry) && expiry > now));
    if (Object.hasOwn(claims, draft.id) || Object.keys(claims).length >= 128) return false;
    claims[draft.id] = draft.created + DRAFT_TTL;
    storage.setItem(AUTO_CLAIMS_KEY, JSON.stringify(claims));
    return true;
  } catch { return false; }
}

export function insertSpecDraft(storage, existing, explicit = false, now = Date.now(), confirmed = false) {
  const current = readSpecDraft(storage, now);
  if (!current) return { status: "expired" };
  const { draft, brief } = current;
  if (existing.includes(brief)) return { status: "present" };
  if (!explicit && (existing.length || draft.applied)) return { status: "retained" };
  // An edited or different brief may still be present. Never add another block
  // just because exact text comparison stopped matching.
  if (existing.split(/\r?\n/).some(line => line.trim() === BRIEF_HEADING ||
      /^(Reference style:|Quantity requested:|New custom MOQ: 300 pieces per style\.)/.test(line.trim()))) {
    return { status: "edited" };
  }
  if (explicit && draft.applied && !confirmed) return { status: "confirm" };
  try {
    storage.setItem(BRIDGE_KEY, JSON.stringify({ ...draft, applied: true }));
  } catch { return { status: "unavailable" }; }
  return { status: "inserted", text: existing.length ? `${existing}\n\n${brief}` : brief };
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
