"use client";
import { useEffect } from "react";
const editable = "form, [role='application'], [contenteditable='true'], [data-allow-media-actions]";
function siteMedia(el) {
  if (!(el instanceof Element)) return false;
  const target = el.closest("img, video");
  if (!target || target.closest(editable)) return false;
  const source = target.currentSrc || target.getAttribute("src") || target.getAttribute("data-video-src") || target.getAttribute("poster");
  if (!source) return target.tagName === "VIDEO";
  try { const u = new URL(source, location.href); return u.origin === location.origin && (u.protocol === "https:" || u.protocol === "http:"); }
  catch { return false; }
}
export default function SiteMediaProtection() {
  useEffect(() => {
    const scan = () => {
      // Media only. Preserve user file previews, editing/3D interactions and normal links.
      document.querySelectorAll("img,video").forEach(el => {
        if (!siteMedia(el)) return;
        if (el.tagName === "IMG") el.draggable = false;
        else {
          const tokens = new Set((el.getAttribute("controlslist") || "").split(/\s+/).filter(Boolean));
          tokens.add("nodownload");
          el.setAttribute("controlslist", [...tokens].join(" "));
        }
      });
      document.querySelectorAll("a[href]").forEach(a => {
        if (a.closest(editable)) return;
        try {
          const u = new URL(a.getAttribute("href") || "", location.href);
          if (u.origin === location.origin && /\.(mp4|webm|mov|jpg|jpeg|png|webp|avif|gif)$/i.test(u.pathname)) {
            // Preserve visual gallery images in place; remove raw-file navigation only.
            if (a.querySelector("img,picture")) {
              a.removeAttribute("href");
              a.removeAttribute("target");
              a.removeAttribute("aria-label");
              a.style.cursor = "default";
            } else {
              a.hidden = true;
            }
          }
        } catch {}
      });
    };
    const block = e => { if (siteMedia(e.target)) e.preventDefault(); };
    document.addEventListener("contextmenu", block, true);
    document.addEventListener("dragstart", block, true);
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, {subtree:true, childList:true});
    return () => {
      observer.disconnect();
      document.removeEventListener("contextmenu", block, true);
      document.removeEventListener("dragstart", block, true);
    };
  }, []);
  return null;
}
