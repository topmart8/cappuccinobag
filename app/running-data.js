export const runningCustomMOQ = "New fully custom bulk orders start at 300 pieces per style. Different styles cannot be combined. Samples are assessed separately; certain materials, hardware or packaging may require higher quantities.";

// Keep the imagery decision consistent wherever this development brief appears.
export function isRunningPhotoWithheld(product) {
  return product.sku === "RW003";
}

export const runningSiteUrl = "https://www.cappuccinobag.com";
export const runningCollectionUrl = "/running-waist-packs/";
export const runningWhatsappUrl =
  "https://wa.me/8613928715568?text=Hello%2C%20I%20am%20planning%20a%20custom%20running%20belt%20project.";

const rows = [
  ["RW001","performance-running-waist-pack","Performance Running Waist Pack","Core Running","City running, gym, travel","Phone pocket|Key clip|Anti-bounce fit|Breathable back panel","210D recycled nylon / spacer mesh","Black, Charcoal, Navy","Entry","Priority A"],
  ["RW002","hydration-running-belt-500ml","Hydration Running Belt 500ml","Hydration","10K, half marathon, trail","500ml soft flask pocket|Phone compartment|Gel loops","Ripstop nylon / elastic mesh","Black, Electric Blue, Lime","Mid","Priority A"],
  ["RW003","marathon-race-belt","Marathon Race Belt","Race Day","Marathon and race events","Race bib toggles|Eight gel loops|Key pocket|Reflective trim","Stretch Lycra / elastic webbing","Black, White, Red","Entry","Priority A"],
  ["RW004","trail-running-utility-belt","Trail Running Utility Belt","Trail Running","Trail, hiking, fastpacking","Pole attachment|Flask pocket|Emergency whistle|Bungee system","420D ripstop / power mesh","Black, Olive, Orange","Mid","Priority A"],
  ["RW005","women-s-contoured-running-belt","Women’s Contoured Running Belt","Women’s Running","Women’s city running and fitness","Curved ergonomic fit|Low-profile phone pocket|Anti-chafe binding","Soft-touch stretch nylon / mesh","Cream, Sage, Rose, Grey","Mid","Priority A"],
  ["RW006","ultra-slim-phone-running-belt","Ultra-Slim Phone Running Belt","Phone Belt","Daily jogging and gym","Invisible profile|Headphone port|Sweat-resistant lining","Neoprene / stretch jersey","Black, Navy, Pink","Entry","Priority A"],
  ["RW007","dual-bottle-hydration-belt","Dual Bottle Hydration Belt","Hydration","Long-distance road running","Two 250ml bottle positions|Central phone pocket|Stabilizer straps","210D nylon / mesh / PP webbing","Black, Blue, Grey","Mid","Priority B"],
  ["RW008","adventure-running-waist-pack","Adventure Running Waist Pack","Hybrid Outdoor","Running, hiking, travel","Expandable front pocket|Trekking attachment|Hidden passport pocket","420D nylon / air mesh","Black, Sand, Olive","Mid","Priority B"],
  ["RW009","hands-free-dog-running-belt","Hands-Free Dog Running Belt","Dog Running","Jogging with dogs","Shock-absorbing leash mount|Waste bag outlet|Bottle holder","600D recycled polyester / mesh","Black, Teal, Orange","Mid","Priority A"],
  ["RW010","race-pro-minimal-belt","Race Pro Minimal Belt","Race Day","Elite racing","Ultra-light construction|Four gel loops|Race bib toggles","Elastic jacquard / mini ripstop","Black, White","Entry","Priority B"],
  ["RW011","molle-trail-running-belt","MOLLE Trail Running Belt","Technical Trail","Trail and technical outdoor use","Laser-cut modular panel|Optional pouches|Bungee retention","Cordura-style nylon / Hypalon-style reinforcement","Black, Coyote, Olive","Premium","Priority B"],
  ["RW012","essential-phone-running-belt","Essential Phone Running Belt","Phone Belt","Mass market and promotional programs","Large phone sleeve|Key pocket|Reflective logo area","Polyester / neoprene","Black, Grey, Blue","Entry","Priority A"],
  ["RW013","reflective-night-running-belt","Reflective Night Running Belt","Safety Running","Night running and commuting","360-degree reflective print direction|LED light attachment|Phone pocket","Reflective polyester / mesh","Silver, Black, Neon Yellow","Mid","Priority A"],
  ["RW014","rfid-travel-running-belt","RFID Travel Running Belt","Travel Running","Travel, airport, urban running","RFID-blocking lining option|Concealed zipper|Anti-theft buckle direction","Recycled nylon / RFID lining option","Black, Charcoal, Navy","Mid","Priority B"],
  ["RW015","soft-flask-trail-belt-2x250ml","Soft Flask Trail Belt 2x250ml","Hydration Trail","Trail and mountain running","Twin soft flask pockets|Pole loops|Rear cargo pocket","Stretch woven nylon / power mesh","Black, Burgundy, Forest","Premium","Priority A"],
  ["RW016","cycling-and-running-waist-pack","Cycling and Running Waist Pack","Multi-Sport","Cycling, running, skating","Aerodynamic shape|Tool pocket|Reflective piping","420D ripstop / EVA mesh","Black, Neon Green, Blue","Mid","Priority B"],
  ["RW017","compression-running-belt","Compression Running Belt","Performance","Tempo and interval training","Compression fit|No-bounce construction direction|Sweat barrier","Four-way stretch nylon","Black, Navy, Burgundy","Mid","Priority B"],
  ["RW018","running-belt-with-detachable-pouch","Running Belt with Detachable Pouch","Modular","Running and travel","Detachable mini pouch|Quick-release system|Dual carry modes","210D nylon / mesh","Black, Khaki, Grey","Mid","Priority B"],
  ["RW019","smartphone-armband-waist-hybrid","Smartphone Armband Waist Hybrid","Hybrid Carry","Running and gym","Waist-to-arm conversion|Touchscreen window option|Adjustable carry system","Neoprene / TPU film","Black, Grey","Mid","Priority C"],
  ["RW020","eco-grs-running-belt","Running Belt with Recycled Material Options","Recycled Material Options","Sports brands seeking documented recycled options","Recycled material option; GRS scope subject to review|Low-component design|Packaging options subject to market review","210D recycled nylon option; composition, GRS scope and order documents require confirmation","Black, Sage, Blue","Mid","Priority A"],
  ["RW021","kids-running-and-activity-belt","Kids Running and Activity Belt","Kids Sports","School sports and family events","Lightweight structure|Reflective detail option|Adjustable small waist range","210D polyester / mesh","Blue, Pink, Lime","Entry","Priority C"],
  ["RW022","plus-size-running-belt","Plus-Size Running Belt","Inclusive Fit","Extended-size running programs","Extended waist range|Reinforced elastic|Anti-roll construction direction","Stretch woven nylon / mesh","Black, Navy","Mid","Priority B"],
  ["RW023","pregnancy-walking-support-belt-pack","Pregnancy Walking Support Belt Pack","Walking","Walking and light fitness","Soft curved fit|Low-pressure storage direction|Easy adjustment","Soft stretch nylon / spacer mesh","Black, Grey, Rose","Mid","Priority C"],
  ["RW024","marathon-organizer-belt","Marathon Organizer Belt","Race Day","Race organizers and running clubs","Bib toggles|Gel storage|ID card pocket|Sponsor branding area","Polyester / elastic webbing","Custom colors","Entry","Priority A"],
  ["RW025","running-club-custom-team-belt","Running Club Custom Team Belt","Custom Team","Running clubs and events","Large branding panel|Custom colors|Optional member name print","Recycled polyester / mesh","Custom","Entry","Priority A"],
  ["RW026","premium-leather-trim-running-belt","Premium Leather-Trim Running Belt","Lifestyle Sport","Premium lifestyle brands","Minimal silhouette|Vegan leather trim option|Hidden zippers","Recycled nylon / vegan leather option","Black, Taupe, Navy","Premium","Priority C"],
  ["RW027","waterproof-running-belt","Waterproof Running Belt","All Weather","Rain running and outdoor use","Seam-taped compartment option|Waterproof zipper option|Coated fabric","TPU-coated nylon","Black, Yellow, Blue","Premium","Priority A"],
  ["RW028","cold-weather-running-belt","Cold-Weather Running Belt","Winter Running","Winter running and skiing","Glove-friendly pulls|Thermal phone pocket direction|Reflective details","Softshell / fleece lining","Black, Grey, Ice Blue","Premium","Priority C"],
  ["RW029","festival-and-active-travel-belt","Festival and Active Travel Belt","Lifestyle","Festivals, travel, walking","Hidden passport sleeve|Bottle clip|Detachable mini pouch","Recycled nylon / mesh","Black, Sand, Olive","Mid","Priority B"],
  ["RW030","odm-modular-hydration-system","ODM Modular Hydration System","ODM Flagship","Trail, ultra running, brand development","Interchangeable flask module|Interchangeable pouch module|Pole-carry module|Custom platform development","Project-specific technical textiles","Custom","Premium","Priority A"],
];

