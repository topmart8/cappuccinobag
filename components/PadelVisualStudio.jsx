"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRIDGE_KEY, RFQ_HREF, MOQ, QUANTITY_PRESETS, buildSpecBrief, countVisualEvent, fields, styleLabels, styleOptions } from "../lib/padel-spec-brief.mjs";
import s from "./PadelVisualStudio.module.css";

const markets = [
  ["Guangzhou", "Manufacturing base", "Review materials, sampling, construction and export-ready packing with the Guangzhou team.", 407.2, 92.1],
  ["Europe", "Buyer reference region", "S001 is presented for European padel brands. Confirm destination, packaging and freight scope for your project.", 263.9, 50.8],
  ["Other destinations", "Destination review", "Share the destination in your buying brief so the team can review packing and freight scope. This is not a delivery commitment."],
];
const factoryPhotos = {
  panels: ["panel-preparation", 1920, 864, "Cappuccino workshop: fabric panels and preparation worktables"],
  sewing: ["sewing-production", 1920, 864, "Cappuccino workshop: sewing machines and component bins"],
  aisle: ["production-aisle", 900, 1200, "Cappuccino workshop: production aisle between sewing stations"],
};
const stages = [
  ["Requirements", "Confirm the target style, packing list, quantity per style, reference dimensions and intended use.", null],
  ["Paper patterns", "Check panel joins, openings and compartment orientation before cutting the sample.", "panels"],
  ["Material selection", "Review outer fabric, backing, lining and trim. Confirm the material grade before approving the sample.", "panels"],
  ["Machine embroidery", "Approve the logo swatch, placement and legibility before using the artwork. Request an approved process photo if needed.", null],
  ["Webbing placement", "Compare strap angles, clearance and anchor positions on the loaded sample.", "sewing"],
  ["Load-point reinforcement", "Review the reinforcement and seam construction at handles, strap anchors and carry points.", "sewing"],
  ["Sewn assembly", "Check zipper clearance, binding, sewing access and divider orientation during assembly.", "sewing"],
  ["Sample QC", "Load the intended rackets, footwear and clothing. Check access, closure, dividers and comfortable carry.", null],
  ["Buyer approval", "Record the agreed sample, material choices and allowed changes before bulk work.", null],
  ["Bulk production", "Use the approved reference sample as the baseline for materials, components and assembly.", "aisle"],
  ["Final inspection", "Check agreed dimensions, seams, zipper operation, labelling and packing against the approved sample.", null],
  ["Packing & delivery", "Confirm carton requirements, destination and shipment scope separately.", null],
];
const views = {
  open: ["Open view", "S001-03-open.png", "Opened S001 design concept showing racket dividers and separate footwear entry"],
  front: ["Front view", "S001-01-main.png", "Front S001 design concept showing handles and side panel"],
  back: ["Carry view", "S001-02-back.png", "S001 design concept showing rear shoulder straps"],
  detail: ["Shoe detail", "S001-04-detail.png", "S001 design concept showing shoes in a separate compartment"],
};
const hotspots = [
  ["Racket zones", "The concept shows padded dividers. Check the actual racket heads, handles and closure with the intended load. A detachable sleeve is a separate fit request.", 47, 53],
  ["Footwear entry", "The concept shows a separate front opening. Verify the buyer’s target shoe size, loading direction and clearance with the main zone packed.", 14, 76],
  ["Ventilation panel", "The dotted side panel is a design detail, not evidence of measured airflow. Verify lining and proposed openings on the sample.", 63, 78],
];
const productHref = "/padel-bags/custom-60l-padel-racket-duffel";
const factoryHref = "/#factory-development-proof";
const shortOptions = {
  "S001": "S001 · Padel Duffel",
  "S002": "S002 · Urban Backpack",
  "PDB016": "PDB016 · Match Carryall",
  "Separate ventilated compartment": "Ventilated shoe bay",
  "Separate ball-tube pocket": "Separate tube pocket",
  "Premium nylon (grade to review)": "Premium nylon",
  "Premium PU (material and finish to review)": "Premium PU",
  "Waterproof wet pouch requested (test required)": "Waterproof wet pouch target",
  "Convertible carry system (layout to review)": "Convertible carry system",
  "Recycled polyester (RPET; verify evidence)": "Recycled polyester (RPET)",
  "YKK (series and sourcing to review)": "YKK (review sourcing)",
  "Modular straps (attachment to review)": "Modular straps",
};
const initial = {
  style: "S001", quantity: "300", capacityLitres: "", racketQuantity: "",
  ...Object.fromEntries(Object.entries(fields).map(([key, options]) => [key, options[0]])),
};

