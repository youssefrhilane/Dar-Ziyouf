/**
 * Configuration centralisée de la boutique Dar Ziyouf.
 * Modifiez ces valeurs pour personnaliser vos coordonnées, réseaux sociaux et tarifs de livraison.
 */
export const STORE_CONFIG = {
  brandName: 'Dar Ziyouf',
  slogan: "Dar Ziyouf – L'élégance à chaque instant",
  city: 'El Kelaâ des Sraghna, Maroc',
  addressLine: 'Avenue Mohammed V, Centre-Ville, El Kelaâ des Sraghna 43000, Maroc',
  openingHours: 'Lundi – Samedi : 09h30 – 20h30 · Dimanche : 10h30 – 18h00',

  // Numéro WhatsApp officiel de Dar Ziyouf (format international sans "+")
  whatsappNumber: '212612102137',
  whatsappDisplay: '+212 6 12 10 21 37',

  // À configurer avec votre numéro de téléphone fixe ou mobile
  phoneNumber: '+212 5 24 00 00 00',
  phoneHref: 'tel:+212524000000',

  email: 'contact@darziyouf.ma',

  // Liens des réseaux sociaux (à configurer)
  instagramUrl: 'https://instagram.com/darziyouf',
  instagramHandle: '@darziyouf',
  facebookUrl: 'https://facebook.com/darziyouf',
  facebookHandle: 'Dar Ziyouf Boutique',

  // Lien Google Maps externe (à configurer avec le lien exact de votre boutique)
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=El+Kelaa+des+Sraghna+Maroc',
  coordinatesLabel: '32.0493° N, 7.4068° O',

  // Tarifs de livraison : 0 MAD à El Kelaâ des Sraghna, 20 MAD hors El Kelaâ
  standardShippingMad: 20,
  localElKelaaShippingMad: 0,

  heroImage: '/src/assets/images/hero_dar_ziyouf_1795789029000.jpg',
  atelierImage: '/src/assets/images/atelier_craftsmanship_1795789031580.jpg',
} as const;

export const MOROCCAN_CITIES = [
  'El Kelaâ des Sraghna',
  'Marrakech',
  'Casablanca',
  'Rabat',
  'Salé',
  'Tanger',
  'Fès',
  'Agadir',
  'Meknès',
  'Oujda',
  'Kénitra',
  'Tétouan',
  'Safi',
  'Béni Mellal',
  'Mohammédia',
  'Khouribga',
  'El Jadida',
  'Settat',
  'Nador',
  'Taza',
  'Essaouira',
  'Ouarzazate',
  'Errachidia',
  'Laâyoune',
  'Dakhla',
  'Autre ville au Maroc',
] as const;