const fitGuidance = (product) => {
  if (/hydration|bottle|flask/i.test(`${product.name} ${product.features.join(" ")}`)) {
    return "Confirm the target waist range, filled flask or bottle dimensions, access direction and expected carried weight. Sampling should review balance and movement with the intended hydration load.";
  }
  if (/kids/i.test(product.name)) {
    return "Confirm the intended age range and minimum and maximum waist measurements. Adjustment tails, buckle force and small-part requirements must be reviewed for the destination market.";
  }
  if (/plus-size|pregnancy/i.test(product.name)) {
    return "Provide body measurements and fit goals rather than relying on a generic size label. The sample should be reviewed for pressure distribution, roll resistance and adjustment access.";
  }
  return "Confirm the target waist range, phone dimensions, carried items and preferred tension. Fit samples should be reviewed while walking and running before final grading.";
};

export const runningProducts = rows.map(
  ([sku, slug, name, collection, applications, featureText, materials, colors, priceTier, launchPriority]) => {
    const sourceFeatures = featureText.split("|");
    const features = [
      ...sourceFeatures,
      "Adjustable private-label fit system",
      "Custom logo, trim and packaging options",
      "Sample-led bounce, comfort and access review",
    ].slice(0, 8);
    return {
      sku,
      slug,
      name,
      collection,
      applications,
      features,
      materials,
      colors,
      priceTier,
      launchPriority,
      fitGuidance: fitGuidance({ name, features }),
      href: `/running-waist-packs/${slug}`,
      image: `/images/running/${sku.toLowerCase()}/concept-development.webp`,
      imageAlt: `${sku} ${name} clearly labeled concept development option for OEM and ODM review`,
      metaTitle: `${name} OEM Manufacturer | Cappuccino Bag`,
      metaDescription: `Custom ${name.toLowerCase()} development for running brands, sports retailers and clubs, with OEM/ODM materials, colors, logos, packaging and sampling.`,
    };
  },
);

