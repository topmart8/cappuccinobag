"use client";
import { useEffect } from "react";
import { insertSpecDraft, readSpecDraft, countVisualEvent } from "../lib/padel-spec-brief.mjs";

export default function PadelSpecRfqBridge() {
  useEffect(() => {
    const context = new URLSearchParams(window.location.search);
    if (context.get("brief") !== "padel-spec" || context.has("format") || context.get("product") !== "Padel Bags") return;
    const form = document.querySelector(".inquiry-form.rfq-form");
    const input = form?.elements.namedItem("message");
    const label = input?.closest?.("label");
    if (!(input instanceof HTMLTextAreaElement) || !label) return;
    let storage;
    try { storage = window.sessionStorage; } catch { return; }
    if (!readSpecDraft(storage)) return;

    const tools = document.createElement("div");
    tools.setAttribute("data-clarity-mask", "true");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary";
    button.textContent = "Insert saved Padel configuration";
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    tools.append(button, feedback);
    label.after(tools);

    function insert(explicit) {
      const result = insertSpecDraft(storage, input.value, explicit);
      if (result.status === "inserted") {
        input.value = result.text;
        countVisualEvent("rfq_prefill");
        feedback.textContent = "Configuration added. You can edit your message before sending.";
      } else if (result.status === "present") {
        feedback.textContent = "This configuration is already in your message.";
      } else if (result.status === "retained") {
        feedback.textContent = "Your configuration is available for 15 minutes in this tab. Insert it without replacing your message.";
      } else {
        button.disabled = true;
        feedback.textContent = "This configuration is no longer available. Return to the buying studio to create another.";
      }
    }
    const activate = () => insert(true);
    button.addEventListener("click", activate);
    const frame = window.requestAnimationFrame(() => insert(false));
    return () => {
      window.cancelAnimationFrame(frame);
      button.removeEventListener("click", activate);
      tools.remove();
    };
  }, []);
  return null;
}
