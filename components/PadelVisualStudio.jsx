"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRIDGE_KEY, RFQ_HREF, MOQ, buildSpecBrief, countVisualEvent, fields, styleLabels, styleOptions } from "../lib/padel-spec-brief.mjs";
import s from "./PadelVisualStudio.module.css";

const markets = [
  ["Guangzhou", "Manufacturing base", "Review materials, sampling, construction and export-ready packing with the Guangzhou team.", 407, 96],
  ["Europe", "Buyer reference region", "S001 is presented for European padel brands. Confirm destination, packaging and freight scope for your project.", 262, 73],
  ["Other markets", "Destination review", "Share your destination with the buying brief so the team can review export-ready packing. No route or shipping rate is implied.", 143, 109],
];
const stages = [
  ["Project brief & paper patterns", "Provide equipment dimensions and a carrying layout. Before cutting sample material, verify paper-pattern dimensions, panel joins and pocket orientation."],
  ["Materials & construction", "Review outer fabric, lining and trim. Approve a machine-embroidery swatch where applicable; mark webbing position and reinforce load-bearing joins before sewing and assembling the sample."],
  ["Sample QC & approval", "Check the loaded bag with the intended shoes, rackets and clothing. Verify dividers, ventilated shoe compartment access, stitching and closure clearance, then sign off the revised sample before bulk."],
  ["Production & QC", "Use the approved sample to check seams, strap anchors, embroideries and compartment layout. Confirm packing and shipment requirements separately."],
];
const hotspots = [
  ["Racket zones", "Two padded zones are shown in the concept. Check racket heads, handles and closure clearance with the intended load. If a detachable racket sleeve is a separate requirement, request a fit check; it is not an S001 attachment claim.", 50, 47],
  ["Footwear entry", "A separate opening keeps footwear outside the main load. Verify access with the intended shoes and the main zone packed.", 11, 72],
  ["Ventilation panel", "Airflow is a design direction, not a measured performance claim. Review openings and lining on the sample.", 54, 75],
];
const productHref = "/padel-bags/custom-60l-padel-racket-duffel";
const factoryHref = "/#factory-development-proof";
const shortOptions = {
  "S001": "S001 · Padel Duffel",
  "S002": "S002 · Urban Backpack",
  "PDB016": "PDB016 · Match Carryall",
  "Separate ventilated compartment": "Ventilated shoe bay",
  "Separate ball-tube pocket": "Separate tube pocket",
  "High-tenacity nylon (grade to review)": "High-tenacity nylon",
  "Recycled polyester (RPET; verify evidence)": "Recycled polyester (RPET)",
  "YKK (series and sourcing to review)": "YKK (review sourcing)",
  "Modular straps (attachment to review)": "Modular straps",
};
const initial = {
  style: "S001", quantity: "300",
  ...Object.fromEntries(Object.entries(fields).map(([key, options]) => [key, options[0]])),
};

