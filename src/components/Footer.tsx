import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CatalogFilterCategory, PageRoute } from '../types/shop';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageRoute, presetCategory?: CatalogFilterCategory) => void;
  onOpenCatalogManager: () => void;
}

export function Footer({ onNavigate, onOpenCatalogManager }: FooterProps) {
  const go = (page: PageRoute, cat?: CatalogFilterCategory) => {
    onNavigate(page, cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D1F17] text-[#EAE1D3] border-t border-[#4A3326]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1 : Brand & Presentation */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-display text-3xl font-semibold tracking-wide text-[#FAF8F4] block">
              {STORE_CONFIG.brandName}
            </span>
            <p className="text-sm text-[#CFC4B4] leading-relaxed max-w-sm">
              Boutique marocaine spécialisée dans les foulards élégants, hijabs
              et voiles raffinés à El Kelaâ des Sraghna. Qualité, douceur des
              matières et livraison partout au Maroc.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Dar Ziyouf"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#4F372A] hover:border-[#B48A4E] text-[#EAE1D3] rounded-sm transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Dar Ziyouf"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#4F372A] hover:border-[#B48A4E] text-[#EAE1D3] rounded-sm transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Dar Ziyouf"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#4F372A] hover:border-[#B48A4E] text-[#EAE1D3] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2 : Liens rapides */}
          <div className="lg:col-span-2">
            <h3 className="text-xs tracking-[0.12em] uppercase font-semibold text-[#D9BE8F]">
              Liens rapides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('accueil')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Tous')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('nouveautes', 'Nouveautés')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Nouveautés
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('apropos')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 : Catégories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.12em] uppercase font-semibold text-[#D9BE8F]">
              Catégories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Foulards classiques')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Foulards classiques
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Foulards élégants')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Foulards élégants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Hijabs')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Hijabs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Meilleures ventes')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Meilleures ventes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('collection', 'Accessoires')}
                  className="text-[#CFC4B4] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                >
                  Accessoires
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 : Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.12em] uppercase font-semibold text-[#D9BE8F]">
              Informations de contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#CFC4B4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9BE8F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{STORE_CONFIG.addressLine}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#D9BE8F] shrink-0" aria-hidden="true" />
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F4] tabular-nums"
                >
                  {STORE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9BE8F] shrink-0" aria-hidden="true" />
                <a href={STORE_CONFIG.phoneHref} className="hover:text-[#FAF8F4] tabular-nums">
                  {STORE_CONFIG.phoneNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9BE8F] shrink-0" aria-hidden="true" />
                <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-[#FAF8F4]">
                  {STORE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#4A3326] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFB2A0]">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. Tous droits réservés.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go('cgv')}
              className="hover:text-[#FAF8F4] transition-colors cursor-pointer"
            >
              Conditions générales de vente
            </button>
            <button
              type="button"
              onClick={() => go('confidentialite')}
              className="hover:text-[#FAF8F4] transition-colors cursor-pointer"
            >
              Politique de confidentialité
            </button>
            <button
              type="button"
              onClick={onOpenCatalogManager}
              className="text-[#D9BE8F] hover:text-[#FAF8F4] transition-colors cursor-pointer"
            >
              Gestion du catalogue
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
