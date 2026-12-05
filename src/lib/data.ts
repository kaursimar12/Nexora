/**
 * Illustrative mock data for the landing page.
 * These are example profiles used to tell the product story — not real users.
 *
 * Portraits live in /public/people and come from Unsplash under the Unsplash License
 * (see public/people/CREDITS.md). Profiles without a `photo` show initials.
 */

export type Category =
  | "Education"
  | "Creative"
  | "Tech"
  | "Home services"
  | "Food"
  | "Wellness"
  | "Events"
  | "Business";

export type Person = {
  id: string;
  name: string;
  role: string;
  category: Category;
  location: string;
  photo?: string;
  blurb: string;
  tags: string[];
  rate?: string;
};

const photo = (id: string) => `/people/${id}.jpg`;

export const people = {
  ananya: {
    id: "ananya",
    name: "Ananya Iyer",
    role: "Maths Tutor",
    category: "Education",
    location: "Chennai · Online",
    photo: photo("ananya"),
    blurb: "Patient one-to-one maths for CBSE, ICSE and JEE students.",
    tags: ["CBSE", "JEE", "Online"],
    rate: "From ₹600 / hr",
  },
  harpreet: {
    id: "harpreet",
    name: "Harpreet Singh",
    role: "Wedding Photographer",
    category: "Creative",
    location: "Jaipur",
    photo: photo("harpreet"),
    blurb: "Candid wedding photography, from haldi to vidaai.",
    tags: ["Weddings", "Candid", "Pre-wedding"],
    rate: "From ₹75,000 / event",
  },
  priya: {
    id: "priya",
    name: "Priya Nair",
    role: "Web Developer",
    category: "Tech",
    location: "Bengaluru · Remote",
    photo: photo("priya"),
    blurb: "Fast, simple websites for small shops, cafés and local businesses.",
    tags: ["Websites", "Online menus", "E-commerce"],
    rate: "From ₹2,500 / hr",
  },
  meera: {
    id: "meera",
    name: "Meera Joshi",
    role: "Home Baker",
    category: "Food",
    location: "Pune",
    photo: photo("meera"),
    blurb: "Eggless celebration cakes and festive hampers, baked to order at home.",
    tags: ["Cakes", "Eggless", "Festive hampers"],
    rate: "From ₹800 / order",
  },
  suresh: {
    id: "suresh",
    name: "Suresh Kumar",
    role: "Electrician",
    category: "Home services",
    location: "Hyderabad",
    photo: photo("suresh"),
    blurb: "Repairs, wiring and AC servicing for homes and shops.",
    tags: ["Repairs", "AC repair", "Wiring"],
    rate: "From ₹400 / visit",
  },
  kavya: {
    id: "kavya",
    name: "Kavya Reddy",
    role: "Yoga Teacher",
    category: "Wellness",
    location: "Hyderabad · Online",
    blurb: "Morning yoga batches and one-to-one sessions around busy schedules.",
    tags: ["Yoga", "Morning batches", "Online"],
    rate: "From ₹700 / session",
  },
  vikram: {
    id: "vikram",
    name: "Vikram Reddy",
    role: "Graphic Designer",
    category: "Creative",
    location: "Hyderabad · Remote",
    photo: photo("vikram"),
    blurb: "Logos, packaging and shop signage for independent brands.",
    tags: ["Branding", "Packaging", "Signage"],
    rate: "From ₹2,000 / hr",
  },
  neha: {
    id: "neha",
    name: "Neha Gupta",
    role: "Event Planner",
    category: "Events",
    location: "Udaipur",
    blurb: "Weddings, launches and community events, planned end to end.",
    tags: ["Weddings", "Launches", "Community"],
    rate: "Quote on request",
  },
  arjun: {
    id: "arjun",
    name: "Arjun Mehta",
    role: "Café Owner",
    category: "Business",
    location: "Mumbai",
    photo: photo("arjun"),
    blurb: "Filter coffee, chai, snacks and catering for offices nearby.",
    tags: ["Coffee & chai", "Catering", "Local café"],
  },
  isha: {
    id: "isha",
    name: "Isha Desai",
    role: "Kathak Teacher",
    category: "Education",
    location: "Ahmedabad",
    blurb: "Kathak and contemporary dance classes for kids and adults.",
    tags: ["Kathak", "Kids", "Workshops"],
    rate: "From ₹500 / class",
  },
  sneha: {
    id: "sneha",
    name: "Sneha Pillai",
    role: "Event Photographer",
    category: "Creative",
    location: "Udaipur",
    photo: photo("sneha"),
    blurb: "Candid coverage for weddings, sangeets and performances.",
    tags: ["Events", "Weddings", "Sangeet"],
    rate: "From ₹40,000 / event",
  },
  aditya: {
    id: "aditya",
    name: "Aditya Rao",
    role: "Portrait Photographer",
    category: "Creative",
    location: "Jaipur",
    photo: photo("aditya"),
    blurb: "Natural-light portraits, pre-wedding and family sessions.",
    tags: ["Portraits", "Pre-wedding", "Family"],
    rate: "From ₹5,000 / session",
  },
  karan: {
    id: "karan",
    name: "Karan Malhotra",
    role: "Science Tutor",
    category: "Education",
    location: "Lucknow",
    photo: photo("karan"),
    blurb: "Physics and chemistry tuition with real-world examples.",
    tags: ["Physics", "Chemistry", "Maths"],
    rate: "From ₹500 / hr",
  },
  fatima: {
    id: "fatima",
    name: "Fatima Sheikh",
    role: "Online Tutor",
    category: "Education",
    location: "Online",
    photo: photo("fatima"),
    blurb: "Maths and English tuition for Classes 3–10, fully online.",
    tags: ["Maths", "English", "Online"],
    rate: "From ₹450 / hr",
  },
  rahul: {
    id: "rahul",
    name: "Rahul Verma",
    role: "UI/UX Designer",
    category: "Tech",
    location: "Pune · Remote",
    photo: photo("rahul"),
    blurb: "Websites and apps that are simple to use and easy to love.",
    tags: ["Web design", "UX", "Figma"],
    rate: "From ₹2,200 / hr",
  },
  imran: {
    id: "imran",
    name: "Imran Qureshi",
    role: "AC Technician",
    category: "Home services",
    location: "Hyderabad",
    photo: photo("imran"),
    blurb: "Split and window AC installation, servicing and gas refills.",
    tags: ["AC repair", "Installation", "Servicing"],
    rate: "From ₹500 / visit",
  },
  divya: {
    id: "divya",
    name: "Divya Menon",
    role: "Appliance Repair",
    category: "Home services",
    location: "Secunderabad",
    photo: photo("divya"),
    blurb: "Same-week repairs for home appliances and cooling units.",
    tags: ["Appliances", "AC repair", "Same week"],
    rate: "From ₹350 / visit",
  },
  nikhil: {
    id: "nikhil",
    name: "Nikhil Sharma",
    role: "Getting married",
    category: "Events",
    location: "Jaipur",
    photo: photo("nikhil"),
    blurb: "Looking for a wedding photographer.",
    tags: [],
  },
  sunita: {
    id: "sunita",
    name: "Sunita Agarwal",
    role: "Grandmother",
    category: "Education",
    location: "Lucknow",
    photo: photo("sunita"),
    blurb: "Looking for a maths tutor for her granddaughter.",
    tags: [],
  },
  raj: {
    id: "raj",
    name: "Rajesh Patel",
    role: "Retired teacher",
    category: "Home services",
    location: "Hyderabad",
    photo: photo("raj"),
    blurb: "Needs someone to repair his AC.",
    tags: [],
  },
  zoya: {
    id: "zoya",
    name: "Zoya Ansari",
    role: "Community Organiser",
    category: "Events",
    location: "Mumbai",
    blurb: "Runs a neighbourhood arts collective.",
    tags: [],
  },
} satisfies Record<string, Person>;

