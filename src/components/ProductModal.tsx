import { FileText, MessageCircle, Minus, Plus, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ColorOption, Product } from '../types/shop';
import { buildSingleProductWhatsAppUrl, formatMad } from '../utils/whatsapp';

interface ProductModalProps {
  product: Product | null;
  initialColor?: ColorOption;
  onClose: () => void;
  onOrderProduct: (product: Product, color: ColorOption, quantity: number) => void;
}

export function ProductModal({
  product,
  initialColor,
  onClose,
  onOrderProduct,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(
    initialColor || product?.colors[0] || { name: 'Beige Crème', hex: '#E3D5C1' }
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colors[0]);
      setQuantity(1);
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildSingleProductWhatsAppUrl(product, selectedColor, quantity);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#261A13]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          className="absolute top-3 right-3 z-10 w-11 h-11 inline-flex items-center justify-center bg-[#FAF8F4]/90 text-[#3A281E] border border-[#E5DDD0] rounded-sm hover:bg-[#F3EEE6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left: Product Image */}
        <div className="bg-[#F3EEE6] aspect-[4/3] md:aspect-auto md:h-full">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs tracking-wide text-[#6E5A4F]">
              {product.category}
              <span aria-hidden="true"> · </span>
              {product.fabric}
            </p>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl font-semibold text-[#3A281E] leading-tight"
            >
              {product.name}
            </h2>

            <p className="mt-3 tabular-nums text-xl font-semibold text-[#936E38]">
              {formatMad(product.priceMad)}
            </p>

            <p className="mt-4 text-sm text-[#6E5A4F] leading-relaxed">
              {product.description}
            </p>

            <div className="mt-5 pt-4 border-t border-[#E5DDD0] space-y-2 text-xs text-[#6E5A4F]">
              <div className="flex justify-between">
                <span>Matière</span>
                <span className="font-medium text-[#3A281E]">{product.fabric}</span>
              </div>
              <div className="flex justify-between">
                <span>Dimensions</span>
                <span className="font-medium text-[#3A281E]">{product.dimensions}</span>
              </div>
              <div className="flex justify-between">
                <span>Disponibilité</span>
                <span className="font-medium text-[#3A281E]">
                  {product.inStock ? 'En stock — Expédition 24h/48h' : 'Momentanément épuisé'}
                </span>
              </div>
            </div>

            {/* Color Selection */}
            <div className="mt-6">
              <span className="block text-xs font-medium text-[#3A281E] mb-2.5">
                Teinte sélectionnée : {selectedColor.name}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] text-xs rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#3A281E] bg-[#F3EEE6] text-[#3A281E] font-medium'
                          : 'border-[#E5DDD0] bg-[#FAF8F4] text-[#6E5A4F] hover:border-[#B48A4E]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#3A281E]/20 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-xs font-medium text-[#3A281E]">Quantité</span>
              <div className="inline-flex items-center border border-[#E5DDD0] rounded-sm bg-[#FAF8F4]">
                <button
                  type="button"
                  aria-label="Diminuer la quantité"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 inline-flex items-center justify-center text-[#3A281E] hover:bg-[#F3EEE6] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#3A281E]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Augmenter la quantité"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 inline-flex items-center justify-center text-[#3A281E] hover:bg-[#F3EEE6] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#E5DDD0] space-y-3">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                onClose();
                onOrderProduct(product, selectedColor, quantity);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-4 h-4 text-[#D9BE8F]" aria-hidden="true" />
              <span>Commander ce foulard · {formatMad(product.priceMad * quantity)}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-medium text-[#3A281E] bg-[#F3EEE6] hover:bg-[#EAE1D3] border border-[#E5DDD0] rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
              <span>Commander directement sur WhatsApp</span>
            </a>

            <p className="flex items-center gap-2 text-xs text-[#6E5A4F] pt-1">
              <Truck className="w-4 h-4 text-[#936E38] shrink-0" aria-hidden="true" />
              <span>Livraison partout au Maroc · Paiement à la livraison disponible</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
