import fs from "node:fs";
import path from "node:path";
import Script from "next/script";
import ChristmasControls from "../components/ChristmasControls";
import { renderWorkshopGallery } from "../lib/workshop-gallery";
import { notFound } from "next/navigation";
import {
  cappuccinoLinkedInUrl,
  cappuccinoSocialProfiles,
  footerNavigation,
  moreCollectionsNavigation,
  primaryNavigation,
  utilityNavigation,
} from "../lib/site-navigation";

const siteRoot = path.join(process.cwd(), "public", "site");
const publicRoot = path.join(process.cwd(), "public");
const publicRootPages = new Set([
  "about-us",
  "faq",
  "blog/company-bio",
  "oem-odm-functional-bag-manufacturer-faq",
  "custom-cardholder-manufacturer",
  "rfid-wallets-passport-holders",
  "custom-hiking-daypacks-outdoor-backpacks",
  "custom-pickleball-paddle-bags",
  "factory-trust-materials",
  "padel-brand-collection-development",
]);
const allowedPages = new Set([
  "",
  "contact",
  "download-catalog",
  "inquiry",
  "why-us",
  "resources",
  "custom-outdoor-multifunctional-bag-manufacturer",
  "custom-outdoor-sports-bag-manufacturer",
  "custom-tennis-bag-manufacturer",
  "custom-pickleball-bag-manufacturer",
  "custom-padel-bag-manufacturer",
  "custom-convertible-padel-backpack-duffel",
  "custom-hiking-backpack-manufacturer",
  "custom-mountaineering-backpack-manufacturer",
  "custom-travel-bag-luggage-manufacturer",
  "custom-rfid-wallet-manufacturer",
  "custom-magsafe-cardholder-manufacturer",
  "custom-phone-pouch-manufacturer",
  "phone-case-cardholder-gift-set-oem",
  "vegan-leather-tech-accessories-manufacturer",
  "eco-tech-smart-bag-manufacturer",
  "rfid-wallet-passport-holder-manufacturer",
  "custom-travel-backpacks-weekender-bags",
  "custom-tennis-padel-racket-bags",
  "custom-outdoor-sports-travel-bags",
  "custom-waterproof-adventure-duffel",
  "custom-waterproof-wheeled-gear-bag",
  "custom-insulated-cooler-backpack",
  "custom-waterproof-roll-top-backpack",
  "custom-insulated-cooler-tote-bag",
  "custom-laptop-travel-backpack",
  "alcantara-collection",
  "custom-alcantara-duffle-bag",
  "custom-alcantara-iphone-case",
  "custom-alcantara-card-holder",
  "blog/alcantara-bag-accessory-production-process",
  "blog/how-to-source-custom-waterproof-roll-top-backpack",
  "blog/custom-cooler-tote-bag-development-guide",
  "blog/laptop-travel-backpack-oem-buying-guide",
  "blog/verify-custom-bag-manufacturer-china",
  "blog/custom-padel-bag-moq-prototype-cost",
  "blog/padel-bag-packed-fit-test",
  "blog/custom-bag-development-quality-control-process",
  "blog/recycled-nylon-polyester-packable-bags-guide",
  "blog/bag-manufacturer-compliance-documents-explained",
  "outdoor-multifunctional-bag-manufacturing-guide",
  "outdoor-sports-bag-manufacturing-guide",
  "custom-tennis-bag-guide",
  "pickleball-bag-customization-guide",
  "padel-bag-design-guide",
  "hiking-backpack-customization-guide",
  "mountaineering-backpack-manufacturing-guide",
  "travel-bag-luggage-customization-guide",
  "hotel-group-custom-bag-project-guide",
  "wallet-materials-guide",
  "rfid-wallet-customization-guide",
  "card-holder-customization-guide",
  "eco-tech-bag-material-guide",
  "gps-trackable-bag-guide",
  "logo-customization-guide",
  "private-label-packaging-guide",
  "moq-sampling-faq",
  "quality-inspection-guide",
  "recycled-material-bags",
  "oem-odm-bag-manufacturer",
  "sustainable-bag-wallet-materials-guide",
  "recycled-eco-tech-bag-landing",
  "gps-trackable-smart-bag-landing",
  "custom-rfid-wallet-card-holder-landing",
  "custom-travel-weekender-bag-landing",
  "custom-gym-duffel-bag-landing",
  "custom-hiking-daypack-landing",
  "custom-tennis-padel-racket-bag-landing",
  "custom-pickleball-bag-landing",
  ...publicRootPages,
]);

export function generateStaticParamsForStaticPages({ includeHome = false } = {}) {
  return Array.from(allowedPages).map((pageSlug) => ({
    slug: pageSlug ? pageSlug.split("/") : []
  })).filter((params) => includeHome || params.slug.length > 0);
}

function getStaticFilePath(slug = []) {
  const pageSlug = slug.join("/");
  if (!allowedPages.has(pageSlug)) return null;

  if (!pageSlug) return path.join(siteRoot, "index.html");

  const sitePath = path.join(siteRoot, pageSlug, "index.html");
  if (fs.existsSync(sitePath)) return sitePath;

  if (publicRootPages.has(pageSlug)) {
    return path.join(publicRoot, pageSlug, "index.html");
  }

  return null;
}

function readStaticDocument(slug = []) {
  const filePath = getStaticFilePath(slug);
  if (!filePath || !fs.existsSync(filePath)) return null;

  return fs.readFileSync(filePath, "utf8");
}

function readStaticPage(slug = []) {
  const html = readStaticDocument(slug);
  if (!html) return null;

  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const pageSlug = slug.join("/");
  let rendered = normalizeHtml(bodyMatch ? bodyMatch[1] : html);
  rendered = addPetTravelInquiry(rendered, pageSlug);
  rendered = addProductExpansionLinks(rendered, pageSlug);
  rendered = addTechGiftSetLinks(rendered, pageSlug);
  rendered = addAlcantaraContextLinks(rendered, pageSlug);
  rendered = addBuyerGuideLinks(rendered, pageSlug);
  rendered = addPadelCollectionEntry(rendered, pageSlug);
  rendered = pageSlug === "" ? addHomePrioritySections(rendered) : rendered;
  if (pageSlug === "factory-trust-materials") {
    rendered = rendered.replace("<!-- CAPPUCCINO_WORKSHOP_GALLERY -->", renderWorkshopGallery({ priority: true }));
  }
  if (["about-us", "contact"].includes(pageSlug)) {
    rendered = rendered.replace(/<\/main>/i, `<section class="section"><p><a href="${cappuccinoLinkedInUrl}" target="_blank" rel="noopener noreferrer">Follow Cappuccino Bag on LinkedIn for product development news.</a></p></section></main>`);
  }
  return applySharedNavigation(normalizeRenderedLinks(rendered));
}

