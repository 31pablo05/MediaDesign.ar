import { useState, useEffect } from 'react';
import { NAV, waLink } from '../../data/site.js';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
        <a href="/" aria-label="Media Design — Inicio" className="shrink-0" onClick={close}>
          <img
            src="/logo-media-design.png"
            alt="Media Design — Estudio Digital Integral"
            width="414"
            height="182"
            className="h-11 w-auto md:h-14"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 rounded-full bg-mist p-1.5 text-[15px] font-semibold lg:flex"
        >
          {NAV.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-4 py-2.5 transition-colors hover:bg-white"
            >
              {link.name}
            </a>
          ))}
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
    </header>

      {/* El menú va fuera del <header>: su backdrop-blur rompería el position: fixed */}
      {isMenuOpen && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-[80px] z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-10 pt-6 lg:hidden"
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
