import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { CatalogFilterCategory, ColorOption, Product } from '../types/shop';

interface CatalogPageProps {
  products: Product[];
  selectedCategory: CatalogFilterCategory;
  onSelectCategory: (cat: CatalogFilterCategory) => void;
  onOrderProduct: (product: Product, color: ColorOption, quantity?: number) => void;
  onSelectProduct: (product: Product, initialColor: ColorOption) => void;
  headingOverride?: string;
  subtitleOverride?: string;
}

const CATEGORIES: CatalogFilterCategory[] = [
  'Tous',
  'Foulards classiques',
  'Foulards élégants',
  'Hijabs',
  'Nouveautés',
  'Meilleures ventes',
  'Accessoires',
];

type PriceRange = 'all' | 'under-120' | '120-180' | 'over-180';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function CatalogPage({
  products,
  selectedCategory,
  onSelectCategory,
  onOrderProduct,
  onSelectProduct,
  headingOverride,
  subtitleOverride,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColorName, setSelectedColorName] = useState<string>('Toutes');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const availableColors = useMemo(() => {
    const map = new Map<string, ColorOption>();
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, c);
        }
      });
    });
    return Array.from(map.values());
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = products.filter((p) => {
      if (selectedCategory === 'Nouveautés' && !p.isNewArrival) return false;
      if (selectedCategory === 'Meilleures ventes' && !p.isBestSeller) return false;
      if (
        selectedCategory !== 'Tous' &&
        selectedCategory !== 'Nouveautés' &&
        selectedCategory !== 'Meilleures ventes' &&
        p.category !== selectedCategory
      ) {
        return false;
      }

      if (
        selectedColorName !== 'Toutes' &&
        !p.colors.some((c) => c.name === selectedColorName)
      ) {
        return false;
      }

      if (priceRange === 'under-120' && p.priceMad >= 120) return false;
      if (priceRange === '120-180' && (p.priceMad < 120 || p.priceMad > 180)) {
        return false;
      }
      if (priceRange === 'over-180' && p.priceMad <= 180) return false;

      if (query) {
        const searchable = `${p.name} ${p.description} ${p.fabric} ${p.category}`.toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceMad - b.priceMad;
      if (sortBy === 'price-desc') return b.priceMad - a.priceMad;
      if (sortBy === 'newest') return Number(b.isNewArrival) - Number(a.isNewArrival);
      return Number(b.isBestSeller) - Number(a.isBestSeller);
    });
  }, [products, selectedCategory, selectedColorName, priceRange, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'Tous' ||
    selectedColorName !== 'Toutes' ||
    priceRange !== 'all' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    onSelectCategory('Tous');
    setSelectedColorName('Toutes');
    setPriceRange('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Title */}
      <div className="pb-8 border-b border-[#E5DDD0]">
        <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
          Boutique en ligne · Dar Ziyouf
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#3A281E]">
          {headingOverride || 'Notre Collection'}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#6E5A4F]">
          {subtitleOverride ||
            'Foulards classiques, foulards élégants, hijabs respirants et accessoires assortis. Livraison rapide partout au Maroc.'}
        </p>
      </div>

      {/* Category Segmented Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrer par catégorie">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#3A281E] text-[#FAF8F4] border-[#3A281E]'
                  : 'bg-[#FAF8F4] text-[#6E5A4F] border-[#E5DDD0] hover:border-[#B48A4E] hover:text-[#3A281E]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Search, Price, Color, Sort Bar */}
      <div className="mt-6 p-4 sm:p-5 bg-[#F3EEE6]/75 border border-[#E5DDD0] rounded-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-[#6E5A4F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un foulard, tissu (soie, mousseline, modal...)"
              aria-label="Rechercher un produit"
              className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm text-[#3A281E] placeholder:text-[#6E5A4F]/70 focus:outline-none focus:border-[#B48A4E]"
            />
          </div>

          {/* Price Filter */}
          <div className="md:col-span-4">
            <label htmlFor="filter-price" className="sr-only">
              Filtrer par prix
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm text-[#3A281E] focus:outline-none focus:border-[#B48A4E]"
            >
              <option value="all">Tous les prix (MAD)</option>
              <option value="under-120">Moins de 120 MAD</option>
              <option value="120-180">De 120 MAD à 180 MAD</option>
              <option value="over-180">Plus de 180 MAD</option>
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-3">
            <label htmlFor="sort-products" className="sr-only">
              Trier les produits
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm text-[#3A281E] focus:outline-none focus:border-[#B48A4E]"
            >
              <option value="featured">Trier : Mis en avant</option>
              <option value="newest">Trier : Nouveautés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Color Filter Swatches */}
        <div className="pt-3 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E5A4F] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Couleur :
            </span>
            <button
              type="button"
              onClick={() => setSelectedColorName('Toutes')}
              className={`px-2.5 py-1 text-xs rounded-sm border transition-colors cursor-pointer ${
                selectedColorName === 'Toutes'
                  ? 'bg-[#3A281E] text-[#FAF8F4] border-[#3A281E]'
                  : 'bg-[#FAF8F4] text-[#6E5A4F] border-[#E5DDD0] hover:text-[#3A281E]'
              }`}
            >
              Toutes
            </button>
            {availableColors.map((color) => {
              const active = selectedColorName === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() =>
                    setSelectedColorName(active ? 'Toutes' : color.name)
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3A281E] text-[#FAF8F4] border-[#3A281E]'
                      : 'bg-[#FAF8F4] text-[#3A281E] border-[#E5DDD0] hover:border-[#B48A4E]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#6E5A4F]">
            <span className="tabular-nums">
              {filteredProducts.length} modèle
              {filteredProducts.length > 1 ? 's' : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#936E38] hover:text-[#3A281E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrderProduct={onOrderProduct}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 p-12 bg-[#F3EEE6]/60 border border-[#E5DDD0] rounded-sm text-center">
          <h2 className="font-display text-2xl font-semibold text-[#3A281E]">
            Aucun foulard ne correspond à votre recherche
          </h2>
          <p className="mt-2 text-sm text-[#6E5A4F]">
            Essayez d’élargir vos critères de couleur, de prix ou de catégorie.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-5 py-2.5 min-h-[44px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer"
          >
            Afficher toute la collection
          </button>
        </div>
      )}
    </section>
  );
}
