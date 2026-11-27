import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Dar Ziyouf sur WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 h-11 sm:h-12 bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] border border-[#B48A4E]/50 rounded-full shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
    >
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#D9BE8F] shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