function addTechGiftSetLinks(html, pageSlug) {
  const relevantPages = new Set([
    "oem-odm-bag-manufacturer",
    "custom-laptop-travel-backpack",
    "phone-case-cardholder-gift-set-oem",
  ]);
  if (!relevantPages.has(pageSlug) || html.includes('id="corporate-tech-gift-link"')) return html;
  const section = `<style>.tech-gift-context{width:min(1180px,calc(100% - 36px));margin:0 auto;padding:54px 0;border-top:1px solid #d8ded2}.tech-gift-context h2{margin:0 0 12px;color:#10261c;font-size:clamp(28px,3vw,42px);line-height:1.08}.tech-gift-context p{max-width:780px;line-height:1.72}.tech-gift-context a{display:inline-flex;margin-top:10px;color:#6f452d;font-weight:800;text-decoration:underline;text-underline-offset:3px}@media(max-width:620px){.tech-gift-context{width:calc(100% - 28px);padding:42px 0}}</style><section class="tech-gift-context" id="corporate-tech-gift-link"><h2>Corporate &amp; Tech Gift Solutions</h2><p>Explore a backpack-led 3-in-1 corporate gift set with flexible headphones, speaker, private-label branding and custom packaging options.</p><a href="/products/3-in-1-tech-gift-set-backpack-headphones-speaker">View the 3-in-1 tech gift set</a></section>`;
  return html.replace(/<\/main>/i, `${section}</main>`);
}

function addPetTravelInquiry(html, pageSlug) {
  if (pageSlug !== "inquiry" || html.includes("Pet Travel Bag Project")) return html;
  return html
    .replace("<option>Hotel Group Project</option>", "<option>Pet Travel Bag Project</option><option>Hotel Group Project</option>")
    .replace("<option>Trolley Luggage</option>", "<option>Pet Travel Bags</option><option>Airline Pet Carrier</option><option>Pet Carrier Backpack</option><option>Pet Car Seat Bag</option><option>Dog Travel Bag</option><option>Pet Travel Organizer</option><option>Pet Walking Bag</option><option>Sustainable Pet Bag</option><option>Custom OEM Pet Bag</option><option>Trolley Luggage</option>")
    .replace('<label><span>Name <strong>*</strong></span>', '<label><span>Target Dimensions</span><input name="target_dimensions" placeholder="L × W × H or reference dimensions"></label><label><span>Intended Pet Size</span><input name="intended_pet_size" placeholder="Body length, seated height and approximate load"></label><label><span>Color</span><input name="color" placeholder="Stock color, Pantone direction or color reference"></label><label><span>Target Market</span><input name="target_market" placeholder="Country, retail channel or airline-oriented use"></label><label><span>Target Delivery Date</span><input name="target_delivery_date" type="date"></label><label><span>Name <strong>*</strong></span>');
}

function renderLinks(items) {
  return items.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");
}

function renderSharedHeader() {
  const more = `<details class="nav-more"><summary>More Collections</summary><div class="nav-more-links">${renderLinks(moreCollectionsNavigation)}</div></details>`;
  return `<header class="site-header"><a class="brand" href="/" aria-label="Cappuccino Bag home"><span class="brand-mark" aria-hidden="true"></span><span>Cappuccino Bag</span></a><nav class="desktop-nav" aria-label="Main navigation">${renderLinks(primaryNavigation)}${more}${renderLinks(utilityNavigation)}</nav><a class="header-cta" href="/inquiry">Request a Quote</a><details class="mobile-menu"><summary aria-label="Open mobile navigation"><span></span><span></span></summary><nav aria-label="Mobile navigation">${renderLinks(primaryNavigation)}<details class="nav-more nav-more-mobile"><summary>More Collections</summary><div class="nav-more-links">${renderLinks(moreCollectionsNavigation)}</div></details>${renderLinks(utilityNavigation)}</nav></details></header>`;
}

function renderSocialFooter() {
  if (!cappuccinoSocialProfiles.length) return "";
  const links = cappuccinoSocialProfiles.map((profile) => `<a href="${profile.url}" target="_blank" rel="noopener noreferrer" aria-label="Cappuccino on ${profile.label}" style="display:inline-flex;align-items:center;gap:.4rem;min-height:44px"><span aria-hidden="true" style="border:1px solid currentColor;border-radius:4px;padding:.1em .25em">${profile.icon}</span>${profile.label}</a>`).join("");
  return `<div style="margin-top:1rem"><strong style="display:block;margin-bottom:.5rem">Follow Cappuccino</strong><nav aria-label="Cappuccino official social media" style="display:flex;flex-wrap:wrap;gap:.75rem">${links}</nav></div>`;
}

function renderSharedFooter() {
  const groups = footerNavigation.map((group) => `<section><h2>${group.title}</h2><nav aria-label="${group.title} footer navigation">${renderLinks(group.links)}</nav></section>`).join("");
  return `<footer class="site-footer site-footer-unified"><div class="footer-brand"><strong>Cappuccino Bag</strong><p>Custom padel, racket sports, outdoor and functional bag manufacturing for global brands.</p><p class="footer-legal">Guangzhou Cappuccino Leather Handbag Co., Ltd.</p><a href="mailto:info@cappuccinobag.net">info@cappuccinobag.net</a>${renderSocialFooter()}</div><div class="footer-groups">${groups}</div></footer>`;
}

