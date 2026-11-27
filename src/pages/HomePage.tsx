import { ArrowRight, Check, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { STORE_CONFIG } from '../config/storeConfig';
import { CatalogFilterCategory, ColorOption, PageRoute, Product } from '../types/shop';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: PageRoute, presetCategory?: CatalogFilterCategory) => void;
  onOrderProduct: (product: Product, color: ColorOption, quantity?: number) => void;
  onSelectProduct: (product: Product, initialColor: ColorOption) => void;
}

export function HomePage({
  products,
  onNavigate,
  onOrderProduct,
  onSelectProduct,
}: HomePageProps) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 3);

  return (
    <div>
      {/* 1. Bannière principale (Storefront Hero) */}
      <section className="relative w-full min-h-[540px] lg:min-h-[640px] flex items-end overflow-hidden bg-[#2D1F17]">
        <img
          src={STORE_CONFIG.heroImage}
          alt="Foulard en soie champagne Dar Ziyouf porté dans un riad marocain"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241710]/85 via-[#241710]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#241710]/70 via-[#241710]/25 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm tracking-[0.14em] uppercase text-[#E6CE9E] font-medium">
              Maison de foulards · El Kelaâ des Sraghna, Maroc
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF8F4] leading-[1.08] text-balance">
              {STORE_CONFIG.slogan}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#EAE1D3] leading-relaxed max-w-xl">
              Soie de Médine, mousseline aérienne, modal satiné et voiles brodés
              sélectionnés avec soin pour sublimer chaque tenue, livrés partout
              au Maroc.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collection', 'Tous')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-medium bg-[#B48A4E] text-[#FAF8F4] hover:bg-[#9C743C] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
              >
                <span>Découvrir notre collection</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('nouveautes', 'Nouveautés')}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-medium text-[#FAF8F4] border border-[#FAF8F4]/40 hover:bg-[#FAF8F4]/10 rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Voir les nouveautés</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Meilleures ventes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5DDD0]">
          <div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
              Sélection plébiscitée
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#3A281E]">
              Meilleures ventes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('collection', 'Meilleures ventes')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3A281E] hover:text-[#936E38] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>Tout voir</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrderProduct={onOrderProduct}
              onSelectProduct={onSelectProduct}
              quickBuyLabel="Achat rapide"
            />
          ))}
        </div>
      </section>

      {/* 3. Nouveautés */}
      <section className="bg-[#F3EEE6]/70 border-y border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5DDD0]">
            <div>
              <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
                Derniers arrivages
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#3A281E]">
                Nouveautés de la saison
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('nouveautes', 'Nouveautés')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#3A281E] hover:text-[#936E38] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <span>Explorer les nouveautés</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOrderProduct={onOrderProduct}
                onSelectProduct={onSelectProduct}
                quickBuyLabel="Achat rapide"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Qualité, élégance & style */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#F3EEE6] border border-[#E5DDD0] rounded-sm overflow-hidden">
            <img
              src={STORE_CONFIG.atelierImage}
              alt="Sélection de tissus nobles en soie, modal et coton pour les foulards Dar Ziyouf"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-72 sm:h-96 lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
              Qualité &amp; Savoir-faire
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#3A281E] leading-tight text-balance">
              L’art du foulard pensé pour le confort et la distinction
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#6E5A4F] leading-relaxed">
              Chez Dar Ziyouf, chaque foulard est choisi pour la noblesse de sa
              fibre, la tenue de son drapé et la délicatesse de ses nuances. De
              nos pièces quotidiennes respirantes aux voiles brodés pour vos
              grandes occasions, nous veillons à chaque détail.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-[#E5DDD0]">
              <div className="flex items-start gap-3.5">
                <Check
                  className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#3A281E]">
                    Tissus sélectionnés &amp; opaques
                  </h3>
                  <p className="text-sm text-[#6E5A4F]">
                    Soie de Médine, modal satiné, coton froissé et mousseline
                    douce adaptés au climat marocain.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Truck
                  className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#3A281E]">
                    Livraison partout au Maroc
                  </h3>
                  <p className="text-sm text-[#6E5A4F]">
                    Livraison gratuite ({STORE_CONFIG.localElKelaaShippingMad} MAD) à
                    El Kelaâ des Sraghna et à {STORE_CONFIG.standardShippingMad} MAD
                    partout ailleurs au Maroc, sous 24h à 72h.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck
                  className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#3A281E]">
                    Commande directe &amp; paiement à la livraison
                  </h3>
                  <p className="text-sm text-[#6E5A4F]">
                    Commandez simplement via notre formulaire ou sur WhatsApp
                    avec accompagnement personnalisé.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('apropos')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer"
              >
                <span>Découvrir notre histoire</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6E5A4F]">
                <MapPin className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
                {STORE_CONFIG.city}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
