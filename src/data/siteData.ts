export const CLIENT = {
  brandName: 'Dandeli Wild Horse',
  gbpFullName: 'Dandeli Wild Horse – Taxi, Homestay & Adventure Tours',
  directoryName: 'Wild Horse Taxi Service & Homestay Booking · Dandeli',
  homestayName: 'River Inn Homestay',
  tagline: 'Sleep Under Stories',
  ownerName: 'Arun Kumar Anand H',
  phoneDisplay: '+91 94830 68577',
  phoneRaw: '+919483068577',
  whatsappNumber: '919483068577',
  addressShort: 'Bailpar, Near Kali River Bridge, Dandeli 581325',
  addressFull:
    'No. 1, River Inn Homestay, Bailpar, Near Kali River Bridge, Haliyal Road, Dandeli, Uttara Kannada, Karnataka – 581325',
  coordinates: { lat: 15.2361, lng: 74.6173 },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=River+Inn+Homestay+Bailpar+Near+Kali+River+Bridge+Haliyal+Road+Dandeli+581325',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Bailpar,Near+Kali+River+Bridge,Haliyal+Road,Dandeli,Karnataka+581325&t=&z=14&ie=UTF8&iwloc=&output=embed',
  hoursPrimary: 'Mon, Tue, Thu – Sun: Open 24 Hours',
  hoursWednesdayNote:
    'Wednesday: Scheduled office closure (Pre-booked stays & WhatsApp cab dispatch available on confirmation)',
  rating: '5.0',
  reviewCountLabel: '11+ Verified 5.0★ Reviews (Google Maps & Justdial)',
  heroVideoSrc: '', // Optional: place a <3MB muted MP4 at /media/hero-loop.mp4
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLIENT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface StayItem {
  id: string;
  index: string;
  name: string;
  category: string;
  location: string;
  price: string;
  priceUnit: string;
  image: string;
  capacity: string;
  highlights: string[];
  description: string;
}

export const STAYS_SHOWCASE: StayItem[] = [
  {
    id: 'river-inn-homestay',
    index: '01',
    name: 'River Inn Homestay',
    category: 'Signature Sanctuary · Bailpar',
    location: 'Near Kali River Bridge, Haliyal Rd',
    price: '₹1,800',
    priceUnit: '/ person · 1N/2D + Meals',
    image: '/media/river-inn-twilight.webp',
    capacity: 'Couples, Families & Groups (2–24 Guests)',
    highlights: ['Lantern-Lit Lawn', 'Homestyle Malnad Meals', 'Steps from Kali Bridge'],
    description:
      'Our flagship red-brick & ivory homestay cradled against the Western Ghats foothills. Wake to hornbill calls, dine under warm pathway globes, and launch straight into Kali River adventures.',
  },
  {
    id: 'canopy-forest-cottages',
    index: '02',
    name: 'Canopy Forest Cottages',
    category: 'Jungle Retreat · Sanctuary Edge',
    location: 'Dandeli Teak Canopy Corridor',
    price: '₹2,499',
    priceUnit: '/ person · All-Inclusive',
    image: '/media/forest-cottages.webp',
    capacity: 'Private Cottages & Elevated Decks',
    highlights: ['Private Verandahs', 'Swimming Pool', 'Night Bonfire'],
    description:
      'Terracotta cottages and elevated two-storey balconies tucked beneath towering teak trees—ideal for families and groups seeking raw jungle stillness with warm modern comfort.',
  },
  {
    id: 'emerald-pool-villas',
    index: '03',
    name: 'Emerald Courtyard Resorts',
    category: 'Curated Partner Resorts',
    location: 'Kali River & Palm Plantations',
    price: '₹2,999',
    priceUnit: '/ person · Stay + 3 Meals',
    image: '/media/courtyard-dusk.webp',
    capacity: 'Luxury AC Rooms & Pool Villas',
    highlights: ['Evening Pool Courtyard', 'Indoor/Outdoor Games', 'Direct River Transfers'],
    description:
      'Palm-fringed stone walkways, dusk-lit pools, and airy luxury rooms handpicked by Arun Kumar for effortless weekend escapes, honeymoons, and corporate offsites.',
  },
  {
    id: 'riverside-starlit-camping',
    index: '04',
    name: 'Starlit Jungle Camping',
    category: 'Tents, Bonfire & Adventure',
    location: 'Kali Valley Clearing',
    price: '₹1,499',
    priceUnit: '/ person · Groups & Students',
    image: '/media/bonfire-night.webp',
    capacity: 'Student, College & Corporate Groups (6–60)',
    highlights: ['Stone Pit Bonfire', '5 Water Activities', 'Music & Starry Skies'],
    description:
      'Sleep under unpolluted Western Ghats constellations beside a crackling forest bonfire—tailored for college batches, trek clubs, and adventure-first friend groups.',
  },
  {
    id: 'outstation-backwater-tours',
    index: '05',
    name: 'Coast & Backwater Escapes',
    category: 'Curated Outstation Tours',
    location: 'Goa · Gokarna · Murdeshwar · Munnar',
    price: 'Custom',
    priceUnit: 'Private Cab + Stay Desk',
    image: '/media/outstation-houseboat.webp',
    capacity: 'Door-to-Door Multi-Day Itineraries',
    highlights: ['Chauffeur-Driven AC Cabs', 'Verified Partner Stays', 'Rail/Flight Desk'],
    description:
      'Extend your Dandeli story to Gokarna beaches, Goa sunsets, Murdeshwar temples, Ooty hills, or Kerala backwater houseboats with one trusted local travel desk.',
  },
];

export interface TourChapter {
  id: string;
  step: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  metrics: { label: string; value: string }[];
  note: string;
}

export const IMMERSIVE_TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'arrival',
    step: '01',
    label: 'TWILIGHT ARRIVAL',
    title: 'River Inn Homestay, Bailpar',
    subtitle:
      'Step off Haliyal Road just moments from the Kali River Bridge into a warm red-brick sanctuary framed by misty green hills and soft golden pathway lamps.',
    image: '/media/river-inn-twilight.webp',
    metrics: [
      { label: 'Location', value: 'Bailpar, Dandeli' },
      { label: 'Kali Bridge', value: '2 Mins Away' },
      { label: 'Check-In', value: 'Flexible 24/7' },
    ],
    note: 'Personally hosted by Arun Kumar Anand H',
  },
  {
    id: 'courtyard',
    step: '02',
    label: 'DUSK COURTYARD & POOL',
    title: 'Lantern Walks & Golden Waters',
    subtitle:
      'Unwind after white-water rapids in our bamboo-framed resort pools—lounging beneath coconut palms as dusk settles into deep emerald stillness.',
    image: '/media/sunset-pool.webp',
    metrics: [
      { label: 'Pool Access', value: 'Sunrise – Dusk' },
      { label: 'Dining', value: 'Malnad Buffet' },
      { label: 'Setting', value: 'Bamboo & Palms' },
    ],
    note: 'Clean, family-friendly partner resorts & homestay lawns',
  },
  {
    id: 'canopy',
    step: '03',
    label: 'ELEVATED LIVING',
    title: 'Canopy Cottages & Upper Balconies',
    subtitle:
      'Wake up to mist drifting through ancient forest canopies from elevated timber-trimmed balconies designed for unhurried morning coffee.',
    image: '/media/canopy-villas.webp',
    metrics: [
      { label: 'Rooms', value: 'AC & Forest View' },
      { label: 'Group Size', value: '2 to 40+ Guests' },
      { label: 'Wi-Fi & Power', value: 'Backup Ready' },
    ],
    note: 'Curated stays vetted personally for hygiene & warmth',
  },
  {
    id: 'dawn-river',
    step: '04',
    label: 'DAWN ON THE KALI',
    title: 'Where the Mist Meets the River',
    subtitle:
      'Before the town wakes, glide silently across mirror-calm water in a traditional woven coracle as golden Western Ghats sunbeams pierce the forest valley.',
    image: '/media/coracle-serene.webp',
    metrics: [
      { label: 'Water Sports', value: '7+ Activities' },
      { label: 'Rafting Season', value: 'Oct – May' },
      { label: 'Pickup', value: 'Doorstep Cab' },
    ],
    note: 'Direct transport from your stay to every river & jungle trail',
  },
];

