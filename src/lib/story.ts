/**
 * Example content for the landing page. Every name here is fictional: these are
 * examples of the kinds of people and businesses Nexora is for, not users.
 * Built around the story of Aanya (a skincare founder) and Kabir (a cosmetics
 * manufacturer), and the other industries the story visits. Deliberately broader
 * than freelancing: founders, manufacturers, studios, organisers, property owners,
 * brands and families, each able to offer something and need something.
 */
import {
  Armchair,
  Building2,
  FlaskConical,
  House,
  Lamp,
  Package,
  Shirt,
  Speaker,
  Store,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

/** Anyone on Nexora: a person, a family or a business. Shown with a photo or a logo tile. */
export type Entity = {
  id: string;
  name: string;
  kind: string;
  city: string;
  photo?: string;
  icon?: LucideIcon;
  /** Logo tile colours for businesses: [background, foreground]. */
  tone?: [string, string];
  need: string;
  offer: string;
};

const e = <T extends Entity>(x: T) => x;

export const entities = {
  aanya: e({
    id: "aanya",
    name: "Aanya Kapoor",
    kind: "Skincare founder",
    city: "Bengaluru",
    photo: "/people/aanya-k.jpg",
    need: "A manufacturer for her first batch",
    offer: "Skincare for boutique stores",
  }),
  sarvam: e({
    id: "sarvam",
    name: "Sarvam Cosmetic Labs",
    kind: "Run by Kabir Malhotra",
    city: "Vapi",
    photo: "/people/kabir-malhotra.jpg",
    need: "A supplier for droppers and cartons",
    offer: "Serums, creams and lotions, from 2,000 units",
  }),
  kaya: e({
    id: "kaya",
    name: "Studio Kaya Interiors",
    kind: "Interior design studio",
    city: "Mumbai",
    icon: Lamp,
    tone: ["#efe6d6", "#7a5a1e"],
    need: "Custom furniture for a 40-room hotel",
    offer: "Hotel and office interiors",
  }),
  sheesham: e({
    id: "sheesham",
    name: "Sheesham Works",
    kind: "Furniture manufacturer",
    city: "Jodhpur",
    icon: Armchair,
    tone: ["#f3e1d2", "#8a4b23"],
    need: "Commercial projects for the next quarter",
    offer: "Solid-wood furniture, made to order",
  }),
  ritu: e({
    id: "ritu",
    name: "Ritu Menon",
    kind: "Conference organiser",
    city: "Bengaluru",
    photo: "/people/priya.jpg",
    need: "Stage, lighting and AV for 1,500 guests",
    offer: "Conference planning",
  }),
  rajesh: e({
    id: "rajesh",
    name: "Rajesh Patel",
    kind: "Commercial property owner",
    city: "Pune",
    photo: "/people/raj.jpg",
    need: "A facility management company",
    offer: "An 8,000 sq ft office floor in Baner",
  }),
  nila: e({
    id: "nila",
    name: "Nila Studio",
    kind: "Fashion label",
    city: "Jaipur",
    icon: Shirt,
    tone: ["#e2e7f6", "#33468f"],
    need: "A garment manufacturer for small batches",
    offer: "Hand-block printed clothing",
  }),
  iyer: e({
    id: "iyer",
    name: "The Iyer family",
    kind: "Moving to Pune",
    city: "Pune",
    photo: "/people/divya.jpg",
    need: "A 2BHK to rent near a school",
    offer: "Furniture to sell before the move",
  }),
};
export type EntityId = keyof typeof entities;

/* ------------------------------------------------------------------ */
/* Hero demo: a requirement is posted, matching offers appear          */
/* ------------------------------------------------------------------ */

/** A result in the demo: either one of the entities above or a one-off example. */
export type Result = {
  id: string;
  name: string;
  kind: string;
  photo?: string;
  icon?: LucideIcon;
  tone?: [string, string];
  offer: string;
  distance: string;
};

const fromEntity = (id: EntityId, distance: string): Result => {
  const x: Entity = entities[id];
  return { id: x.id, name: x.name, kind: x.kind, photo: x.photo, icon: x.icon, tone: x.tone, offer: x.offer, distance };
};

export const heroScenarios: Array<{ tab: string; seeker: EntityId; need: string; area: string; results: Result[] }> = [
  {
    tab: "Skincare",
    seeker: "aanya",
    need: "A skincare manufacturer for our first batch",
    area: "Anywhere in India",
    results: [
      fromEntity("sarvam", "Vapi"),
      { id: "vedika", name: "Vedika Formulations", kind: "Manufacturer", icon: FlaskConical, tone: ["#efe6d6", "#7a5a1e"], offer: "Herbal and ayurvedic skincare", distance: "Baddi" },
      { id: "purefill", name: "Pure Fill Packaging", kind: "Supplier", icon: Package, tone: ["#e2e7f6", "#33468f"], offer: "Bottles, droppers and cartons", distance: "Daman" },
    ],
  },
  {
    tab: "Hospitality",
    seeker: "kaya",
    need: "Custom furniture for a 40-room hotel",
    area: "Delivery to Goa",
    results: [
      fromEntity("sheesham", "Jodhpur"),
      { id: "teak", name: "Malabar Teak Co.", kind: "Furniture maker", icon: Armchair, tone: ["#e3ece8", "#2f5f4f"], offer: "Teak furniture for hotels", distance: "Kochi" },
      { id: "forma", name: "Forma Metalworks", kind: "Fabricator", icon: Warehouse, tone: ["#e4e7ea", "#3b4650"], offer: "Metal frames and fittings", distance: "Pune" },
    ],
  },
  {
    tab: "Events",
    seeker: "ritu",
    need: "Stage, lighting and AV for 1,500 guests",
    area: "Bengaluru",
    results: [
      { id: "lumen", name: "Lumen Event Productions", kind: "Event production", icon: Speaker, tone: ["#f3dff0", "#7c2f73"], offer: "Stage, lighting and AV", distance: "Bengaluru" },
      { id: "soundcraft", name: "Deccan Sound & Light", kind: "Equipment rental", icon: Speaker, tone: ["#e2e7f6", "#33468f"], offer: "Sound and lighting on rent", distance: "Hyderabad" },
      { id: "stagehaus", name: "Stagehaus Fabrication", kind: "Set builder", icon: Warehouse, tone: ["#efe6d6", "#7a5a1e"], offer: "Custom stage sets", distance: "Chennai" },
    ],
  },
  {
    tab: "Fashion",
    seeker: "nila",
    need: "A garment manufacturer for small batches",
    area: "Rajasthan or Gujarat",
    results: [
      { id: "tiruppur", name: "Kovai Garments", kind: "Garment manufacturer", icon: Shirt, tone: ["#e3ece8", "#2f5f4f"], offer: "Small-batch production, 300 pieces up", distance: "Tiruppur" },
      { id: "ahmedabad", name: "Sabarmati Stitch Works", kind: "Garment unit", icon: Shirt, tone: ["#fde0d6", "#a2391b"], offer: "Cotton and linen garments", distance: "Ahmedabad" },
      { id: "sampling", name: "Pattern Room", kind: "Sampling studio", icon: Store, tone: ["#e4e7ea", "#3b4650"], offer: "Patterns and samples", distance: "Jaipur" },
    ],
  },
  {
    tab: "Home",
    seeker: "iyer",
    need: "A 2BHK to rent near a school",
    area: "Kothrud, Pune",
    results: [
      { id: "sunita", name: "Sunita Agarwal", kind: "Property owner", photo: "/people/sunita.jpg", offer: "2BHK near Karve Road", distance: "Pune" },
      { id: "green", name: "Green Acres Homes", kind: "Property manager", icon: Building2, tone: ["#dfeadb", "#2f6a3a"], offer: "2BHK and 3BHK flats", distance: "Pune" },
      { id: "kothrud", name: "Kothrud Rentals", kind: "Rental agency", icon: House, tone: ["#fbe3c8", "#9a5a12"], offer: "Family flats near schools", distance: "Pune" },
    ],
  },
];

/** Who it's for: every profile can offer something and need something. */
export const audiences: Array<{ label: string; entity: EntityId }> = [
  { label: "Entrepreneurs", entity: "aanya" },
  { label: "Manufacturers", entity: "sarvam" },
  { label: "Design studios", entity: "kaya" },
  { label: "Makers", entity: "sheesham" },
  { label: "Event organisers", entity: "ritu" },
  { label: "Property owners", entity: "rajesh" },
  { label: "Brands", entity: "nila" },
  { label: "Families", entity: "iyer" },
];
