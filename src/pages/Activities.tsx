import { useState } from 'react';
import { Clock, Star, Check, ArrowRight, Zap } from 'lucide-react';
import { ACTIVITIES, PACKAGES, IMAGES } from '@/data';
import SectionHeader from '@/components/SectionHeader';
import BookingModal from '@/components/BookingModal';

type ActivitiesProps = {
  onNavigate: (page: string) => void;
};

export default function Activities({ onNavigate }: ActivitiesProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<string | undefined>(undefined);

  const openModal = (name?: string) => {
    setSelectedActivity(name ? `Activity: ${name}` : undefined);
    setBookingOpen(true);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.adventureActivities} alt="Adventure activities" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 to-forest-900/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
            Activities & Packages
          </h1>
          <p className="text-forest-100 text-lg max-w-2xl mx-auto">
            River rafting, jungle safari, kayaking, zipline & more — experience the thrill of Dandeli.
          </p>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Individual Activities"
            title="Pick Your Adventure"
            subtitle="Choose from a range of thrilling activities on the Kali River and in the Dandeli jungle."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVITIES.map((activity) => (
              <div key={activity.id} className="card group flex flex-col">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={IMAGES[activity.image]}
                    alt={activity.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-sunset-500 text-white font-bold px-3 py-1.5 rounded-full shadow-lg text-sm">
                    ₹{activity.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-lg text-forest-800 mb-1">
                    {activity.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-forest-500 mb-3">
                    <Clock className="w-4 h-4" />
                    {activity.duration}
                  </div>
                  <p className="text-sm text-forest-500 leading-relaxed mb-4 flex-1">
                    {activity.description}
                  </p>
                  <button
                    onClick={() => openModal(activity.name)}
                    className="btn-primary w-full"
                  >
                    Book This
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 lg:py-24 bg-forest-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Best Value"
            title="Adventure Packages"
            subtitle="Save more with our bundled packages — stay, activities, meals, and transport all included."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`card group relative flex flex-col ${
                  pkg.popular ? 'ring-2 ring-sunset-500 lg:scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sunset-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    POPULAR
                  </div>
                )}

                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src={IMAGES[pkg.image]}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-xl text-forest-800 mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-forest-500 mb-4">Best for: {pkg.bestFor}</p>

                  <div className="mb-5">
                    <span className="font-display text-3xl font-bold text-sunset-600">
                      ₹{pkg.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-forest-400"> /person</span>
                  </div>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-forest-600">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openModal(pkg.name)}
                    className={`w-full ${pkg.popular ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    <Zap className="w-4 h-4" />
                    Book Package
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-forest-500 text-sm mb-4">
              Want a custom package? We can tailor any trip to your needs.
            </p>
            <button onClick={() => onNavigate('contact')} className="btn-secondary">
              Contact Us for Custom Plans
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        title="Book Activity / Package"
        defaultService={selectedActivity}
      />
    </div>
  );
}