export interface ExperienceTile {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  seasonNote?: string;
  duration: string;
  span: 'large' | 'tall' | 'wide' | 'normal';
  iconName: 'waves' | 'compass' | 'flame' | 'binoculars' | 'wind' | 'mountain';
}

export const EXPERIENCES_BENTO: ExperienceTile[] = [
  {
    id: 'white-water-rafting',
    tag: 'SIGNATURE ADRENALINE',
    title: 'Kali River White-Water Rafting',
    description:
      'Navigate Grade II & III emerald rapids through untouched canyon bends. Choose Short (1.5 km), Mid (5 km), or Long (9.5 km) runs guided by certified river captains.',
    image: '/media/rafting-kali.webp',
    seasonNote: 'Seasonal: Oct – May (Monsoon guests enjoy safaris, trekking & coracles)',
    duration: '1.5 – 3 Hours',
    span: 'large',
    iconName: 'waves',
  },
  {
    id: 'jungle-safari',
    tag: 'KALI TIGER RESERVE',
    title: 'Jungle Safari & Hornbill Trails',
    description:
      'Spot Malabar Pied & Great Hornbills among 300+ recorded species, black panthers, spotted deer, and Malabar giant squirrels inside Dandeli Wildlife Sanctuary.',
    image: '/media/safari-hornbill.webp',
    seasonNote: 'Open Year-Round (Dawn & Dusk Jeep Slots)',
    duration: '3 Hours',
    span: 'tall',
    iconName: 'binoculars',
  },
  {
    id: 'coracle-jacuzzi',
    tag: 'SLOW RIVER MAGIC',
    title: 'Coracle Rides, Kayaking & Natural Jacuzzi',
    description:
      'Spin gently in traditional coracles, paddle solo kayaks, float inside Kali River’s natural rock-pool jacuzzi, or try waterball zorbing.',
    image: '/media/coracle-serene.webp',
    duration: 'Half Day Combo',
    span: 'normal',
    iconName: 'compass',
  },
  {
    id: 'bonfire-nights',
    tag: 'NIGHTFALL RITUALS',
    title: 'Bonfire Nights & Farm Malnad Breakfast',
    description:
      'Gather around stone-pit embers under star-strewn forest skies, followed by slow mornings with steaming filter coffee and authentic Uttara Kannada farm breakfasts.',
    image: '/media/bonfire-night.webp',
    duration: 'Included in Stays',
    span: 'normal',
    iconName: 'flame',
  },
  {
    id: 'zipline-trekking',
    tag: 'CANOPY THRILLS',
    title: 'Ziplining & Forest Trekking',
    description:
      'Soar across emerald forest ridges on guided ziplines and hike secret trails up Shiroli Peak and ancient limestone Kavala & Ulavi Caves.',
    image: '/media/zipline-sky.webp',
    duration: '2 – 4 Hours',
    span: 'normal',
    iconName: 'wind',
  },
  {
    id: 'supa-backwaters',
    tag: 'GOLDEN HOUR EXPEDITION',
    title: 'Supa Dam, Syntheri Rocks & Nagoda Backwaters',
    description:
      'Explore towering monolithic granite formations, sweeping reservoir horizons, the Hanging Bridge, Crocodile Park, and Honey Park in our private sightseeing cabs.',
    image: '/media/supa-backwaters.webp',
    duration: 'Full Sightseeing Circuit',
    span: 'wide',
    iconName: 'mountain',
  },
];

