import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import logoOween from '@/assets/logoOween.png';

const navLinks = [
  { href: '#sobre-mi', label: 'nav.sobre-mi' },
  { href: '#proyectos', label: 'nav.proyectos' },
  { href: '#habilidades', label: 'nav.habilidades' },
  { href: '#experiencia', label: 'nav.experiencia' },
  { href: '#contacto', label: 'nav.contacto' },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLanguage = () => i18n.changeLanguage(i18n.resolvedLanguage === 'es' ? 'en' : 'es');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled || isMenuOpen ? 'border-border bg-background/90 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Oween Unda, inicio">
          <img src={logoOween} alt="" className="h-8 w-auto" />
          <span className="font-mono text-sm text-foreground">oween</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-secondary-ink transition-colors duration-150 hover:text-foreground"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="h-8 rounded-sm px-2 font-mono text-xs text-secondary-ink transition-colors duration-150 hover:text-foreground"
            aria-label={i18n.resolvedLanguage === 'es' ? 'Switch to English' : 'Cambiar a español'}
          >
            {i18n.resolvedLanguage === 'es' ? 'en' : 'es'}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-sm text-foreground lg:hidden"
            aria-label="Menú"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <ul className="section-container flex flex-col pb-4 lg:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-secondary-ink transition-colors duration-150 hover:text-foreground"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
