'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWordReveal, fadeInUp } from '@/lib/animations';
import PhoneMockup from '@/components/ui/PhoneMockup';

gsap.registerPlugin(ScrollTrigger);

function AppleLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function GooglePlayLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="#4285F4" />
      <path d="M17.727 8.063L5.128.695a1.002 1.002 0 00-.518-.149l9.182 9.454 3.935-2z" fill="#EA4335" />
      <path d="M17.727 15.937l-3.935-3.937-9.183 9.454c.17 0 .35-.05.519-.149l12.599-5.368z" fill="#34A853" />
      <path d="M21.39 10.107l-3.663-2.044L13.792 12l3.935 3.937 3.663-1.83a1.998 1.998 0 000-3.999z" fill="#FBBC04" />
    </svg>
  );
}

export default function DownloadCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      const headline = section.querySelector('.cta-headline');
      if (headline) {
        splitWordReveal(headline);
        headline.querySelectorAll('.split-word').forEach((span) => {
          if (span.textContent === 'Chamba') {
            (span as HTMLElement).style.color = '#A84D0D';
          }
        });
      }

      const subtitle = section.querySelector('.cta-subtitle');
      if (subtitle) fadeInUp(subtitle, section, { delay: 0.3, y: 30 });

      const badges = section.querySelector('.cta-badges');
      if (badges) fadeInUp(badges, section, { delay: 0.5, y: 30 });

      // Dramatic phone entrance
      const phone = section.querySelector('.cta-phone');
      if (phone) {
        gsap.from(phone, {
          scale: 0.7,
          opacity: 0,
          rotation: -5,
          y: 80,
          duration: 1.2,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="descargar"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-white to-bg-warm-cream overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-[5%] w-32 h-32 bg-primary-100 rounded-full opacity-30 blur-2xl" />
        <div className="absolute bottom-10 right-[10%] w-48 h-48 bg-secondary-100 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-center lg:text-left space-y-6">
            <h2 className="cta-headline text-4xl lg:text-6xl font-bold text-text-primary leading-tight">
              Descargá Chamba
            </h2>
            <p className="cta-subtitle text-lg text-text-secondary max-w-md mx-auto lg:mx-0">
              Empezá a encontrar chambas o publicar tareas en minutos.
              Disponible para iOS y Android.
            </p>

            {/* App store badges — official style */}
            <div className="cta-badges flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-black text-white rounded-xl hover:bg-neutral-800 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <AppleLogo size={28} />
                <div className="text-left border-l border-white/20 pl-3">
                  <div className="text-[10px] leading-none text-white/70">Descárgalo en el</div>
                  <div className="text-lg font-semibold leading-tight">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-black text-white rounded-xl hover:bg-neutral-800 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <GooglePlayLogo size={28} />
                <div className="text-left border-l border-white/20 pl-3">
                  <div className="text-[10px] leading-none text-white/70">Disponible en</div>
                  <div className="text-lg font-semibold leading-tight">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="cta-phone flex justify-center">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