export interface PackageTier {
  id: string;
  badge: string;
  title: string;
  duration: string;
  price: string;
  unit: string;
  featured?: boolean;
  seasonalNote: string;
  inclusions: string[];
  waMessage: string;
}

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'day-outing',
    badge: 'QUICK ESCAPE',
    title: 'Day Outing Adventure',
    duration: '9:00 AM – 5:30 PM',
    price: '₹1,299',
    unit: 'per person',
    seasonalNote: 'Available year-round · Ideal for Goa / Hubli day trippers',
    inclusions: [
      'Welcome drink, Buffet Lunch & Hi-Tea',
      'Kayaking, Coracle Ride & River Boating',
      'Natural Jacuzzi Bath & River Swimming',
      'Swimming Pool, Rain Dance & Indoor Games',
      'Optional add-on: Zipline & Sightseeing Cab',
    ],
    waMessage:
      'Hi Arun / Dandeli Wild Horse! I would like an instant quote for the Day Outing Adventure Package (starting ₹1,299/person).',
  },
  {
    id: 'signature-1n2d',
    badge: 'MOST POPULAR',
    title: '1N / 2D Stay + Rafting + Sightseeing',
    duration: '1 Night · 2 Days All-Inclusive',
    price: '₹2,499',
    unit: 'per person',
    featured: true,
    seasonalNote: 'White-Water Rafting runs Oct – May (Monsoon swaps to Jungle Safari + Coracle + Trek)',
    inclusions: [
      'River Inn Homestay / Jungle Resort / Cottage Stay',
      '3 Unlimited Buffet Meals (Malnad Veg & Non-Veg)',
      'Kali River Rafting + Kayaking + Boating + Natural Jacuzzi',
      'Evening Bonfire, Music & Forest Walk',
      'Guided Sightseeing: Syntheri Rocks, Supa Dam & Crocodile Park',
    ],
    waMessage:
      'Hi Arun / Dandeli Wild Horse! Please share availability and pricing for the 1N/2D All-Inclusive Stay + Rafting Package.',
  },
  {
    id: 'grand-2n3d',
    badge: 'COMPLETE EXPEDITION',
    title: '2N / 3D Wilderness, Safari & Private Cab',
    duration: '2 Nights · 3 Days Curated',
    price: '₹4,799',
    unit: 'per person',
    seasonalNote: 'Best for families, couples & corporate teams (4+ guests)',
    inclusions: [
      '2 Nights in Luxury Cottage or Pool Resort',
      '6 Buffet Meals + Evening Tea & Campfire Snacks',
      'Kali Tiger Reserve Open-Jeep Jungle Safari & Birdwatching',
      'Mid/Long Rafting Run + Zipline + Full Water Sports Combo',
      'Dedicated Wild Horse Cab for Kavala Caves, Shiroli Peak & Backwaters',
    ],
    waMessage:
      'Hi Arun / Dandeli Wild Horse! I want to book the 2N/3D Wilderness, Safari & Private Cab Package.',
  },
];

