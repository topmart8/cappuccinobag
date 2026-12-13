"use client";
import { useEffect } from "react";
import { claimAutomaticInsert, insertSpecDraft, readSpecDraft, countVisualEvent, DRAFT_TTL } from "../lib/padel-spec-brief.mjs";

export default function PadelSpecRfqBridge() {
  useEffect(() => {
    const context = new URLSearchParams(window.location.search);
    if (context.get("brief") !== "padel-spec" || context.has("format") || context.get("product") !== "Padel Bags") return;
    const input = document.querySelector(".inquiry-form.rfq-form")?.elements.namedItem("message");
    const label = input?.closest?.("label");
    if (!(input instanceof HTMLTextAreaElement) || !label) return;
    let storage;
    try { storage = window.sessionStorage; } catch { storage = null; }
    const current = readSpecDraft(storage);
    const form = input.form;
    // Preserve only this inquiry's editable message in this tab/history entry.
    // Never include it in shared storage, the route URL or a network request here.
    let noteKey;
    try {
      if (storage) {
        const state = window.history.state || {};
        const noteId = state.cappuccinoPadelNoteId || window.crypto.randomUUID();
        if (!state.cappuccinoPadelNoteId) window.history.replaceState({ ...state, cappuccinoPadelNoteId: noteId }, "");
        if (/^[0-9a-f-]{36}$/.test(noteId)) noteKey = `cappuccino:padel-note:${noteId}`;
        if (noteKey && !input.value) input.value = storage.getItem(noteKey) ?? "";
      }
    } catch { noteKey = undefined; }
    function saveNote() {
      if (!noteKey) return;
      try {
        if (input.value) storage.setItem(noteKey, input.value);
        else storage.removeItem(noteKey);
      } catch {}
    }
    function clearNote() {
      if (!noteKey) return;
      try { storage.removeItem(noteKey); } catch {}
    }
    input.addEventListener("input", saveNote);
    form?.addEventListener("reset", clearNote);
    window.addEventListener("pagehide", saveNote);
    const tools = document.createElement("div");
    tools.setAttribute("data-clarity-mask", "true");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary";
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    const link = document.createElement("a");
    link.href = "/racket-sports/padel-bags#visual-config-title";
    link.textContent = "Return to the buying studio";
    function addControls() { if (current) tools.append(button); tools.append(feedback, link); label.after(tools); }
    addControls();

    let active = true;
    let confirmation;
    function offer() {
      const saved = readSpecDraft(storage);
      button.textContent = saved?.draft.applied ? "Restore saved Padel configuration" : "Insert saved Padel configuration";
    }
    function expire() {
      confirmation = undefined;
      button.disabled = true;
      feedback.textContent = "The saved configuration is no longer available here. Recreate it in the buying studio and copy it manually if needed.";
    }
    function insert(explicit) {
      const confirmed = confirmation === input.value;
      const result = insertSpecDraft(storage, input.value, explicit, Date.now(), confirmed);
      confirmation = undefined;
      offer();
      if (result.status === "inserted") {
        input.value = result.text;
        saveNote();
        countVisualEvent("rfq_prefill");
        feedback.textContent = "Configuration added. You can edit your message before sending.";
      } else if (result.status === "present") {
        feedback.textContent = "This configuration is already in your message.";
      } else if (result.status === "edited") {
        feedback.textContent = "A configuration is already in your message. Keep editing it, or remove the entire configuration block before choosing Restore. Your other notes will not be changed.";
      } else if (result.status === "confirm") {
        confirmation = input.value;
        button.textContent = "Confirm restore of original configuration";
        feedback.textContent = "This configuration was added before. Restoring the original will append it and keep your current text.";
      } else if (result.status === "unavailable") {
        feedback.textContent = "Browser storage is unavailable. Return to the studio and copy the brief manually.";
      } else if (result.status === "expired") { expire(); }
    }
    const activate = () => insert(true);
    const edited = () => {
      if (confirmation !== undefined) {
        confirmation = undefined;
        offer();
        feedback.textContent = "Message changed. Review the restore option again if needed.";
      }
    };
    offer();
    feedback.textContent = "Insert the saved configuration without replacing your message. It is available for up to 15 minutes after creation.";
    if (!current) expire();
    button.addEventListener("click", activate);
    input.addEventListener("input", edited);
    const expiry = current ? window.setTimeout(expire, Math.max(0, current.draft.created + DRAFT_TTL - Date.now())) : undefined;
    const frame = window.requestAnimationFrame(() => {
      const navigation = performance.getEntriesByType("navigation")[0];
      if (!current || current.draft.applied || input.value || navigation?.type !== "navigate" ||
          document.referrer.split(/[?#]/)[0] !== `${window.location.origin}/racket-sports/padel-bags` || !navigator.locks) return;
      // A duplicated tab can inherit sessionStorage. Serialize the permission to auto-insert across same-origin tabs.
      navigator.locks.request("cappuccino:padel-spec-auto", () => {
        if (!active || input.value || readSpecDraft(storage)?.draft.id !== current.draft.id) return;
        try { if (claimAutomaticInsert(window.localStorage, current.draft)) insert(false); } catch {}
      }).catch(() => {});
    });
    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(expiry);
      button.removeEventListener("click", activate);
      input.removeEventListener("input", edited);
      input.removeEventListener("input", saveNote);
      form?.removeEventListener("reset", clearNote);
      window.removeEventListener("pagehide", saveNote);
      tools.remove();
    };
  }, []);
  return null;
}
