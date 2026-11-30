import { useState, useEffect } from 'react';
import { NAV, waLink } from '../../data/site.js';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');

  // Fondo del header al scrollear + barra de progreso de lectura
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Marca en el menú la sección que se está viendo
  useEffect(() => {
    // 'contacto' no está en el menú: cuando se ve, no queda ninguno marcado
    const ids = [...NAV.map((l) => l.href.split('#')[1]).filter(Boolean), 'contacto'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));

    // Arriba de todo (hero) no hay ninguna marcada
    const onTop = () => window.scrollY < 200 && setActive('');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  const close = () => setIsMenuOpen(false);

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled || isMenuOpen
          ? 'bg-paper/90 backdrop-blur-md border-b border-ink/10'
          : 'bg-paper border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-4 md:px-8">
        <a href="/" aria-label="Media Design — Inicio" className="group shrink-0" onClick={close}>
          <img
            src="/logo-media-design.png"
            alt="Media Design — Estudio Digital Integral"
            width="414"
            height="182"
            className="h-12 w-auto transition-[filter] duration-200 group-hover:[filter:drop-shadow(-2px_0_#00ffff)_drop-shadow(2px_0_#ff00ff)] md:h-16"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 rounded-full bg-mist p-1.5 text-[15px] font-semibold lg:flex"
        >
          {NAV.map((link) => {
            const isActive = link.href.endsWith(`#${active}`) && active !== '';
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-4 py-2.5 transition-colors ${
                  isActive ? 'bg-ink text-paper' : 'hover:bg-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contacto"
            className="hidden rounded-full bg-magenta px-5 py-3 text-[15px] font-bold text-ink transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Hablemos →
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className="relative grid h-12 w-12 place-items-center rounded-full bg-ink text-paper lg:hidden"
          >
            <span
              className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${
                isMenuOpen ? 'rotate-45' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition-opacity duration-300 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 bg-current transition-transform duration-300 ${
                isMenuOpen ? '-rotate-45' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Barra de progreso de lectura */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-linear-to-r from-cyan to-magenta"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>

      {/* El menú va fuera del <header>: su backdrop-blur rompería el position: fixed */}
      {isMenuOpen && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-[80px] md:top-[96px] z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-10 pt-6 lg:hidden"
        >
          <nav aria-label="Navegación mobile" className="flex flex-col">
            {NAV.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={close}
                className="border-b border-ink/15 py-5 text-4xl font-black tracking-tight"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/#contacto"
              onClick={close}
              className="border-b border-ink/15 py-5 text-4xl font-black tracking-tight"
            >
              Contacto
            </a>
          </nav>

          <a
            href={waLink('Hola Media Design! Quiero consultar por un proyecto.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 rounded-full bg-ink px-6 py-4 text-center text-lg font-bold text-paper"
          >
            Escribinos por WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
