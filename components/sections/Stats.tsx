'use client';

import { useEffect, useRef, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWordReveal, fadeInUp } from '@/lib/animations';
import { useCountUp } from '@/hooks/useCountUp';
import { Briefcase, Users, MapPin, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STAT_CONFIG = [
  { icon: Briefcase, end: 5000, suffix: '+', label: 'Trabajos completados' },
  { icon: Users, end: 2000, suffix: '+', label: 'Trabajadores verificados' },
  { icon: MapPin, end: 15, suffix: '+', label: 'Ciudades activas' },
  { icon: Star, end: 4.9, suffix: '/5', label: 'Calificación promedio', decimals: 1 },
];

function StatItem({
  icon: Icon,
  end,
  suffix,
  label,
  decimals = 0,
}: {
  icon: typeof Briefcase;
  end: number;
  suffix: string;
  label: string;
  decimals?: number;
}) {
  const { ref, value } = useCountUp({ end, suffix, decimals, duration: 2.5 });

  return (
    <div className="stat-item flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.10)]">
      <Icon size={28} className="text-primary-500" />
      <span
        ref={ref as RefObject<HTMLSpanElement>}
        className="text-4xl lg:text-5xl font-bold text-white"
      >
        {value}
      </span>
      <span className="text-sm text-white/65">{label}</span>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      const headline = section.querySelector('.stats-headline');
      if (headline) splitWordReveal(headline);

      const items = section.querySelectorAll('.stat-item');
      if (items.length) fadeInUp(items, section, { stagger: 0.15, y: 40 });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="stats-headline text-3xl lg:text-5xl font-bold text-white leading-tight">
            Números que hablan por sí solos
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STAT_CONFIG.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
