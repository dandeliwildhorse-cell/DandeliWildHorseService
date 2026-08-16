import { useState } from 'react';
import { Users, Wifi, Wind, Utensils, Flame, Car, MapPin, CheckCircle } from 'lucide-react';
import { HOMESTAYS, IMAGES } from '@/data';
import SectionHeader from '@/components/SectionHeader';
import BookingModal from '@/components/BookingModal';

const AMENITY_ICONS: Record<string, React.ElementType> = {
  WiFi: Wifi,
  AC: Wind,
  'Meals Included': Utensils,
  Bonfire: Flame,
  Parking: Car,
  'Pool Access': MapPin,
  'River View': MapPin,
  Pool: MapPin,
  Pickup: Car,
  Restaurant: Utensils,
  'Trekking Access': MapPin,
};

export default function Homestays() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedStay, setSelectedStay] = useState<string | undefined>(undefined);

  const openModal = (stayName?: string) => {
    setSelectedStay(stayName ? `Jungle Stay & Resorts - ${stayName}` : undefined);
    setBookingOpen(true);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.homestayBooking} alt="Homestays" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 to-forest-900/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
            Homestays & Resorts
          </h1>
          <p className="text-forest-100 text-lg max-w-2xl mx-auto">
            Stay in the heart of Dandeli's wilderness — from cozy jungle cottages to riverside luxury villas.
          </p>
        </div>
      </section>

      {/* Listings */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Where to Stay"
            title="Choose Your Perfect Stay"
            subtitle="All our stays include meals, bonfire access, and are personally verified for quality and safety."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {HOMESTAYS.map((stay) => (
              <div key={stay.id} className="card group flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={IMAGES[stay.image]}
                    alt={stay.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-sunset-500 text-white font-bold px-4 py-2 rounded-full shadow-lg">
                    ₹{stay.price.toLocaleString('en-IN')}
                    <span className="text-xs font-normal">/night</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-forest-900/80 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-full">
                    <Users className="w-3.5 h-3.5 inline mr-1" />
                    Up to {stay.maxGuests} guests
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-xl text-forest-800 mb-2">
                    {stay.name}
                  </h3>
                  <p className="text-sm text-forest-500 leading-relaxed mb-4">
                    {stay.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {stay.amenities.map((amenity) => {
                      const Icon = AMENITY_ICONS[amenity] || CheckCircle;
                      return (
                        <div key={amenity} className="flex items-center gap-2 text-sm text-forest-600">
                          <Icon className="w-4 h-4 text-forest-500" />
                          {amenity}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => openModal(stay.name)}
                    className="btn-primary mt-auto w-full"
                  >
                    Check Availability
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        title="Check Availability"
        defaultService={selectedStay}
      />
    </div>
  );
}
