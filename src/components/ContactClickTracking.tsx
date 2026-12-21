"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Counts WhatsApp and call taps so the office can see which page and
// which button actually starts a conversation. No personal data is
// sent: only the event name and the page path.
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("https://wa.me/")) {
        track("whatsapp_click", {
          page: window.location.pathname,
          target: href.startsWith("https://wa.me/966546525091") ? "office" : "other",
        });
      } else if (href.startsWith("tel:")) {
        track("call_click", {
          page: window.location.pathname,
          target: href.startsWith("tel:+966546525091") ? "office" : "other",
        });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
