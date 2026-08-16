import { Award, Users, MapPin, Heart, Target, Eye, TreePine, Star } from 'lucide-react';
import { BUSINESS, IMAGES, SERVICES } from '@/data';
import SectionHeader from '@/components/SectionHeader';

type AboutProps = {
  onNavigate: (page: string) => void;
};

export default function About({ onNavigate }: AboutProps) {
  const stats = [
    { icon: Award, value: BUSINESS.yearsExperience, label: 'Years of Experience' },
    { icon: Users, value: BUSINESS.happyTravelers, label: 'Happy Travelers' },
    { icon: Star, value: `${BUSINESS.rating}★`, label: 'Google Rating' },
    { icon: MapPin, value: '50+', label: 'Destinations Covered' },
  ];

  return (
    <div>
      {/* Page Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.gallery3} alt="About Wild Horse" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 to-forest-900/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
            About Wild Horse
          </h1>
          <p className="text-forest-100 text-lg max-w-2xl mx-auto">
            {BUSINESS.tagline}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24 bg-stone-50">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-semibold uppercase tracking-wider mb-3 text-sunset-600">
                Our Story
              </span>
              <h2 className="section-title mb-6">
                Born in Dandeli, Built for Adventure
              </h2>
              <div className="space-y-4 text-forest-600 leading-relaxed">
                <p>
                  Wild Horse was founded in {BUSINESS.established} by a group of passionate
                  locals who grew up exploring the forests, rivers, and mountains of Dandeli.
                  What started as a small homestay operation has grown into a complete travel
                  service — offering homestays, adventure activities, taxi service, and
                  sightseeing tours.
                </p>
                <p>
                  Over the past {BUSINESS.yearsExperience}, we've welcomed over{' '}
                  {BUSINESS.happyTravelers} travelers from across India and beyond. Our deep
                  local knowledge means we can show you the hidden waterfalls, the best rafting
                  spots, and the quietest trails that most visitors never see.
                </p>
                <p>
                  We're not a big corporate agency — we're a family-run business that treats
                  every guest like a friend. When you book with Wild Horse, you're not just
                  getting a room or a ride. You're getting a team that genuinely cares about
                  making your Dandeli experience unforgettable.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <button onClick={() => onNavigate('contact')} className="btn-primary">
                  Get in Touch
                </button>
                <button onClick={() => onNavigate('homestays')} className="btn-secondary">
                  View Our Stays
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src={IMAGES.gallery1}
                    alt="Dandeli forest"
                    className="rounded-2xl shadow-lg w-full h-56 object-cover"
                  />
                  <img
                    src={IMAGES.activity2}
                    alt="Jungle safari"
                    className="rounded-2xl shadow-lg w-full h-40 object-cover"
                  />
                </div>
                <div className="space-y-4 pt-8">
                  <img
                    src={IMAGES.homestay3}
                    alt="Homestay"
                    className="rounded-2xl shadow-lg w-full h-40 object-cover"
                  />
                  <img
                    src={IMAGES.activity1}
                    alt="River rafting"
                    className="rounded-2xl shadow-lg w-full h-56 object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-sunset-500 text-white rounded-2xl p-4 shadow-xl">
                <p className="font-display text-2xl font-bold">{BUSINESS.yearsExperience}</p>
                <p className="text-xs text-sunset-50">of excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-forest-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={IMAGES.gallery2} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative container-page">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-sunset-500/20 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-7 h-7 text-sunset-400" />
                  </div>
                  <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-forest-200 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-stone-50">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8">
              <div className="w-14 h-14 rounded-2xl bg-forest-100 flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-forest-600" />
              </div>
              <h3 className="font-display font-bold text-xl text-forest-800 mb-3">
                Our Mission
              </h3>
              <p className="text-forest-600 leading-relaxed">
                To make Dandeli's incredible wilderness accessible to everyone — from budget
                backpackers to luxury travelers — while supporting the local community and
                preserving the natural environment we love.
              </p>
            </div>
            <div className="card p-8">
              <div className="w-14 h-14 rounded-2xl bg-sunset-100 flex items-center justify-center mb-4">
                <Eye className="w-7 h-7 text-sunset-600" />
              </div>
              <h3 className="font-display font-bold text-xl text-forest-800 mb-3">
                Our Vision
              </h3>
              <p className="text-forest-600 leading-relaxed">
                To be Dandeli's most trusted travel partner — known for authentic local
                experiences, honest pricing, and a personal touch that turns first-time
                visitors into lifelong friends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 lg:py-20 bg-forest-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Services"
            title="What We Do"
            subtitle="Everything you need for a perfect Dandeli trip, all in one place."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="card group cursor-pointer" onClick={() => onNavigate(service.id)}>
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={IMAGES[service.image]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-forest-800 mb-1">{service.title}</h3>
                  <p className="text-xs text-forest-500 line-clamp-2">{service.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-forest-900">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-sunset-500/20 flex items-center justify-center mx-auto mb-4">
                <TreePine className="w-7 h-7 text-sunset-400" />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">Local Roots</h3>
              <p className="text-sm text-forest-200">
                We're born and raised in Dandeli — our knowledge comes from a lifetime of living here.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-sunset-500/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-sunset-400" />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">Personal Care</h3>
              <p className="text-sm text-forest-200">
                Every guest is treated like family. We go the extra mile to make sure you're happy.
              </p>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-sunset-500/20 flex items-center justify-center mx-auto mb-4">
                <Award className="w-7 h-7 text-sunset-400" />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">Trusted Service</h3>
              <p className="text-sm text-forest-200">
                {BUSINESS.happyTravelers} travelers and a {BUSINESS.rating} rating can't be wrong — we deliver what we promise.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