export type PersonId = keyof typeof people;

export const categories: Array<"All" | Category> = [
  "All",
  "Education",
  "Creative",
  "Tech",
  "Home services",
  "Food",
  "Wellness",
  "Events",
  "Business",
];

/** Profiles shown in the "possibilities" directory preview. */
export const directory: Person[] = [
  people.ananya,
  people.harpreet,
  people.priya,
  people.meera,
  people.suresh,
  people.kavya,
  people.vikram,
  people.neha,
  people.arjun,
  people.isha,
  people.sneha,
  people.fatima,
];

export type Request = { id: string; who: Person; text: string };

export const requests: Request[] = [
  { id: "r1", who: people.nikhil, text: "Looking for a photographer" },
  { id: "r2", who: people.sunita, text: "Need a maths tutor" },
  { id: "r3", who: people.arjun, text: "Searching for a web designer" },
  { id: "r4", who: people.raj, text: "Need someone to repair my AC" },
];

export function matchesQuery(person: Person, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    person.name,
    person.role,
    person.category,
    person.location,
    person.blurb,
    ...person.tags,
  ]
    .join(" ")
    .toLowerCase();
  return q
    .split(/\s+/)
    .filter((w) => !["a", "an", "the", "for", "need", "looking", "my"].includes(w))
    .every((word) => haystack.includes(word.replace(/s$/, "")));
}
