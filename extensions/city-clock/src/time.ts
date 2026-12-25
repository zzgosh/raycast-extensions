export type City = { id: string; name: string; timeZone: string };

/** Reads the "Asia/Shanghai|Beijing" values of the city preferences, skipping "none" and repeated cities. */
export function parseCities(values: string[]): City[] {
  return [...new Set(values)]
    .filter((value) => value.includes("|"))
    .map((value) => {
      const [timeZone, name] = value.split("|");
      return { id: value, name, timeZone };
    });
}

/** "14:30", or "2:30 PM" with the 12-hour clock. */
export function formatTime(date: Date, timeZone: string, hour24: boolean) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: hour24 ? "2-digit" : "numeric",
    minute: "2-digit",
    hourCycle: hour24 ? "h23" : "h12",
  }).format(date);
}

/** "Tue, Dec 22" */
export function formatDate(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short", month: "short", day: "numeric" }).format(date);
}

/** "PST" or "PDT" depending on the date, or "GMT+8" where US English has no common abbreviation. */
export function formatZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "short" }).formatToParts(date);
  return parts.find(({ type }) => type === "timeZoneName")?.value ?? "";
}
