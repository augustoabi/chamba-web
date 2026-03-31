'use client';

import { useEffect, useRef } from 'react';
import { Briefcase, Wrench, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitTextReveal, fadeInFromSide, fadeInUp } from '@/lib/animations';
import PhoneMockup from '@/components/ui/PhoneMockup';

gsap.registerPlugin(ScrollTrigger);

const SIDES = [
  {
    id: 'trabajadores',
    icon: Wrench,
    label: 'Para Trabajadores',
    headline: 'Encontrá chambas cerca tuyo',
    benefits: [
      'Elegí tus horarios con total flexibilidad',
      'Construí tu reputación y conseguí más trabajos',
      'Cobrá rápido y sin complicaciones',
      'Chateá directo con empleadores',
    ],
    cta: 'Empezá a trabajar',
    phoneBg: 'from-secondary-50 to-white',
    phoneLabel: 'Descubrir Trabajos',
    accentColor: 'secondary' as const,
  },
  {
    id: 'empleadores',
    icon: Briefcase,
    label: 'Para Empleadores',
    headline: 'Publicá y encontrá al mejor',
    benefits: [
      'Trabajadores verificados y calificados',
      'Seguimiento en tiempo real del progreso',
      'Calificá y dejá reseñas después de cada trabajo',
      'Pagos seguros y transparentes',
    ],
    cta: 'Publicá tu primera tarea',
    phoneBg: 'from-primary-50 to-white',
    phoneLabel: 'Mis Tareas',
    accentColor: 'primary' as const,
  },
];

export default function ForWorkersEmployers() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      section.querySelectorAll('.fwe-side').forEach((side, i) => {
        const headline = side.querySelector('.fwe-headline');
        if (headline) splitTextReveal(headline);

        const phone = side.querySelector('.fwe-phone');
        if (phone) {
          // First side: phone slides from right; second: from left
          const direction = i === 0 ? 'right' : 'left';
          fadeInFromSide(phone, side, direction, { distance: 120 });
        }

        const benefits = side.querySelectorAll('.fwe-benefit');
        if (benefits.length) {
          fadeInUp(benefits, side, { stagger: 0.1, y: 30 });
        }
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="trabajadores" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24 lg:space-y-32">
        {SIDES.map((side, i) => (
          <div
            key={side.id}
            id={i === 1 ? 'empleadores' : undefined}
            className={`fwe-side grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
              i === 1 ? 'lg:[direction:rtl]' : ''
            }`}
          >
            {/* Text */}
            <div className={`space-y-6 ${i === 1 ? 'lg:[direction:ltr]' : ''}`}>
              <div className="flex items-center gap-2">
                <side.icon
                  size={20}
                  className={
                    side.accentColor === 'primary'
                      ? 'text-primary-600'
                      : 'text-secondary-500'
                  }
                />
                <span
                  className={`text-sm font-semibold uppercase tracking-wide ${
                    side.accentColor === 'primary'
                      ? 'text-primary-600'
                      : 'text-secondary-500'
                  }`}
                >
                  {side.label}
                </span>
              </div>
              <h2 className="fwe-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-tight">
                {side.headline}
              </h2>
              <ul className="space-y-3">
                {side.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="fwe-benefit flex items-start gap-3 text-text-secondary"
                  >
                    <ArrowRight
                      size={18}
                      className={`mt-1 flex-shrink-0 ${
                        side.accentColor === 'primary'
                          ? 'text-primary-600'
                          : 'text-secondary-500'
                      }`}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#descargar"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-colors ${
                  side.accentColor === 'primary'
                    ? 'bg-primary-600 hover:bg-primary-700'
                    : 'bg-secondary-500 hover:bg-secondary-600'
                }`}
              >
                {side.cta}
              </a>
            </div>

            {/* Phone — hidden on mobile */}
            <div className={`hidden lg:flex justify-center ${i === 1 ? 'lg:[direction:ltr]' : ''}`}>
              <PhoneMockup
                className="fwe-phone"
                screenContent={
                  <div
                    className={`w-full h-full bg-gradient-to-b ${side.phoneBg} flex flex-col items-center justify-center gap-3 p-6`}
                  >
                    <side.icon
                      size={32}
                      className={
                        side.accentColor === 'primary'
                          ? 'text-primary-600'
                          : 'text-secondary-500'
                      }
                    />
                    <span className="text-sm font-medium text-text-secondary">
                      {side.phoneLabel}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