export const runningProductMap = Object.fromEntries(
  runningProducts.map((product) => [product.slug, product]),
);

const collectionMembership = {
  "hydration-belts": ["RW002","RW007","RW015","RW030"],
  "trail-running-belts": ["RW004","RW008","RW011","RW015","RW027","RW028","RW030"],
  "marathon-race-belts": ["RW003","RW010","RW013","RW024","RW025"],
  "phone-belts": ["RW001","RW005","RW006","RW012","RW014","RW017","RW019","RW022","RW023","RW026","RW029"],
};

export const runningCollections = {
  "hydration-belts": {
    name: "Hydration Running Belts",
    h1: "Custom Hydration Running Belt Manufacturer",
    eyebrow: "Bottle and soft-flask carry development",
    description: "Develop balanced hydration running belts for road, trail and race programs with bottle or soft-flask compatibility reviewed during sampling.",
    keyword: "hydration running belt manufacturer",
  },
  "trail-running-belts": {
    name: "Trail Running Belts",
    h1: "Trail Running Belt OEM Development",
    eyebrow: "Technical carry for trail and mountain use",
    description: "Build trail running belt OEM programs around stable cargo, pole carry, soft-flask access, breathable contact panels and all-weather material options.",
    keyword: "trail running belt OEM",
  },
  "marathon-race-belts": {
    name: "Marathon Race Belts",
    h1: "Custom Marathon Race Belt Supplier",
    eyebrow: "Race, club and event programs",
    description: "Source marathon race belts with bib toggles, gel storage, reflective details, sponsor branding and event-ready private-label packaging.",
    keyword: "marathon race belt supplier",
  },
  "phone-belts": {
    name: "Running Phone Belts",
    h1: "Private Label Running Phone Belt Manufacturer",
    eyebrow: "Low-profile phone and essentials storage",
    description: "Develop phone-led running belts around actual device dimensions, body fit, pocket access, sweat management and anti-bounce sampling.",
    keyword: "private label running belt",
  },
  "custom-oem-odm": {
    name: "Running Belt OEM/ODM",
    h1: "Running Belt OEM/ODM Development",
    eyebrow: "From concept and tech pack to production",
    description: "A factory development pathway for running brands, sports retailers, clubs and race programs that need custom patterns, materials, hardware, testing, QC, packing and export support.",
    keyword: "custom running accessories supplier",
  },
};

