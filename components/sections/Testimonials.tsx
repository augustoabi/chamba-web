'use client';

import { useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitTextReveal } from '@/lib/animations';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: 'María López',
    role: 'Trabajadora',
    stars: 5,
    text: 'Gracias a Chamba encontré trabajo cerca de casa en el mismo día. La app es muy fácil de usar y los empleadores son respetuosos.',
  },
  {
    name: 'Carlos Ramírez',
    role: 'Empleador',
    stars: 5,
    text: 'Necesitaba ayuda para una mudanza urgente y en 20 minutos ya tenía tres postulantes. Increíble la velocidad.',
  },
  {
    name: 'Lucía Fernández',
    role: 'Trabajadora',
    stars: 5,
    text: 'Me permite elegir mis horarios y ganar extra los fines de semana. Las calificaciones me ayudan a conseguir más trabajos.',
  },
  {
    name: 'Martín González',
    role: 'Empleador',
    stars: 5,
    text: 'Publiqué una tarea de limpieza y el sistema me conectó con alguien verificado y con excelentes reseñas. Todo perfecto.',
  },
  {
    name: 'Ana Morales',
    role: 'Trabajadora',
    stars: 4,
    text: 'Lo mejor es el chat directo. Puedo coordinar todo sin llamadas. Y el pago llega rápido después de cada trabajo.',
  },
  {
    name: 'Diego Herrera',
    role: 'Empleador',
    stars: 5,
    text: 'Uso Chamba todas las semanas para tareas en mi negocio. Los trabajadores son puntuales y profesionales. 100% recomendado.',
  },
  {
    name: 'Valentina Ruiz',
    role: 'Trabajadora',
    stars: 5,
    text: 'Antes perdía horas buscando changas. Ahora abro la app y ya tengo opciones. Cambió mi forma de trabajar.',
  },
  {
    name: 'Roberto Paz',
    role: 'Empleador',
    stars: 5,
    text: 'La transparencia en las comisiones es lo que más valoro. Sé exactamente cuánto voy a pagar antes de confirmar.',
  },
];

export default function Testimonials() {
  const swiperRef = useRef<Swiper | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  // Swiper init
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
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: containerRef.current.querySelector('.swiper-btn-next') as HTMLElement,
        prevEl: containerRef.current.querySelector('.swiper-btn-prev') as HTMLElement,
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 },
        1280: { slidesPerView: 4, spaceBetween: 24 },
      },
    });

    return () => swiperRef.current?.destroy();
  }, []);

  // GSAP animations
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      const section = containerRef.current!;
      const headline = section.querySelector('.testimonials-headline');
      if (headline) splitTextReveal(headline);
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-bg-warm-cream" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
              Testimonios
            </span>
            <h2 className="testimonials-headline text-3xl lg:text-5xl font-bold mt-4 text-text-primary leading-tight">
              Lo que dicen nuestros usuarios
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button className="swiper-btn-prev p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="swiper-btn-next p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="swiper overflow-visible">
          <div className="swiper-wrapper">
            {REVIEWS.map((review) => (
              <div key={review.name} className="swiper-slide">
                <div className="p-6 bg-white rounded-2xl border border-neutral-200 shadow-sm h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-primary-500 text-primary-500"
                      />
                    ))}
                  </div>
                  {/* Review text */}
                  <p className="text-text-secondary leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-text-secondary">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text-primary">
                        {review.name}
                      </div>
                      <div className="text-xs text-text-tertiary">{review.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
