"use client";
import { useEffect } from "react";
import { consumeSpecDraft, countVisualEvent } from "../lib/padel-spec-brief.mjs";

export default function PadelSpecRfqBridge() {
  useEffect(() => {
    const context = new URLSearchParams(window.location.search);
    if (context.get("brief") !== "padel-spec" || context.has("format") || context.get("product") !== "Padel Bags") return;
    const form = document.querySelector(".inquiry-form.rfq-form");
    const input = form?.elements.namedItem("message");
    if (!(input instanceof HTMLTextAreaElement)) return;
    let brief;
    try { brief = consumeSpecDraft(window.sessionStorage); } catch { return; }
    if (!brief || input.value.trim()) return;
    input.value = brief;
    // Do not synthesize buyer input: the legacy analytics listens for form starts.
    countVisualEvent("rfq_prefill");
  }, []);
  return null;
}
