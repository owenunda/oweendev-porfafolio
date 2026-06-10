import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import logoOween from '@/assets/logoOween.png';

const navLinks = [
  { href: '#inicio', label: 'nav.inicio' },
  { href: '#sobre-mi', label: 'nav.sobre-mi' },
  { href: '#proyectos', label: 'nav.proyectos' },
  { href: '#habilidades', label: 'nav.habilidades' },
  { href: '#experiencia', label: 'nav.experiencia' },
  { href: '#contacto', label: 'nav.contacto' },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center group"
        >
          <div className="relative">
            <img src={logoOween} alt="Oween Unda Logo" className="h-10 w-auto transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          </div>
        </a>

        {/* Desktop Navigation - Centered */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary link-underline py-2 transition-colors duration-300"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2">
          {/* Language & Dark Mode Toggle */}
          <div className="flex items-center gap-1">
            <button
              onClick={toggleLanguage}
              className="px-2 py-1.5 rounded-lg border border-border text-xs font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Toggle language"
            >
              {i18n.language === 'es' ? 'EN' : 'ES'}
            </button>

            <button
              onClick={toggleDarkMode}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Toggle dark mode"
            >
              <i className={`${isDark ? 'ri-sun-line' : 'ri-moon-line'} text-base`} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground"
            aria-label="Toggle menu"
          >
            <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line text-2xl`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background/98 backdrop-blur-md shadow-navbar animate-slide-in-right">
          <ul className="flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-6 py-3 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors duration-300"
                >
                  {t(link.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