function applySharedNavigation(html) {
  const withoutHeader = html
    .replace(/<header class="site-header">[\s\S]*?<\/header>/i, "")
    .replace(/<header class="siteHeader">[\s\S]*?<\/header>/i, "")
    .replace(/<header>(?=[\s\S]*?<a class="brand")[\s\S]*?<\/header>/i, "");
  const withHeader = withoutHeader.replace(/<main\b/i, `${renderSharedHeader()}<main`);
  const withoutFooter = withHeader
    .replace(/<footer class="site-footer[^>]*>[\s\S]*?<\/footer>/i, "")
    .replace(/<footer>[\s\S]*?<\/footer>/i, "");
  return withoutFooter.replace(/<\/main>/i, `</main>${renderSharedFooter()}`);
}

function addHomePrioritySections(html) {
  const hero = `<section class="hero home-stage padel-court-hero" id="home-hero"><img class="hero-image" src="/assets/padel-court-steps.webp" alt="Illustrative concept visual of a Padel player reaching for a high ball on a blue court" width="1672" height="941" fetchPriority="high"><div class="hero-overlay"></div><div class="hero-content"><p class="eyebrow">OEM/ODM Product Development</p><div class="court-headline" aria-label="Padel bags. Your brand."><span>PADEL BAGS.</span><em>YOUR BRAND.</em></div><p class="court-intro">Custom bags for clubs, tournaments and sports brands. From the first sample to your team kit.</p><h1>Custom Racket Sports, Outdoor, Travel Bags &amp; Accessories</h1><p class="court-existing-copy">Develop private-label bags and accessories with specification review, material sourcing, sampling, production, quality control and export packing support.</p><div class="hero-actions"><a class="btn btn-primary" href="/inquiry">Start Your Custom Bag Project</a><a class="btn btn-secondary" href="/padel-club-tournament-supply">Club &amp; Tournament Solutions</a><a class="court-collections" href="/products">Explore Product Collections</a></div><small class="court-credit">AI concept visual · Illustrative scene</small></div></section>`;
  const padelBrandFilm = `<section class="section home-stage padel-brand-film" id="padel-brand-film" aria-labelledby="padel-brand-film-title">
    <div class="padel-brand-film-copy">
      <p class="eyebrow">Cappuccino / Brand Film</p>
      <h2 id="padel-brand-film-title">From Development to the Court</h2>
      <p>Watch our 20-second brand film, from bag development to the Padel court.</p>
      <p class="padel-brand-film-duration">20 seconds <span aria-hidden="true">·</span> English captions</p>
    </div>
    <video class="padel-brand-film-player" controls playsinline preload="none" width="1280" height="720" poster="/assets/padel-court-steps.webp" aria-label="Cappuccino Padel brand film, 20 seconds">
      <source src="/videos/padel-brand/hero.mp4" type="video/mp4">
      <track kind="captions" src="/videos/padel-brand/hero.vtt" srclang="en" label="English" default>
      Your browser does not support embedded video. <a href="/videos/padel-brand/hero.mp4">Watch the brand film</a>.
    </video>
  </section>`;
  const buyerPaths = `<section class="section home-stage" id="buyer-paths"><div class="section-heading"><div><p class="eyebrow">Three Core Buyer Paths</p><h2>Start With the Product Program You Need</h2></div><p>Choose the closest product family, then compare formats and manufacturing requirements before requesting a sample.</p></div><div class="home-buyer-grid"><article><p class="eyebrow">Racket Sports</p><h3>Padel, Tennis &amp; Pickleball</h3><p>Racket bags, backpacks, duffels, shoe storage and court accessories developed around equipment fit and carry needs.</p><nav aria-label="Racket sports buyer path"><a href="/racket-sports/padel-bags">Padel Bags</a><a href="/custom-tennis-bag-manufacturer">Tennis Bags</a><a href="/custom-pickleball-paddle-bags">Pickleball Bags</a></nav></article><article><p class="eyebrow">Outdoor &amp; Travel</p><h3>Hiking, Backpacks &amp; Gear Bags</h3><p>Outdoor packs, travel backpacks, duffels and gear bags reviewed for capacity, carry, organization and packing.</p><nav aria-label="Outdoor and travel buyer path"><a href="/custom-outdoor-sports-bag-manufacturer">Outdoor &amp; Hiking Bags</a><a href="/custom-travel-backpacks-weekender-bags">Travel Bags</a></nav></article><article><p class="eyebrow">Wallets &amp; Accessories</p><h3>RFID, Card Holders &amp; Small Goods</h3><p>Wallets, card holders, passport covers and selected small accessories with branding and packaging options.</p><nav aria-label="Wallet and accessory buyer path"><a href="/rfid-wallet-passport-holder-manufacturer">RFID Wallets</a><a href="/custom-cardholder-manufacturer">Card Holders</a><a href="/custom-phone-pouch-manufacturer">Small Accessories</a></nav></article></div></section>`;
  const featuredProducts = `<section class="section home-stage home-featured" id="featured-products"><div class="section-heading"><div><p class="eyebrow">Featured Products</p><h2>Compare Proven Product Directions</h2></div><p>Use focused collection pages for product discovery and manufacturer pages when your specification is ready for sourcing review.</p></div><div class="home-featured-grid"><article class="home-featured-padel"><img src="/images/padel/cappuccino-padel-collection-2026-lifestyle.png" width="1672" height="941" loading="lazy" alt="Cappuccino Padel Collection 2026 racket bags, backpack, shoe bag and organizer"><div><p class="eyebrow">Racket Sports</p><h3>Custom Padel Bag Collection</h3><p>Compare racket duffels, backpacks, totes, shoe bags and organizers for coordinated Padel programs.</p><nav aria-label="Padel product paths"><a href="/racket-sports/padel-bags">Explore Padel Bags</a><a href="/custom-padel-bag-manufacturer">Padel Bag Manufacturer</a><a href="/custom-tennis-padel-racket-bags">Compare Racquet Sports Bags</a></nav></div></article><article><p class="eyebrow">Outdoor &amp; Travel</p><h3>Backpacks, Duffels &amp; Carry Systems</h3><p>Review hiking, travel and gear-bag formats before confirming capacity, organization, protection and carry requirements.</p><a class="home-text-link" href="/custom-outdoor-sports-bag-manufacturer">Explore Outdoor &amp; Hiking Bags</a></article><article><p class="eyebrow">Wallets &amp; Accessories</p><h3>RFID and Small Accessory Programs</h3><p>Develop coordinated wallets, card holders, passport covers and gift-ready accessories.</p><a class="home-text-link" href="/rfid-wallet-passport-holder-manufacturer">Explore RFID Wallets &amp; Accessories</a></article></div><a class="home-all-products" href="/products">View all product collections</a></section>`;
  const factoryProof = `<section class="section home-stage home-factory-proof" id="factory-development-proof"><div class="section-heading"><div><p class="eyebrow">Factory + Development Proof</p><h2>From Specification Review to Export Packing</h2></div><p>Sixteen years of bag, wallet and cardholder manufacturing experience supports practical OEM/ODM development for global B2B projects.</p></div>${renderWorkshopGallery()}<div class="home-proof-layout home-proof-layout--photographs"><div><div class="home-proof-points"><span>Design and specification review</span><span>Material sourcing</span><span>Pattern and sample development</span><span>Pre-production approval</span><span>Bulk production</span><span>Quality inspection</span><span>Packing and export support</span></div><p>Project evidence can include workshop photos, sample updates, QC records and packing confirmation. Partner-audit, selected-sample testing and packaging-registration support apply only to qualified projects and the agreed scope.</p><a class="home-text-link" href="/factory-trust-materials">Review Factory &amp; Quality Proof</a></div></div></section>`;
  const caseStudies = `<section class="section home-stage" id="case-studies"><div class="section-heading"><div><p class="eyebrow">Case Studies</p><h2>Selected Buyer Project Experience</h2></div><p>Anonymous examples are used because customer names and logos are not shown without authorization.</p></div><div class="case-grid"><article class="case-card"><h3>European Padel Brand</h3><p><strong>Program:</strong> Padel racket bag and multifunctional sports bag.</p><p><strong>Work:</strong> Racket compartment, shoe pocket, durable fabric, branding, storage layout and retail-ready packing.</p></article><article class="case-card"><h3>Dutch Hotel Group</h3><p><strong>Program:</strong> Multifunctional backpack and trolley luggage.</p><p><strong>Work:</strong> Brand color matching, logo details, travel structure, packing confirmation and bulk production support.</p></article><article class="case-card"><h3>Wallet &amp; RFID Gift Set</h3><p><strong>Program:</strong> Wallets, RFID card holders and gift sets.</p><p><strong>Work:</strong> Logo, gift box packaging, RFID protection, color matching and retail-ready labels.</p></article></div><a class="home-all-products" href="/case-studies">Explore more case studies</a></section>`;
  const materials = `<section class="section home-stage home-materials" id="material-capabilities"><div class="section-heading"><div><p class="eyebrow">Material Capabilities</p><h2>Material Options Selected for Each Project</h2></div><p>Recycled polyester, recycled nylon, vegan leather, apple leather, pineapple-based materials, washable kraft paper, Alcantara and genuine leather can be reviewed against the product brief.</p></div><p class="home-material-note">Certified or documented material options are subject to the selected supplier, material batch and project requirements.</p><a class="home-text-link" href="/recycled-material-bags">Review material directions</a></section>`;
  const projectCta = `<section class="inquiry-section home-stage home-project-cta" id="project-cta"><div class="inquiry-copy"><p class="eyebrow">RFQ / Project Brief</p><h2>Start Your Custom Bag Project</h2><p>Share the product category, target quantity, dimensions, material direction, branding, packaging and timeline for a practical development review.</p></div><div class="home-project-actions"><a class="btn btn-primary" href="/inquiry">Start Your Custom Bag Project</a><a class="btn btn-secondary" href="/products">Explore Product Collections</a></div></section>`;
  const christmasFilm = `<section id="christmas-2026" aria-labelledby="cb-holiday-title">
    <div class="cb-holiday-wrap">
      <div class="cb-holiday-copy">
        <p class="cb-holiday-season">Cappuccino &nbsp; / &nbsp; New Year 2027</p>
        <h2 id="cb-holiday-title">Happy New Year<br><em>2027</em></h2>
        <p>Thank you to our customers and partners. Wishing you health, happiness and continued success in 2027.</p>
        <a class="cb-holiday-play" href="/videos/new-year-2027/padel-greeting.mp4" aria-haspopup="dialog"><span aria-hidden="true">▶</span> Watch with sound <small>0:18</small></a>
      </div>
      <div class="cb-holiday-frame">
        <video muted loop playsinline preload="none" width="960" height="540" poster="/videos/new-year-2027/padel-greeting-banner.jpg" data-src="/videos/new-year-2027/padel-greeting-banner.mp4" aria-label="Illustrative Padel court and fireworks for Cappuccino New Year 2027"></video>
        <button type="button" class="cb-holiday-toggle" hidden>Play preview</button>
      </div>
    </div>
    <dialog aria-label="Cappuccino New Year film">
      <form method="dialog"><button type="submit" aria-label="Close film" autofocus>Close &nbsp; &#215;</button></form>
      <video poster="/videos/new-year-2027/padel-greeting-poster.jpg" controls playsinline preload="none" style="height:auto;max-height:calc(100dvh - 52px);object-fit:contain" aria-label="Cappuccino New Year greeting, 18 seconds, English text and original instrumental music">
      </video>
    </dialog>
  </section>`;
  const padelBrandPlanning = `<section class="section home-stage" id="padel-brand-planning" aria-labelledby="padel-brand-planning-title"><div class="section-heading"><div><p class="eyebrow">Padel Brand Development</p><h2 id="padel-brand-planning-title">Plan Your Padel Collection, From Bags to Club Kits</h2></div><p>Cappuccino provides OEM/ODM bag development. Use this category planning overview to define a coordinated collection; other equipment requires separate supplier, sample and rights approval. These are development directions, not a stock catalogue or a claim that we manufacture every category.</p></div><div class="home-buyer-grid"><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/bluepack-v2.webp" alt="Black and blue Padel backpack with white Cappuccino crescent and wordmark (concept visual)" width="1254" height="1254" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Bag manufacturing</p><h3>Padel Bags</h3><p>Compare racket duffels, backpacks and court totes. Specify racket fit, shoe storage, materials, branding and quantity per style.</p><nav aria-label="Padel bag development"><a href="/racket-sports/padel-bags">Compare bag formats</a><a href="/custom-padel-bag-manufacturer">Manufacturing review</a></nav></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/racket-v2.webp" alt="Black perforated Padel racket with yellow rim and white Cappuccino branding (concept visual)" width="1254" height="1254" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Supplier review required</p><h3>Padel Rackets</h3><p>Define the target player, head shape, weight, artwork and required testing. Confirm construction and performance with the supplier.</p></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/wear.webp" alt="Navy, white and teal court polos with Cappuccino crescent marks (concept visual)" width="948" height="950" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Supplier review required</p><h3>Padel Apparel</h3><p>Plan team colours, fit, size breakdown and logo positions. Approve fit samples before ordering.</p></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/shoes.webp" alt="White court shoes with blue trim and blue Cappuccino crescent marks (concept visual)" width="1254" height="1254" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Supplier review required</p><h3>Padel Footwear</h3><p>Define the court surface, size range and colours. Confirm tooling, fit and outsole suitability separately.</p></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/balls.webp" alt="Yellow Padel balls and a clear tube with Cappuccino marks (concept visual)" width="948" height="950" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Supplier review required</p><h3>Padel Balls</h3><p>Specify training or match use, packaging quantities and artwork. Request applicable performance evidence.</p></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/accessories.webp" alt="Cap, bottle, wristbands, towel and socks with Cappuccino marks (concept visual)" width="1254" height="1254" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Development planning</p><h3>Padel Accessories</h3><p>Plan shoe bags and organizers alongside towels, bottles and other courtside items. Confirm availability and each component separately.</p><nav aria-label="Padel accessory development"><a href="/padel-accessories/custom-ventilated-padel-shoe-bag">Shoe bag reference</a><a href="/padel-accessories/custom-padel-organizer-pouch">Organizer reference</a></nav></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/grips.webp" alt="Overgrips and curved frame protectors with Cappuccino crescent marks (concept visual)" width="948" height="950" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Development planning</p><h3>Racket Accessories</h3><p>Review racket covers, grip care storage and protection options. Other components require supplier and fit checks.</p><nav aria-label="Racket accessory development"><a href="/padel-accessories/custom-padel-racket-sleeve">Racket sleeve reference</a></nav></article><article><figure class="padel-ecosystem-visual"><img src="/assets/padel-ecosystem/forest.webp" alt="Forest green and ivory club apparel, racket, duffel and packaging with Cappuccino marks (concept visual)" width="864" height="576" loading="lazy" decoding="async"><figcaption>Concept visual · Development reference</figcaption></figure><p class="eyebrow">Project planning</p><h3>Club &amp; Team Kits</h3><p>Plan bags, coordinated team colours, individual quantities and packing for players, staff or events.</p><nav aria-label="Club and team kit development"><a href="/padel-club-tournament-supply">Club &amp; tournament bags</a><a href="/padel-brand-collection-development">Brand collection development</a></nav></article></div><div class="section-heading"><div><p class="eyebrow">Buyer project brief</p><h3>Which programme are you planning?</h3></div><p>Complete player kit · Club and team collection · Tournament organizer kit · Padel travel collection · Private-label brand starter kit. Define quantities, colours, logo permissions and destination by item. MOQ, cost, delivery and sample approval remain project-specific.</p></div><div class="home-project-actions"><a class="btn btn-primary" href="/padel-brand-collection-development">Plan a brand collection</a><a class="btn btn-secondary" href="/padel-bag-design-guide">Read the procurement guide</a></div></section>`;
  const homepage = `${hero}${padelBrandFilm}${christmasFilm}${buyerPaths}${featuredProducts}${factoryProof}${padelBrandPlanning}${caseStudies}${materials}${projectCta}`;
  return html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i, `<main id="top">${homepage}</main>`);
}

