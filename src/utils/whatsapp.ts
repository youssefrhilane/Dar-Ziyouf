import { STORE_CONFIG } from '../config/storeConfig';
import { ColorOption, CustomerOrderInfo, OrderLineItem, Product } from '../types/shop';

export function formatMad(amount: number): string {
  return `${amount.toLocaleString('fr-MA')} MAD`;
}

export function calculateShippingFee(subtotalMad: number, city: string): number {
  if (subtotalMad <= 0) return 0;
  if (city === 'El Kelaâ des Sraghna') {
    return STORE_CONFIG.localElKelaaShippingMad;
  }
  return STORE_CONFIG.standardShippingMad;
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  color: ColorOption,
  quantity: number = 1
): string {
  const total = product.priceMad * quantity;
  const lines = [
    `Bonjour ${STORE_CONFIG.brandName},`,
    `Je souhaite commander ce foulard :`,
    `- Produit : ${product.name}`,
    `- Couleur : ${color.name}`,
    `- Quantité : ${quantity}`,
    `- Montant : ${formatMad(total)}`,
    ``,
    `Merci de m'indiquer les disponibilités pour la livraison.`,
  ];
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildDirectOrderWhatsAppUrl(
  item: OrderLineItem,
  customer: CustomerOrderInfo,
  subtotalMad: number,
  shippingMad: number,
  totalMad: number,
  orderNumber: string
): string {
  const lines = [
    `Nouvelle commande ${STORE_CONFIG.brandName} — Réf. ${orderNumber}`,
    ``,
    `Article commandé :`,
    `- Produit : ${item.name}`,
    `- Couleur : ${item.color.name}`,
    `- Quantité : ${item.quantity}`,
    `- Prix unitaire : ${formatMad(item.priceMad)}`,
    ``,
    `Sous-total : ${formatMad(subtotalMad)}`,
    `Livraison (${customer.city}) : ${shippingMad === 0 ? 'Gratuite (0 MAD)' : formatMad(shippingMad)}`,
    `Total à payer : ${formatMad(totalMad)}`,
    ``,
    `Coordonnées de livraison :`,
    `- Client(e) : ${customer.firstName} ${customer.lastName}`,
    `- Téléphone : ${customer.phone}`,
    `- Ville : ${customer.city}`,
    `- Adresse : ${customer.address}`,
    ...(customer.notes ? [`- Note : ${customer.notes}`] : []),
  ];

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ||
    `Bonjour ${STORE_CONFIG.brandName}, je souhaite obtenir des renseignements sur vos foulards et hijabs.`;
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
