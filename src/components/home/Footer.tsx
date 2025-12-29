const footerLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#contacto', label: 'Contacto' },
];

const socialLinks = [
  { icon: 'ri-github-line', href: 'https://github.com/oweenunda', label: 'GitHub' },
  { icon: 'ri-linkedin-box-line', href: 'https://linkedin.com/in/oweenunda', label: 'LinkedIn' },
  { icon: 'ri-twitter-x-line', href: 'https://twitter.com/oweenunda', label: 'Twitter' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo & Description */}
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 border-primary-foreground/30 font-serif text-2xl font-semibold mb-4 hover:bg-primary-foreground hover:text-primary transition-all duration-300"
            >
              OU
            </a>
            <p className="text-primary-foreground/80 leading-relaxed">
              Desarrollador Backend Junior con pasión por aprender y construir 
              APIs, bases de datos y arquitecturas escalables.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">
              Redes Sociales
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-lg`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© {currentYear} Oween Unda. Todos los derechos reservados.</p>
          <a
            href="https://readdy.ai/?ref=logo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-foreground transition-colors duration-300"
          >
            Powered by Readdy
          </a>
        </div>
      </div>
    </footer>
  );
}
