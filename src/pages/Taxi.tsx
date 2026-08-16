import { useState } from 'react';
import { Car, Users, MapPin, Clock, Send, CheckCircle, Route } from 'lucide-react';
import { VEHICLES, POPULAR_ROUTES, IMAGES, BUSINESS } from '@/data';
import SectionHeader from '@/components/SectionHeader';

export default function Taxi() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    date: '',
    vehicle: VEHICLES[0].name,
    guests: '1',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Invalid number';
    if (!form.pickup.trim()) e.pickup = 'Required';
    if (!form.drop.trim()) e.drop = 'Required';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    console.log('Taxi booking:', form);
    setSubmitted(true);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.taxiService} alt="Taxi service" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 to-forest-900/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
            Taxi Service & Vehicle Rentals
          </h1>
          <p className="text-forest-100 text-lg max-w-2xl mx-auto">
            Reliable, comfortable rides for sightseeing, airport pickup, safari trips & more.
          </p>
        </div>
      </section>

      {/* Vehicle Fleet */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Fleet"
            title="Choose Your Vehicle"
            subtitle="From budget sedans to spacious vans — we have the right vehicle for every group size and need."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VEHICLES.map((vehicle) => (
              <div key={vehicle.id} className="card group">
                <div className="relative h-44 overflow-hidden bg-forest-100">
                  <img
                    src={IMAGES[vehicle.image]}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-forest-800">
                    {vehicle.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-forest-500 mb-2">
                    <Users className="w-4 h-4" />
                    {vehicle.type}
                  </div>
                  <p className="text-xs text-forest-400 mb-3">{vehicle.bestFor}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-display text-xl font-bold text-sunset-600">
                        ₹{vehicle.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-forest-400">/day</span>
                    </div>
                    <a
                      href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                        `Hi, I'd like to book a ${vehicle.name} for my Dandeli trip.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-sunset-600 hover:text-sunset-700"
                    >
                      Book →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 lg:py-20 bg-forest-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Popular Routes"
            title="Common Routes & Pricing"
            subtitle="Estimated pricing for popular routes. Final price may vary based on road conditions and season."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_ROUTES.map((route, i) => (
              <div key={i} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-forest-100 flex items-center justify-center">
                    <Route className="w-5 h-5 text-forest-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-800 text-sm">{route.from}</p>
                    <p className="text-xs text-forest-400">↓ {route.distance}</p>
                    <p className="font-semibold text-forest-800 text-sm">{route.to}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-xs text-forest-500">Starting from</span>
                  <span className="font-bold text-sunset-600">{route.estPrice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="container-page">
          <div className="max-w-2xl mx-auto">
            <SectionHeader
              eyebrow="Book a Ride"
              title="Taxi Booking Form"
              subtitle="Fill in your trip details and we'll confirm your booking via WhatsApp or phone call."
            />

            {submitted ? (
              <div className="card p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-display font-bold text-xl text-forest-800 mb-2">
                  Booking Request Sent!
                </h3>
                <p className="text-forest-500 text-sm mb-6">
                  Thank you, {form.name}! We'll call you at {form.phone} to confirm your
                  {form.pickup} → {form.drop} trip.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      pickup: '',
                      drop: '',
                      date: '',
                      vehicle: VEHICLES[0].name,
                      guests: '1',
                    });
                  }}
                  className="btn-secondary"
                >
                  Book Another Ride
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 lg:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Enter name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-field"
                      placeholder="10-digit number"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      <MapPin className="w-3.5 h-3.5 inline mr-1" />
                      Pickup Location *
                    </label>
                    <input
                      type="text"
                      value={form.pickup}
                      onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                      className="input-field"
                      placeholder="e.g. Hubli Airport"
                    />
                    {errors.pickup && <p className="text-red-500 text-xs mt-1">{errors.pickup}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      <MapPin className="w-3.5 h-3.5 inline mr-1" />
                      Drop Location *
                    </label>
                    <input
                      type="text"
                      value={form.drop}
                      onChange={(e) => setForm({ ...form, drop: e.target.value })}
                      className="input-field"
                      placeholder="e.g. Dandeli Homestay"
                    />
                    {errors.drop && <p className="text-red-500 text-xs mt-1">{errors.drop}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      <Clock className="w-3.5 h-3.5 inline mr-1" />
                      Date *
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="input-field"
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      <Car className="w-3.5 h-3.5 inline mr-1" />
                      Vehicle
                    </label>
                    <select
                      value={form.vehicle}
                      onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                      className="input-field"
                    >
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      <Users className="w-3.5 h-3.5 inline mr-1" />
                      Guests
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="input-field"
                    >
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full">
                  <Send className="w-4 h-4" />
                  Send Booking Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
