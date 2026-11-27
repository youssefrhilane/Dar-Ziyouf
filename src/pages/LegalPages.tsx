import { ArrowLeft } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { PageRoute } from '../types/shop';

interface LegalPageProps {
  mode: 'cgv' | 'confidentialite';
  onNavigate: (page: PageRoute) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isCgv = mode === 'cgv';

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <button
        type="button"
        onClick={() => onNavigate('accueil')}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6E5A4F] hover:text-[#3A281E] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Retour à l’accueil</span>
      </button>

      <div className="pb-6 border-b border-[#E5DDD0]">
        <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
          Informations légales · {STORE_CONFIG.brandName}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#3A281E]">
          {isCgv
            ? 'Conditions générales de vente'
            : 'Politique de confidentialité'}
        </h1>
      </div>

      {isCgv ? (
        <div className="mt-8 space-y-6 text-sm sm:text-base text-[#6E5A4F] leading-relaxed">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              1. Objet et présentation
            </h2>
            <p>
              Les présentes conditions régissent les ventes de foulards, hijabs,
              voiles et accessoires réalisées par la boutique {STORE_CONFIG.brandName},
              située à {STORE_CONFIG.city}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              2. Prix et devises
            </h2>
            <p>
              Tous les prix sont affichés en dirhams marocains (MAD), toutes
              taxes comprises. {STORE_CONFIG.brandName} se réserve le droit de
              modifier ses tarifs à tout moment tout en appliquant le prix en
              vigueur au moment de la validation de la commande.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              3. Commandes et paiement à la livraison
            </h2>
            <p>
              Les commandes peuvent être passées via le formulaire de commande
              en ligne ou directement par message WhatsApp. Le paiement
              s’effectue en espèces à la livraison partout au Maroc, ou
              directement en boutique à El Kelaâ des Sraghna.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              4. Livraison partout au Maroc
            </h2>
            <p>
              Les commandes sont expédiées sous 24h à 72h ouvrées vers toutes les
              villes du Royaume. La livraison est gratuite (
              {STORE_CONFIG.localElKelaaShippingMad} MAD) à El Kelaâ des Sraghna
              et facturée {STORE_CONFIG.standardShippingMad} MAD pour toutes les
              autres villes du Maroc.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              5. Échanges et retours
            </h2>
            <p>
              Pour des raisons d’hygiène, les foulards et hijabs peuvent être
              échangés sous 7 jours suivant la réception, à condition qu’ils
              soient non portés, non lavés et conservés dans leur emballage
              d’origine.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-6 text-sm sm:text-base text-[#6E5A4F] leading-relaxed">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              1. Collecte des informations
            </h2>
            <p>
              Lorsque vous remplissez le formulaire de commande ou de contact,
              nous collectons uniquement les données nécessaires à la livraison
              et au suivi client : nom, prénom, numéro de téléphone, ville et
              adresse.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              2. Utilisation des données
            </h2>
            <p>
              Vos coordonnées sont exclusivement utilisées pour préparer votre
              colis, coordonner la livraison avec le transporteur et répondre à
              vos demandes via WhatsApp ou téléphone. Elles ne sont jamais
              vendues ni cédées à des tiers commerciaux.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              3. Confidentialité de navigation
            </h2>
            <p>
              Votre navigation sur Dar Ziyouf s’effectue sans suivi publicitaire
              intrusif. Vos informations de commande sont transmises uniquement
              lors de votre validation volontaire sur WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#3A281E] mb-2">
              4. Contact
            </h2>
            <p>
              Pour toute demande de modification ou de suppression de vos
              informations, contactez-nous à {STORE_CONFIG.email} ou par
              WhatsApp au {STORE_CONFIG.whatsappDisplay}.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