function addPadelCollectionEntry(html, pageSlug) {
  if (
    pageSlug !== "custom-padel-bag-manufacturer" ||
    html.includes('id="padel-collection-path"')
  ) {
    return html;
  }

  const section = `<style>.padel-manufacturer-page{padding-top:118px}.padel-collection-path{width:min(1180px,calc(100% - 36px));margin:0 auto;padding:54px 0 18px}.padel-collection-path>div{display:grid;scroll-margin-top:inherit;grid-template-columns:.85fr 1.15fr;gap:36px;padding:30px;background:#f3efe8;border:1px solid #d8d1c7;border-radius:14px}.padel-collection-path h2{margin:0;font-size:clamp(30px,3.5vw,46px);line-height:1.06}.padel-collection-path p{margin:0 0 20px;line-height:1.7}.padel-collection-path-links{display:flex;flex-wrap:wrap;gap:12px}@media(max-width:760px){.padel-manufacturer-page{padding-top:92px}.padel-collection-path{width:calc(100% - 28px);padding-top:36px}.padel-collection-path>div{grid-template-columns:1fr;gap:16px;padding:24px}}</style><section class="padel-collection-path" id="padel-collection-path"><div id="formats"><h2>Choose a Padel Bag Format Before Factory Review</h2><div><p>This manufacturer page covers OEM/ODM sourcing, sampling, production and QC. Use the collection hub to compare racket duffels, backpacks, totes, shoe bags and organizers first.</p><div class="padel-collection-path-links"><a class="btn btn-primary" href="/racket-sports/padel-bags">Explore Custom Padel Bags</a><a class="btn btn-secondary" href="/custom-tennis-padel-racket-bags">Compare Racquet Sports Bags</a></div></div></div></section>`;

  return html
    .replace(/<main>/, '<main class="padel-manufacturer-page">')
    .replace(/<section class="section">/, `${section}<section class="section">`);
}
const productExpansionCards = {
  adventure: `<article class="expansion-card"><img src="/site/assets/cappuccino-waterproof-adventure-duffel-concept.webp" width="1200" height="800" loading="lazy" alt="Original waterproof adventure duffel concept"><div><p class="eyebrow">40L / 70L</p><h3>Waterproof Adventure Duffel</h3><p>Coated material options, wet/dry separation, a reinforced base and removable backpack straps.</p><a href="/custom-waterproof-adventure-duffel/">Explore the adventure duffel</a></div></article>`,
  wheeled: `<article class="expansion-card"><img src="/site/assets/cappuccino-waterproof-wheeled-gear-bag-concept.webp" width="1200" height="800" loading="lazy" alt="Original waterproof wheeled gear bag concepts"><div><p class="eyebrow">40L / 90L</p><h3>Waterproof Wheeled Gear Bag</h3><p>Reinforced wheels, pull-handle development and separated wet or dirty equipment storage.</p><a href="/custom-waterproof-wheeled-gear-bag/">Explore the wheeled gear bag</a></div></article>`,
  cooler: `<article class="expansion-card"><img src="/site/assets/cappuccino-insulated-cooler-backpack-concept.webp" width="1200" height="800" loading="lazy" alt="Original insulated outdoor cooler backpack concept"><div><p class="eyebrow">Insulated Carry</p><h3>Outdoor Cooler Backpack</h3><p>PEVA-style lining, insulation, dry/wet organization and a comfortable backpack carry system.</p><a href="/custom-insulated-cooler-backpack/">Explore the cooler backpack</a></div></article>`,
  rollTop: `<article class="expansion-card"><img src="/site/assets/cappuccino-waterproof-roll-top-backpack-concept.webp" width="1200" height="800" loading="lazy" alt="Original waterproof roll-top backpack concept"><div><p class="eyebrow">25L / 35L</p><h3>Waterproof Roll-Top Backpack</h3><p>Coated material options, adjustable roll-top capacity, attachment points and reinforced backpack carry.</p><a href="/custom-waterproof-roll-top-backpack/">Explore the roll-top backpack</a></div></article>`,
  coolerTote: `<article class="expansion-card"><img src="/site/assets/cappuccino-insulated-cooler-tote-bag-concept.webp" width="1200" height="800" loading="lazy" alt="Original insulated cooler tote bag concept"><div><p class="eyebrow">20L / 30L</p><h3>Insulated Cooler Tote Bag</h3><p>PEVA-style lining, insulation, dry organizer pockets and flexible event or hospitality carry.</p><a href="/custom-insulated-cooler-tote-bag/">Explore the cooler tote</a></div></article>`,
  laptopTravel: `<article class="expansion-card"><img src="/site/assets/cappuccino-laptop-travel-backpack-concept.webp" width="1200" height="800" loading="lazy" alt="Original laptop travel backpack concept"><div><p class="eyebrow">25L / 40L</p><h3>Laptop Travel Backpack</h3><p>Padded device storage, clamshell organization, a trolley sleeve and business-travel details.</p><a href="/custom-laptop-travel-backpack/">Explore the travel backpack</a></div></article>`
};

