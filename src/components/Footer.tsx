import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Clock } from 'lucide-react';
import { BUSINESS, NAV_LINKS, SERVICES } from '@/data';

type FooterProps = {
  onNavigate: (page: string) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-sunset-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">W</span>
              </div>
              <div>
                <span className="block font-display font-bold text-white text-lg leading-tight">
                  Wild Horse
                </span>
                <span className="block text-sunset-300 text-xs">Dandeli</span>
              </div>
            </div>
            <p className="text-sm text-forest-300 leading-relaxed mb-4">
              {BUSINESS.tagline}. Serving travelers since {BUSINESS.established} with
              premium homestays, adventure activities, and reliable taxi service.
            </p>
            <div className="flex gap-3">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-800 hover:bg-sunset-500 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-800 hover:bg-sunset-500 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-forest-800 hover:bg-sunset-500 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-forest-300 hover:text-sunset-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onNavigate(service.id)}
                    className="text-sm text-forest-300 hover:text-sunset-300 transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-forest-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-sunset-400" />
                <span>{BUSINESS.location}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-forest-300">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-sunset-400" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="hover:text-sunset-300 transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </li>
              {BUSINESS.phones.map((phone) => (
                <li key={phone.number} className="flex items-start gap-2 text-sm text-forest-300">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-sunset-400" />
                  <a
                    href={`tel:${phone.number}`}
                    className="hover:text-sunset-300 transition-colors"
                  >
                    {phone.number}{' '}
                    <span className="text-forest-500">({phone.label})</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2 text-sm text-forest-300">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-sunset-400" />
                <span>Open 24/7 — Always ready to help</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-forest-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-forest-400">
            &copy; {new Date().getFullYear()} {BUSINESS.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-forest-400">
            {BUSINESS.rating}★ on Google · {BUSINESS.happyTravelers} happy travelers
          </p>
        </div>
      </div>
    </footer>
  );
}