export function GlobalReachMap() {
  const [active, setActive] = useState(0);
  const market = markets[active];
  return <article className={s.card} aria-labelledby="visual-global-title">
    <p className={s.marker}>01 / GLOBAL PROJECTS</p><h3 id="visual-global-title">Global manufacturing &amp; export support</h3>
    <div className={s.mapFrame}>
      <Image className={s.mapLand} src="/images/padel/padel-studio-world.svg" alt="" width={500} height={220} loading="lazy" unoptimized/>
      <svg className={s.map} viewBox="0 0 500 220" aria-hidden="true">
        <defs><linearGradient id="padel-world-route" gradientUnits="userSpaceOnUse" x1="264" y1="50" x2="407" y2="92"><stop stopColor="#9760e9"/><stop offset="1" stopColor="#336bee"/></linearGradient></defs>
        <path d="M0 128H500M250 0V220" stroke="#c2cdec" strokeDasharray="2 6"/>
        <path d="M407.2 92.1Q340 18 263.9 50.8" className={active === 2 ? s.route : s.routeActive}/>
      </svg>
      {markets.filter(m => m[3] !== undefined).map(([name, label, , x, y], index) => <button type="button" className={s.mapPin} key={name} aria-label={`Map: ${name}`} aria-pressed={active === index} title={label} style={{left: `${x / 5}%`, top: `${y / 2.2}%`}} onClick={() => setActive(index)}><span aria-hidden="true"/></button>)}
    </div>
    <div className={s.chips} aria-label="Market views">{markets.map(([name], index) => <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)}>{name}</button>)}</div>
    <div className={s.readout} role="status"><strong>{market[1]}</strong><p>{market[2]}</p></div>
    <details className={s.notes}><summary>All market notes and sources</summary><ul>{markets.map(m => <li key={m[0]}><strong>{m[0]}:</strong> {m[2]}</li>)}</ul><Link href="/about-us" prefetch={false}>About our OEM/ODM manufacturing</Link> · <Link href={productHref} prefetch={false}>S001 buyer reference</Link></details>
    <p className={s.muted}>Illustrative support link, not a shipment route or sales footprint.</p>
  </article>;
}

export function OemOdmFlow() {
  const [active, setActive] = useState(0);
  const photo = factoryPhotos[stages[active][2]];
  return <article className={s.card} aria-labelledby="visual-flow-title">
    <p className={s.marker}>02 / PROJECT WORKFLOW</p><h3 id="visual-flow-title">From specification to production</h3>
    <p>Approve the paper pattern and trim before assembly. Check the loaded sample and sign off before production.</p>
    <div className={s.flow}><svg viewBox="0 0 400 100" aria-hidden="true" preserveAspectRatio="none"><path d="M0 42C124 42 151 13 201 13s80 66 199 66M0 50C124 50 151 34 201 34s80 27 199 27M0 58C124 58 151 71 201 71s80-30 199-30" /></svg>
    {stages.map(([title], index) => <button type="button" key={title} aria-pressed={active === index} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2, "0")}</span>{title}</button>)}</div>
    <div className={s.readout} role="status"><strong>{stages[active][0]}</strong><p>{stages[active][1]}</p></div>
    <details className={s.notes}><summary>Read the complete process</summary><ol>{stages.map(([title, body]) => <li key={title}><strong>{title}:</strong> {body}</li>)}</ol></details>
    {photo ? <figure className={s.workshop}><Image src={`/images/workshop/${photo[0]}.webp`} alt={photo[3]} width={photo[1]} height={photo[2]} sizes="(max-width: 720px) 92vw, 520px" loading="lazy"/><figcaption>Existing factory photograph. It illustrates the workshop, not this buyer’s job. <Link href="/factory-trust-materials" prefetch={false}>See factory evidence</Link>.</figcaption></figure> : <p className={s.muted}>No separately verified image is shown for this checkpoint.</p>}
    <Link href={factoryHref} prefetch={false}>Factory &amp; development proof →</Link> <span aria-hidden="true"> · </span> <Link href="/quality-inspection-guide" prefetch={false}>Quality inspection guide →</Link>
  </article>;
}

