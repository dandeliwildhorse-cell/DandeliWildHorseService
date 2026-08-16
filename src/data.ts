export const BUSINESS = {
  name: 'Wild Horse',
  fullName: 'Wild Horse - Dandeli',
  tagline: "Your Gateway to Dandeli's Wild Adventures",
  established: 2014,
  yearsExperience: '10+ years',
  location: 'Dandeli, Karnataka, India',
  rating: 4.9,
  happyTravelers: '5000+',
  email: 'dandeliwildhorse@gmail.com',
  phones: [
    { number: '9483068577', label: 'Primary / WhatsApp', purpose: 'whatsapp' },
    { number: '6362289733', label: 'Booking', purpose: 'call' },
    { number: '9538453339', label: 'Support', purpose: 'call' },
    { number: '8088835891', label: 'Emergency', purpose: 'call' },
  ],
  whatsappNumber: '919483068577',
  mapUrl: 'https://maps.app.goo.gl/Hmv3cq1mZehGiPRR8',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3074.8!2d74.6!3d15.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDI0JzAwLjAiTiA3NMKwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export type ImageKey =
  | 'hero'
  | 'taxiService'
  | 'homestayBooking'
  | 'adventureActivities'
  | 'homestay1'
  | 'homestay2'
  | 'homestay3'
  | 'homestay4'
  | 'homestay5'
  | 'activity1'
  | 'activity2'
  | 'activity3'
  | 'activity4'
  | 'activity5'
  | 'activity6'
  | 'gallery1'
  | 'gallery2'
  | 'gallery3'
  | 'gallery4'
  | 'gallery5';

export const IMAGES: Record<string, string> = {
  hero: 'https://cdn.postimage.me/2026/08/15/1000002114.md.jpg',
  taxiService: 'https://cdn.postimage.me/2026/08/15/1000002115.md.jpg',
  homestayBooking: 'https://cdn.postimage.me/2026/08/15/1000002116.md.jpg',
  adventureActivities: 'https://cdn.postimage.me/2026/08/15/1000002118.md.jpg',
  homestay1: 'https://cdn.postimage.me/2026/08/15/1000002123.md.jpg',
  homestay2: 'https://cdn.postimage.me/2026/08/15/1000002124.md.jpg',
  homestay3: 'https://cdn.postimage.me/2026/08/15/1000002125.md.jpg',
  homestay4: 'https://cdn.postimage.me/2026/08/15/1000002126.md.jpg',
  homestay5: 'https://cdn.postimage.me/2026/08/15/1000002127.md.jpg',
  activity1: 'https://cdn.postimage.me/2026/08/15/1000002128.md.jpg',
  activity2: 'https://cdn.postimage.me/2026/08/15/1000002130.md.jpg',
  activity3: 'https://cdn.postimage.me/2026/08/15/1000002131.md.jpg',
  activity4: 'https://cdn.postimage.me/2026/08/15/1000002134.md.jpg',
  activity5: 'https://cdn.postimage.me/2026/08/15/1000002138.md.jpg',
  activity6: 'https://cdn.postimage.me/2026/08/15/1000002139.md.jpg',
  gallery1: 'https://cdn.postimage.me/2026/08/15/1000002140.md.jpg',
  gallery2: 'https://cdn.postimage.me/2026/08/15/1000002141.md.jpg',
  gallery3: 'https://cdn.postimage.me/2026/08/15/1000002142.md.jpg',
  gallery4: 'https://cdn.postimage.me/2026/08/15/1000002144.md.jpg',
  gallery5: 'https://cdn.postimage.me/2026/08/15/1000002145.md.jpg',
};

export const SERVICES = [
  {
    id: 'homestays',
    title: 'Jungle Stay & Resorts',
    shortDesc: 'Cozy cottages, luxury rooms, pool, bonfire & restaurant — all surrounded by Dandeli wilderness.',
    icon: 'home',
    image: 'homestayBooking',
  },
  {
    id: 'activities',
    title: 'River Rafting & Water Sports',
    shortDesc: 'Kali River rafting, kayaking, coracle rides, jacuzzi & zipline — thrill on the wild river.',
    icon: 'waves',
    image: 'adventureActivities',
  },
  {
    id: 'taxi',
    title: 'Vehicle Rentals & Taxi',
    shortDesc: 'Bolero, Swift Dzire, Innova & Tempo Traveller for sightseeing, pickup & safari trips.',
    icon: 'car',
    image: 'taxiService',
  },
  {
    id: 'sightseeing',
    title: 'Sightseeing Tours',
    shortDesc: "Syntheri Rocks, Ulavi Temple, Crocodile Park, Supa Dam — explore Dandeli's best spots.",
    icon: 'map',
    image: 'gallery1',
  },
];

export const HOMESTAYS = [
  {
    id: 'hs1',
    name: 'Wild Horse Jungle Cottage',
    price: 2500,
    image: 'homestay1',
    gallery: ['homestay1', 'homestay2', 'gallery1'],
    amenities: ['WiFi', 'AC', 'Meals Included', 'Bonfire', 'Parking'],
    maxGuests: 4,
    description: 'A cozy jungle cottage nestled in the heart of Dandeli forest. Wake up to birdsong and enjoy a bonfire under the stars.',
  },
  {
    id: 'hs2',
    name: 'Riverside Luxury Room',
    price: 3500,
    image: 'homestay2',
    gallery: ['homestay2', 'homestay3', 'gallery2'],
    amenities: ['WiFi', 'AC', 'Meals Included', 'River View', 'Pool Access'],
    maxGuests: 6,
    description: 'Luxury rooms with stunning river views. Perfect for families looking for comfort and adventure in equal measure.',
  },
  {
    id: 'hs3',
    name: 'Wild Horse Deluxe Villa',
    price: 5000,
    image: 'homestay3',
    gallery: ['homestay3', 'homestay4', 'gallery3'],
    amenities: ['WiFi', 'AC', 'Meals Included', 'Pool', 'Bonfire', 'Pickup'],
    maxGuests: 8,
    description: 'Our premium villa with private pool, bonfire area, and complimentary pickup. The complete Dandeli experience.',
  },
  {
    id: 'hs4',
    name: 'Forest View Homestay',
    price: 2000,
    image: 'homestay4',
    gallery: ['homestay4', 'homestay5', 'gallery4'],
    amenities: ['WiFi', 'Meals Included', 'Bonfire', 'Parking'],
    maxGuests: 4,
    description: 'Budget-friendly homestay with direct forest views. Simple, clean, and surrounded by nature.',
  },
  {
    id: 'hs5',
    name: 'Adventure Camp Stay',
    price: 1800,
    image: 'homestay5',
    gallery: ['homestay5', 'homestay1', 'gallery5'],
    amenities: ['Meals Included', 'Bonfire', 'Trekking Access', 'Parking'],
    maxGuests: 3,
    description: 'Rustic camp stay for adventure lovers. Close to trekking trails and river activities.',
  },
  {
    id: 'hs6',
    name: 'Kali River Resort',
    price: 4500,
    image: 'homestay2',
    gallery: ['homestay2', 'gallery1', 'gallery3'],
    amenities: ['WiFi', 'AC', 'Meals Included', 'Pool', 'River View', 'Restaurant'],
    maxGuests: 6,
    description: 'Full-service resort on the banks of the Kali River. Restaurant, pool, and all water sports at your doorstep.',
  },
];

export const ACTIVITIES = [
  {
    id: 'act1',
    name: 'River Rafting (9km)',
    duration: '2-3 hours',
    price: 1200,
    image: 'activity1',
    description: 'Thrilling 9km white water rafting on the Kali River. Professional guides and safety gear included.',
  },
  {
    id: 'act2',
    name: 'Jungle Safari',
    duration: '3 hours',
    price: 800,
    image: 'activity2',
    description: 'Jeep safari through Dandeli Wildlife Sanctuary. Spot leopards, black panthers, and exotic birds.',
  },
  {
    id: 'act3',
    name: 'Coracle Ride',
    duration: '1 hour',
    price: 500,
    image: 'activity3',
    description: 'Traditional round boat ride on the Kali River. A peaceful and unique way to explore the river.',
  },
  {
    id: 'act4',
    name: 'Kayaking',
    duration: '1-2 hours',
    price: 600,
    image: 'activity4',
    description: 'Paddle through calm river waters surrounded by dense forest. Perfect for beginners and pros alike.',
  },
  {
    id: 'act5',
    name: 'Zipline Adventure',
    duration: '30 mins',
    price: 400,
    image: 'activity5',
    description: 'Soar across the river on our thrilling zipline. An adrenaline rush with stunning forest views.',
  },
  {
    id: 'act6',
    name: 'Jacuzzi Bath',
    duration: '30 mins',
    price: 300,
    image: 'activity6',
    description: 'Natural river jacuzzi experience. Relax in the bubbling natural springs of the Kali River.',
  },
];

export const PACKAGES = [
  {
    id: 'pkg1',
    name: 'Dandeli Day Trip',
    price: 2500,
    popular: false,
    includes: ['River Rafting (9km)', 'Kayaking', 'Pool Access', 'Lunch', 'Guide'],
    bestFor: 'Groups & Families',
    image: 'activity1',
  },
  {
    id: 'pkg2',
    name: 'Jungle Adventure Package',
    price: 4500,
    popular: true,
    includes: ['1-Night Stay', 'River Rafting', 'Zipline', 'Coracle Ride', 'All Meals', 'Bonfire'],
    bestFor: 'Adventure Seekers',
    image: 'homestay1',
  },
  {
    id: 'pkg3',
    name: 'Wild Horse Deluxe',
    price: 7500,
    popular: false,
    includes: ['2-Night Stay', 'All Water Sports', 'Jeep Safari', 'Sightseeing', 'All Meals', 'Pickup & Drop'],
    bestFor: 'Complete Experience',
    image: 'homestay3',
  },
];

export const VEHICLES = [
  {
    id: 'veh1',
    name: 'Mahindra Bolero',
    type: '7-Seater SUV',
    price: 3500,
    image: 'taxiService',
    bestFor: 'Safari & rough terrain',
  },
  {
    id: 'veh2',
    name: 'Swift Dzire',
    type: '4-Seater Sedan',
    price: 2500,
    image: 'taxiService',
    bestFor: 'City trips & airport pickup',
  },
  {
    id: 'veh3',
    name: 'Toyota Innova',
    type: '7-Seater MUV',
    price: 4500,
    image: 'taxiService',
    bestFor: 'Family travel & comfort',
  },
  {
    id: 'veh4',
    name: 'Tempo Traveller',
    type: '12-Seater Van',
    price: 7000,
    image: 'taxiService',
    bestFor: 'Large groups & tours',
  },
];

export const POPULAR_ROUTES = [
  { from: 'Hubli Airport', to: 'Dandeli', distance: '75 km', estPrice: '₹2,500+' },
  { from: 'Belgaum Airport', to: 'Dandeli', distance: '90 km', estPrice: '₹3,000+' },
  { from: 'Goa (Madgaon)', to: 'Dandeli', distance: '125 km', estPrice: '₹4,500+' },
  { from: 'Bangalore', to: 'Dandeli', distance: '480 km', estPrice: '₹12,000+' },
  { from: 'Dandeli', to: 'Syntheri Rocks', distance: '35 km', estPrice: '₹1,500+' },
  { from: 'Dandeli', to: 'Dudhsagar Falls', distance: '95 km', estPrice: '₹3,500+' },
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh K.',
    city: 'Bangalore',
    rating: 5,
    text: 'Amazing experience! The rafting was thrilling and the homestay was very comfortable. Wild Horse team took care of everything from pickup to drop. Highly recommended!',
  },
  {
    name: 'Priya M.',
    city: 'Mumbai',
    rating: 5,
    text: 'Best Dandeli trip ever! The jungle cottage was beautiful and the bonfire night was magical. The team is very professional and friendly. Will come back for sure!',
  },
  {
    name: 'Anand S.',
    city: 'Hyderabad',
    rating: 5,
    text: 'Booked the Wild Horse Deluxe package and it exceeded all expectations. River rafting, jeep safari, sightseeing — everything was perfectly organized. 10/10!',
  },
  {
    name: 'Sneha R.',
    city: 'Pune',
    rating: 5,
    text: 'The coracle ride at sunset was breathtaking. Our homestay had a stunning river view. The food was delicious and homely. Thank you Wild Horse!',
  },
  {
    name: 'Vikram P.',
    city: 'Chennai',
    rating: 5,
    text: 'Great service from start to finish. The taxi pickup was on time, the stay was clean, and the activities were well-planned. Will recommend to all my friends.',
  },
];

