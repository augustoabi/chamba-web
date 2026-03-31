'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText, Users, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitTextReveal } from '@/lib/animations';
import PhoneMockup from '@/components/ui/PhoneMockup';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: '01',
    icon: FileText,
    title: 'Publica tu tarea',
    description:
      'Describe lo que necesitás, establecé tu presupuesto y la ubicación. En menos de un minuto, tu tarea está lista para recibir postulantes.',
    phoneScreen: (
      <div className="w-full h-full bg-gradient-to-b from-bg-warm-cream to-white flex flex-col pt-12 px-5 gap-4">
        <div className="text-sm font-semibold text-text-primary">Nueva Tarea</div>
        <div className="space-y-3">
          <div className="h-10 rounded-xl bg-white border border-neutral-200 shadow-sm px-3 flex items-center">
            <span className="text-xs text-neutral-400">¿Qué necesitás?</span>
          </div>
          <div className="h-10 rounded-xl bg-white border border-neutral-200 shadow-sm px-3 flex items-center">
            <span className="text-xs text-neutral-400">Categoría</span>
          </div>
          <div className="h-10 rounded-xl bg-white border border-neutral-200 shadow-sm px-3 flex items-center">
            <span className="text-xs text-neutral-400">Presupuesto</span>
          </div>
          <div className="h-20 rounded-xl bg-white border border-neutral-200 shadow-sm px-3 pt-2">
            <span className="text-xs text-neutral-400">Descripción...</span>
          </div>
        </div>
        <div className="mt-auto mb-8 h-11 rounded-xl bg-primary-600 flex items-center justify-center">
          <span className="text-white text-sm font-semibold">Publicar</span>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    icon: Users,
    title: 'Conectá al instante',
    description:
      'Recibí postulaciones de trabajadores verificados cerca tuyo. Revisá perfiles, calificaciones y elegí al mejor candidato.',
    phoneScreen: (
      <div className="w-full h-full bg-gradient-to-b from-bg-warm-cream to-white flex flex-col pt-12 px-5 gap-3">
        <div className="text-sm font-semibold text-text-primary">3 Postulantes</div>
        {['María L.', 'Carlos R.', 'Ana M.'].map((name, i) => (
          <div key={name} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-neutral-100 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary-600">{name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-text-primary">{name}</div>
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className={`w-2 h-2 rounded-full ${j < 5 - i ? 'bg-primary-400' : 'bg-neutral-200'}`} />
                  ))}
                </div>
                <span className="text-[10px] text-neutral-400">{(4.5 + i * 0.2).toFixed(1)}</span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-primary-600 text-white text-[10px] font-semibold">
              Ver perfil
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Trabajo hecho',
    description:
      'Coordiná por chat, seguí el progreso en tiempo real. Al terminar, calificá y pagá de forma segura. Así de simple.',
    phoneScreen: (
      <div className="w-full h-full bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center gap-4 px-6">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <div className="text-center">
          <div className="text-base font-bold text-text-primary">¡Trabajo completado!</div>
          <div className="text-xs text-text-secondary mt-1">Calificá a tu trabajador</div>
        </div>
        <div className="flex gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#d46211" stroke="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;

      const headline = section.querySelector('.hiw-headline');
      if (headline) splitTextReveal(headline);

      // Detect which step is active — use different thresholds for mobile vs desktop
      const isLg = window.matchMedia('(min-width: 1024px)').matches;
      const startPos = isLg ? 'top 30%' : 'top 70%';
      const endPos = isLg ? 'bottom 30%' : 'bottom 70%';

      section.querySelectorAll('.hiw-step').forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: startPos,
          end: endPos,
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        });
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  const BG_COLORS = ['#FFFFFF', '#FEF7F0', '#F0F7F6'];

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="how-it-works relative"
      style={{ backgroundColor: BG_COLORS[activeStep], transition: 'background-color 0.8s ease' }}
    >
      {/* Animated background shapes — clipped here, not on section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ clipPath: 'inset(0)' }}>
        {/* Large circle — moves with step */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.06] transition-all duration-1000 ease-in-out"
          style={{
            background: activeStep === 0 ? '#d46211' : activeStep === 1 ? '#2F7F7A' : '#4CAF50',
            top: activeStep === 0 ? '10%' : activeStep === 1 ? '30%' : '50%',
            left: activeStep === 0 ? '-10%' : activeStep === 1 ? '-5%' : '-15%',
            transform: `scale(${1 + activeStep * 0.2})`,
          }}
        />
        {/* Small circle — right side */}
        <div
          className="absolute w-64 h-64 rounded-full opacity-[0.05] transition-all duration-1000 ease-in-out"
          style={{
            background: activeStep === 0 ? '#E88843' : activeStep === 1 ? '#429D97' : '#388E3C',
            top: activeStep === 0 ? '60%' : activeStep === 1 ? '20%' : '40%',
            right: activeStep === 0 ? '5%' : activeStep === 1 ? '10%' : '0%',
          }}
        />
        {/* Floating squares */}
        <div
          className="absolute w-16 h-16 rounded-xl opacity-[0.08] transition-all duration-1000 ease-in-out"
          style={{
            background: activeStep === 0 ? '#d46211' : activeStep === 1 ? '#2F7F7A' : '#4CAF50',
            top: '25%',
            left: '15%',
            transform: `rotate(${12 + activeStep * 15}deg) translateY(${activeStep * -30}px)`,
          }}
        />
        <div
          className="absolute w-10 h-10 rounded-lg opacity-[0.06] transition-all duration-1000 ease-in-out"
          style={{
            background: activeStep === 0 ? '#F3BB83' : activeStep === 1 ? '#A2CFCC' : '#81C784',
            top: '70%',
            left: '30%',
            transform: `rotate(${-20 + activeStep * 20}deg) translateY(${activeStep * -20}px)`,
          }}
        />
        <div
          className="absolute w-20 h-20 rounded-full opacity-[0.04] transition-all duration-1000 ease-in-out"
          style={{
            background: activeStep === 0 ? '#d46211' : activeStep === 1 ? '#2F7F7A' : '#4CAF50',
            top: '45%',
            right: '30%',
            transform: `scale(${0.8 + activeStep * 0.3}) translateY(${activeStep * -40}px)`,
          }}
        />
        {/* Dotted line connecting steps — vertical */}
        <div className="absolute left-[calc(50%-1px)] top-[20%] bottom-[10%] w-[2px] bg-gradient-to-b from-primary-200/20 via-primary-300/10 to-transparent hidden lg:block" />
      </div>

      {/* Section header */}
      <div className="relative pt-24 lg:pt-32 pb-12 text-center max-w-3xl mx-auto px-6">
        <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
          Cómo funciona
        </span>
        <h2 className="hiw-headline text-2xl sm:text-3xl lg:text-5xl font-bold mt-4 text-text-primary leading-tight">
          Tres pasos. Una solución.
        </h2>
      </div>

      {/* Pinned layout */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Scrolling steps */}
          <div className="pb-24">
            {STEPS.map((step, i) => (
              <div
                key={step.number}
                className="hiw-step min-h-[40vh] lg:min-h-[70vh] flex items-center"
              >
                <div className={`space-y-4 transition-opacity duration-500 ${activeStep === i ? 'opacity-100' : 'lg:opacity-30'}`}>
                  <span className="text-7xl font-bold text-primary-300 lg:text-primary-100">
                    {step.number}
                  </span>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${activeStep === i ? 'bg-primary-600' : 'bg-primary-50'}`}>
                      <step.icon size={20} className={activeStep === i ? 'text-white' : 'text-primary-600'} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-text-primary">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-lg text-text-secondary leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Sticky phone */}
          <div className="hidden lg:flex sticky top-32 h-[80vh] items-center justify-center">
            <PhoneMockup
              screenContent={
                <div className="relative w-full h-full">
                  {STEPS.map((step, i) => (
                    <div
                      key={step.number}
                      className="absolute inset-0 transition-all duration-700 ease-in-out"
                      style={{
                        opacity: activeStep === i ? 1 : 0,
                        transform: activeStep === i ? 'scale(1)' : 'scale(0.95)',
                      }}
                    >
                      {step.phoneScreen}
                    </div>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
