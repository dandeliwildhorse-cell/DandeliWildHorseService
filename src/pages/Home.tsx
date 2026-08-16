import { useState, useEffect } from 'react';
import {
  Home as HomeIcon,
  Waves,
  Car,
  MapPin,
  Star,
  ArrowRight,
  Phone,
  MessageCircle,
  TreePine,
  Tag,
  Clock,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  SERVICES,
  HOMESTAYS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '@/data';
import SectionHeader from '@/components/SectionHeader';
import BookingModal from '@/components/BookingModal';

type HomeProps = {
  onNavigate: (page: string) => void;
};

const ICON_MAP: Record<string, React.ElementType> = {
  home: HomeIcon,
  waves: Waves,
  car: Car,
  map: MapPin,
  tree: TreePine,
  tag: Tag,
  clock: Clock,
  'shield-check': ShieldCheck,
};

export default function Home({ onNavigate }: HomeProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const featuredHomestays = HOMESTAYS.slice(0, 3);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const nextTestimonial = () => {
    setIsAutoPlay(false);
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlay(false);
    setActiveTestimonial(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const whatsappLink = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Hi Wild Horse! I'd like to book a trip to Dandeli."
  )}`;

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Dandeli forest landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-900/50 to-forest-950/80" />
        </div>

        <div className="relative z-10 container-page text-center py-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Star className="w-4 h-4 text-sunset-400 fill-sunset-400" />
            <span className="text-white text-sm font-medium">
              {BUSINESS.rating} Rating · {BUSINESS.happyTravelers} Happy Travelers
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight max-w-4xl mx-auto animate-fade-up">
            Wild Horse <span className="text-sunset-400">Dandeli</span>
          </h1>

          <p className="text-lg sm:text-xl text-forest-100 mt-4 max-w-2xl mx-auto animate-fade-up">
            {BUSINESS.tagline}
          </p>

          <p className="text-sm sm:text-base text-forest-200 mt-3 max-w-xl mx-auto animate-fade-up">
            Homestays · River Rafting · Jungle Safari · Taxi Service · Sightseeing Tours
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 animate-fade-up">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full sm:w-auto">
              <MessageCircle className="w-5 h-5" />
              Book on WhatsApp
            </a>
            <a href={`tel:${BUSINESS.phones[1].number}`} className="btn-secondary w-full sm:w-auto !bg-white/10 !text-white !border-white/30 hover:!bg-white/20">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12 text-forest-100">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-sunset-400">{BUSINESS.yearsExperience}</p>
              <p className="text-xs text-forest-200">Experience</p>
            </div>
            <div className="w-px h-10 bg-forest-700" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-sunset-400">{BUSINESS.happyTravelers}</p>
              <p className="text-xs text-forest-200">Travelers</p>
            </div>
            <div className="w-px h-10 bg-forest-700" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-sunset-400">{BUSINESS.rating}★</p>
              <p className="text-xs text-forest-200">Google Rating</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 lg:py-24 bg-stone-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="What We Offer"
            title="Your Complete Dandeli Travel Partner"
            subtitle="From jungle stays to river adventures to reliable taxi service — we handle every detail of your Dandeli trip."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon] || HomeIcon;
              return (
                <div
                  key={service.id}
                  className="card group cursor-pointer"
                  onClick={() => onNavigate(service.id)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={IMAGES[service.image]}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 w-12 h-12 rounded-xl bg-sunset-500 flex items-center justify-center shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-forest-800 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-forest-500 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(service.id);
                      }}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-sunset-600 hover:text-sunset-700 transition-colors group/link"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Homestays */}
      <section className="py-16 lg:py-24 bg-forest-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Stay With Us"
            title="Featured Homestays & Resorts"
            subtitle="Handpicked stays surrounded by Dandeli's natural beauty — from budget-friendly camps to luxury riverside villas."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHomestays.map((stay) => (
              <div key={stay.id} className="card group">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={IMAGES[stay.image]}
                    alt={stay.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-sunset-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                    ₹{stay.price.toLocaleString('en-IN')}/night
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-forest-800 mb-1">
                    {stay.name}
                  </h3>
                  <p className="text-sm text-forest-500 mb-3 line-clamp-2">
                    {stay.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {stay.amenities.slice(0, 4).map((amenity) => (
                      <span
                        key={amenity}
                        className="text-xs bg-forest-100 text-forest-700 px-2 py-1 rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                    {stay.amenities.length > 4 && (
                      <span className="text-xs bg-forest-100 text-forest-700 px-2 py-1 rounded-full">
                        +{stay.amenities.length - 4}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-forest-500">
                      Up to {stay.maxGuests} guests
                    </span>
                    <button
                      onClick={() => onNavigate('homestays')}
                      className="text-sm font-semibold text-sunset-600 hover:text-sunset-700 transition-colors"
                    >
                      Book Now →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => onNavigate('homestays')} className="btn-secondary">
              View All Homestays
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-forest-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={IMAGES.gallery1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative container-page">
          <SectionHeader
            eyebrow="Why Wild Horse"
            title="Why Travelers Choose Us"
            subtitle="A decade of local expertise, thousands of happy travelers, and a passion for making every Dandeli trip unforgettable."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.icon] || TreePine;
              return (
                <div
                  key={item.title}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-sunset-400/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-sunset-500/20 flex items-center justify-center mb-4 group-hover:bg-sunset-500 transition-colors">
                    <Icon className="w-7 h-7 text-sunset-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-forest-200 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-stone-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Happy Travelers"
            title="What Our Guests Say"
            subtitle="Real reviews from real travelers who experienced Dandeli with Wild Horse."
          />
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="card p-8 lg:p-12 text-center">
                <div className="flex items-center justify-center gap-1 mb-4">
                  {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-sunset-500 fill-sunset-500" />
                  ))}
                </div>
                <p className="text-lg lg:text-xl text-forest-700 leading-relaxed font-medium italic mb-6">
                  "{TESTIMONIALS[activeTestimonial].text}"
                </p>
                <div>
                  <p className="font-display font-bold text-forest-800">
                    {TESTIMONIALS[activeTestimonial].name}
                  </p>
                  <p className="text-sm text-forest-500">
                    {TESTIMONIALS[activeTestimonial].city}
                  </p>
                </div>
              </div>

              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-forest-600 hover:bg-forest-50 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-forest-600 hover:bg-forest-50 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsAutoPlay(false);
                    setActiveTestimonial(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeTestimonial
                      ? 'w-8 bg-sunset-500'
                      : 'w-2 bg-stone-300 hover:bg-stone-400'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-sunset-500 to-sunset-600 relative overflow-hidden">
        <div className="container-page text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready for Your Dandeli Adventure?
          </h2>
          <p className="text-sunset-50 text-lg mb-8 max-w-2xl mx-auto">
            Book now and get the best deals on homestays, activities, and taxi service.
            Our team is ready to plan your perfect trip.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => setBookingOpen(true)} className="btn-secondary !bg-white !text-sunset-600 !border-white">
              Book Now
            </button>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-secondary !bg-white/10 !text-white !border-white/30 hover:!bg-white/20">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