export function ProductHotspots() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState("open");
  function select(index) {
    setActive(index);
    setView("open");
    countVisualEvent("feature_hotspot_click");
  }
  return <article className={s.card} aria-labelledby="visual-hotspots-title">
    <p className={s.marker}>03 / STRUCTURE EXPLORER</p><h3 id="visual-hotspots-title">Inside the S001 racket duffel</h3>
    <p>See how rackets and footwear are separated in the design concept.</p>
    <figure className={s.productFigure}>
      <div className={s.imageStage}>
        <Image src={`/images/padel/S001/${views[view][1]}`} alt={views[view][2]} width={900} height={900} sizes="(max-width: 720px) 90vw, 500px" loading="lazy" />
        {view === "open" && hotspots.map(([title, , x, y], index) => <button type="button" className={s.pin} style={{ left: `${x}%`, top: `${y}%` }} key={title} aria-label={title} aria-pressed={active === index} onClick={() => select(index)}>{index + 1}</button>)}
      </div><figcaption>Design concept. Final fit and performance require sample verification.</figcaption>
    </figure>
    <div className={s.chips} aria-label="S001 concept angles">{Object.entries(views).map(([key, [label]]) => <button type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{label}</button>)}</div>
    <div className={s.chips} aria-label="Feature list">{hotspots.map(([title], index) => <button key={title} type="button" aria-pressed={active === index} onClick={() => select(index)}>{title}</button>)}</div>
    <div className={s.readout} role="status"><strong>{hotspots[active][0]}</strong><p>{hotspots[active][1]}</p></div>
    <details className={s.notes}><summary>Read all feature notes</summary><ol>{hotspots.map(([title, body]) => <li key={title}><strong>{title}:</strong> {body}</li>)}</ol></details>
    <Link href={productHref} prefetch={false}>See the S001 development reference →</Link>
  </article>;
}

