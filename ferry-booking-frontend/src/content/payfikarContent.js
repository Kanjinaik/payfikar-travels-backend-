export const payfikarImages = [
  "/assets/payfikar1.png",
  "/assets/payfikar2.png",
  "/assets/payfikar3.png",
  "/assets/payfikar4.png",
  "/assets/payfikar5.png",
  "/assets/payfikar6.png",
  "/assets/payfikar7.png",
];

export const brand = {
  name: "Payfikar Travels",
  shortName: "Payfikar",
  tagline: "Coastal travel and route booking",
  heroTitle: "Leave the road behind with Payfikar Travels",
  heroSubtitle:
    "Fast booking, clean design, and a calm travel experience from the first click to boarding.",
  ctaPrimary: "Book Now",
  ctaSecondary: "Explore Fleet",
  phone: "7989175850",
  email: "support@payfikartravels.com",
  address:
    "Plot no 30, Abhyudaya Nagar Colony, Vanasthalipuram, Hyderabad, TG-500070",
};

export const defaultRoutes = [
  {
    from: "Mumbai",
    to: "Mandwa",
    duration: "60 mins",
    startingFare: "From Rs 390",
    note: "Ro-Ro and walk-on travel with smooth boarding support",
  },
  {
    from: "Mandwa",
    to: "Mumbai",
    duration: "60 mins",
    startingFare: "From Rs 390",
    note: "Flexible departures with vehicle and passenger options",
  },
  {
    from: "Mumbai",
    to: "Alibaug",
    duration: "75 mins",
    startingFare: "From Rs 450",
    note: "A smooth weekend gateway route with curated assistance",
  },
];

export const homeHighlights = [
  {
    title: "Booking flow",
    description:
      "A simple online reservation experience for passengers, families, and vehicle travelers.",
  },
  {
    title: "Comfort-first journeys",
    description:
      "Designed around lounge-style travel, scenic crossings, and smooth boarding support.",
  },
  {
    title: "Trusted route planning",
    description:
      "Clear route details, quick search, and dependable options for coastal getaways.",
  },
  {
    title: "Vehicle-friendly travel",
    description:
      "Bring bikes and cars with route-aware booking options built into the journey flow.",
  },
];

export const servicePillars = [
  {
    title: "Fast reservations",
    description:
      "Choose your route, passenger count, and vehicle type without fighting a crowded form.",
  },
  {
    title: "Seamless boarding support",
    description:
      "Travel details, booking visibility, and support touchpoints that reduce confusion before departure.",
  },
  {
    title: "Scenic coastal comfort",
    description:
      "A visual-first travel experience designed for modern coastal travelers.",
  },
];

export const fleetCards = [
  {
    id: 1,
    name: "Payfikar Horizon",
    image: payfikarImages[0],
    capacity: "200 passengers",
    speed: "High-speed boarding experience",
    description:
      "An efficient vessel layout tailored for regular travelers and quick weekend crossings.",
    features: ["Climate-controlled seating", "Open sea views", "Vehicle access", "Family zones"],
  },
  {
    id: 2,
    name: "Payfikar Breeze",
    image: payfikarImages[1],
    capacity: "180 passengers",
    speed: "Balanced comfort and turnaround",
    description:
      "Built for travelers who want calm interiors, dependable schedules, and a polished look.",
    features: ["Lounge seating", "Quick boarding", "Clean interiors", "Travel support desk"],
  },
  {
    id: 3,
    name: "Payfikar Coastline",
    image: payfikarImages[2],
    capacity: "Vehicle and passenger mix",
    speed: "Ro-Ro focused service",
    description:
      "A flexible route option for mixed travel plans that include family groups, bikes, and cars.",
    features: ["Vehicle loading", "Wide deck access", "Crew assistance", "Comfort seating"],
  },
  {
    id: 4,
    name: "Payfikar Vista",
    image: payfikarImages[3],
    capacity: "Passenger-focused layout",
    speed: "Smooth travel experience",
    description:
      "A visual and comfort-led experience for travelers who want a more polished journey.",
    features: ["Comfort cabin feel", "Photo-friendly views", "Priority support", "Modern design"],
  },
];

export const exploreCards = [
  {
    name: "Mandwa Arrival",
    image: payfikarImages[4],
    description:
      "A short sea escape with access to beaches, weekend stays, and road links into Alibaug.",
    tags: ["Weekend escape", "Quick arrival", "Scenic sea route"],
  },
  {
    name: "Mumbai Departure",
    image: payfikarImages[5],
    description:
      "Start your journey from the city and move into a quieter coastal travel rhythm within the hour.",
    tags: ["City to coast", "Fast departure", "Gateway route"],
  },
  {
    name: "Payfikar Journey",
    image: payfikarImages[6],
    description:
      "A brand-led travel experience that feels curated from homepage to arrival point.",
    tags: ["Payfikar design", "Comfort travel", "Route support"],
  },
];

export const faqItems = [
  {
    question: "How do I book with Payfikar Travels?",
    answer:
      "Choose your route, travel date, passenger count, and vehicle option on the booking page, then continue to confirm your reservation.",
  },
  {
    question: "Can I travel with a bike or car?",
    answer:
      "Yes. Payfikar Travels supports vehicle-inclusive bookings, and the booking form includes dedicated vehicle selections.",
  },
  {
    question: "Do I need an account before booking?",
    answer:
      "You can browse freely, but you need to sign in before completing a booking so your reservation is linked to your account.",
  },
  {
    question: "What if a route is not available?",
    answer:
      "If no matching ferry is found for the selected route, the site will prompt you to choose another available route or date.",
  },
  {
    question: "Will I see my bookings later?",
    answer:
      "Yes. Your reservations are available in the My Bookings page after login so you can review status and travel details.",
  },
  {
    question: "How can I contact support?",
    answer:
      "Use the Payfikar Travels contact details shown in the footer and FAQ page for booking help and route guidance.",
  },
];

export const formatRouteLabel = (routeValue = "") =>
  String(routeValue).replace(/\s*->\s*/g, " -> ").trim();

export const parseRoute = (routeValue = "") => {
  const [from = "", to = ""] = formatRouteLabel(routeValue)
    .split("->")
    .map((item) => item.trim());

  return { from, to };
};
