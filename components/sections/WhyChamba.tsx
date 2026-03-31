'use client';

import { useEffect, useRef } from 'react';
import {
  ShieldCheck,
  CreditCard,
  MessageCircle,
  MapPin,
  Clock,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitTextReveal } from '@/lib/animations';

gsap.registerPlugin(ScrollTrigger);

const DIFFERENTIATORS = [
  {
    icon: ShieldCheck,
    title: 'Trabajadores verificados',
    description:
      'Cada trabajador pasa por un proceso de verificación de identidad y antecedentes antes de poder postularse.',
    accent: 'from-primary-500 to-primary-600',
    bgAccent: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: CreditCard,
    title: 'Pagos seguros',
    description:
      'El dinero queda protegido hasta que confirmás que el trabajo está completo. Sin sorpresas ni costos ocultos.',
    accent: 'from-secondary-500 to-secondary-600',
    bgAccent: 'bg-secondary-50',
    iconColor: 'text-secondary-600',
  },
  {
    icon: MessageCircle,
    title: 'Chat en tiempo real',
    description:
      'Coordiná todo desde la app. Chat directo con tu trabajador o empleador, sin necesidad de compartir tu número.',
    accent: 'from-primary-400 to-primary-500',
    bgAccent: 'bg-primary-50',
    iconColor: 'text-primary-500',
  },
  {
    icon: MapPin,
    title: 'Cerca de vos',
    description:
      'Encontrá trabajadores y tareas en tu zona. Chamba prioriza la cercanía para que todo sea más rápido y práctico.',
    accent: 'from-secondary-400 to-secondary-500',
    bgAccent: 'bg-secondary-50',
    iconColor: 'text-secondary-500',
  },
  {
    icon: Clock,
    title: 'Resultados en minutos',
    description:
      'Publicá una tarea y empezá a recibir postulantes al instante. Sin esperas largas ni procesos complicados.',
    accent: 'from-primary-500 to-primary-600',
    bgAccent: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: BadgeCheck,
    title: 'Sin comisiones ocultas',
    description:
      'Sabés exactamente cuánto vas a pagar o ganar. Tarifas claras y transparentes desde el primer momento.',
    accent: 'from-secondary-500 to-secondary-600',
    bgAccent: 'bg-secondary-50',
    iconColor: 'text-secondary-600',
  },
];

export default function WhyChamba() {
  const swiperRef = useRef<Swiper | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const swiperEl = containerRef.current.querySelector('.swiper');
    if (!swiperEl) return;

    swiperRef.current = new Swiper(swiperEl as HTMLElement, {
      modules: [Navigation, Autoplay],
      slidesPerView: 1.2,
      spaceBetween: 16,
      centeredSlides: true,
      loop: true,
      speed: 600,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: containerRef.current.querySelector('.why-btn-next') as HTMLElement,
        prevEl: containerRef.current.querySelector('.why-btn-prev') as HTMLElement,
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 },
        1280: { slidesPerView: 3, spaceBetween: 24 },
      },
    });

    return () => swiperRef.current?.destroy();
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const section = containerRef.current!;
      const headline = section.querySelector('.why-headline');
      if (headline) splitTextReveal(headline);
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-bg-warm-cream overflow-x-clip" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
              Por qué Chamba
            </span>
            <h2 className="why-headline text-2xl sm:text-3xl lg:text-5xl font-bold mt-4 text-text-primary leading-tight">
              Lo que nos hace diferentes
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button className="why-btn-prev p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="why-btn-next p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="swiper overflow-visible">
          <div className="swiper-wrapper">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.title} className="swiper-slide">
                <div className="group relative p-6 bg-white rounded-2xl border border-neutral-200 shadow-sm h-full overflow-hidden">
                  {/* Top accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className={`w-12 h-12 rounded-xl ${item.bgAccent} flex items-center justify-center mb-5`}>
                    <item.icon size={22} className={item.iconColor} />
                  </div>

                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
