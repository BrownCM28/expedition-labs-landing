import type { StaticImageData } from "next/image";
import ledgerGrain from "@/assets/ledger-grain.jpg";
import wellGauge from "@/assets/well-gauge.jpg";
import gaugeRiver from "@/assets/gauge-river.jpg";

// All page copy lives here so it can be edited without touching layout code.
// Voice rules: plain words, short sentences, sentence case. See the brand brief.

export const SITE_URL = "https://expeditionlabs.us";
export const CONTACT_EMAIL = "contact@expeditionlabs.us";

export const nav = [
  { href: "#sectors", label: "What we build" },
  { href: "#how", label: "How we build" },
  { href: "#records", label: "How records get home" },
  { href: "#engineering", label: "Engineering" },
];

export type Sector = {
  sector: string;
  tool: string;
  shortName: string;
  body: string;
  usedBy: string;
  /** Label above usedBy; defaults to "Used by". */
  usedByLabel?: string;
  art: { seed: number; tone: "light" | "heavy"; label: string };
  /** Optional real photo; replaces the generated art. aspect defaults to 4 / 5. */
  photo?: { src: StaticImageData; alt: string; position?: string; aspect?: string };
  /** Optional diagram shown in place of the art. */
  diagram?: "meter";
};

export const sectors: Sector[] = [
  {
    sector: "Agriculture",
    tool: "Expedition Ledger",
    shortName: "Ledger",
    body: "Weigh, buy, tag and ship crops at the buying center. Farmers get a receipt by text message. Each lot can be traced to port.",
    usedBy: "Cooperative clerks, buying centers",
    art: { seed: 11, tone: "light", label: "LOT 0418 · 62.4 KG · SEALED" },
    // Photo: Nasiru Othman on Unsplash
    photo: {
      src: ledgerGrain,
      alt: "Two men clean grain with a hand sieve beside stacked sacks and a loaded truck.",
      position: "50% 40%",
    },
  },
  {
    sector: "Power",
    tool: "Expedition Meter",
    shortName: "Meter",
    body: "Log meter readings, top-ups, outages and repairs on the mini-grid, even when the line to town is down.",
    usedBy: "Mini-grid operators, rural utilities",
    art: { seed: 27, tone: "heavy", label: "METER 112 · 34.6 KWH" },
    diagram: "meter",
  },
  {
    sector: "Water",
    tool: "Expedition Well",
    shortName: "Well",
    body: "Record fees, breakdowns and repairs at each water point, so the committee knows what the pump needs.",
    usedBy: "Water committees, pump mechanics",
    art: { seed: 58, tone: "heavy", label: "PUMP 3 · REPAIRED" },
    photo: {
      src: wellGauge,
      alt: "A pressure gauge and valves on a water pipe.",
      position: "38% 50%",
      aspect: "3 / 2",
    },
  },
  {
    sector: "Climate and water",
    tool: "Expedition Gauge",
    shortName: "Gauge",
    body: "Record rainfall and river levels where no station reports them. Readings are logged by hand or straight from an automatic rain gauge, time-stamped and sealed on the phone, and sent to the agency when a signal returns.",
    usedBy: "River basin authorities, weather services and disaster agencies",
    usedByLabel: "Built for",
    art: { seed: 74, tone: "light", label: "RIVER 2.41 M · RAIN 18 MM" },
    photo: {
      src: gaugeRiver,
      alt: "A brown, fast river in flood, seen through trees.",
      position: "50% 55%",
    },
  },
];

export const buildRules = [
  { title: "Offline first", body: "Every action works with no signal." },
  { title: "Runs on what people already have", body: "Low-cost Android phones, SMS, and the scales and meters already in use." },
  { title: "Records that can't be quietly changed", body: "Each record is sealed on the phone when it is made." },
  { title: "Works with national systems", body: "Exports to government registries and traceability systems. We fill the last mile. We don't compete with the state." },
  { title: "Open and auditable", body: "The code is public. A government or partner can check how records are made, stored and sent." },
  { title: "Built in the field", body: "In local languages, with the people who use it every day." },
  { title: "Delivered as a full project", body: "Setup, training, support through the season, and handover to local staff." },
];

export const fallbackOrder = [
  { title: "Mobile data", body: "The normal path, as soon as the phone has a signal." },
  { title: "SMS", body: "Works on the weakest signal." },
  { title: "Phone to phone", body: "Over Bluetooth, records can pass to another phone that reaches a signal first." },
  { title: "A connection at the depot", body: "Records sync when the phone reaches the depot." },
  { title: "A signed code", body: "Travels with the goods and can be checked on arrival." },
];

// Optional add-on, not part of the numbered order; shown as "+" on the sync map.
export const optionalPath = {
  title: "Satellite (optional)",
  body: "Where a project needs it: a small fingerprint first, the full record later.",
};

export const fieldProblems = [
  { title: "No network for weeks", body: "Local-first storage. Every entry is written to a database on the device and queued until a link opens." },
  { title: "No signal at the site", body: "Store and forward. Phones pass records over Bluetooth until one of them reaches a connection." },
  { title: "Bytes, not megabytes", body: "A LoRa packet holds 255 bytes at most. We encode records in compact binary to fit." },
  { title: "Two phones, one record", body: "Unique IDs and version history let edits merge after days apart without losing either one." },
  { title: "Hardware never built to connect", body: "We read scales, meters and sensors over Bluetooth, serial or pulse output." },
  { title: "Power that cuts out", body: "Atomic writes. If a phone dies mid-entry, the records already saved stay intact." },
  { title: "Records people must trust", body: "Each entry is hashed and signed on the device, so later changes can be detected." },
];