function addProductExpansionLinks(html, pageSlug) {
  const homePages = new Set([""]);
  const outdoorPages = new Set([
    "custom-outdoor-sports-bag-manufacturer",
    "custom-outdoor-multifunctional-bag-manufacturer",
    "custom-outdoor-sports-travel-bags"
  ]);
  const travelPages = new Set([
    "custom-travel-bag-luggage-manufacturer",
    "custom-travel-backpacks-weekender-bags"
  ]);

  let cards = [];
  if (homePages.has(pageSlug)) cards = Object.values(productExpansionCards);
  if (outdoorPages.has(pageSlug)) {
    cards = [productExpansionCards.rollTop, productExpansionCards.adventure, productExpansionCards.coolerTote, productExpansionCards.cooler];
  }
  if (travelPages.has(pageSlug)) {
    cards = [productExpansionCards.laptopTravel, productExpansionCards.wheeled, productExpansionCards.adventure, productExpansionCards.coolerTote];
  }
  if (!cards.length || html.includes('id="product-expansion"')) return html;

  const section = `<style>.expansion-section{background:#fff8ee}.expansion-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.expansion-card{overflow:hidden;background:#fff;border:1px solid #e6d5c3;border-radius:16px;box-shadow:0 12px 34px rgba(65,42,27,.09)}.expansion-card img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}.expansion-card>div{padding:22px}.expansion-card h3{margin:4px 0 10px}.expansion-card a{color:#6f452d;font-weight:800;text-decoration:underline;text-underline-offset:3px}@media(max-width:820px){.expansion-grid{grid-template-columns:1fr}.expansion-card{max-width:620px;margin:0 auto}}</style><section class="section expansion-section" id="product-expansion"><div class="section-head section-heading"><p class="eyebrow">New OEM/ODM Development Concepts</p><h2>Outdoor, Insulated and Travel Gear</h2><p>Original product directions for brands, teams, hospitality buyers and travel programs. Final specifications are confirmed during sampling.</p></div><div class="expansion-grid">${cards.join("")}</div></section>`;

  const insertionPoint = html.indexOf('<section class="section trust-section"');
  if (insertionPoint >= 0) {
    return `${html.slice(0, insertionPoint)}${section}${html.slice(insertionPoint)}`;
  }
  return html.replace(/<\/main>/i, `${section}</main>`);
}