export function GlobalReachMap() {
  const [active, setActive] = useState(0);
  const market = markets[active];
  return <article className={s.card} aria-labelledby="visual-global-title">
    <p className={s.marker}>01 / GLOBAL PROJECTS</p><h3 id="visual-global-title">Global manufacturing &amp; export support</h3>
    <svg className={s.map} viewBox="0 0 500 214" aria-hidden="true">
      <defs>
        <pattern id="padel-world-grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" fill="none" stroke="#e1e7fd" strokeWidth=".8"/></pattern>
        <linearGradient id="padel-world-route" x2="1" y2="1"><stop stopColor="#9865e7"/><stop offset="1" stopColor="#336bee"/></linearGradient>
      </defs>
      <path fill="url(#padel-world-grid)" d="M0 0h500v214H0z"/>
      <path d="M0 107H500M250 0V214" stroke="#c2cdec" strokeDasharray="2 6"/>
      <path fill="#dbe2fa" stroke="#9daee3" d="m25 75 24-28 45-12 28 11 26-7 22 13-6 15-23 6-13 22-20 10-14 21-18-15-28-2zm133-40 16-16 28-5 14 13-14 21-26 8zm-43 90 23 4 13 20 28 10-9 17-21 28-18 6-1-32-13-17zm99-49 16-15 24 5 18-15 46-9 39 3 24-8 30 10 54 4 20 16-27 9-14 20-36 4-10 21-30 12-11 20-16-26-28 5-26-20-19 4-18-12-28 5zm29 40 39 1 25 25-16 28-11 25-16 3-13-31-17-13zm116 35 20 3 11 15-17 3zm38 25 26-14 35 15 16 13-17 15-49-5z"/>
      {markets.slice(1).map((m, i) => <path key={m[0]} d={`M407 96Q${(407+m[3])/2} 8 ${m[3]} ${m[4]}`} className={active === i + 1 ? s.routeActive : s.route} />)}
      {markets.map(([name, , , x, y], index) => <g key={name}><circle cx={x} cy={y} r={index === active ? 13 : 8} fill="#9b82ee" opacity=".25"/><circle cx={x} cy={y} r="4.5" fill={index === active ? "#5b34c7" : "#526ee2"}/></g>)}
    </svg>
    <div className={s.chips} aria-label="Market views">{markets.map(([name], index) => <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)}>{name}</button>)}</div>
    <div className={s.readout} role="status"><strong>{market[1]}</strong><p>{market[2]}</p></div>
    <details className={s.notes}><summary>All market notes and sources</summary><ul>{markets.map(m => <li key={m[0]}><strong>{m[0]}:</strong> {m[2]}</li>)}</ul><Link href="/about-us" prefetch={false}>About our OEM/ODM manufacturing</Link> · <Link href={productHref} prefetch={false}>S001 buyer reference</Link></details>
    <p className={s.muted}>Schematic map, not to scale. Lines illustrate project support, not actual shipments or volumes.</p>
  </article>;
}

export function OemOdmFlow() {
  const [active, setActive] = useState(0);
  return <article className={s.card} aria-labelledby="visual-flow-title">
    <p className={s.marker}>02 / PROJECT WORKFLOW</p><h3 id="visual-flow-title">From specification to production</h3>
    <p>Approve the paper pattern and trim before assembly. Check the loaded sample and sign off before production.</p>
    <div className={s.flow}><svg viewBox="0 0 400 100" aria-hidden="true" preserveAspectRatio="none"><path d="M0 42C124 42 151 13 201 13s80 66 199 66M0 50C124 50 151 34 201 34s80 27 199 27M0 58C124 58 151 71 201 71s80-30 199-30" /></svg>
    {stages.map(([title], index) => <button type="button" key={title} aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{title}</button>)}</div>
    <div className={s.readout} role="status"><strong>{stages[active][0]}</strong><p>{stages[active][1]}</p></div>
    <details className={s.notes}><summary>Read the complete process</summary><ol>{stages.map(([title, body]) => <li key={title}><strong>{title}:</strong> {body}</li>)}</ol></details>
    <figure className={s.workshop}><Image src="/images/workshop/sewing-production.webp" alt="Cappuccino workshop with sewing machines and production baskets" width={1920} height={864} sizes="(max-width: 720px) 92vw, 520px" loading="lazy"/><figcaption>Existing factory photograph. <Link href="/factory-trust-materials" prefetch={false}>See factory evidence</Link>.</figcaption></figure>
    <Link href={factoryHref} prefetch={false}>Factory &amp; development proof →</Link> <span aria-hidden="true"> · </span> <Link href="/quality-inspection-guide" prefetch={false}>Quality inspection guide →</Link>
  </article>;
}