export const GALLERY_IMAGES = [
  { src: 'gallery1', category: 'Destinations', caption: 'Dandeli Forest' },
  { src: 'gallery2', category: 'Homestays', caption: 'Jungle Cottage' },
  { src: 'gallery3', category: 'Activities', caption: 'River Adventure' },
  { src: 'gallery4', category: 'Destinations', caption: 'Syntheri Rocks' },
  { src: 'gallery5', category: 'Homestays', caption: 'Riverside Stay' },
  { src: 'homestay1', category: 'Homestays', caption: 'Cottage Room' },
  { src: 'homestay2', category: 'Homestays', caption: 'Luxury Room' },
  { src: 'homestay3', category: 'Homestays', caption: 'Deluxe Villa' },
  { src: 'activity1', category: 'Activities', caption: 'River Rafting' },
  { src: 'activity2', category: 'Activities', caption: 'Jungle Safari' },
  { src: 'activity3', category: 'Activities', caption: 'Coracle Ride' },
  { src: 'activity4', category: 'Activities', caption: 'Kayaking' },
  { src: 'activity5', category: 'Activities', caption: 'Zipline' },
  { src: 'activity6', category: 'Activities', caption: 'Jacuzzi Bath' },
  { src: 'taxiService', category: 'Vehicles', caption: 'Our Fleet' },
  { src: 'adventureActivities', category: 'Activities', caption: 'Water Sports' },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'tree',
    title: 'Local Expertise',
    desc: 'Born and raised in Dandeli — we know every hidden gem, best trail, and safest route.',
  },
  {
    icon: 'tag',
    title: 'Best Prices',
    desc: 'Direct bookings mean no middleman markup. You always get the best deal.',
  },
  {
    icon: 'clock',
    title: '24/7 Support',
    desc: 'From booking to return, our team is available round the clock for any assistance.',
  },
  {
    icon: 'shield-check',
    title: 'Verified Stays',
    desc: 'Every homestay and resort is personally inspected for quality and safety.',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'homestays', label: 'Homestays' },
  { id: 'activities', label: 'Activities' },
  { id: 'taxi', label: 'Taxi' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
