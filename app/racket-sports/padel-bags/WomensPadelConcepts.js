import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const assetBase = "/images/padel/womens-2027-concept-review/";
const collection = {
  "shortFront": [
    {
      "file": "short-nylon-luminous_blue-front-1120.webp",
      "small": "short-nylon-luminous_blue-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Luminous Blue — proposed textile appearance"
    },
    {
      "file": "short-nylon-energy_orange-front-1120.webp",
      "small": "short-nylon-energy_orange-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Energy Orange — proposed textile appearance"
    },
    {
      "file": "short-nylon-pop_pink-front-1120.webp",
      "small": "short-nylon-pop_pink-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Pop Pink — proposed textile appearance"
    },
    {
      "file": "short-nylon-meadowland_green-front-1120.webp",
      "small": "short-nylon-meadowland_green-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Meadowland Green — proposed textile appearance"
    },
    {
      "file": "short-nylon-clay-front-1120.webp",
      "small": "short-nylon-clay-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Clay — proposed textile appearance"
    }
  ],
  "shortDetails": [
    {
      "file": "luminous_blue_shoe_insert-1120.webp",
      "small": "luminous_blue_shoe_insert-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Right-end footwear access — illustrated design intent"
    },
    {
      "file": "concept_design_sketch-1120.webp",
      "small": "concept_design_sketch-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Rounded Court development sketch; dimensions unverified"
    },
    {
      "file": "concept_exploded-1120.webp",
      "small": "concept_exploded-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Rounded Court exploded concept, not production pattern"
    }
  ],
  "shortLifestyle": [
    {
      "file": "short-natural-warm-court-1120.webp",
      "small": "short-natural-warm-court-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Shoulder carry at the court — AI-assisted concept"
    },
    {
      "file": "short-natural-blue-hold-1120.webp",
      "small": "short-natural-blue-hold-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Hand carry approaching the court — AI-assisted concept"
    }
  ],
  "longFront": [
    {
      "file": "long-new-studio-front-1120.webp",
      "small": "long-new-studio-front-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Professional Court — proposed natural textile appearance"
    },
    {
      "file": "long-five-colour-board-1120.webp",
      "small": "long-five-colour-board-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Five proposed colours; original ivory also available for review"
    }
  ],
  "longDetails": [
    {
      "file": "long-e02-luminous_blue-three_quarter-960.webp",
      "small": "long-e02-luminous_blue-three_quarter-640.webp",
      "width": 960,
      "height": 720,
      "caption": "Three-quarter view rendered from the original long model"
    },
    {
      "file": "long-e02-luminous_blue-open_access_study-960.webp",
      "small": "long-e02-luminous_blue-open_access_study-640.webp",
      "width": 960,
      "height": 720,
      "caption": "Physical left shoe end and external racket access — static concept geometry"
    },
    {
      "file": "long-e02-luminous_blue-top-960.webp",
      "small": "long-e02-luminous_blue-top-640.webp",
      "width": 960,
      "height": 720,
      "caption": "Closed top of the long design — 3D render"
    },
    {
      "file": "long-rear-1120.webp",
      "small": "long-rear-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Rear layout — design illustration"
    }
  ],
  "longLifestyle": [
    {
      "file": "long-natural-warm-court-1120.webp",
      "small": "long-natural-warm-court-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "After-match setting — AI-assisted concept"
    },
    {
      "file": "long-natural-blue-shoe-1120.webp",
      "small": "long-natural-blue-shoe-640.webp",
      "width": 1120,
      "height": 840,
      "caption": "Left-end shoe access at the club — AI-assisted concept"
    }
  ]
};
const palette = ["Luminous Blue", "Energy Orange", "Pop Pink", "Meadowland Green", "Clay"];

function Gallery({ items, colours = false }) {
  return <div className={`${styles.womensDraftGrid} ${colours ? styles.womensDraftColours : ""}`}>{items.map((item) => (
    <figure key={item.file}><picture><source media="(max-width: 680px)" srcSet={assetBase + item.small} /><Image unoptimized src={assetBase + item.file} width={item.width} height={item.height} loading="lazy" decoding="async" alt={item.caption} /></picture><figcaption>{item.caption}</figcaption></figure>
  ))}</div>;
}

function ReviewMedia({ format, poster, file, viewer, open }) {
  return <div className={styles.womensMedia}>
    <video controls playsInline preload="none" poster={assetBase + poster} aria-label={format + " digital 360-degree turntable"} width="960" height="720"><source src={assetBase + file} type="video/mp4" />Your browser cannot play the concept video.</video>
    <p>Digital turntable, not product photography. {open ? "The open state is a separate static concept, not a mechanical animation." : "The model shows the exterior only."}</p>
    <div className={styles.actions}><a href={assetBase + viewer} target="_blank" rel="noopener" className={styles.primaryButton}>{format} — rotate 3D &amp; choose colour</a><a href={assetBase + file} className={styles.secondaryButton}>Watch 360° video</a></div>
  </div>;
}

function ColourBriefs({ format, colours }) {
  return <div className={styles.actions}>{colours.map((name) => <Link key={name} className={styles.secondaryButton} prefetch={false} href={"/inquiry?product=Padel%20Bags&format=" + encodeURIComponent("Women's Padel " + format + " concept; " + name + "; 20261226 design review")}>{name} brief</Link>)}</div>;
}