const buyerGuideCards = [
  `<article class="guide-entry-card"><p class="eyebrow">Waterproof Product Development</p><h3>How to Source a Custom Roll-Top Backpack</h3><p>A practical brief for comparing coated materials, closure construction, carry comfort, sample tests and supplier quotations.</p><a href="/blog/how-to-source-custom-waterproof-roll-top-backpack/">Read the sourcing guide</a></article>`,
  `<article class="guide-entry-card"><p class="eyebrow">Insulated Bag Development</p><h3>What to Decide Before Sampling a Cooler Tote</h3><p>How capacity, lining, insulation, cleaning, carry and test language shape a credible private-label cooler program.</p><a href="/blog/custom-cooler-tote-bag-development-guide/">Read the development guide</a></article>`,
  `<article class="guide-entry-card"><p class="eyebrow">Travel Product Development</p><h3>Choosing a Laptop Travel Backpack Manufacturer</h3><p>A buyer's checklist for device fit, packing architecture, high-contact reinforcement, approvals and production QC.</p><a href="/blog/laptop-travel-backpack-oem-buying-guide/">Read the buying guide</a></article>`
];

function addBuyerGuideLinks(html, pageSlug) {
  if (pageSlug !== "resources" || html.includes('id="new-buyer-guides"')) return html;

  const section = `<style>.guide-entry-section{background:#f7f0e6}.guide-entry-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.guide-entry-card{padding:28px;background:#fffaf4;border:1px solid #decbb8;border-radius:14px}.guide-entry-card h3{margin:7px 0 12px;color:#3a281d;font-size:24px;line-height:1.12}.guide-entry-card a{color:#6f452d;font-weight:800;text-decoration:underline;text-underline-offset:3px}@media(max-width:820px){.guide-entry-grid{grid-template-columns:1fr}}</style><section class="section guide-entry-section" id="new-buyer-guides"><div class="section-head section-heading"><p class="eyebrow">New Buyer Guides</p><h2>From Search Query to Production-Ready Brief</h2><p>Three focused guides for buyers developing waterproof, insulated and business-travel bag programs.</p></div><div class="guide-entry-grid">${buyerGuideCards.join("")}</div></section>`;
  return html.replace(/<\/main>/i, `${section}</main>`);
}

const alcantaraCards = {
  collection: `<article class="alc-card alc-product-card"><img src="/site/assets/alcantara/alcantara-collection-duffle-phone-case-card-holder.avif" width="1448" height="1086" loading="lazy" alt="Coordinated Alcantara duffle bag phone case and card holder collection"><div><h3>Alcantara Collection</h3><p>Coordinate travel bags, phone accessories and card holders around one material, colour and packaging direction.</p><a href="/alcantara-collection/">Explore the collection</a></div></article>`,
  duffle: `<article class="alc-card alc-product-card"><img src="/site/assets/alcantara/custom-alcantara-duffle-bag-colours.avif" width="1448" height="1086" loading="lazy" alt="Custom Alcantara duffle bags in coordinated colours"><div><h3>Custom Alcantara Duffle Bag</h3><p>Travel-bag development with material review, structure, lining, logo, hardware, sampling and quality control.</p><a href="/custom-alcantara-duffle-bag/">View the duffle bag</a></div></article>`,
  phone: `<article class="alc-card alc-product-card"><img src="/site/assets/alcantara/custom-alcantara-iphone-case-collection.avif" width="1448" height="1086" loading="lazy" alt="Custom Alcantara iPhone case collection"><div><h3>Custom Alcantara iPhone Case</h3><p>Model-specific private-label development with fit, camera opening, material, logo and packaging review.</p><a href="/custom-alcantara-iphone-case/">View the iPhone case</a></div></article>`,
  card: `<article class="alc-card alc-product-card"><img src="/site/assets/alcantara/custom-alcantara-card-holder-passport-cover-colours.avif" width="1448" height="1086" loading="lazy" alt="Custom Alcantara card holders and passport covers"><div><h3>Custom Alcantara Card Holder</h3><p>Card holder and passport-cover development with custom slots, edge finishing, logo and gift packaging.</p><a href="/custom-alcantara-card-holder/">View the card holder</a></div></article>`,
  guide: `<article class="alc-card"><h3>Alcantara Production Guide</h3><p>Follow the workflow from material sourcing and documentation through sampling, bulk production, QC and shipment.</p><a class="alc-link" href="/blog/alcantara-bag-accessory-production-process/">Read the guide</a></article>`
};

function addAlcantaraContextLinks(html, pageSlug) {
  if (pageSlug.startsWith("custom-alcantara-") || pageSlug === "alcantara-collection" || pageSlug === "blog/alcantara-bag-accessory-production-process") return html;

  const homePages = new Set([""]);
  const travelPages = new Set(["custom-travel-backpacks-weekender-bags", "custom-travel-weekender-bag-landing", "custom-travel-bag-luggage-manufacturer"]);
  const techPages = new Set(["custom-magsafe-cardholder-manufacturer", "custom-phone-pouch-manufacturer", "phone-case-cardholder-gift-set-oem", "vegan-leather-tech-accessories-manufacturer"]);
  const walletPages = new Set(["custom-cardholder-manufacturer", "rfid-wallet-passport-holder-manufacturer", "custom-rfid-wallet-manufacturer", "custom-rfid-wallet-card-holder-landing", "card-holder-customization-guide"]);
  const resourcePages = new Set(["resources"]);

  let cards = [];
  if (homePages.has(pageSlug)) cards = [alcantaraCards.collection, alcantaraCards.duffle, alcantaraCards.phone, alcantaraCards.card];
  if (travelPages.has(pageSlug)) cards = [alcantaraCards.duffle, alcantaraCards.collection];
  if (techPages.has(pageSlug)) cards = [alcantaraCards.phone, alcantaraCards.collection];
  if (walletPages.has(pageSlug)) cards = [alcantaraCards.card, alcantaraCards.collection];
  if (resourcePages.has(pageSlug)) cards = [alcantaraCards.guide, alcantaraCards.collection];
  if (!cards.length || html.includes('id="alcantara-entry"')) return html;

  const section = `<section class="alc-section alc-entry-section" id="alcantara-entry"><div class="alc-heading"><h2>Custom Alcantara Bags &amp; Accessories</h2><p>Explore a coordinated OEM/ODM product family with project-specific material sourcing, sampling, branding, packaging and quality control.</p></div><div class="alc-grid">${cards.join("")}</div></section>`;
  return html.replace(/<\/main>/i, `${section}</main>`);
}

function decodeHtmlEntities(text = "") {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16))
    )
    .replace(/&#([0-9]+);/g, (_, num) =>
      String.fromCodePoint(Number.parseInt(num, 10))
    );
}

