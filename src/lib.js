import { tracks, events, writing, earlier } from "./content.js";

// Pick the right language out of a { zh, en } value; plain strings pass through.
export const tx = (value, lang) =>
  value && typeof value === "object" && "zh" in value ? value[lang] ?? value.zh : value;

export const DAY = 864e5;

export const toMs = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

// 2026-06-01 -> "2026.06"
export const ym = (ms) => {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
};

// "2025.01-2025.12", or "2026.06-" for something still running.
export const periodText = (item) =>
  item.periodLabel ?? `${ym(toMs(item.start))}-${item.end ? ym(toMs(item.end)) : ""}`;

export const itemsById = Object.fromEntries([
  ...tracks.map((t) => [t.id, { ...t, kind: t.track }]),
  ...events.map((e) => [e.id, { ...e, kind: "event" }]),
  ...writing.map((w) => [w.id, { ...w, kind: "writing" }]),
  ...earlier.map((p) => [p.id, { ...p, kind: "earlier" }]),
]);