export function getProductsForCollection(slug) {
  if (slug === "custom-oem-odm") return runningProducts.filter((product) => product.launchPriority === "Priority A");
  const skus = collectionMembership[slug] || [];
  return runningProducts.filter((product) => skus.includes(product.sku));
}

export const runningFaqs = [
  {
    question: "What can be customized?",
    answer: "Pattern, capacity, waist range, pocket layout, bottle or flask position, elastic, buckles, zipper pullers, reflective details, colors, logo methods, labels and packaging can be developed around an approved brief.",
  },
  {
    question: "Which materials and hardware are available?",
    answer: "Project options can include stretch woven nylon, ripstop, polyester, power mesh, spacer mesh, coated textiles, stock or custom elastic, buckles and zipper systems. Recycled or GRS-source options require document and supplier review for the specific order.",
  },
  {
    question: "How does sampling work?",
    answer: "Send a reference, sketch or tech pack. The factory reviews construction and materials, prepares a sample, records comments and revises agreed points before a pre-production specification is approved.",
  },
  {
    question: "Who are these products for?",
    answer: "The range is intended for running brands, sports retailers, clubs, race organizers, promotional programs, importers and private-label product teams.",
  },
  {
    question: "How are bounce, fit, sweat and water resistance tested?",
    answer: "The sample plan can cover loaded movement checks, waist-range fitting, elastic recovery, body-contact comfort, sweat exposure and project-specific spray or water-entry checks. Test scope and acceptance criteria must be agreed for each product.",
  },
  {
    question: "How can buyers submit a tech pack or request a sample?",
    answer: "Use the RFQ form to upload a PDF, image, spreadsheet or ZIP, or email the brief to info@cappuccinobag.net with target quantity, market, materials, logo and timing.",
  },
  {
    question: "What is the MOQ?",
    answer: runningCustomMOQ,
  },
];

export const featuredRunningSkus = new Set([
  "RW001","RW002","RW003","RW004","RW005","RW006","RW009","RW012","RW013","RW015","RW020","RW024","RW025","RW027","RW030",
]);