export function ProductConfigurationEngine() {
  const [options, setOptions] = useState(initial);
  const [started, setStarted] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const manual = useRef(null);
  const brief = buildSpecBrief(options);
  const valid = Boolean(brief);
  const custom = {
    Capacity: ["Custom capacity", "capacityLitres", "Target capacity (litres)", "decimal"],
    "Racket count": ["Custom racket count", "racketQuantity", "Target racket count", "numeric"],
  };
  const groups = [
    ["Fit & compartments", ["Capacity", "Shoe storage", "Shoe fit", "Racket storage", "Racket count", "Bottle storage", "Ball tube", "Wet storage"]],
    ["Carry & finish", ["Carry system", "Material", "Colour", "Zipper", "Logo", "Packaging"]],
  ];
  function field(label) {
    const id = `visual-spec-${label.replaceAll(" ", "-").toLowerCase()}`;
    const extra = custom[label];
    return <div className={s.field} key={label}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={options[label]} onChange={e => change(label, e.target.value)}>{fields[label].map(choice => <option key={choice} value={choice}>{shortOptions[choice] ?? choice}</option>)}</select>
      {extra && options[label] === extra[0] && <><label htmlFor={`${id}-custom`}>{extra[2]}</label><input id={`${id}-custom`} type="text" inputMode={extra[3]} maxLength={extra[3] === "decimal" ? 5 : 3} required value={options[extra[1]]} onChange={e => change(extra[1], e.target.value)} /></>}
    </div>;

  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Copied. Paste the brief into your enquiry message.");
    } catch {
      manual.current?.focus();
      manual.current?.select();
      setCopyStatus("Select and copy the text manually, then paste it into your enquiry.");
    }
  }
  function change(key, value) {
    if (!started) { setStarted(true); countVisualEvent("product_configuration_start"); }
    if (key === "Material") countVisualEvent("material_selection");
    setOptions(current => ({ ...current, [key]: value }));
    setCopyStatus("");
  }
  function next() {
    if (!valid) return;
    try { window.sessionStorage.setItem(BRIDGE_KEY, JSON.stringify({ id: window.crypto.randomUUID(), created: Date.now(), options })); }
    catch { setStorageError(true); return; }
    // Full navigation intentionally re-initializes the existing legacy static inquiry script.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`${RFQ_HREF}&brief=padel-spec`);
  }
  return <article className={s.card} aria-labelledby="visual-config-title">
    <p className={s.marker}>04 / PRODUCT CONFIGURATION</p><h3 id="visual-config-title">Build your Padel project brief</h3>
    <p>Choose a reference style and target options. You can review and edit the brief in the existing enquiry form. Nothing is submitted here.</p>
    <p className={s.rule}>New custom MOQ: 300 pieces per style. Quantities cannot be combined across styles. Samples are assessed separately.</p>
    <p className={s.muted}>Planning modular sports travel bags instead? <Link href="/custom-travel-backpacks-weekender-bags" prefetch={false}>Compare the Travel &amp; Weekender range</Link>.</p>
    <div className={s.config} role="group" aria-label="Padel specifications" data-clarity-mask="true">
      <div className={s.field}><label htmlFor="visual-spec-style">Style</label><select id="visual-spec-style" value={options.style} onChange={e => change("style", e.target.value)}>{styleOptions.map(style => <option value={style} key={style}>{shortOptions[style] ?? styleLabels[style]}</option>)}</select></div>
      <div className={s.field}><label htmlFor="visual-spec-quantity">Quantity (pieces per style)</label><input id="visual-spec-quantity" type="number" inputMode="numeric" min={MOQ} max={9999999} step="1" required value={options.quantity} aria-invalid={!/^\d{1,7}$/.test(options.quantity) || Number(options.quantity) < MOQ} onChange={e => change("quantity", e.target.value)} /></div>
      <div className={s.presets}><span>Quantity shortcuts (per style)</span><div className={s.chips}>{QUANTITY_PRESETS.map(q => <button type="button" key={q} aria-pressed={options.quantity === String(q)} onClick={() => change("quantity", String(q))}>{q.toLocaleString("en-US")}</button>)}</div></div>
      {groups.map(([title, labels]) => <fieldset className={s.group} key={title}><legend>{title}</legend>{labels.map(field)}</fieldset>)}
      <p className={s.message} role="status">{storageError ? "Automatic transfer is unavailable in this browser. Copy the brief below and paste it into the standard enquiry." : !valid ? "Enter a whole quantity from 300 to 9,999,999. If you choose a custom capacity or racket count, enter its target value too." : "Every selection is a target request. Fit, materials and performance require sample approval. No price or lead time is quoted."}</p>
      <div className={s.actions}><button className={s.primary} type="button" onClick={next} disabled={!valid}>Review in enquiry form →</button><a href="#padel-format-comparison" onClick={() => countVisualEvent("product_comparison")}>Compare formats</a></div>
    </div>
    {valid && <section className={s.brief} aria-labelledby="padel-summary">
      <h4 id="padel-summary">Your procurement summary</h4>
      <p>{styleLabels[options.style]} · {Number(options.quantity).toLocaleString("en-US")} pieces per style</p>
      <label className={s.manual} htmlFor="padel-manual-brief">Full brief for your enquiry</label>
      <textarea id="padel-manual-brief" ref={manual} readOnly value={brief} className={s.manual} rows={7} data-clarity-mask="true"/>
      <button type="button" className={s.primary} onClick={copy}>Copy project brief</button><p role="status">{copyStatus}</p>
    </section>}
    <Link href={RFQ_HREF} prefetch={false}>Open standard enquiry / ask about a sample →</Link>
  </article>;
}

export default function PadelVisualStudio() {
  return <section id="padel-buying-studio" className={s.studio} aria-labelledby="padel-buying-studio-title">
    <header className={s.heading}><p className={s.marker}>CAPPUCCINO / BUYER TOOLS</p><h2 id="padel-buying-studio-title">Padel buying studio</h2><p>Compare custom padel bags for private-label production. Use the S001 reference to brief a personalised padel racket bag with the storage, carry and branding your buyers need.</p></header>
    <div className={s.grid}><GlobalReachMap/><OemOdmFlow/><ProductHotspots/><ProductConfigurationEngine/></div>
  </section>;
}