export interface FleetVehicle {
  id: string;
  name: string;
  seats: string;
  role: string;
  image: string;
  features: string[];
  rateTag: string;
}

export const TAXI_FLEET: FleetVehicle[] = [
  {
    id: 'swift-dzire',
    name: 'Maruti Suzuki Swift Dzire',
    seats: '4 + 1 Guests · AC Sedan',
    role: 'Couples, Airport Pickups & Local Dandeli Sightseeing',
    image: '/media/arun-dzire-front.webp',
    features: ['KA 17 C 5037 Verified Tourist Permit', 'Chilled AC & Clean Interiors', '24/7 Hubli / Goa / Belgaum Pickups'],
    rateTag: 'From ₹2,200 / day',
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova MPV',
    seats: '6 / 7 + 1 Guests · Spacious Comfort',
    role: 'Family Outstation Tours & Highway Transfers',
    image: '/media/fleet-innova.webp',
    features: ['Plush Captain/Bench Seating', 'Large Luggage Carrier', 'Ideal for Goa, Gokarna, Munnar & Ooty'],
    rateTag: 'From ₹3,400 / day',
  },
  {
    id: 'mahindra-bolero',
    name: 'Mahindra Bolero Rugged SUV',
    seats: '7 + 1 Guests · High Ground Clearance',
    role: 'Forest Trails, Backwaters, Caves & Group Transfers',
    image: '/media/fleet-bolero.webp',
    features: ['Built for Western Ghats Terrain', 'Roof Luggage Rack', 'Perfect for Syntheri, Kavala & Shiroli'],
    rateTag: 'From ₹3,000 / day',
  },
];

export interface TariffRow {
  route: string;
  distance: string;
  sedan: string;
  suvInnova: string;
  note: string;
}

