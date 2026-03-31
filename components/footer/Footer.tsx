'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fadeInUp } from '@/lib/animations';
import { ArrowRight } from 'lucide-react';
import ChambaLogo from '@/components/ui/ChambaLogo';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = {
  Producto: [
    { label: 'Trabajadores', href: '#trabajadores' },
    { label: 'Empleadores', href: '#empleadores' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Descargar App', href: '#descargar' },
  ],
  Empresa: [
    { label: 'Sobre nosotros', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carreras', href: '#' },
    { label: 'Prensa', href: '#' },
  ],
  Legal: [
    { label: 'Términos y condiciones', href: '#' },
    { label: 'Política de privacidad', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!footerRef.current) return;
    const ctx = gsap.context(() => {
      const footer = footerRef.current!;
      const cols = footer.querySelectorAll('.footer-col');
      if (cols.length) fadeInUp(cols, footer, { stagger: 0.1, y: 30 });
    }, footerRef.current);

    return () => ctx.revert();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire to real waitlist API
    setSubmitted(true);
  }

  return (
    <footer ref={footerRef} className="bg-neutral-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-1.5">
              <ChambaLogo size={28} color="white" />
              <span className="text-xl font-bold">Chamba</span>
            </div>
            <p className="text-sm text-white/65 max-w-xs">
              Conectamos trabajadores con empleadores para tareas del día a día.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="footer-col">
              <h4 className="text-sm font-semibold mb-4 text-white/90">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white/80 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Waitlist signup */}
          <div className="footer-col col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold mb-4 text-white/90">
              Lista de espera
            </h4>
            <p className="text-sm text-white/50 mb-3">
              Dejá tu correo y sé de los primeros en usar Chamba.
            </p>
            {submitted ? (
              <p className="text-sm text-primary-400 font-medium">
                ¡Listo! Te avisaremos.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-1 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all"
                />
                <button
                  type="submit"
                  className="p-2 rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors shrink-0"
                  aria-label="Unirme a la lista de espera"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Chamba. Todos los derechos reservados.
          </span>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/40">Argentina</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
