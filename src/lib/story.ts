/**
 * Story content for the landing page. Every name here is illustrative: these
 * are examples of the kinds of people and organisations Nexora is for, not users.
 * Deliberately broader than freelancing: shops, families, property owners,
 * schools, brands, suppliers, organisers and organisations.
 */
import {
  Building2,
  Camera,
  CookingPot,
  Factory,
  HandHeart,
  Package,
  PartyPopper,
  Printer,
  School,
  Store,
  Wheat,
  type LucideIcon,
} from "lucide-react";

/** Anyone on Nexora: a person, a family or an organisation. Shown with a photo or a logo tile. */
export type Entity = {
  id: string;
  name: string;
  kind: string;
  city: string;
  photo?: string;
  icon?: LucideIcon;
  /** Logo tile colours for organisations: [background, foreground]. */
  tone?: [string, string];
  need: string;
  offer: string;
  /** What life looks like without Nexora. */
  status: string;
};

const e = <T extends Entity>(x: T) => x;

export const entities = {
  mehta: e({
    id: "mehta",
    name: "Mehta Sweets",
    kind: "Sweet shop",
    city: "Mumbai",
    icon: Store,
    tone: ["#fbe3c8", "#9a5a12"],
    need: "Photographer for Diwali catalogue",
    offer: "Sweet boxes for weddings",
    status: "Asked around. No one free.",
  }),
  harpreet: e({
    id: "harpreet",
    name: "Harpreet Singh",
    kind: "Photographer",
    city: "Mumbai",
    photo: "/people/harpreet.jpg",
    need: "Studio lights on rent",
    offer: "Product & event photography",
    status: "Waiting for referrals",
  }),
  iyer: e({
    id: "iyer",
    name: "The Iyer family",
    kind: "Family",
    city: "Pune",
    photo: "/people/divya.jpg",
    need: "2BHK to rent near a school",
    offer: "Furniture to sell before moving",
    status: "Scrolling six property groups",
  }),
  patel: e({
    id: "patel",
    name: "Rajesh Patel",
    kind: "Property owner",
    city: "Pune",
    photo: "/people/raj.jpg",
    need: "Painter before new tenants",
    offer: "2BHK flat for rent, Kothrud",
    status: "Flat empty for two months",
  }),
  ananya: e({
    id: "ananya",
    name: "Ananya Rao",
    kind: "Maths teacher",
    city: "Pune",
    photo: "/people/ananya.jpg",
    need: "Room for evening batches",
    offer: "Maths tuition, Class 8–10",
    status: "Teaching from her living room",
  }),
  school: e({
    id: "school",
    name: "Little Steps School",
    kind: "School",
    city: "Pune",
    icon: School,
    tone: ["#dfeadb", "#2f6a3a"],
    need: "Weekend art teacher",
    offer: "Classrooms free after 4 pm",
    status: "Rooms empty every evening",
  }),
  spice: e({
    id: "spice",
    name: "Spice Route Foods",
    kind: "Food brand",
    city: "Indore",
    icon: Wheat,
    tone: ["#fde0d6", "#a2391b"],
    need: "Packaging supplier, 5,000/month",
    offer: "Wholesale masalas",
    status: "Calling old contacts",
  }),
  shree: e({
    id: "shree",
    name: "Shree Packaging",
    kind: "Supplier",
    city: "Indore",
    icon: Package,
    tone: ["#e2e7f6", "#33468f"],
    need: "Delivery partner in Indore",
    offer: "Custom-printed food pouches",
    status: "Machines idle half the week",
  }),
  utsav: e({
    id: "utsav",
    name: "Utsav Events",
    kind: "Event organiser",
    city: "Jaipur",
    icon: PartyPopper,
    tone: ["#f3dff0", "#7c2f73"],
    need: "Caterer for a 300-guest wedding",
    offer: "Wedding & event planning",
    status: "Posted in five WhatsApp groups",
  }),
  annapurna: e({
    id: "annapurna",
    name: "Annapurna Caterers",
    kind: "Caterer",
    city: "Jaipur",
    icon: CookingPot,
    tone: ["#f6ead0", "#7d5a10"],
    need: "Serving staff for December",
    offer: "Catering for up to 500 guests",
    status: "Bookings only by word of mouth",
  }),
  ngo: e({
    id: "ngo",
    name: "Green Mumbai Collective",
    kind: "Organisation",
    city: "Mumbai",
    icon: HandHeart,
    tone: ["#d9eeea", "#1f6158"],
    need: "Volunteers and a printing partner",
    offer: "Weekend clean-up drives",
    status: "",
  }),
};
export type EntityId = keyof typeof entities;