export const TAXI_TARIFFS: TariffRow[] = [
  {
    route: 'Dandeli Local Full-Day Sightseeing',
    distance: '80 – 100 km',
    sedan: '₹2,200',
    suvInnova: '₹3,200',
    note: 'Syntheri Rocks, Supa Dam, Crocodile Park, Hanging Bridge & Backwaters',
  },
  {
    route: 'Hubli Airport / Railway Station ↔ Dandeli',
    distance: '~72 km (1.5 hrs)',
    sedan: '₹2,400',
    suvInnova: '₹3,400',
    note: 'One-way pickup or drop · Flight & train delayed-wait friendly',
  },
  {
    route: 'Belgaum Airport / Station ↔ Dandeli',
    distance: '~95 km (2 hrs)',
    sedan: '₹2,800',
    suvInnova: '₹3,900',
    note: 'Direct resort doorstep drop at Bailpar or any Dandeli stay',
  },
  {
    route: 'Goa (Madgaon / Mopa / Panaji) ↔ Dandeli',
    distance: '~115 km (2.5–3 hrs)',
    sedan: '₹3,600',
    suvInnova: '₹4,900',
    note: 'Scenic Mollem / Anmod Ghat route · Round-trip discounts available',
  },
  {
    route: 'Gokarna / Murdeshwar / Munnar / Ooty Tours',
    distance: 'Multi-Day Custom',
    sedan: '₹14 / km',
    suvInnova: '₹18 / km',
    note: 'Outstation domestic packages + Bus, Rail, Flight & Hotel booking desk',
  },
];

export interface MapPin {
  id: string;
  name: string;
  category: string;
  x: number; // SVG coordinate 0-1000
  y: number; // SVG coordinate 0-580
  distance: string;
  highlight: string;
  image: string;
  isHQ?: boolean;
}

export const DANDELI_MAP_PINS: MapPin[] = [
  {
    id: 'river-inn-hq',
    name: 'River Inn Homestay (Wild Horse HQ)',
    category: 'Basecamp · Bailpar',
    x: 495,
    y: 285,
    distance: '0 km · Haliyal Road, Near Kali Bridge',
    highlight:
      'Your home under the stars—red-brick sanctuary, lantern-lit garden, instant cab dispatch & trip concierge by Arun Kumar.',
    image: '/media/river-inn-twilight.webp',
    isHQ: true,
  },
  {
    id: 'ganeshgudi-rafting',
    name: 'Kali River Rafting (Ganeshgudi)',
    category: 'Water Adventure · Oct–May',
    x: 248,
    y: 232,
    distance: '18 km · 30 mins by Cab',
    highlight:
      'Grade II–III emerald rapids fed by Supa Reservoir, with kayaking, natural rock jacuzzi, and riverside coracles.',
    image: '/media/rafting-kali.webp',
  },
  {
    id: 'supa-nagoda',
    name: 'Supa Dam & Nagoda Backwaters',
    category: 'Scenic Reservoir & Sunsets',
    x: 192,
    y: 356,
    distance: '22 km · 35 mins by Cab',
    highlight:
      'Expansive Western Ghats backwaters framed by forested hills—unforgettable golden-hour photo stop.',
    image: '/media/supa-backwaters.webp',
  },
  {
    id: 'syntheri-rocks',
    name: 'Syntheri Rocks',
    category: 'Monolithic Granite Canyon',
    x: 688,
    y: 446,
    distance: '28 km · 45 mins by Cab',
    highlight:
      'A dramatic 300-foot volcanic monolith carved by the Kaneri River deep inside Dandeli’s dense reserve forest.',
    image: '/media/hero-kali-valley.webp',
  },
  {
    id: 'wildlife-sanctuary',
    name: 'Kali Tiger Reserve & Shiroli Peak',
    category: 'Jungle Safari & 300+ Birds',
    x: 342,
    y: 122,
    distance: '24 km · Early Dawn Safari',
    highlight:
      'Open-jeep forest safaris, Malabar Pied Hornbill sightings, and the highest panoramic sunset peak in Uttara Kannada.',
    image: '/media/safari-hornbill.webp',
  },
  {
    id: 'kavala-ulavi',
    name: 'Kavala & Ulavi Caves',
    category: 'Ancient Limestone Trails',
    x: 416,
    y: 468,
    distance: '25 km · Trek + Bolero Access',
    highlight:
      'Prehistoric stalactite caverns hidden beneath forest steps—best paired with our rugged Bolero sightseeing tour.',
    image: '/media/forest-cottages.webp',
  },
  {
    id: 'crocodile-hanging-bridge',
    name: 'Hanging Bridge, Crocodile & Honey Park',
    category: 'Family Sightseeing Circuit',
    x: 642,
    y: 235,
    distance: '4 km · 10 mins from River Inn',
    highlight:
      'Bask in marsh crocodile sightings along Kali riverbanks, walk the Moulangi Hanging Bridge, and taste raw forest honey.',
    image: '/media/coracle-serene.webp',
  },
];

