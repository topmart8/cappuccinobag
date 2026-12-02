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

## Phase 04 reuse notes (main site only)

- GLOBAL_REACH_MAP: locale-specific, evidence-linked nodes; the only drawn link illustrates service, not freight. Geometry is simplified Natural Earth 1:110m land, [public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/); source [ne_110m_land.geojson](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson), SHA256 `9e0729ee253ca7d7a5c4ae9395fb1902264c5377c52e224d13dd85010e2835d9`.
- OEM_ODM_FLOW: each step includes its approval question, and only approved relevant workshop imagery is shown. A gap is labelled rather than supplied with a fabricated or customer photograph.
- PRODUCT_HOTSPOTS: coordinates are specific to the open S001 concept; alternate existing angles do not reuse misleading coordinates. List buttons provide equivalent keyboard/phone controls.
- PRODUCT_CONFIGURATION_ENGINE: validate numeric targets and MOQ per style; all selections are requests. Expose the readable brief and copy fallback. Reuse the locale’s approved catalog and wording, not S001 imagery on unrelated sites.
- RFQ_PREFILL_BRIDGE: the original form remains editable; one automatic insertion, no silent overwrite, an edited block cannot be appended again, removal permits explicit restore, and the transfer expires in 15 minutes. Only the Buying Studio inquiry message is retained on reload/back in that tab and history entry, when session storage is available. No indefinite storage, cross-device sync, sharing of message data across tabs, or change to the submission endpoint. A browser-duplicated tab may inherit its own session snapshot. The fixed route parameter is not proof of insertion or CRM storage.
- Do not roll out other sites before owner acceptance. Roll back only the Phase 04 commit by revert (never reset or revert independent inquiry work).
