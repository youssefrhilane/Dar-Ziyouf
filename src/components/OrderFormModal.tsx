import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Truck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { MOROCCAN_CITIES, STORE_CONFIG } from '../config/storeConfig';
import {
  ColorOption,
  CustomerOrderInfo,
  OrderReceipt,
  Product,
} from '../types/shop';
import {
  buildDirectOrderWhatsAppUrl,
  calculateShippingFee,
  formatMad,
} from '../utils/whatsapp';

interface OrderFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  initialProduct?: Product | null;
  initialColor?: ColorOption;
  initialQuantity?: number;
}

export function OrderFormModal({
  isOpen,
  onClose,
  products,
  initialProduct,
  initialColor,
  initialQuantity = 1,
}: OrderFormModalProps) {
  const inStockProducts = products.filter((p) => p.inStock);
  const fallbackProduct = inStockProducts[0] || products[0];

  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProduct?.id || fallbackProduct?.id || ''
  );
  const [selectedColor, setSelectedColor] = useState<ColorOption>(
    initialColor ||
      initialProduct?.colors[0] ||
      fallbackProduct?.colors[0] || { name: 'Beige Crème', hex: '#E3D5C1' }
  );
  const [quantity, setQuantity] = useState<number>(initialQuantity);

  const [customer, setCustomer] = useState<CustomerOrderInfo>({
    firstName: '',
    lastName: '',
    phone: '',
    city: 'El Kelaâ des Sraghna',
    address: '',
    notes: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const targetProduct = initialProduct || fallbackProduct;
    if (targetProduct) {
      setSelectedProductId(targetProduct.id);
      setSelectedColor(initialColor || targetProduct.colors[0]);
    }
    setQuantity(Math.max(1, initialQuantity));
    setFormError(null);
    setReceipt(null);
  }, [isOpen, initialProduct, initialColor, initialQuantity, fallbackProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeProduct =
    products.find((p) => p.id === selectedProductId) || fallbackProduct;

  if (!activeProduct) return null;

  const subtotalMad = activeProduct.priceMad * quantity;
  const shippingMad = calculateShippingFee(subtotalMad, customer.city);
  const totalMad = subtotalMad + shippingMad;

  const handleProductChange = (nextId: string) => {
    const found = products.find((p) => p.id === nextId);
    if (!found) return;
    setSelectedProductId(found.id);
    setSelectedColor(found.colors[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (
      !customer.firstName.trim() ||
      !customer.lastName.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      setFormError(
        'Veuillez renseigner votre prénom, nom, numéro de téléphone et adresse complète.'
      );
      return;
    }

    const cleanedPhone = customer.phone.replace(/\s+/g, '');
    if (cleanedPhone.length < 9) {
      setFormError('Veuillez saisir un numéro de téléphone marocain valide.');
      return;
    }

    setFormError(null);
    const orderNumber = `DZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const lineItem = {
      productId: activeProduct.id,
      name: activeProduct.name,
      category: activeProduct.category,
      priceMad: activeProduct.priceMad,
      image: activeProduct.image,
      color: selectedColor,
      quantity,
    };

    const whatsappUrl = buildDirectOrderWhatsAppUrl(
      lineItem,
      customer,
      subtotalMad,
      shippingMad,
      totalMad,
      orderNumber
    );

    setReceipt({
      orderNumber,
      createdAt: new Date().toLocaleDateString('fr-MA'),
      item: lineItem,
      customer: { ...customer },
      subtotalMad,
      shippingMad,
      totalMad,
      whatsappUrl,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#261A13]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-form-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#E5DDD0] flex items-center justify-between gap-4">
          <div>
            <h2
              id="order-form-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#3A281E]"
            >
              {receipt ? 'Commande confirmée' : 'Formulaire de commande'}
            </h2>
            <p className="text-xs text-[#6E5A4F] mt-0.5">
              Livraison rapide partout au Maroc · Paiement à la réception
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le formulaire de commande"
            className="w-11 h-11 inline-flex items-center justify-center text-[#3A281E] hover:bg-[#F3EEE6] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {receipt ? (
            <div className="space-y-6">
              <div className="p-5 bg-[#F3EEE6] border border-[#E5DDD0] rounded-sm flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#936E38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#3A281E]">
                    Récapitulatif #{receipt.orderNumber}
                  </h3>
                  <p className="mt-1 text-sm text-[#6E5A4F]">
                    Votre commande est prête pour{' '}
                    <strong className="text-[#3A281E]">
                      {receipt.customer.firstName} {receipt.customer.lastName}
                    </strong>{' '}
                    ({receipt.customer.city}). Envoyez-la en un clic sur
                    WhatsApp pour finaliser l’expédition.
                  </p>
                </div>
              </div>

              <div className="border border-[#E5DDD0] rounded-sm divide-y divide-[#E5DDD0]">
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={receipt.item.image}
                      alt={receipt.item.name}
                      className="w-14 h-14 object-cover rounded-sm border border-[#E5DDD0]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#3A281E]">
                        {receipt.item.name}
                      </p>
                      <p className="text-xs text-[#6E5A4F]">
                        {receipt.item.color.name} · Quantité :{' '}
                        {receipt.item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-sm font-semibold text-[#3A281E]">
                    {formatMad(receipt.subtotalMad)}
                  </span>
                </div>

                <div className="p-4 bg-[#F3EEE6]/60 space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6E5A4F]">
                    <span>Livraison ({receipt.customer.city})</span>
                    <span className="tabular-nums">
                      {receipt.shippingMad === 0
                        ? 'Gratuite (0 MAD)'
                        : formatMad(receipt.shippingMad)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#3A281E] pt-1">
                    <span>Total à payer</span>
                    <span className="tabular-nums">
                      {formatMad(receipt.totalMad)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors"
                >
                  <MessageCircle
                    className="w-5 h-5 text-[#D9BE8F]"
                    aria-hidden="true"
                  />
                  <span>Envoyer la commande sur WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3.5 min-h-[48px] text-sm font-medium text-[#3A281E] border border-[#E5DDD0] hover:bg-[#F3EEE6] rounded-sm transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Summary & Selector */}
              <div className="p-4 sm:p-5 bg-[#F3EEE6]/70 border border-[#E5DDD0] rounded-sm space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="w-20 h-20 object-cover rounded-sm border border-[#E5DDD0] shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2.5">
                    <div>
                      <label
                        htmlFor="order-product-select"
                        className="block text-xs font-medium text-[#6E5A4F] mb-1"
                      >
                        Foulard sélectionné
                      </label>
                      <select
                        id="order-product-select"
                        value={activeProduct.id}
                        onChange={(e) => handleProductChange(e.target.value)}
                        className="w-full px-3 py-2 text-sm font-medium bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm text-[#3A281E] focus:outline-none focus:border-[#B48A4E]"
                      >
                        {products.map((p) => (
                          <option
                            key={p.id}
                            value={p.id}
                            disabled={!p.inStock}
                          >
                            {p.name} — {formatMad(p.priceMad)}
                            {!p.inStock ? ' (Rupture)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {/* Color selector */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#6E5A4F]">
                          Couleur :
                        </span>
                        {activeProduct.colors.map((c) => {
                          const active = selectedColor.name === c.name;
                          return (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() => setSelectedColor(c)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-sm border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#3A281E] text-[#FAF8F4] border-[#3A281E]'
                                  : 'bg-[#FAF8F4] text-[#3A281E] border-[#E5DDD0] hover:border-[#B48A4E]'
                              }`}
                            >
                              <span
                                className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: c.hex }}
                                aria-hidden="true"
                              />
                              <span>{c.name}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Quantity stepper */}
                      <div className="inline-flex items-center border border-[#E5DDD0] bg-[#FAF8F4] rounded-sm">
                        <button
                          type="button"
                          aria-label="Diminuer la quantité"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#3A281E] hover:bg-[#F3EEE6] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-9 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Augmenter la quantité"
                          onClick={() => setQuantity((q) => q + 1)}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#3A281E] hover:bg-[#F3EEE6] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5DDD0] flex items-center gap-2 text-xs text-[#6E5A4F]">
                  <Truck
                    className="w-4 h-4 text-[#936E38] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {customer.city === 'El Kelaâ des Sraghna'
                      ? 'Livraison gratuite (0 MAD) à El Kelaâ des Sraghna · 20 MAD partout ailleurs au Maroc.'
                      : `Tarif de livraison pour ${customer.city} : ${formatMad(
                          STORE_CONFIG.standardShippingMad
                        )} (0 MAD à El Kelaâ des Sraghna).`}
                  </span>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="p-3 text-xs text-[#8B3A3A] bg-[#FBF2F2] border border-[#E6C5C5] rounded-sm"
                >
                  {formError}
                </p>
              )}

              {/* Customer Delivery Fields */}
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#3A281E]">
                  Vos coordonnées de livraison
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="direct-firstname"
                      className="block text-xs font-medium text-[#3A281E] mb-1"
                    >
                      Prénom *
                    </label>
                    <input
                      id="direct-firstname"
                      type="text"
                      required
                      value={customer.firstName}
                      onChange={(e) =>
                        setCustomer({ ...customer, firstName: e.target.value })
                      }
                      placeholder="Ex. Salma"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="direct-lastname"
                      className="block text-xs font-medium text-[#3A281E] mb-1"
                    >
                      Nom *
                    </label>
                    <input
                      id="direct-lastname"
                      type="text"
                      required
                      value={customer.lastName}
                      onChange={(e) =>
                        setCustomer({ ...customer, lastName: e.target.value })
                      }
                      placeholder="Ex. Benali"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="direct-phone"
                      className="block text-xs font-medium text-[#3A281E] mb-1"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="direct-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer({ ...customer, phone: e.target.value })
                      }
                      placeholder="06 00 00 00 00"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="direct-city"
                      className="block text-xs font-medium text-[#3A281E] mb-1"
                    >
                      Ville *
                    </label>
                    <select
                      id="direct-city"
                      value={customer.city}
                      onChange={(e) =>
                        setCustomer({ ...customer, city: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    >
                      {MOROCCAN_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="direct-address"
                    className="block text-xs font-medium text-[#3A281E] mb-1"
                  >
                    Adresse complète *
                  </label>
                  <input
                    id="direct-address"
                    type="text"
                    required
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                    placeholder="Quartier, rue, numéro d'immeuble..."
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="direct-notes"
                    className="block text-xs font-medium text-[#3A281E] mb-1"
                  >
                    Note pour la livraison (optionnel)
                  </label>
                  <input
                    id="direct-notes"
                    type="text"
                    value={customer.notes || ''}
                    onChange={(e) =>
                      setCustomer({ ...customer, notes: e.target.value })
                    }
                    placeholder="Ex. Livraison l'après-midi, coffret cadeau..."
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                  />
                </div>
              </div>

              {/* Totals & Submit */}
              <div className="pt-4 border-t border-[#E5DDD0] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6E5A4F]">
                    <span>
                      Sous-total ({quantity} × {formatMad(activeProduct.priceMad)})
                    </span>
                    <span className="tabular-nums">{formatMad(subtotalMad)}</span>
                  </div>
                  <div className="flex justify-between text-[#6E5A4F]">
                    <span>Livraison ({customer.city})</span>
                    <span className="tabular-nums">
                      {shippingMad === 0 ? 'Gratuite (0 MAD)' : formatMad(shippingMad)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#3A281E] pt-1.5 border-t border-[#E5DDD0]">
                    <span>Total à payer</span>
                    <span className="tabular-nums">{formatMad(totalMad)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!activeProduct.inStock}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A4E]"
                >
                  <MessageCircle
                    className="w-5 h-5 text-[#D9BE8F]"
                    aria-hidden="true"
                  />
                  <span>Valider la commande via WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
