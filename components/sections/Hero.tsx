'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitWordReveal } from '@/lib/animations';
import PhoneMockup from '@/components/ui/PhoneMockup';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      // Word-by-word reveal on headline (preserves words as units, no mid-word breaks)
      const headline = section.querySelector('.hero-headline');
      if (headline) {
        splitWordReveal(headline);
        // Color the "chamba" word after split
        headline.querySelectorAll('.split-word').forEach((span) => {
          if (span.textContent === 'chamba') {
            (span as HTMLElement).style.color = '#A84D0D';
          }
        });
      }

      // Curve draw animation — flows left to right
      const curvePath = section.querySelector('.hero-curve-path') as SVGPathElement | null;
      if (curvePath) {
        const length = curvePath.getTotalLength();
        gsap.set(curvePath, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(curvePath, {
          strokeDashoffset: 0,
          duration: 2,
          delay: 0,
          ease: 'power2.inOut',
        });
      }

      // Fade-in subtitle with delay
      gsap.from(section.querySelector('.hero-subtitle'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      // Fade-in badges with delay
      gsap.from(section.querySelector('.hero-badges'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      // Phone entrance (no ScrollTrigger — fires immediately on load)
      gsap.from(section.querySelector('.hero-phone'), {
        scale: 0.9,
        opacity: 0,
        y: 40,
        duration: 1.2,
        delay: 0.3,
        ease: 'power3.out',
      });

      // Floating elements fade in on load
      gsap.from(section.querySelectorAll('[class*="hero-float"]'), {
        opacity: 0,
        scale: 0.5,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power2.out',
      });

      // Curve parallax
      gsap.to(section.querySelector('.hero-curve'), {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Floating elements parallax
      const floatOffsets: Record<string, number> = {
        '.hero-float-1': -30,
        '.hero-float-2': -50,
        '.hero-float-3': -20,
        '.hero-float-4': -40,
        '.hero-float-5': -35,
        '.hero-float-6': -25,
        '.hero-float-7': -45,
        '.hero-float-8': -55,
        '.hero-float-9': -15,
      };
      Object.entries(floatOffsets).forEach(([selector, yOffset]) => {
        const el = section.querySelector(selector);
        if (!el) return;
        gsap.to(el, {
          y: yOffset,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-bg-warm-cream pt-20"
    >
      {/* Sweeping curve — like HT's gradient arc, in Chamba orange */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="hero-curve absolute w-[200%] lg:w-[140%] h-auto -left-[30%] top-[10%] lg:top-[5%]"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d46211" stopOpacity="0.25" />
              <stop offset="35%" stopColor="#E88843" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#F3BB83" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2F7F7A" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path
            className="hero-curve-path"
            d="M-100,450 C200,450 300,80 720,80 C1140,80 1240,420 1540,420"
            stroke="url(#curveGradient)"
            strokeWidth="120"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Floating decorative elements */}
        <div className="hero-float-1 absolute top-20 left-[10%] w-16 h-16 bg-primary-100 rounded-full opacity-60" />
        <div className="hero-float-2 absolute top-40 right-[15%] w-24 h-24 bg-secondary-100 rounded-full opacity-40" />
        <div className="hero-float-3 absolute bottom-32 left-[20%] w-12 h-12 bg-primary-200 rounded-lg rotate-12 opacity-50" />
        <div className="hero-float-4 absolute bottom-48 right-[25%] w-20 h-20 bg-secondary-50 rounded-full opacity-30" />
        {/* Additional shapes */}
        <div className="hero-float-5 absolute top-[15%] left-[45%] w-10 h-10 bg-primary-300 rounded-md rotate-45 opacity-30" />
        <div className="hero-float-6 absolute top-[60%] left-[5%] w-20 h-20 bg-secondary-200 rounded-full opacity-25" />
        <div className="hero-float-7 absolute top-[75%] right-[8%] w-14 h-14 bg-primary-100 rounded-lg rotate-[30deg] opacity-40" />
        <div className="hero-float-8 absolute top-[30%] left-[55%] w-8 h-8 bg-secondary-100 rounded-full opacity-35" />
        <div className="hero-float-9 absolute top-[50%] right-[40%] w-6 h-6 bg-primary-200 rounded-md rotate-12 opacity-45" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div className="space-y-8">
            <h1 className="hero-headline text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-text-primary">
              Tu próxima chamba está a un toque
            </h1>
            <p className="hero-subtitle text-lg lg:text-xl text-text-secondary max-w-lg leading-relaxed">
              Conectamos trabajadores con empleadores para tareas del día a día.
              Rápido, confiable, cerca de ti.
            </p>

            {/* App store badges — official style */}
            <div className="hero-badges flex flex-col items-center sm:flex-row sm:items-start gap-4">
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-black text-white rounded-xl hover:bg-neutral-800 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg width={28} height={28} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left border-l border-white/20 pl-3">
                  <div className="text-[10px] leading-none text-white/70">Descárgalo en el</div>
                  <div className="text-lg font-semibold leading-tight">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-black text-white rounded-xl hover:bg-neutral-800 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92z" fill="#4285F4" />
                  <path d="M17.727 8.063L5.128.695a1.002 1.002 0 00-.518-.149l9.182 9.454 3.935-2z" fill="#EA4335" />
                  <path d="M17.727 15.937l-3.935-3.937-9.183 9.454c.17 0 .35-.05.519-.149l12.599-5.368z" fill="#34A853" />
                  <path d="M21.39 10.107l-3.663-2.044L13.792 12l3.935 3.937 3.663-1.83a1.998 1.998 0 000-3.999z" fill="#FBBC04" />
                </svg>
                <div className="text-left border-l border-white/20 pl-3">
                  <div className="text-[10px] leading-none text-white/70">Disponible en</div>
                  <div className="text-lg font-semibold leading-tight">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Phone mockup — hidden on mobile */}
          <div className="hero-phone hidden lg:flex justify-center lg:justify-end">
            <PhoneMockup className="hero-phone-inner" />
          </div>
        </div>
      </div>
    </section>
  );
}