export const MILESTONE_STATS = [
  {
    id: 'rating',
    value: 5.0,
    decimals: 1,
    suffix: '★',
    label: 'Google & Justdial Rating',
    sub: 'Unblemished 5.0★ reputation for honesty & warmth',
  },
  {
    id: 'guests',
    value: 2400,
    decimals: 0,
    suffix: '+',
    label: 'Guests Guided Through Dandeli',
    sub: 'Families, couples, corporate & college groups',
  },
  {
    id: 'stays',
    value: 18,
    decimals: 0,
    suffix: '+',
    label: 'Handpicked Stays & Resorts',
    sub: 'From River Inn Bailpar to jungle canopy villas',
  },
  {
    id: 'availability',
    value: 24,
    decimals: 0,
    suffix: '/7',
    label: 'Taxi & Local Concierge',
    sub: 'Hubli, Goa, Belgaum pickups & instant WhatsApp help',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  headlineQuote: string;
  author: string;
  origin: string;
  platform: 'Google Maps' | 'Justdial';
  packageTag: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    headlineQuote:
      '“Arun made Dandeli feel like visiting family—our Hubli pickup, River Inn stay, and Kali rafting ran like clockwork.”',
    quote:
      'Booked our entire 2-night family trip through Dandeli Wild Horse. Arun Kumar picked us up on time from Hubli station in a spotless car, arranged a peaceful twilight stay at River Inn Homestay, and gave genuine local suggestions without any tourist traps.',
    author: 'Karthik & Priya Menon',
    origin: 'Bengaluru · Family of 6',
    platform: 'Google Maps',
    packageTag: '1N/2D Stay + Hubli Cab + Rafting',
    rating: 5,
  },
  {
    id: 't2',
    headlineQuote:
      '“Best local taxi & adventure organizer in Dandeli. Transparent rates, zero hidden charges, and unforgettable coracle mornings.”',
    quote:
      'We traveled from Goa with 10 friends. Wild Horse arranged our Bolero & Innova transfers, jungle cottages, bonfire night, and early morning coracle ride plus Syntheri Rocks sightseeing. Super friendly service and super reliable reservations.',
    author: 'Rohan Deshmukh',
    origin: 'Pune · Friends Group',
    platform: 'Justdial',
    packageTag: 'Group Camping + Bolero Sightseeing',
    rating: 5,
  },
  {
    id: 't3',
    headlineQuote:
      '“From hornbill sightings at dawn to warm Malnad meals at dusk—every single recommendation hit the mark.”',
    quote:
      'If you are unsure which Dandeli resort to pick, just WhatsApp Arun. He matched us with a gorgeous pool villa, organized our Kali Tiger Reserve safari slot, and even helped book our return train tickets. Easily deserves all 5 stars.',
    author: 'Sneha Kulkarni',
    origin: 'Hyderabad · Couple Getaway',
    platform: 'Google Maps',
    packageTag: '2N/3D Pool Villa + Jungle Safari',
    rating: 5,
  },
  {
    id: 't4',
    headlineQuote:
      '“Safe, punctual night driving through the ghats and the cleanest homestay near Kali River Bridge.”',
    quote:
      'We arrived late at Belgaum airport and needed a reliable midnight transfer to Dandeli. Arun’s driver waited patiently despite our flight delay and dropped us safely at River Inn Homestay in Bailpar. True 24-hour hospitality.',
    author: 'Vikramaditya Rao',
    origin: 'Mumbai · Corporate Retreat',
    platform: 'Justdial',
    packageTag: 'Belgaum Airport Transfer + River Inn',
    rating: 5,
  },
];
