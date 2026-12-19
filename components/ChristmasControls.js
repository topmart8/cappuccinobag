"use client";

import { useEffect } from "react";
import "./christmas.css";

export default function ChristmasControls() {
  useEffect(() => {
    const panel = document.getElementById("christmas-2026");
    if (!panel) return;
    const banner = panel.querySelector(".cb-holiday-frame video");
    const toggle = panel.querySelector(".cb-holiday-toggle");
    const link = panel.querySelector(".cb-holiday-play");
    const modal = panel.querySelector("dialog");
    const film = modal.querySelector("video");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const { signal } = events;
    let enabled = !reduced.matches && !navigator.connection?.saveData;
    let visible = false;

    function sync() {
      if (!visible || document.hidden || !enabled || modal.open) {
        banner.pause();
        return;
      }
      banner.muted = true;
      if (!banner.hasAttribute("src")) banner.src = banner.dataset.src;
      banner.play().catch(() => {});
    }

    function label() {
      toggle.textContent = banner.paused ? "Play preview" : "Pause preview";
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      sync();
    }, { threshold: 0.25 });
    observer.observe(banner);
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      enabled = banner.paused;
      sync();
    }, { signal });
    banner.addEventListener("play", label, { signal });
    banner.addEventListener("pause", label, { signal });
    document.addEventListener("visibilitychange", sync, { signal });
    reduced.addEventListener("change", () => {
      enabled = !reduced.matches && !navigator.connection?.saveData;
      sync();
    }, { signal });

    link.addEventListener("click", (event) => {
      if (!modal.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.showModal();
      banner.pause();
      if (!film.hasAttribute("src")) film.src = link.href;
      film.currentTime = 0;
      film.play().catch(() => {});
    }, { signal });
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    }, { signal });
    modal.addEventListener("close", () => {
      film.pause();
      link.focus({ preventScroll: true });
      sync();
    }, { signal });

    return () => {
      events.abort();
      observer.disconnect();
      film.pause();
      banner.pause();
    };
  }, []);

  return null;
}
