import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle, ExternalLink } from 'lucide-react';
import { BUSINESS } from '@/data';
import SectionHeader from '@/components/SectionHeader';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Please enter a valid 10-digit phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email';
    if (!form.message.trim()) e.message = 'Please enter a message';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    console.log('Contact form:', form);
    setSubmitted(true);
  };

  const whatsappLink = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Hi Wild Horse! I have a question about my Dandeli trip."
  )}`;

  return (
    <div>
      {/* Page Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={BUSINESS.mapUrl} alt="Contact" className="w-full h-full object-cover bg-forest-800" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 to-forest-900/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mb-3">
            Get in Touch
          </h1>
          <p className="text-forest-100 text-lg max-w-2xl mx-auto">
            Have questions? Want to book? We're available 24/7 — call, WhatsApp, or send us a message.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="container-page">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone.number}
                href={`tel:${phone.number}`}
                className="card p-6 text-center group hover:border-sunset-300"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center mx-auto mb-3 group-hover:bg-sunset-500 transition-colors">
                  <Phone className="w-6 h-6 text-forest-600 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xs text-forest-400 mb-1">{phone.label}</p>
                <p className="font-display font-bold text-forest-800">{phone.number}</p>
              </a>
            ))}
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full sm:w-auto">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a href={`tel:${BUSINESS.phones[0].number}`} className="btn-primary w-full sm:w-auto">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>

          {/* Contact Form + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <SectionHeader
                eyebrow="Send a Message"
                title="Contact Form"
                center={false}
              />

              {submitted ? (
                <div className="card p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-forest-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-forest-500 text-sm mb-6">
                    Thank you, {form.name}! We'll get back to you at {form.phone} or{' '}
                    {form.email || 'your phone'} as soon as possible.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-6 lg:p-8 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <div>
                      <label className="block text-sm font-medium text-forest-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-field"
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-forest-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-field resize-none"
                      rows={5}
                      placeholder="Tell us about your trip plans or ask any questions..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <SectionHeader
                eyebrow="Reach Us"
                title="Contact Information"
                center={false}
              />

              <div className="space-y-4">
                <div className="card p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-forest-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-forest-800 mb-1">Address</h4>
                    <p className="text-sm text-forest-500">{BUSINESS.location}</p>
                    <a
                      href={BUSINESS.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-sunset-600 hover:text-sunset-700 mt-1 font-medium"
                    >
                      View on Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="card p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sunset-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-sunset-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-forest-800 mb-1">Email</h4>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="text-sm text-forest-500 hover:text-sunset-600 transition-colors break-all"
                    >
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="card p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-forest-600" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-forest-800 mb-1">Business Hours</h4>
                    <p className="text-sm text-forest-500">Open 24/7 — Always ready to help</p>
                    <p className="text-xs text-forest-400 mt-1">
                      Bookings, support, and emergency assistance available round the clock.
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  title="Wild Horse Dandeli Location"
                  src={BUSINESS.mapEmbed}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
