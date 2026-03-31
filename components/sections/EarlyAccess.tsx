'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInUp } from '@/lib/animations';
import { ArrowRight, Users, Shield, Zap, Bell } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WAITLIST_COUNT = 847;

const PERKS = [
  { icon: Zap, text: 'Acceso anticipado' },
  { icon: Bell, text: 'Notificaciones de lanzamiento' },
  { icon: Shield, text: 'Sin spam, lo prometemos' },
];

export default function EarlyAccess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const content = section.querySelector('.early-access-content');
      if (content) fadeInUp(content, section, { y: 30 });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire to real waitlist API
    setSubmitted(true);
  }

  return (
    <section ref={sectionRef} className="py-10 bg-white border-y border-neutral-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="early-access-content rounded-2xl bg-gradient-to-r from-primary-50 via-white to-secondary-50 border border-neutral-200/60 px-8 py-8 lg:px-12 lg:py-10">
          <div className="space-y-6 lg:space-y-0 lg:flex lg:items-center lg:gap-12">
            {/* Left: copy + perks */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <h2 className="text-2xl lg:text-3xl font-bold text-text-primary">
                  Sé de los primeros
                </h2>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100 border border-primary-200 self-start">
                  <Users size={14} className="text-primary-600" />
                  <span className="text-xs font-semibold text-primary-700">
                    {WAITLIST_COUNT.toLocaleString()}+
                  </span>
                </div>
              </div>
              <p className="text-text-secondary text-sm lg:text-base max-w-md">
                Lanzamos pronto. Unite a la lista de espera y conseguí acceso antes que nadie.
              </p>
              <div className="hidden lg:flex flex-wrap gap-4 pt-1">
                {PERKS.map((perk) => (
                  <div key={perk.text} className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <perk.icon size={14} className="text-secondary-500" />
                    {perk.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right (desktop) / Below (mobile): form */}
            <div className="lg:w-[380px] shrink-0">
              {submitted ? (
                <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-secondary-50 border border-secondary-200 text-secondary-700 font-medium text-sm">
                  <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
                    <path
                      d="M6.5 10.5L9 13L14 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  ¡Listo! Te avisaremos cuando lancemos.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl border border-neutral-200 bg-white text-text-primary placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 active:scale-[0.97] transition-all shadow-md hover:shadow-lg text-sm whitespace-nowrap"
                    >
                      Unirme
                      <ArrowRight size={15} />
                    </button>
                  </div>
                  <p className="text-[11px] text-neutral-400 pl-1">
                    Gratis. Cancelá cuando quieras.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