export function ProductHotspots() {
  const [active, setActive] = useState(0);
  function select(index) {
    setActive(index);
    countVisualEvent("feature_hotspot_click");
  }
  return <article className={s.card} aria-labelledby="visual-hotspots-title">
    <p className={s.marker}>03 / STRUCTURE EXPLORER</p><h3 id="visual-hotspots-title">Inside the S001 racket duffel</h3>
    <p>See how rackets and footwear are separated in the design concept.</p>
    <figure className={s.productFigure}>
      <div className={s.imageStage}>
        <Image src="/images/padel/S001/S001-03-open.png" alt="Open S001 design concept showing racket dividers and front footwear entry" width={900} height={900} sizes="(max-width: 720px) 90vw, 500px" loading="lazy" />
        {hotspots.map(([title, , x, y], index) => <button type="button" className={s.pin} style={{ left: `${x}%`, top: `${y}%` }} key={title} aria-label={title} aria-pressed={active === index} onClick={() => select(index)}>{index + 1}</button>)}
      </div><figcaption>Design concept. Final fit and performance require sample verification.</figcaption>
    </figure>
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
  const groups = [
    ["Fit & compartments", ["Capacity", "Shoe storage", "Shoe fit", "Racket storage", "Racket count", "Bottle storage", "Ball tube", "Wet storage"]],
    ["Carry & finish", ["Carry system", "Material", "Colour", "Zipper", "Logo", "Packaging"]],
  ];
  function field(label) {
    return <div className={s.field} key={label}><label htmlFor={`visual-spec-${label.replaceAll(" ", "-").toLowerCase()}`}>{label}</label><select id={`visual-spec-${label.replaceAll(" ", "-").toLowerCase()}`} value={options[label]} onChange={e => change(label, e.target.value)}>{fields[label].map(choice => <option key={choice} value={choice}>{shortOptions[choice] ?? choice}</option>)}</select></div>;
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
      <div className={s.field}><label htmlFor="visual-spec-quantity">Quantity (pieces per style)</label><input id="visual-spec-quantity" type="number" inputMode="numeric" min={MOQ} max={9999999} step="1" required value={options.quantity} aria-invalid={!valid} onChange={e => change("quantity", e.target.value)} /></div>
      {groups.map(([title, labels]) => <fieldset className={s.group} key={title}><legend>{title}</legend>{labels.map(field)}</fieldset>)}
      <p className={s.message} role="status">{storageError ? "Automatic transfer is unavailable in this browser. Copy the brief below and paste it into the standard enquiry." : !valid ? "Enter a whole number from 300 to 9,999,999 for a custom bulk brief." : "Every selection is a target request. Fit, materials and performance require sample approval. No price or lead time is quoted."}</p>
      <div className={s.actions}><button className={s.primary} type="button" onClick={next} disabled={!valid}>Review in enquiry form →</button><a href="#padel-format-comparison" onClick={() => countVisualEvent("product_comparison")}>Compare formats</a></div>
    </div>
    {valid && <details className={s.notes} open={storageError || undefined}><summary>Copy brief manually</summary><label className={s.manual} htmlFor="padel-manual-brief">Your project brief</label><textarea id="padel-manual-brief" ref={manual} readOnly value={brief} className={s.manual} rows={7} data-clarity-mask="true"/><button type="button" className={s.primary} onClick={copy}>Copy project brief</button><p role="status">{copyStatus}</p></details>}
    <Link href={RFQ_HREF} prefetch={false}>Open standard enquiry / ask about a sample →</Link>
  </article>;
}

export default function PadelVisualStudio() {
  return <section id="padel-buying-studio" className={s.studio} aria-labelledby="padel-buying-studio-title">
    <header className={s.heading}><p className={s.marker}>CAPPUCCINO / BUYER TOOLS</p><h2 id="padel-buying-studio-title">Padel buying studio</h2><p>Compare custom padel bags for private-label production. Use the S001 reference to brief a personalised padel racket bag with the storage, carry and branding your buyers need.</p></header>
    <div className={s.grid}><GlobalReachMap/><OemOdmFlow/><ProductHotspots/><ProductConfigurationEngine/></div>
  </section>;
}