/* ------------------------------------------------------------------ */
/* Hero demo: a requirement is posted, matching offers appear          */
/* ------------------------------------------------------------------ */

/** A result in the demo: either one of the story entities or a one-off example. */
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
    tab: "Shop → Photographer",
    seeker: "mehta",
    need: "A photographer for our Diwali catalogue",
    area: "Andheri, Mumbai",
    results: [
      fromEntity("harpreet", "2.1 km"),
      { id: "lens", name: "Lens & Light Studio", kind: "Photo studio", icon: Camera, tone: ["#e8e4f6", "#4b3a8f"], offer: "Studio product shoots", distance: "4.8 km" },
      { id: "sneha", name: "Sneha Rao", kind: "Photographer", photo: "/people/sneha.jpg", offer: "Festive & food photography", distance: "6.0 km" },
    ],
  },
  {
    tab: "Family → Home",
    seeker: "iyer",
    need: "A 2BHK to rent near a school",
    area: "Kothrud, Pune",
    results: [
      fromEntity("patel", "1.2 km"),
      { id: "green", name: "Green Acres Homes", kind: "Property manager", icon: Building2, tone: ["#dfeadb", "#2f6a3a"], offer: "2BHK & 3BHK flats", distance: "3.4 km" },
      { id: "sunita", name: "Sunita Agarwal", kind: "Property owner", photo: "/people/sunita.jpg", offer: "2BHK near Karve Road", distance: "2.6 km" },
    ],
  },
  {
    tab: "Brand → Supplier",
    seeker: "spice",
    need: "A packaging supplier, 5,000 pouches a month",
    area: "Indore",
    results: [
      fromEntity("shree", "5.0 km"),
      { id: "packright", name: "PackRight Industries", kind: "Manufacturer", icon: Factory, tone: ["#e4e7ea", "#3b4650"], offer: "Pouches & cartons in bulk", distance: "11 km" },
      { id: "malwa", name: "Malwa Print House", kind: "Printer", icon: Printer, tone: ["#fbe3c8", "#9a5a12"], offer: "Labels & printed pouches", distance: "7.2 km" },
    ],
  },
  {
    tab: "Organiser → Caterer",
    seeker: "utsav",
    need: "A caterer for a 300-guest wedding",
    area: "Jaipur",
    results: [
      fromEntity("annapurna", "3.5 km"),
      { id: "rajwada", name: "Rajwada Rasoi", kind: "Caterer", icon: CookingPot, tone: ["#fde0d6", "#a2391b"], offer: "Rajasthani thali, 200 guests", distance: "6.1 km" },
      { id: "meera", name: "Meera Joshi", kind: "Home chef", photo: "/people/meera.jpg", offer: "Sweets for small functions", distance: "2.0 km" },
    ],
  },
];

/** Section 3: everyone can be on both sides. */
export const audiences: Array<{ label: string; entity: EntityId }> = [
  { label: "Individuals", entity: "ananya" },
  { label: "Families", entity: "iyer" },
  { label: "Shops", entity: "mehta" },
  { label: "Businesses", entity: "spice" },
  { label: "Institutions", entity: "school" },
  { label: "Suppliers", entity: "shree" },
  { label: "Property owners", entity: "patel" },
  { label: "Organisations", entity: "ngo" },
];

