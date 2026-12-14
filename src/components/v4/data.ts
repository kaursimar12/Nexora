/**
 * Content for the V4 story (/v4). Everyone named here is illustrative: the photos are
 * stock photos (see public/v4/CREDITS.md) and the people and businesses are made up.
 */

export const BLUE = "#4169E1";
export const VIOLET = "#8057E8";
export const NAVY = "#172554";

/** Scene 1: the opening film. Each frame is someone who offers something and needs something. */
export type Frame = {
  photo: string;
  pos?: string;
  who: string;
  where: string;
  offers?: string;
  needs?: string;
};

export const FRAMES: Frame[] = [
  {
    photo: "/v4/city.jpg",
    pos: "50% 60%",
    who: "A city waking up",
    where: "Mumbai, 8:30 am",
  },
  {
    photo: "/v4/shop.jpg",
    pos: "60% 40%",
    who: "Ramesh opens his store",
    where: "Grocery store · Indore",
    offers: "Groceries, delivered in the colony",
    needs: "A distributor for packaged snacks",
  },
  {
    photo: "/v4/startup.jpg",
    pos: "50% 40%",
    who: "A startup team",
    where: "Product studio · Bengaluru",
    offers: "An appointment app for clinics",
    needs: "An office near the metro",
  },
  {
    photo: "/v4/packaging.jpg",
    pos: "50% 55%",
    who: "A packaging unit",
    where: "Manufacturer · Chakan, Pune",
    offers: "Food-grade boxes and containers",
    needs: "Restaurants to supply",
  },
  {
    photo: "/v4/teacher.jpg",
    pos: "55% 30%",
    who: "Ms Iyer gets ready for class",
    where: "Teacher · Chennai",
    offers: "Maths tuition, Class 6 to 10",
    needs: "More students nearby",
  },
  {
    photo: "/v4/family.jpg",
    pos: "50% 45%",
    who: "The Grewal family",
    where: "Home · Ludhiana",
    offers: "A furnished room to rent",
    needs: "A maths tutor for their son",
  },
  {
    photo: "/scenes/use-office.jpg",
    pos: "50% 50%",
    who: "An empty office floor",
    where: "Property owner · Baner, Pune",
    offers: "2,000 sq ft, ready to move in",
    needs: "A company to move in",
  },
  {
    photo: "/v4/fabric.jpg",
    pos: "60% 50%",
    who: "Salim at his fabric shop",
    where: "Handloom store · Jaipur",
    offers: "Handloom fabrics, wholesale",
    needs: "A fashion label to supply",
  },
];

/** Scene 2: two worlds, very close, never meeting. */
export type Side = { photo: string; pos?: string; who: string; line: string };
export type Pair = { need: Side; offer: Side; thing: string };

export const PAIRS: Pair[] = [
  {
    thing: "Food packaging",
    need: { photo: "/v4/kitchen.jpg", pos: "50% 50%", who: "A restaurant owner", line: "needs a reliable food packaging supplier" },
    offer: { photo: "/v4/packaging.jpg", pos: "50% 50%", who: "A packaging manufacturer", line: "has spare capacity and wants business clients" },
  },
  {
    thing: "Maths tuition",
    need: { photo: "/v4/family.jpg", pos: "50% 45%", who: "A family", line: "needs a maths tutor for Class 8" },
    offer: { photo: "/v4/teacher.jpg", pos: "55% 25%", who: "A qualified teacher", line: "wants to find more students" },
  },
  {
    thing: "Office space",
    need: { photo: "/v4/startup.jpg", pos: "50% 40%", who: "A growing company", line: "needs a new office for 35 people" },
    offer: { photo: "/scenes/use-office.jpg", pos: "50% 50%", who: "A property owner", line: "has an office floor standing empty" },
  },
];

/** Scene 5: the two journeys. */
export const ARJUN = {
  name: "Arjun Mehta",
  business: "Saffron Box",
  role: "Runs a cloud kitchen in Pune",
  photo: "/people/arjun.jpg",
};

export const NEHA = {
  name: "Neha Kulkarni",
  business: "Kulkarni Packworks",
  role: "Owns a packaging unit in Chakan, Pune",
  photo: "/people/priya.jpg",
};

export const ARJUN_STEPS = [
  { title: "Opens Nexora", text: "He chooses “I need something”." },
  { title: "Searches", text: "“Food packaging suppliers” near Pune." },
  { title: "Explores providers", text: "Businesses that offer exactly that." },
  { title: "Opens a profile", text: "Kulkarni Packworks, run by Neha." },
  { title: "Reviews the details", text: "What they make, batch sizes, delivery." },
  { title: "Gets in touch", text: "A short enquiry, straight to Neha." },
];

