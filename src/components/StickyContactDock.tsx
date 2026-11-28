import { MessageCircle, Phone } from 'lucide-react';
import { CLIENT, buildWhatsAppUrl } from '../data/siteData';

export function StickyContactDock() {
  const waHref = buildWhatsAppUrl(
    'Hi Arun / Dandeli Wild Horse! I am exploring your website and would love an instant quote for Dandeli stays, activities, or a taxi cab.'
  );

  return (
    <div
      aria-label="Instant Contact Bar"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-[#D4A857]/40 bg-[#0B0F0E]/88 p-1.5 shadow-[0_16px_45px_rgba(0,0,0,0.75)] backdrop-blur-xl"
    >
      <a
        href={`tel:${CLIENT.phoneRaw}`}
        aria-label={`Call ${CLIENT.brandName} at ${CLIENT.phoneDisplay}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A857]/30 bg-[#0F3D32]/65 text-[#F4EFE6] transition-all duration-300 hover:border-[#D4A857] hover:bg-[#0F3D32] hover:text-[#D4A857]"
        title={`Call ${CLIENT.phoneDisplay}`}
      >
        <Phone className="h-4 w-4" />
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 rounded-full bg-[#D4A857] py-2.5 pl-4 pr-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0F0E] transition-all duration-300 hover:bg-[#E8C988] hover:shadow-goldGlow"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F3D32] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0F3D32]" />
        </span>
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Quote</span>
        <span className="sm:hidden">Chat</span>
      </a>
    </div>
  );
}
