'use client';

import { useEffect, useRef } from 'react';
import { Search, Clock, ShieldX, DollarSign } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWordReveal, fadeInUp } from '@/lib/animations';

gsap.registerPlugin(ScrollTrigger);

const PAIN_POINTS = [
  {
    icon: Search,
    title: 'Búsqueda interminable',
    description: 'Pasar horas buscando trabajo o ayuda confiable sin resultados.',
  },
  {
    icon: Clock,
    title: 'Procesos lentos',
    description: 'Demasiados pasos, llamadas y espera para coordinar una simple tarea.',
  },
  {
    icon: ShieldX,
    title: 'Sin garantías',
    description: 'No saber si el trabajador o el empleador es confiable.',
  },
  {
    icon: DollarSign,
    title: 'Pagos informales',
    description: 'Sin transparencia en costos ni protección para ambas partes.',
  },
];

export default function ProblemStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      const headline = section.querySelector('.problem-headline');
      if (headline) splitWordReveal(headline);

      const subtitle = section.querySelector('.problem-subtitle');
      if (subtitle) fadeInUp(subtitle, section, { delay: 0.3, y: 30 });

      const cards = section.querySelectorAll('.problem-card');
      if (cards.length) fadeInUp(cards, section, { stagger: 0.12, y: 40 });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="problem-headline text-3xl lg:text-5xl font-bold leading-tight mb-6">
            Encontrar ayuda confiable no debería ser tan difícil
          </h2>
          <p className="problem-subtitle text-lg text-white/65">
            El mercado de servicios está roto. Chamba lo está arreglando.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PAIN_POINTS.map((point) => (
            <div
              key={point.title}
              className="problem-card p-6 rounded-2xl bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.10)] backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-[rgba(212,98,17,0.12)] flex items-center justify-center mb-4">
                <point.icon size={24} className="text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{point.title}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
