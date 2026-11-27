import { FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { PageRoute } from '../types/shop';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenOrderForm: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Accueil', page: 'accueil' },
  { label: 'Collection', page: 'collection' },
  { label: 'Nouveautés', page: 'nouveautes' },
  { label: 'À propos', page: 'apropos' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ currentPage, onNavigate, onOpenOrderForm }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1 : Brand wordmark (single text element) */}
        <button
          type="button"
          onClick={() => handleNavClick('accueil')}
          className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#3A281E] hover:text-[#936E38] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48A4E]"
        >
          {STORE_CONFIG.brandName}
        </button>

        {/* Zone 2 : Navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`relative py-2 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48A4E] ${
                  isActive
                    ? 'text-[#3A281E]'
                    : 'text-[#6E5A4F] hover:text-[#3A281E]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0.5 h-[1.5px] bg-[#B48A4E] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3 : Primary action (Formulaire de commande) + Mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOrderForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
          >
            <FileText className="w-4 h-4 text-[#D9BE8F]" aria-hidden="true" />
            <span>Commander</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#3A281E] hover:bg-[#F3EEE6] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B48A4E]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="md:hidden bg-[#FAF8F4] border-t border-[#E5DDD0] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`w-full text-left px-3 py-3 min-h-[44px] text-sm font-medium rounded-sm transition-colors flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#F3EEE6] text-[#3A281E]'
                    : 'text-[#6E5A4F] hover:bg-[#F3EEE6]/60 hover:text-[#3A281E]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs text-[#936E38]">Page active</span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
