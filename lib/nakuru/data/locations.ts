export type LocationTownId =
  | "nakuru"
  | "molo"
  | "naivasha"
  | "gilgil"
  | "outside";

export type LocationTown = {
  id: LocationTownId;
  name: string;
  fee: number;
};

export type LocationEstate = {
  name: string;
  townId: "nakuru";
  fee?: number;
  aliases?: string[];
  centroid?: { lat: number; lng: number };
};

export const LOCATION_TOWNS: LocationTown[] = [
  { id: "nakuru", name: "Nakuru", fee: 100 },
  { id: "molo", name: "Molo", fee: 0 },
  { id: "naivasha", name: "Naivasha", fee: 0 },
  { id: "gilgil", name: "Gilgil", fee: 0 },
  { id: "outside", name: "Outside Nakuru (e.g. Eldoret)", fee: 0 },
];

export const OUTSIDE_LOCATION_NAME = "Outside Nakuru (e.g. Eldoret)";

export const NAKURU_ESTATES: LocationEstate[] = [
  {
    name: "Town/CBD",
    townId: "nakuru",
    aliases: ["town", "cbd", "nakuru cbd", "nakuru town"],
    centroid: { lat: -0.2833, lng: 36.0667 },
  },
  {
    name: "Lanet",
    townId: "nakuru",
    fee: 200,
    centroid: { lat: -0.265, lng: 36.13 },
  },
  { name: "Pipeline", townId: "nakuru", centroid: { lat: -0.3, lng: 36.04 } },
  { name: "Barnabas", townId: "nakuru", centroid: { lat: -0.27, lng: 36.11 } },
  {
    name: "Free Area",
    townId: "nakuru",
    fee: 200,
    aliases: ["freearea"],
    centroid: { lat: -0.288, lng: 36.105 },
  },
  { name: "Naka", townId: "nakuru", centroid: { lat: -0.29, lng: 36.09 } },
  {
    name: "Section 58",
    townId: "nakuru",
    fee: 150,
    aliases: ["section58", "sec 58", "sec58"],
    centroid: { lat: -0.308, lng: 36.095 },
  },
  {
    name: "Milimani",
    townId: "nakuru",
    fee: 150,
    centroid: { lat: -0.292, lng: 36.078 },
  },
  { name: "Kiamunyi", townId: "nakuru", centroid: { lat: -0.26, lng: 36.02 } },
  { name: "London", townId: "nakuru", centroid: { lat: -0.29, lng: 36.04 } },
  { name: "Hilton", townId: "nakuru", centroid: { lat: -0.285, lng: 36.055 } },
  { name: "Shabab", townId: "nakuru", centroid: { lat: -0.3, lng: 36.05 } },
  { name: "Kaptembwa", townId: "nakuru", centroid: { lat: -0.3, lng: 36.03 } },
  { name: "Ngata", townId: "nakuru", centroid: { lat: -0.24, lng: 36.02 } },
  { name: "Bahati", townId: "nakuru", centroid: { lat: -0.2, lng: 36.12 } },
  {
    name: "Maili Sita",
    townId: "nakuru",
    aliases: ["maili 6", "mile 6"],
    centroid: { lat: -0.26, lng: 36.15 },
  },
  {
    name: "Maili Kumi",
    townId: "nakuru",
    aliases: ["maili 10", "mile 10"],
    centroid: { lat: -0.25, lng: 36.18 },
  },
  { name: "Whitehouse", townId: "nakuru", centroid: { lat: -0.295, lng: 36.07 } },
  { name: "Menengai", townId: "nakuru", centroid: { lat: -0.25, lng: 36.07 } },
  { name: "Freehold", townId: "nakuru", centroid: { lat: -0.288, lng: 36.072 } },
  { name: "Pangani", townId: "nakuru", centroid: { lat: -0.295, lng: 36.06 } },
  { name: "Bondeni", townId: "nakuru", centroid: { lat: -0.29, lng: 36.07 } },
  { name: "Flamingo", townId: "nakuru", centroid: { lat: -0.32, lng: 36.08 } },
  { name: "Kivumbini", townId: "nakuru", centroid: { lat: -0.3, lng: 36.075 } },
  { name: "Racecourse", townId: "nakuru", centroid: { lat: -0.31, lng: 36.07 } },
  {
    name: "Kwa Rhonda",
    townId: "nakuru",
    aliases: ["kwa rhonda", "rhonda"],
    centroid: { lat: -0.31, lng: 36.04 },
  },
  { name: "Barut", townId: "nakuru", centroid: { lat: -0.33, lng: 36.02 } },
  { name: "Mwariki", townId: "nakuru", centroid: { lat: -0.32, lng: 36.05 } },
  { name: "Kiratina", townId: "nakuru", centroid: { lat: -0.3, lng: 36.085 } },
  { name: "Olive Inn", townId: "nakuru", centroid: { lat: -0.28, lng: 36.1 } },
  { name: "Teachers", townId: "nakuru", centroid: { lat: -0.285, lng: 36.075 } },
  { name: "Kabachia", townId: "nakuru", centroid: { lat: -0.278, lng: 36.08 } },
];
