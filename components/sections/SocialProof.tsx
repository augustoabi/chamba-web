'use client';

import { useEffect, useRef } from 'react';
import { Download, ThumbsUp, MapPin, Star } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInUp } from '@/lib/animations';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { icon: Download, value: '5,000+', label: 'Descargas' },
  { icon: ThumbsUp, value: '4.9/5', label: 'Calificación' },
  { icon: MapPin, value: '15+', label: 'Ciudades activas' },
  { icon: Star, value: '10,000+', label: 'Trabajos completados' },
];

export default function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const items = section.querySelectorAll('.social-proof-item');
      if (items.length) fadeInUp(items, section, { stagger: 0.15 });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 bg-white border-y border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="social-proof-item flex flex-col items-center text-center gap-2"
            >
              <stat.icon size={24} className="text-primary-600" />
              <span className="text-2xl lg:text-3xl font-bold text-text-primary">
                {stat.value}
              </span>
              <span className="text-sm text-text-secondary">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
