'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWordReveal } from '@/lib/animations';

gsap.registerPlugin(ScrollTrigger);

export default function Mission() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      const headline = section.querySelector('.mission-headline');
      if (headline) {
        splitWordReveal(headline);
        headline.querySelectorAll('.split-word').forEach((span) => {
          if (span.textContent === 'digno.') {
            (span as HTMLElement).style.color = '#E88843';
          }
        });
      }

      // Parallax on the accent line
      const line = section.querySelector('.mission-accent-line');
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Subtitle fade in
      const subtitle = section.querySelector('.mission-subtitle');
      if (subtitle) {
        gsap.from(subtitle, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          delay: 0.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 lg:py-40 bg-bg-dark overflow-hidden">
      {/* Subtle radial glow behind text */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/[0.06] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative text-center">
        <h2 className="mission-headline text-4xl lg:text-6xl font-bold text-white leading-tight">
          Creemos que todos merecen acceso a trabajo digno.
        </h2>

        {/* Accent line */}
        <div className="flex justify-center mt-8 mb-8">
          <div className="mission-accent-line h-1 w-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full origin-left" />
        </div>

        <p className="mission-subtitle text-lg lg:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
          Chamba nació para cerrar la brecha entre quienes buscan trabajo y quienes
          necesitan ayuda. Sin intermediarios, sin complicaciones — solo conexiones
          reales que generan oportunidades.
        </p>
      </div>
    </section>
  );
}
