import { ArrowRight, Award, HeartHandshake, MapPin, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { PageRoute } from '../types/shop';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs tracking-[0.12em] uppercase text-[#936E38] font-medium">
            À propos de notre maison
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#3A281E] leading-tight text-balance">
            Dar Ziyouf, l’élégance marocaine au cœur d’El Kelaâ des Sraghna
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#3A281E] leading-relaxed font-medium">
            « Bienvenue chez Dar Ziyouf, votre boutique de foulards à El Kelaâ
            des Sraghna. Nous vous proposons une sélection de foulards élégants
            et raffinés pour sublimer votre style au quotidien. Notre objectif
            est de vous offrir qualité, élégance et satisfaction à chaque
            commande. »
          </p>

          <p className="mt-4 text-sm sm:text-base text-[#6E5A4F] leading-relaxed">
            Née d’une passion pour les étoffes nobles et le chic discret, Dar
            Ziyouf accompagne les femmes marocaines dans chaque moment de leur
            journée : des hijabs confortables en coton froissé et mousseline aux
            pièces d’exception en soie de Médine et voiles brodés au fil d’or.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#3A281E] text-[#FAF8F4] hover:bg-[#4F372A] rounded-sm transition-colors cursor-pointer"
            >
              <span>Découvrir la collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#3A281E] border border-[#E5DDD0] hover:border-[#B48A4E] rounded-sm transition-colors cursor-pointer"
            >
              <span>Nous contacter</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#F3EEE6] border border-[#E5DDD0] rounded-sm overflow-hidden">
          <img
            src={STORE_CONFIG.atelierImage}
            alt="Tissus et foulards artisanaux de la boutique Dar Ziyouf"
            referrerPolicy="no-referrer"
            className="w-full h-80 sm:h-96 lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Values */}
      <section className="pt-12 border-t border-[#E5DDD0] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <div className="p-6 bg-[#F3EEE6]/70 border border-[#E5DDD0] rounded-sm">
          <Award className="w-6 h-6 text-[#936E38]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#3A281E]">
            Exigence des matières
          </h2>
          <p className="mt-2 text-sm text-[#6E5A4F] leading-relaxed">
            Chaque foulard est vérifié pour son opacité, sa respirabilité et la
            tenue de ses couleurs lavage après lavage.
          </p>
        </div>

        <div className="p-6 bg-[#F3EEE6]/70 border border-[#E5DDD0] rounded-sm">
          <Sparkles className="w-6 h-6 text-[#936E38]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#3A281E]">
            Palette intemporelle
          </h2>
          <p className="mt-2 text-sm text-[#6E5A4F] leading-relaxed">
            Des tons neutres lumineux — beige crème, blanc cassé, doré champagne
            et marron profond — faciles à accorder avec toute votre garde-robe.
          </p>
        </div>

        <div className="p-6 bg-[#F3EEE6]/70 border border-[#E5DDD0] rounded-sm">
          <HeartHandshake className="w-6 h-6 text-[#936E38]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-semibold text-[#3A281E]">
            Proximité &amp; confiance
          </h2>
          <p className="mt-2 text-sm text-[#6E5A4F] leading-relaxed">
            Conseil sur mesure via WhatsApp, retrait à El Kelaâ des Sraghna et
            expédition soignée vers toutes les villes du Maroc.
          </p>
        </div>
      </section>

      {/* Store Anchor Strip */}
      <section className="p-8 bg-[#3A281E] text-[#FAF8F4] rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#E6CE9E]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>{STORE_CONFIG.city}</span>
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold">
            {STORE_CONFIG.slogan}
          </h2>
          <p className="mt-1 text-sm text-[#EAE1D3]">
            {STORE_CONFIG.addressLine}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 min-h-[44px] text-sm font-medium bg-[#B48A4E] text-[#FAF8F4] hover:bg-[#9C743C] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Visiter ou contacter la boutique
        </button>
      </section>
    </div>
  );
}
