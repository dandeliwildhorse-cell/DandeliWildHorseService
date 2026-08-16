import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, BUSINESS } from '@/data';

type NavbarProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
};

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-forest-900/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container-page flex items-center justify-between">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-full bg-sunset-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-white font-display font-bold text-lg">W</span>
            </div>
            <div className="text-left">
              <span className="block font-display font-bold text-white text-lg leading-tight">
                Wild Horse
              </span>
              <span className="block text-sunset-300 text-xs leading-tight">
                Dandeli
              </span>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  currentPage === link.id
                    ? 'bg-sunset-500 text-white shadow-md'
                    : 'text-forest-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS.phones[1].number}`}
              className="flex items-center gap-2 text-forest-100 hover:text-sunset-300 transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS.phones[1].number}
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div className="absolute inset-0 bg-forest-950/80 backdrop-blur-sm" />
          <div
            className="absolute top-0 right-0 bottom-0 w-72 bg-forest-900 shadow-2xl p-6 pt-20 animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all duration-200 ${
                    currentPage === link.id
                      ? 'bg-sunset-500 text-white'
                      : 'text-forest-100 hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-4 pt-4 border-t border-forest-700">
                <a
                  href={`tel:${BUSINESS.phones[1].number}`}
                  className="flex items-center gap-2 text-forest-100 hover:text-sunset-300 transition-colors text-sm font-medium px-4 py-2"
                >
                  <Phone className="w-4 h-4" />
                  {BUSINESS.phones[1].number}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