export const NEHA_STEPS = [
  { title: "Creates her business page", text: "Name, location, what she does." },
  { title: "Shows her work", text: "Photos of the boxes and containers." },
  { title: "Adds the details", text: "Minimum order, lead time, delivery." },
  { title: "Becomes discoverable", text: "People searching can now find her." },
  { title: "Receives an enquiry", text: "From Arjun, at Saffron Box." },
  { title: "Replies", text: "And the conversation starts." },
];

export const PROVIDERS = [
  { name: "Kulkarni Packworks", place: "Chakan, Pune", offer: "Food-grade boxes, containers and paper bags", photo: "/v4/packaging.jpg" },
  { name: "Shree Corrugators", place: "Bhosari, Pune", offer: "Corrugated cartons for bulk shipping" },
  { name: "Leafline Containers", place: "Nashik", offer: "Areca leaf plates and bowls" },
];

export const ENQUIRY =
  "Hi Neha, I run Saffron Box, a cloud kitchen in Pune. We need around 2,000 food-grade boxes a month. Could you share options and a sample?";

export const REPLY = "Hi Arjun, yes, 2,000 a month works for us. I can send samples on Monday. Which sizes do you use?";

/** Scene 6: one person, both sides. */
export const ARJUN_OFFERS = ["Tiffin subscriptions for offices", "Catering for events up to 200 guests", "Bulk orders for parties"];
export const ARJUN_NEEDS = ["A food packaging supplier", "A website designer", "Commercial kitchen equipment", "Event services for a launch"];

/** Scene 7: the many ways people connect. */
export const CONNECTIONS = {
  supplier: {
    label: "Business ↔ Supplier",
    need: "A restaurant needs packaging",
    offer: "A manufacturer offers packaging solutions",
  },
  tutor: {
    label: "Family ↔ Professional",
    need: "Looking for a maths tutor for Class 8, evenings, near Kothrud.",
    offer: "I teach maths for Class 6 to 10. Evening batches, home or online.",
  },
  office: {
    label: "Company ↔ Property owner",
    need: "Office for 35 people, close to a metro station",
    specs: [
      ["Area", "2,000 sq ft"],
      ["Desks", "Up to 40"],
      ["Where", "Baner, Pune"],
      ["Ready", "Immediately"],
    ],
  },
  tech: {
    label: "Startup ↔ Technical expert",
    need: "A backend developer for three months",
    skills: ["APIs", "Databases", "Payments", "Cloud setup"],
  },
  production: {
    label: "Brand ↔ Manufacturer",
    need: "A first run of 500 kurtas",
    offer: "Small-batch garment production",
  },
  local: {
    label: "Customer ↔ Local business",
    need: "Silk fabric for a wedding outfit",
    offer: "Handloom silks, cut to order",
  },
};

/** Scene 8: everyone, zoomed out. A 4 × 4 mosaic; the middle four (Arjun, Neha and their work) come first. */
export const MOSAIC: { photo: string; pos?: string; tag: string }[] = [
  { photo: "/people/ananya.jpg", tag: "Individuals" },
  { photo: "/v4/shop.jpg", pos: "60% 40%", tag: "Small businesses" },
  { photo: "/people/imran.jpg", tag: "Service providers" },
  { photo: "/v4/startup.jpg", tag: "Startups" },
  { photo: "/people/sunita.jpg", tag: "Customers" },
  { photo: "/people/arjun.jpg", tag: "Arjun · looking" },
  { photo: "/people/priya.jpg", tag: "Neha · offering" },
  { photo: "/v4/family.jpg", tag: "Families" },
  { photo: "/v4/teacher.jpg", pos: "55% 25%", tag: "Professionals" },
  { photo: "/v4/kitchen.jpg", tag: "Restaurants" },
  { photo: "/v4/packaging.jpg", tag: "Manufacturers" },
  { photo: "/scenes/use-conference.jpg", tag: "Organisations" },
  { photo: "/scenes/use-garments.jpg", tag: "Suppliers" },
  { photo: "/people/karan.jpg", tag: "Students" },
  { photo: "/v4/developer.jpg", pos: "60% 40%", tag: "Experts" },
  { photo: "/v4/fabric.jpg", pos: "60% 50%", tag: "Shops" },
];
