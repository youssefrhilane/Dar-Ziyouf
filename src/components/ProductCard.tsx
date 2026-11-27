import { FileText, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { ColorOption, Product } from '../types/shop';
import { buildSingleProductWhatsAppUrl, formatMad } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onOrderProduct: (product: Product, color: ColorOption, quantity?: number) => void;
  onSelectProduct: (product: Product, initialColor: ColorOption) => void;
  quickBuyLabel?: string;
}

export function ProductCard({
  product,
  onOrderProduct,
  onSelectProduct,
  quickBuyLabel = 'Commander',
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(
    product.colors[0] || { name: 'Beige Crème', hex: '#E3D5C1' }
  );
  const [imageFailed, setImageFailed] = useState(false);

  const whatsappUrl = buildSingleProductWhatsAppUrl(product, selectedColor, 1);

  return (
    <article className="group flex flex-col bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      {/* 4:3 Image slot with resilient CSS fallback */}
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedColor)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEE6] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B48A4E]"
        aria-label={`Voir les détails de ${product.name}`}
      >
        {!imageFailed ? (
          <img
            src={product.image}
            alt={`${product.name} — ${product.fabric}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#F3EEE6] via-[#EAE1D3] to-[#DFD3C0] flex flex-col items-center justify-center p-6 text-center">
            <span className="font-display text-2xl text-[#3A281E]">Dar Ziyouf</span>
            <span className="mt-1 text-xs text-[#6E5A4F]">{product.name}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Clean unboxed metadata kicker (no pills) */}
        <div className="flex items-center justify-between gap-2 text-xs tracking-wide text-[#6E5A4F]">
          <span className="truncate">
            {product.category}
            <span aria-hidden="true"> · </span>
            {product.isNewArrival
              ? 'Nouveauté'
              : product.isBestSeller
              ? 'Meilleure vente'
              : product.fabric}
          </span>
          {!product.inStock && (
            <span className="text-[#8B3A3A] shrink-0">Rupture</span>
          )}
        </div>

        {/* Title & Price */}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedColor)}
            className="text-left font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#3A281E] hover:text-[#936E38] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
          <span className="tabular-nums text-[15px] font-semibold text-[#3A281E] whitespace-nowrap shrink-0">
            {formatMad(product.priceMad)}
          </span>
        </div>

        {/* Description */}
        <p className="mt-2 text-sm text-[#6E5A4F] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Available colors */}
        <div className="mt-4 pt-4 border-t border-[#E5DDD0]/80 flex items-center justify-between gap-3">
          <span className="text-xs text-[#6E5A4F] truncate">
            Couleur : <strong className="font-medium text-[#3A281E]">{selectedColor.name}</strong>
          </span>
          <div className="flex items-center gap-2 shrink-0" role="radiogroup" aria-label={`Couleurs disponibles pour ${product.name}`}>
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={color.name}
                  title={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-5 h-5 rounded-full transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E] ${
                    isSelected
                      ? 'ring-2 ring-offset-2 ring-[#3A281E] scale-110'
                      : 'ring-1 ring-[#3A281E]/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Functional CTAs */}
        <div className="mt-5 pt-1 flex flex-col sm:flex-row gap-2.5 mt-auto">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => onOrderProduct(product, selectedColor, 1)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium rounded-sm bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
          >
            <FileText className="w-4 h-4 text-[#D9BE8F] shrink-0" aria-hidden="true" />
            <span>{quickBuyLabel}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#3A281E] bg-[#F3EEE6] hover:bg-[#EAE1D3] border border-[#E5DDD0] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
          >
            <MessageCircle className="w-4 h-4 text-[#936E38] shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
