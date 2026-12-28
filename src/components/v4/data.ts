/**
 * Content for the landing page. Everyone named here is illustrative: the photos are stock photos
 * (see public/v4/CREDITS.md) and the people, businesses, ratings and reviews are made up.
 */

/** Where Nexora starts. Change the launch market here. */
export const LAUNCH = {
  line: "Starting in Pune with food businesses and their suppliers",
  why: "Kitchens, restaurants and food brands in Pune depend on packaging, ingredients, equipment and skilled people every week. We start there, get it right, then add more trades and cities.",
};

export const AUDIENCES = [
  { name: "Businesses", who: "Cloud kitchens, restaurants, bakeries", find: "Packaging, ingredients, equipment", offer: "Catering, bulk orders, tiffin plans", cta: "Join as a business" },
  { name: "Professionals", who: "Chefs, designers, technicians", find: "Kitchens that need your skill", offer: "Menus, branding, equipment repair", cta: "Join as a professional" },
  { name: "Suppliers", who: "Manufacturers and wholesalers", find: "Steady business buyers", offer: "Boxes, ingredients, machinery", cta: "Join as a supplier" },
  { name: "Individuals", who: "Households and event hosts", find: "Caterers and home bakers nearby", offer: "Home-cooked food and baking", cta: "Join as an individual" },
] as const;

export const PROFILE = {
  offerings: [
    { name: "Food-grade boxes", detail: "Five sizes" },
    { name: "Containers", detail: "Leak-resistant" },
    { name: "Paper bags", detail: "Custom printing" },
  ],
  requirements: ["Kraft paper supplier, monthly", "Transport partner for Mumbai deliveries", "A designer for a product catalogue"],
  reviews: [
    { by: "Saffron Box, Pune", stars: "5.0", text: "Samples arrived on time and the lids actually hold. Reordered twice." },
    { by: "A bakery in Aundh", stars: "4.5", text: "Good print quality. Delivery took a day longer than promised." },
  ],
};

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
  { title: "Reviews the details", text: "Verification, reviews, batch sizes, delivery." },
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
  { name: "Kulkarni Packworks", place: "Chakan, Pune", offer: "Food-grade boxes, containers and paper bags", photo: "/v4/packaging.jpg", rating: "4.8", verified: true },
  { name: "Shree Corrugators", place: "Bhosari, Pune", offer: "Corrugated cartons for bulk shipping", rating: "4.4", verified: true },
  { name: "Leafline Containers", place: "Nashik", offer: "Areca leaf plates and bowls", rating: "4.2", verified: false },
];

export const ENQUIRY =
  "Hi Neha, I run Saffron Box, a cloud kitchen in Pune. We need around 2,000 food-grade boxes a month. Could you share options and a sample?";

export const REPLY = "Hi Arjun, yes, 2,000 a month works for us. I can send samples on Monday. Which sizes do you use?";

/** Scene 6: one person, both sides. */
export const ARJUN_OFFERS = ["Tiffin subscriptions for offices", "Catering for events up to 200 guests", "Bulk orders for parties"];
export const ARJUN_NEEDS = ["A food packaging supplier", "A website designer", "Commercial kitchen equipment", "Event services for a launch"];
