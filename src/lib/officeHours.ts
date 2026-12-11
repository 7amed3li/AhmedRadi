/** Office hours from the config: Saturday to Thursday,
 *  09:00 to 21:00, Asia/Riyadh. */
export function isOfficeOpen(now: Date): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  if (weekday === "Fri") return false;
  return hour >= 9 && hour < 21;
}
