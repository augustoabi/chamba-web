'use client';

import { useEffect, useRef } from 'react';
import { MessageCircle, Star, Shield, MapPin, Receipt, ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInUp } from '@/lib/animations';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: MessageCircle,
    title: 'Chat en tiempo real',
    description:
      'Coordiná cada detalle directamente con tu trabajador o empleador. Mensajes instantáneos sin salir de la app.',
    color: 'primary' as const,
  },
  {
    icon: Star,
    title: 'Sistema de calificaciones',
    description:
      'Construí tu reputación con cada trabajo. Calificaciones y reseñas que generan confianza real.',
    color: 'secondary' as const,
  },
  {
    icon: Shield,
    title: 'Pagos seguros',
    description:
      'Transacciones transparentes y protegidas. Sabés exactamente cuánto vas a pagar o cobrar.',
    color: 'primary' as const,
  },
  {
    icon: MapPin,
    title: 'Búsqueda por ubicación',
    description:
      'Encontrá trabajos o trabajadores cerca tuyo. Filtrá por distancia y zona para máxima comodidad.',
    color: 'secondary' as const,
  },
  {
    icon: Receipt,
    title: 'Comisiones transparentes',
    description:
      'Sin costos ocultos. Sabés exactamente la comisión antes de aceptar cualquier trabajo.',
    color: 'primary' as const,
  },
];

function FeatureCard({ feature, className = '' }: { feature: typeof FEATURES[number]; className?: string }) {
  return (
    <div className={`p-7 lg:p-8 rounded-2xl bg-white border border-neutral-200 shadow-sm h-full ${className}`}>
      <div
        className={`w-12 lg:w-14 h-12 lg:h-14 rounded-xl flex items-center justify-center mb-5 lg:mb-6 ${
          feature.color === 'primary'
            ? 'bg-primary-50 text-primary-600'
            : 'bg-secondary-50 text-secondary-500'
        }`}
      >
        <feature.icon size={24} />
      </div>
      <h3 className="text-lg lg:text-xl font-bold text-text-primary mb-2 lg:mb-3">
        {feature.title}
      </h3>
      <p className="text-sm lg:text-base text-text-secondary leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

export default function FeatureShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<Swiper | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Mobile Swiper
    const swiperEl = sectionRef.current.querySelector('.feature-swiper');
    if (swiperEl) {
      swiperRef.current = new Swiper(swiperEl as HTMLElement, {
        modules: [Navigation, Autoplay],
        slidesPerView: 1.2,
        spaceBetween: 16,
        centeredSlides: true,
        loop: true,
        speed: 600,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        navigation: {
          nextEl: sectionRef.current.querySelector('.feat-btn-next') as HTMLElement,
          prevEl: sectionRef.current.querySelector('.feat-btn-prev') as HTMLElement,
        },
      });
    }

    return () => swiperRef.current?.destroy();
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const cards = section.querySelectorAll('.feature-card');
      if (cards.length) fadeInUp(cards, section, { stagger: 0.12, y: 40 });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="feature-showcase relative py-24 lg:py-32 bg-bg-warm-cream overflow-x-clip"
    >
      {/* Section header */}
      <div className="text-center max-w-3xl mx-auto px-6 pb-12 lg:pb-16">
        <span className="text-sm font-semibold text-secondary-500 uppercase tracking-wide">
          Funcionalidades
        </span>
        <h2 className="text-3xl lg:text-5xl font-bold mt-4 text-text-primary leading-tight">
          Todo lo que necesitás en una app
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Mobile: Swiper carousel */}
        <div className="lg:hidden">
          <div className="feature-swiper overflow-visible">
            <div className="swiper-wrapper" style={{ alignItems: 'stretch' }}>
              {FEATURES.map((feature) => (
                <div key={feature.title} className="swiper-slide !h-auto">
                  <FeatureCard feature={feature} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center gap-3 mt-6">
            <button className="feat-btn-prev p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="feat-btn-next p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Desktop: 3+2 grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {FEATURES.slice(0, 3).map((feature) => (
            <FeatureCard key={feature.title} feature={feature} className="feature-card hover:shadow-md transition-shadow" />
          ))}
        </div>
        <div className="hidden lg:grid lg:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {FEATURES.slice(3).map((feature) => (
            <FeatureCard key={feature.title} feature={feature} className="feature-card hover:shadow-md transition-shadow" />
          ))}
        </div>
      </div>
    </section>
  );
}