const canonicalPathRedirects = new Map([
  ["/custom-padel-bags.html", "/custom-padel-bag-manufacturer"],
  ["/custom-pickleball-bags.html", "/custom-pickleball-paddle-bags"],
  ["/custom-pickleball-bag-manufacturer", "/custom-pickleball-paddle-bags"],
  ["/custom-tennis-bags.html", "/custom-tennis-bag-manufacturer"],
  ["/custom-hiking-backpacks.html", "/custom-outdoor-sports-bag-manufacturer"],
  ["/custom-hiking-backpack-manufacturer", "/custom-outdoor-sports-bag-manufacturer"],
  ["/custom-hiking-daypacks-outdoor-backpacks", "/custom-outdoor-sports-bag-manufacturer"],
  ["/custom-travel-bag-luggage-manufacturer", "/custom-travel-backpacks-weekender-bags"],
  ["/rfq", "/inquiry"],
  ["/resources/outdoor-multifunctional-bag-manufacturing-guide", "/outdoor-multifunctional-bag-manufacturing-guide"],
  ["/resources/custom-tennis-bag-guide", "/custom-tennis-bag-guide"],
  ["/resources/pickleball-bag-customization-guide", "/pickleball-bag-customization-guide"],
  ["/resources/hiking-backpack-customization-guide", "/hiking-backpack-customization-guide"],
  ["/resources/quality-inspection-guide", "/quality-inspection-guide"],
  ["/resources/moq-sampling-faq", "/moq-sampling-faq"],
  ["/custom-convertible-padel-backpack-duffel", "/products/multi-functional-sports-backpack"],
  ["/custom-sports-duffel-bags.html", "/custom-outdoor-sports-bag-manufacturer"],
  ["/custom-hotel-bags.html", "/custom-travel-backpacks-weekender-bags"],
]);

function normalizePublicUrl(value = "") {
  if (!value) return value;
  try {
    const url = new URL(value, "https://www.cappuccinobag.com");
    if (!url.hostname.endsWith("cappuccinobag.com")) return value;
    url.protocol = "https:";
    url.hostname = "www.cappuccinobag.com";
    const pathName = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    url.pathname = canonicalPathRedirects.get(pathName) || pathName;
    return url.toString().replace(/\/$/, url.pathname === "/" ? "/" : "");
  } catch {
    return value;
  }
}

