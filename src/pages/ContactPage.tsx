import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [subject, setSubject] = useState('Demande de renseignement');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappDirect = buildGeneralWhatsAppUrl(
    name && message
      ? `Bonjour Dar Ziyouf, je m'appelle ${name} (${contactInfo}). Sujet : ${subject}. ${message}`
      : undefined
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="pb-8 border-b border-[#E5DDD0]">
        <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
          Service client &amp; Boutique
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#3A281E]">
          Contacter {STORE_CONFIG.brandName}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#6E5A4F]">
          Une question sur une matière, une teinte ou une livraison au Maroc ?
          Notre équipe à El Kelaâ des Sraghna vous répond avec plaisir.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Coordinates & Configurable Links + Location Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 bg-[#F3EEE6]/70 border border-[#E5DDD0] rounded-sm space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#3A281E]">
              Coordonnées de la boutique
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#3A281E]">
                    {STORE_CONFIG.brandName} — {STORE_CONFIG.city}
                  </p>
                  <p className="text-[#6E5A4F] mt-0.5">{STORE_CONFIG.addressLine}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#3A281E]">WhatsApp</p>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#936E38] hover:underline tabular-nums"
                  >
                    {STORE_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#3A281E]">Téléphone</p>
                  <a
                    href={STORE_CONFIG.phoneHref}
                    className="text-[#6E5A4F] hover:text-[#3A281E] tabular-nums"
                  >
                    {STORE_CONFIG.phoneNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#3A281E]">Email</p>
                  <a
                    href={`mailto:${STORE_CONFIG.email}`}
                    className="text-[#6E5A4F] hover:text-[#3A281E]"
                  >
                    {STORE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#936E38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#3A281E]">Horaires d’ouverture</p>
                  <p className="text-[#6E5A4F]">{STORE_CONFIG.openingHours}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-[#E5DDD0] flex flex-wrap gap-3">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-[#FAF8F4] border border-[#E5DDD0] hover:border-[#B48A4E] text-[#3A281E] rounded-sm transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
                <span>Instagram · {STORE_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={STORE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-medium bg-[#FAF8F4] border border-[#E5DDD0] hover:border-[#B48A4E] text-[#3A281E] rounded-sm transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
                <span>Facebook · {STORE_CONFIG.facebookHandle}</span>
              </a>
            </div>
          </div>

          {/* Localisation El Kelaâ des Sraghna (configurable external Google Maps link) */}
          <div className="p-6 bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.1em] uppercase text-[#936E38] font-medium">
                  Localisation boutique
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#3A281E]">
                  El Kelaâ des Sraghna, Maroc
                </h3>
                <p className="mt-1 text-xs text-[#6E5A4F]">
                  {STORE_CONFIG.addressLine}
                </p>
                <p className="mt-1 text-xs text-[#6E5A4F] tabular-nums">
                  Repère GPS : {STORE_CONFIG.coordinatesLabel}
                </p>
              </div>
              <MapPin className="w-6 h-6 text-[#B48A4E] shrink-0" aria-hidden="true" />
            </div>

            <a
              href={STORE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-medium bg-[#F3EEE6] hover:bg-[#EAE1D3] text-[#3A281E] border border-[#E5DDD0] rounded-sm transition-colors"
            >
              <span>Ouvrir l’itinéraire sur Google Maps</span>
              <ExternalLink className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 bg-[#FAF8F4] border border-[#E5DDD0] rounded-sm">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3A281E]">
              Envoyer un message
            </h2>
            <p className="mt-1.5 text-sm text-[#6E5A4F]">
              Remplissez ce formulaire ou poursuivez directement la discussion
              sur WhatsApp.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 bg-[#F3EEE6] border border-[#E5DDD0] rounded-sm space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#936E38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#3A281E]">
                      Message enregistré avec succès
                    </h3>
                    <p className="mt-1 text-sm text-[#6E5A4F]">
                      Merci {name}. Vous pouvez également nous transmettre ce
                      message instantanément sur WhatsApp pour une réponse plus
                      rapide.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D9BE8F]" aria-hidden="true" />
                    <span>Envoyer sur WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setContactInfo('');
                      setMessage('');
                    }}
                    className="px-4 py-3 min-h-[44px] text-sm font-medium text-[#6E5A4F] hover:text-[#3A281E] cursor-pointer"
                  >
                    Nouveau message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#3A281E] mb-1.5"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom et prénom"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-medium text-[#3A281E] mb-1.5"
                    >
                      Téléphone ou Email *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="06 00 00 00 00 ou email"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#3A281E] mb-1.5"
                  >
                    Sujet
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                  >
                    <option value="Demande de renseignement">
                      Demande de renseignement
                    </option>
                    <option value="Suivi de commande">Suivi de commande</option>
                    <option value="Commande spéciale / Coffret cadeau">
                      Commande spéciale / Coffret cadeau
                    </option>
                    <option value="Partenariat / Vente en gros">
                      Partenariat / Vente en gros
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3A281E] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez les foulards ou informations qui vous intéressent..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DDD0] rounded-sm focus:outline-none focus:border-[#B48A4E]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#D9BE8F]" aria-hidden="true" />
                    <span>Envoyer le message</span>
                  </button>

                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] text-sm font-medium text-[#3A281E] bg-[#F3EEE6] hover:bg-[#EAE1D3] border border-[#E5DDD0] rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#936E38]" aria-hidden="true" />
                    <span>Écrire sur WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
