import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


const ARABIC_INDIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/**
 * Render a value with Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩): the site is
 * Arabic, so every number a visitor sees uses them. A decimal point
 * between digits becomes the Arabic separator ٫ and a thousands comma
 * becomes ٬. Machine values (URLs, hrefs, JSON-LD) never pass through
 * here; this is for displayed numbers only.
 */
export function arNum(value: string | number): string {
  return String(value)
    .replace(/[0-9]/g, (d) => ARABIC_INDIC_DIGITS[Number(d)])
    .replace(/([٠-٩])\.([٠-٩])/g, "$1٫$2")
    .replace(/([٠-٩]),([٠-٩])/g, "$1٬$2");
}
