# Padel visual studio: local design-system increment

Scope: the existing Padel collection and general inquiry only. No dependency or platform changes.

| Candidate | Disposition |
| --- | --- |
| GLOBAL_REACH_MAP | Implemented as an accessible SVG and native text disclosure. Highlights are illustrative, not shipment routes. |
| OEM_ODM_FLOW | Implemented as a qualitative stage navigator with a static sequence; no fabricated Sankey amounts. |
| INTERACTIVE_PRODUCT_HOTSPOTS | Implemented for the public S001 concept, with a list fallback. |
| PRODUCT_CONFIGURATION_ENGINE | Implemented for a one-style specification brief. Reuses the project handoff concept from the multi-style PadelProgrammeBuilder rather than replacing it. |
| MATERIAL_SELECTOR / COLOUR_SELECTOR | Included as fields, not standalone libraries. |
| PRODUCT_COMPARISON | Linked to the existing server-rendered Padel format comparison. |
| FACTORY_CAPABILITY_BENTO | Refer to the existing homepage evidence section; standalone component deferred. |
| THREE_DIMENSIONAL_PRODUCT_VIEWER | Deferred. Use current PadelImageGallery where multi-view photos suffice; do not introduce WebGL without a suitable approved asset. |
| AI_AGENT_NETWORK / CEO_DATA_VISUALIZATION | Private workspace only; not installed on the public site. No approved data adapter or metrics assumed. |
| RFQ_PREFILL_BRIDGE | Existing product context query, plus 15-minute same-tab draft recovery with one automatic insertion and explicit append to existing text to the pre-existing editable Message field. No submit handler, API or persistence changes. |

Public source references: /about-us, /#factory-development-proof, /quality-inspection-guide, /padel-bags/custom-60l-padel-racket-duffel.

Only anonymous session-level counters for configuration start, hotspot selection, material selection, format-comparison click and successful prefill. No raw selections, customer data or outbound analytics. Submission lifecycle is not instrumented here; success requires verified durable server receipts, not client UX or an HTTP status.

Rollback: revert this isolated commit. Do not roll back unrelated inquiry, production or SEO changes.

## Phase 03 review notes

- The first empty enquiry opened from the studio can be prefilled once. A copied tab may inherit the 15-minute configuration snapshot, but cannot auto-insert it a second time while the shared browser claim is available. Independent tabs do not share configuration contents. If browser storage or cross-tab locking is unavailable, use explicit insertion where possible or copy the brief text from the studio.
- Existing customer text is never replaced. If the original configuration was edited or deleted, restoration asks for confirmation; restoring appends the original and does not silently replace any existing block. The bridge does not persist customer notes on its own.
- Added 40/55 L, EU 42–47 shoe fit, YKK sourcing, racket count, ball-tube pocket, insulation, detachable sleeve, modular straps, RPET and nylon as targets only. Fit, sourcing and performance require sample review. The existing public sewing photograph is reused, with its factory-evidence link.
- To unwind Phase 03 without discarding Phase 02 or another inquiry fix, revert only the Phase 03 commit on this branch. Do not reset main or change the deployed production project.
