"use client";

/** Keeps every rendered availability status honest to the
 *  visitor's clock after mount; the server render already
 *  carries the text, so first paint never waits for this. */

import { useEffect } from "react";
import { isOfficeOpen } from "@/lib/officeHours";


export default function AvailabilityTicker() {
  useEffect(() => {
    const tick = () => {
      const open = isOfficeOpen(new Date());
      document
        .querySelectorAll<HTMLElement>("[data-availability-text]")
        .forEach((el) => {
          el.textContent = open
            ? "المكتب متاح الآن"
            : "المكتب مغلق الآن، اترك رسالتك عبر واتساب مع صورة الصك والموقع، والرد السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً بتوقيت السعودية، والجمعة إجازة";
        });
      document
        .querySelectorAll<HTMLElement>("[data-availability-ping]")
        .forEach((el) => {
          el.style.display = open ? "" : "none";
        });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  return null;
}