function normalizeInternalHref(value = "") {
  const match = value.match(/^([^?#]*)([?#].*)?$/);
  if (!match) return value;
  const pathName = match[1].length > 1 ? match[1].replace(/\/+$/, "") : match[1];
  return `${canonicalPathRedirects.get(pathName) || pathName}${match[2] || ""}`;
}

function normalizeRenderedLinks(html) {
  return html.replace(/href="(\/[^"']*)"/g, (_, href) => `href="${normalizeInternalHref(href)}"`);
}

const staticDescriptionOverrides = new Map([
  ["about-us", "Learn how Cappuccino Bag supports global brands with OEM/ODM development, material sourcing, sampling, quality control and export-ready bag production."],
  ["faq", "Get practical answers about custom bag MOQ, sampling, materials, logo methods, lead times, quality control, packaging and OEM/ODM project requirements."],
  ["blog/company-bio", "Read the Cappuccino Bag company profile, manufacturing focus and experience developing custom padel, outdoor, travel and functional bags for global brands."],
]);

function extractMetadata(html, slug = []) {
  const pageSlug = slug.join("/");
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descriptionMatch = html.match(
    /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const canonicalMatch = html.match(
    /<link\s+rel=["']canonical["']\s+href=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogImageMatch = html.match(
    /<meta\s+property=["']og:image["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );
  const ogTypeMatch = html.match(
    /<meta\s+property=["']og:type["']\s+content=["']([\s\S]*?)["']\s*\/?>/i
  );

  const fallbackCanonical = pageSlug
    ? `https://www.cappuccinobag.com/${pageSlug}`
    : "https://www.cappuccinobag.com/";

  const homeTitle = "Custom Padel & Functional Bag Manufacturer | Cappuccino Bag";

  return {
    title: (pageSlug === "" ? homeTitle : decodeHtmlEntities(titleMatch?.[1]?.trim() || "")).replaceAll("Cappuccino Bags", "Cappuccino Bag"),
    description: staticDescriptionOverrides.get(pageSlug) || decodeHtmlEntities(descriptionMatch?.[1]?.trim() || "")
      .replace(/\s*Keywords include[^.]*\.?/i, "")
      .replaceAll("Cappuccino Bags", "Cappuccino Bag"),
    canonical: normalizePublicUrl(decodeHtmlEntities(canonicalMatch?.[1]?.trim() || "") || fallbackCanonical),
    ogImage: decodeHtmlEntities(ogImageMatch?.[1]?.trim() || "")
      || (["about-us", "contact", "inquiry"].includes(pageSlug)
        ? "https://www.cappuccinobag.com/assets/cappuccino-racquet-bag-lifestyle.jpg" : ""),
    ogType: decodeHtmlEntities(ogTypeMatch?.[1]?.trim() || "website")
  };
}

function extractJsonLdScripts(html, { excludeFaqPage = false } = {}) {
  return Array.from(
    html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    )
  )
    .map((match) => match[1]?.trim()
      .replaceAll("https://www.cappuccinobag.com/custom-padel-bags.html", "https://www.cappuccinobag.com/custom-padel-bag-manufacturer"))
    .map((jsonLd) => {
      try {
        const data = JSON.parse(jsonLd);
        const visibleSchema = excludeFaqPage && Array.isArray(data["@graph"])
          ? { ...data, "@graph": data["@graph"].filter((node) => node["@type"] !== "FAQPage") }
          : data;
        const removeUnsupportedClaims = (value) => {
          if (Array.isArray(value)) return value.map(removeUnsupportedClaims);
          if (!value || typeof value !== "object") return value;
          const cleaned = Object.fromEntries(
            Object.entries(value)
              .filter(([key]) => !["makesOffer", "offers", "aggregateRating", "review", "ratingValue", "price", "priceCurrency", "availability"].includes(key))
              .map(([key, child]) => [key, removeUnsupportedClaims(child)])
          );
          if (value["@type"] === "Organization" && value["@id"] === "https://www.cappuccinobag.com/#organization") {
            const existing = Array.isArray(cleaned.sameAs) ? cleaned.sameAs : cleaned.sameAs ? [cleaned.sameAs] : [];
            cleaned.sameAs = [...new Set([...existing, ...cappuccinoSocialProfiles.map((p) => p.url)])];
          }
          return cleaned;
        };
        return JSON.stringify(removeUnsupportedClaims(visibleSchema));
      } catch {
        return jsonLd;
      }
    })
    .filter(Boolean);
}

const collectionSchemaNames = new Map([
  ["custom-pickleball-paddle-bags", "Custom Pickleball Bags"],
  ["custom-tennis-bag-manufacturer", "Custom Tennis Bags"],
  ["custom-tennis-padel-racket-bags", "Custom Racket Sports Bags"],
  ["custom-outdoor-sports-bag-manufacturer", "Custom Outdoor and Hiking Bags"],
  ["custom-travel-backpacks-weekender-bags", "Custom Travel Bags"],
]);

function createCollectionSchema(slug = []) {
  const pageSlug = slug.join("/");
  const name = collectionSchemaNames.get(pageSlug);
  if (!name) return null;
  const url = `https://www.cappuccinobag.com/${pageSlug}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name, url, isPartOf: { "@type": "WebSite", name: "Cappuccino Bag", url: "https://www.cappuccinobag.com" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cappuccinobag.com/" },
        { "@type": "ListItem", position: 2, name, item: url },
      ] },
    ],
  });
}

function extractInlineStyles(html) {
  return Array.from(html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi))
    .map((match) => match[1]?.trim())
    .filter(Boolean);
}

function extractLocalStylesheets(html) {
  return Array.from(
    html.matchAll(
      /<link[^>]*rel=["']stylesheet["'][^>]*href=["'](\/[^"']+)["'][^>]*>/gi
    )
  )
    .map((match) => match[1]?.trim())
    .filter((href) => !href.startsWith("/_next/"))
    .filter(Boolean);
}

export async function generateMetadataForStaticPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug || [];
  const html = readStaticDocument(slug);

  if (!html) {
    return {};
  }

  const meta = extractMetadata(html, slug);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: meta.canonical
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: meta.canonical,
      type: meta.ogType === "article" ? "article" : "website",
      ...(meta.ogImage ? { images: [{ url: meta.ogImage }] } : {})
    },
    twitter: {
      title: meta.title,
      description: meta.description,
      card: "summary_large_image",
      ...(meta.ogImage ? { images: [meta.ogImage] } : {})
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

function normalizeHtml(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<section\b[^>]*>(?:(?!<section\b)[\s\S])*?<h2>Case Study Block<\/h2>[\s\S]*?<\/section>/gi, "")
    .replace(/<p>Project focus:[\s\S]*?<\/p>/gi, "<p>Share your product format, quantity, materials, functions, branding, packaging and target timing for review.</p>")
    .replaceAll("Cappuccino Bags", "Cappuccino Bag")
    .replaceAll("padel bags projects", "padel bag projects")
    .replace(/<form(?![^>]*data-clarity-mask)/gi, '<form data-clarity-mask="true"')
    .replace(/src="(?:\.\.\/)?assets\//g, 'src="/site/assets/')
    .replace(/poster="(?:\.\.\/)?assets\//g, 'poster="/site/assets/')
    .replace(/href="(?:\.\.\/)?assets\//g, 'href="/site/assets/')
    .replace(/href="\/index\.html#([^"]+)"/g, 'href="/#$1"')
    .replace(/href="index\.html#([^"]+)"/g, 'href="/#$1"')
    .replace(/href="\.\.\/index\.html#([^"]+)"/g, 'href="/#$1"')
    .replace(/href="\/index\.html"/g, 'href="/"')
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="\.\.\/index\.html"/g, 'href="/"')
    .replace(/href="\.\.\/([^"]+)\/"/g, 'href="/$1/"')
    .replace(/href="(contact|download-catalog|inquiry|why-us|resources|custom-outdoor-multifunctional-bag-manufacturer|custom-outdoor-sports-bag-manufacturer|custom-tennis-bag-manufacturer|custom-pickleball-bag-manufacturer|custom-padel-bag-manufacturer|custom-hiking-backpack-manufacturer|custom-mountaineering-backpack-manufacturer|custom-travel-bag-luggage-manufacturer|custom-rfid-wallet-manufacturer|custom-magsafe-cardholder-manufacturer|custom-phone-pouch-manufacturer|phone-case-cardholder-gift-set-oem|vegan-leather-tech-accessories-manufacturer|eco-tech-smart-bag-manufacturer|rfid-wallet-passport-holder-manufacturer|custom-travel-backpacks-weekender-bags|custom-tennis-padel-racket-bags|custom-hiking-daypacks-outdoor-backpacks|custom-pickleball-paddle-bags|custom-waterproof-adventure-duffel|custom-waterproof-wheeled-gear-bag|custom-insulated-cooler-backpack|custom-waterproof-roll-top-backpack|custom-insulated-cooler-tote-bag|custom-laptop-travel-backpack|outdoor-multifunctional-bag-manufacturing-guide|outdoor-sports-bag-manufacturing-guide|custom-tennis-bag-guide|pickleball-bag-customization-guide|padel-bag-design-guide|hiking-backpack-customization-guide|mountaineering-backpack-manufacturing-guide|travel-bag-luggage-customization-guide|hotel-group-custom-bag-project-guide|wallet-materials-guide|rfid-wallet-customization-guide|card-holder-customization-guide|eco-tech-bag-material-guide|gps-trackable-bag-guide|logo-customization-guide|private-label-packaging-guide|moq-sampling-faq|quality-inspection-guide|sustainable-bag-wallet-materials-guide|custom-pickleball-bag-landing|custom-tennis-padel-racket-bag-landing|custom-hiking-daypack-landing|custom-gym-duffel-bag-landing|custom-travel-weekender-bag-landing|custom-rfid-wallet-card-holder-landing|gps-trackable-smart-bag-landing|recycled-eco-tech-bag-landing)\//g, 'href="/$1/')
    .replace(/href="#/g, 'href="/#')
    .replace(/href="(\/[^"']*)"/g, (_, href) => `href="${normalizeInternalHref(href)}"`)
    .replace(/id="home"/g, 'id="home" data-rendered-by="next"');
}

export async function StaticSitePage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug || [];
  const sourceHtml = readStaticDocument(slug);
  const html = readStaticPage(slug);
  if (!html) notFound();

  const jsonLdScripts = sourceHtml
    ? extractJsonLdScripts(sourceHtml, { excludeFaqPage: slug.length === 0 })
    : [];
  const collectionSchema = createCollectionSchema(slug);
  if (collectionSchema) jsonLdScripts.push(collectionSchema);
  if (slug.length === 0) jsonLdScripts.push(JSON.stringify({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Happy New Year 2027 from Cappuccino",
    description: "An original Padel-themed seasonal greeting with illustrative court and sports scenes, thanking customers and partners.",
    thumbnailUrl: "https://www.cappuccinobag.com/videos/new-year-2027/padel-greeting-poster.jpg",
    contentUrl: "https://www.cappuccinobag.com/videos/new-year-2027/padel-greeting.mp4",
    uploadDate: "2026-12-31T23:40:00+08:00",
    duration: "PT18S",
    inLanguage: "en",
    publisher: { "@id": "https://www.cappuccinobag.com/#organization" },
  }));
  const inlineStyles = sourceHtml ? extractInlineStyles(sourceHtml) : [];
  const localStylesheets = sourceHtml ? extractLocalStylesheets(sourceHtml) : [];

  return (
    <>
      {localStylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      {inlineStyles.map((css, index) => (
        <style
          key={`inline-style-${index}`}
          dangerouslySetInnerHTML={{ __html: css }}
        />
      ))}
      {jsonLdScripts.map((jsonLd, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      ))}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {slug.length === 0 && <ChristmasControls />}
      <Script src="/site/assets/script.js" strategy="afterInteractive" />
    </>
  );
}