export default function WomensPadelConcepts() {
  return <section className={`${styles.section} ${styles.womensDraftStory}`} aria-labelledby="women-padel-story">
    <div className={styles.sectionIntro}>
      <p className={styles.sectionLabel}>2027 design development · concept visualisation</p>
      <h2 id="women-padel-story">Women’s Padel Bag Concepts for Private-Label Development</h2>
      <p>Choose a compact court-to-club bag or a longer match-day and travel format. Both are separate digital concepts for custom development, not stocked products or approved physical samples.</p>
      <nav className={styles.womensDraftAnchors} aria-label="Women’s Padel concept formats"><a className={styles.secondaryButton} href="#women-padel-short">Rounded Court · 360° &amp; colours</a><a className={styles.secondaryButton} href="#women-padel-long">Professional Court · 360° &amp; open view</a></nav>
      <div className={styles.womensCompare}><div><strong>Rounded Court</strong><p>Compact silhouette; external racket-head pocket, retaining loop and proposed right-end footwear access. Five colour directions; exterior-only 3D.</p></div><div><strong>Professional Court</strong><p>Longer profile; external racket storage and proposed physical left-end shoe access. Six visual colour options including ivory; separate closed/open model states.</p></div></div>
    </div>
    <article id="women-padel-short" aria-labelledby="women-padel-short-title">
      <h3 id="women-padel-short-title">Rounded Court — compact women’s Padel bag</h3>
      <p>For brands exploring a softer, lifestyle-led sports bag. A shaped external racket-head cover and separate front retaining loop create the proposed racket access. Right-end footwear storage is a design intention; actual fit remains to be checked against the selected sample.</p>
      <ReviewMedia format="Rounded Court" poster="short-nylon-luminous_blue-front-640.webp" file="rounded-court-turntable.mp4" viewer="studio-reference.html" />
      <h4>Five colour studies</h4><Gallery items={collection.shortFront} colours />
      <h4>Development details</h4><Gallery items={collection.shortDetails} />
      <h4>Court-side carrying</h4><Gallery items={collection.shortLifestyle} />
      <p>All images are design illustrations, including AI-assisted lifestyle visuals, not photographs of manufactured samples. Surface texture and displayed colour are proposals; the exact official branding and physical swatch must govern sampling.</p>
      <h4>Prepare a Rounded Court brief</h4><ColourBriefs format="Rounded Court short" colours={palette} />
    </article>
    <article id="women-padel-long" aria-labelledby="women-padel-long-title">
      <h3 id="women-padel-long-title">Professional Court — long racket and travel-format bag</h3>
      <p>For brands developing a more travel-oriented match-day silhouette. The curved external racket storage and proposed shoe access at the physical left end are distinct from the Rounded Court layout. The static open model helps buyers discuss access, not measured volume, operation or shoe-size compatibility.</p>
      <ReviewMedia format="Professional Court" poster="long-new-studio-front-640.webp" file="professional-court-turntable.mp4" viewer="long-studio-reference.html" open />
      <h4>Exterior and colour directions</h4><Gallery items={collection.longFront} />
      <h4>Structure and separate compartment studies</h4><Gallery items={collection.longDetails} />
      <h4>Match-day and travel carrying</h4><Gallery items={collection.longLifestyle} />
      <p>AI-assisted context images and original 3D geometry are conceptual. Actual capacity, dimensions, construction and branding finish must be confirmed during sampling.</p>
      <h4>Prepare a Professional Court brief</h4><ColourBriefs format="Professional Court long" colours={["Original Ivory",...palette]} />
    </article>
    <div className={styles.womensBuyerNotes}>
      <h3>Material and functionality — what to confirm before sampling</h3>
      <p>Recycled nylon with a water-repellent finish is proposed for both formats. Supplier documentation must identify the actual textile and recycled content; approve hand feel and colour physically. Textile repellency does not establish waterproof performance for a finished bag. Neither digital model validates fit, load or production patterns.</p>
      <h4>How do I choose between the two concepts?</h4><p>Compare your target racket dimensions, footwear, clothing and carry method, then select the compact or long format and preferred colour. Use the videos and 3D views to discuss access direction and appearance; use a physical sample to validate packed fit.</p>
      <h4>Can we customize the design?</h4><p>Send the concept name, target colour, quantity per style, intended equipment, brand artwork and target market. Material, hardware, artwork and construction can be reviewed during OEM/ODM development. Standard custom MOQ is 300 pieces per style, subject to the project’s specification and existing sampling terms.</p>
      <div className={styles.actions}><Link className={styles.secondaryButton} href="/blog/choosing-the-right-padel-bag-style">Compare bag formats and choose a sample</Link><Link className={styles.secondaryButton} href="/blog/recycled-water-resistant-materials-padel-bags">Review textile evidence and finish</Link><Link className={styles.secondaryButton} href="/blog/padel-bag-packed-fit-test">Plan a physical packed-fit test</Link><Link className={styles.primaryButton} href="/custom-padel-bag-manufacturer">OEM/ODM manufacturing and RFQ</Link></div>
    </div>
  </section>;
}
